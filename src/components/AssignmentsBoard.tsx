import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CalendarClock,
  Check,
  ClipboardList,
  Copy,
  Edit3,
  ExternalLink,
  Megaphone,
  Pin,
  PinOff,
  Plus,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { db } from '../firebase';
import type { Language } from '../i18n/translations';
import { soundEngine } from '../utils/sound';
import {
  computeDeadlineCountdown,
  filterAssignments,
  formatAssignmentCopyText,
  formatDueDateDisplay,
  formatPublishedAtDisplay,
  getCategoryLabel,
  normalizeCategory,
  sanitizeAttachmentUrl,
  sortAssignments,
  toTimestampMs,
  type AdminAccount,
  type AssignmentPost,
  type BoardCategory,
  type BoardFilter,
  type DeadlineStatus,
} from '../utils/assignmentsBoard';
import { AdminPortalModal } from './AdminPortalModal';

interface AssignmentsBoardProps {
  lang: Language;
}

const ADMIN_SESSION_KEY = 'artdom_active_supervisor_v1';

function loadSavedAdminSession(): AdminAccount | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(ADMIN_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AdminAccount;
    if (parsed && typeof parsed.fullName === 'string' && typeof parsed.accessCode === 'string') {
      return parsed;
    }
  } catch {
    // Ignore storage restriction
  }
  return null;
}

function CategoryStyleIcon({ category }: { category: BoardCategory }) {
  if (category === 'assignment') {
    return <ClipboardList className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
  }
  if (category === 'alert') {
    return <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
  }
  return <Megaphone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
}

function getCategoryBadgeClasses(category: BoardCategory): string {
  if (category === 'assignment') {
    return 'border-[#142D8C]/25 bg-[#142D8C]/10 text-[#142D8C]';
  }
  if (category === 'alert') {
    return 'border-amber-500/35 bg-amber-50 text-amber-800';
  }
  return 'border-[#00A884]/35 bg-[#00A884]/12 text-[#007A65]';
}

function getDeadlineStatusMeta(status: DeadlineStatus, isEn: boolean) {
  if (status === 'available') {
    return {
      label: isEn ? 'Available Now' : 'متاح الآن',
      classes: 'border-[#00A884]/35 bg-[#00A884]/12 text-[#007A65]',
    };
  }
  if (status === 'closing_soon') {
    return {
      label: isEn ? 'Closing Soon' : 'ينتهي قريباً',
      classes: 'border-amber-500/40 bg-amber-50 text-amber-800',
    };
  }
  return {
    label: isEn ? 'Expired' : 'منتهي',
    classes: 'border-red-400/35 bg-red-50 text-red-700',
  };
}

export function AssignmentsBoard({ lang }: AssignmentsBoardProps) {
  const isEn = lang === 'en';

  const [posts, setPosts] = useState<AssignmentPost[]>([]);
  const [cloudAdmins, setCloudAdmins] = useState<AdminAccount[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [firestoreError, setFirestoreError] = useState<string | null>(null);
  const [filter, setFilter] = useState<BoardFilter>('all');
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Admin portal state
  const [activeAdmin, setActiveAdmin] = useState<AdminAccount | null>(() => loadSavedAdminSession());
  const [portalOpen, setPortalOpen] = useState<boolean>(false);
  const [editingPost, setEditingPost] = useState<AssignmentPost | null>(null);
  const [inlineDeleteId, setInlineDeleteId] = useState<string | null>(null);

  // Real-time Firestore listener for `assignments`
  useEffect(() => {
    const unsubAssignments = onSnapshot(
      collection(db, 'assignments'),
      (snapshot) => {
        const mapped: AssignmentPost[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data() as Record<string, unknown>;
          const createdAtMs =
            toTimestampMs(data.createdAt) || toTimestampMs(data.updatedAt) || Date.now();
          const dueRaw = data.dueDate;
          let dueDate: string | null = null;
          if (typeof dueRaw === 'string' && dueRaw.trim()) {
            dueDate = dueRaw;
          } else if (dueRaw) {
            const ms = toTimestampMs(dueRaw);
            if (ms > 0) dueDate = new Date(ms).toISOString();
          }

          return {
            id: docSnap.id,
            category: normalizeCategory(data.category),
            subjectName: typeof data.subjectName === 'string' ? data.subjectName : '',
            title: typeof data.title === 'string' ? data.title : '',
            details: typeof data.details === 'string' ? data.details : '',
            dueDate,
            attachmentUrl:
              typeof data.attachmentUrl === 'string'
                ? sanitizeAttachmentUrl(data.attachmentUrl)
                : null,
            isPinned: Boolean(data.isPinned),
            authorName:
              typeof data.authorName === 'string' && data.authorName.trim()
                ? data.authorName
                : 'مشرف منصة ARTDOM',
            authorDepartment:
              typeof data.authorDepartment === 'string' ? data.authorDepartment : '',
            createdAtMs,
            updatedAtMs: toTimestampMs(data.updatedAt) || undefined,
          };
        });

        setPosts(sortAssignments(mapped));
        setIsLoading(false);
        setFirestoreError(null);
      },
      (err) => {
        setIsLoading(false);
        setFirestoreError(err.message);
      },
    );

    const unsubAdmins = onSnapshot(
      collection(db, 'admins'),
      (snapshot) => {
        const mapped: AdminAccount[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data() as Record<string, unknown>;
          return {
            id: docSnap.id,
            fullName: typeof data.fullName === 'string' ? data.fullName : '',
            department: typeof data.department === 'string' ? data.department : '',
            accessCode: typeof data.accessCode === 'string' ? data.accessCode : '',
            isCore: false,
            createdAtMs: toTimestampMs(data.createdAt) || undefined,
          };
        });
        setCloudAdmins(mapped);
      },
      () => {
        // Non-fatal if admins snapshot fails; core admins always remain available
      },
    );

    return () => {
      unsubAssignments();
      unsubAdmins();
    };
  }, []);

  // Live countdown ticker (updates every 15s for smooth days:hours:minutes sync)
  useEffect(() => {
    const interval = window.setInterval(() => {
      setNowMs(Date.now());
    }, 15_000);
    return () => window.clearInterval(interval);
  }, []);

  const filteredPosts = useMemo(() => filterAssignments(posts, filter), [posts, filter]);

  const counts = useMemo(
    () => ({
      all: posts.length,
      assignment: posts.filter((p) => p.category === 'assignment').length,
      announcement: posts.filter((p) => p.category === 'announcement').length,
      alert: posts.filter((p) => p.category === 'alert').length,
    }),
    [posts],
  );

  const handleCopyDetails = async (post: AssignmentPost) => {
    soundEngine.playClick();
    const text = formatAssignmentCopyText(post, lang);
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', 'true');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedId(post.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === post.id ? null : prev));
      }, 2200);
    } catch {
      setCopiedId(post.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === post.id ? null : prev));
      }, 2200);
    }
  };

  const handleLoginSuccess = (admin: AdminAccount) => {
    setActiveAdmin(admin);
    try {
      window.sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(admin));
    } catch {
      // Ignore storage restriction
    }
  };

  const handleLogout = () => {
    setActiveAdmin(null);
    setEditingPost(null);
    try {
      window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // Ignore storage restriction
    }
  };

  const handleInlineTogglePin = async (post: AssignmentPost) => {
    try {
      await updateDoc(doc(db, 'assignments', post.id), {
        isPinned: !post.isPinned,
        updatedAt: serverTimestamp(),
      });
      soundEngine.playClick();
    } catch (err) {
      setFirestoreError(err instanceof Error ? err.message : String(err));
    }
  };

  const handleInlineDelete = async (postId: string) => {
    try {
      await deleteDoc(doc(db, 'assignments', postId));
      soundEngine.playClick();
      setInlineDeleteId(null);
    } catch (err) {
      setFirestoreError(err instanceof Error ? err.message : String(err));
    }
  };

  const filterButtons: { id: BoardFilter; labelAr: string; labelEn: string; count: number }[] = [
    { id: 'all', labelAr: 'الكل', labelEn: 'All', count: counts.all },
    { id: 'assignment', labelAr: 'أسايمنت', labelEn: 'Assignments', count: counts.assignment },
    { id: 'announcement', labelAr: 'إعلانات هامة', labelEn: 'Important News', count: counts.announcement },
    { id: 'alert', labelAr: 'تنبيهات', labelEn: 'Alerts', count: counts.alert },
  ];

  const pad2 = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      aria-labelledby="daily-board-heading"
      data-testid="daily-assignments-board"
      className="artdom-card w-full min-w-0 max-w-full space-y-5 rounded-3xl p-4 sm:p-8"
    >
      {/* Board Header + Supervisors Portal Trigger */}
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-4 border-b border-[#0F2942]/10 pb-5">
        <div className="flex min-w-0 items-start gap-3 sm:gap-4">
          <div className="artdom-cobalt-emblem flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white sm:h-12 sm:w-12">
            <ClipboardList className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-extrabold text-[#007A65]">
              {isEn
                ? 'ARTDOM Creators Platform · Live Academic Feed'
                : 'منصة المبدعين ARTDOM · التحديثات والمهام اليومية'}
            </p>
            <h2
              id="daily-board-heading"
              className="mt-0.5 text-xl font-black text-[#0F2942] sm:text-2xl"
            >
              {isEn
                ? 'Daily Announcements & Assignments Board'
                : 'بورد الإعلانات والأسايمنت اليومي'}
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {activeAdmin && (
            <button
              type="button"
              data-testid="board-add-post-quick-btn"
              onClick={() => {
                soundEngine.playClick();
                setEditingPost(null);
                setPortalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-2xl bg-[#00A884] px-4 py-2.5 text-xs font-extrabold text-white shadow-xs transition-colors hover:bg-[#008F72]"
            >
              <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{isEn ? 'New Post' : 'إضافة منشور'}</span>
            </button>
          )}
          <button
            type="button"
            data-testid="open-admin-portal-btn"
            onClick={() => {
              soundEngine.playClick();
              setPortalOpen(true);
            }}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-2xl border border-[#142D8C]/25 bg-white px-4 py-2.5 text-xs font-extrabold text-[#142D8C] shadow-xs transition-colors hover:border-[#142D8C] hover:bg-[#142D8C] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D8C] sm:text-sm"
          >
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {activeAdmin
                ? isEn
                  ? `Supervisor: ${activeAdmin.fullName}`
                  : `لوحة المشرف (${activeAdmin.fullName.split(' ')[0]})`
                : isEn
                  ? 'Supervisors Portal'
                  : 'بوابة المشرفين'}
            </span>
          </button>
        </div>
      </div>

      {/* Quick Filter Bar */}
      <div
        role="group"
        aria-label={isEn ? 'Filter board posts by category' : 'تصفية منشورات البورد حسب التصنيف'}
        className="flex flex-wrap items-center gap-2"
      >
        {filterButtons.map((btn) => {
          const active = filter === btn.id;
          return (
            <button
              key={btn.id}
              type="button"
              data-testid={`board-filter-${btn.id}`}
              aria-pressed={active}
              onClick={() => {
                soundEngine.playClick();
                setFilter(btn.id);
              }}
              className={`inline-flex items-center gap-2 whitespace-nowrap rounded-xl border px-3.5 py-2 text-xs font-extrabold transition-all sm:text-sm ${
                active
                  ? 'border-[#142D8C] bg-[#142D8C] text-white shadow-xs'
                  : 'border-[#0F2942]/12 bg-white/85 text-[#334E68] hover:border-[#00A884] hover:text-[#0F2942]'
              }`}
            >
              <span>{isEn ? btn.labelEn : btn.labelAr}</span>
              <span
                dir="ltr"
                className={`font-mono text-[11px] tabular-nums ${
                  active ? 'text-[#6CEAD6]' : 'text-[#46607A]'
                }`}
              >
                ({btn.count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Firestore Error Banner (Non-blocking) */}
      {firestoreError && (
        <div
          role="alert"
          className="rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs font-bold text-amber-900"
        >
          {isEn
            ? `Live sync notice: ${firestoreError}`
            : `تنبيه المزامنة السحابية: ${firestoreError}`}
        </div>
      )}

      {/* Board Content */}
      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="h-56 animate-pulse rounded-2xl border border-[#0F2942]/10 bg-white/75 p-5"
            />
          ))}
        </div>
      ) : filteredPosts.length === 0 ? (
        <div
          data-testid="board-empty-state"
          className="rounded-2xl border border-[#0F2942]/10 bg-white/80 px-5 py-10 text-center"
        >
          <ClipboardList className="mx-auto h-9 w-9 text-[#46607A]/60" aria-hidden="true" />
          <p className="mt-3 text-sm font-black text-[#0F2942]">
            {posts.length === 0
              ? isEn
                ? 'No assignments or announcements published today yet'
                : 'لا توجد إعلانات أو أسايمنت منشورة حالياً'
              : isEn
                ? 'No posts in this category'
                : 'لا توجد منشورات ضمن هذا التصنيف حالياً'}
          </p>
          <p className="mt-1 text-xs font-medium text-[#46607A]">
            {isEn
              ? 'New announcements and assignments from your supervisors appear here automatically in real time.'
              : 'تظهر التكليفات والإعلانات الجديدة هنا تلقائياً ولحظياً فور نشرها من قِبل المشرفين.'}
          </p>
        </div>
      ) : (
        <div
          data-testid="board-cards-grid"
          className="grid w-full min-w-0 grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredPosts.map((post) => {
            const countdown = computeDeadlineCountdown(post.dueDate, nowMs);
            const statusMeta = countdown.hasDeadline
              ? getDeadlineStatusMeta(countdown.status, isEn)
              : null;
            const isCopied = copiedId === post.id;

            return (
              <article
                key={post.id}
                data-testid={`board-card-${post.id}`}
                className={`flex h-full min-w-0 flex-col justify-between rounded-2xl border p-4 shadow-xs transition-all sm:p-5 ${
                  post.isPinned
                    ? 'border-[#142D8C]/35 bg-white shadow-sm'
                    : 'border-[#0F2942]/12 bg-white/90 hover:border-[#00A884]/50'
                }`}
              >
                <div className="space-y-3">
                  {/* Top Metadata Row: Category Badge + Pin + Deadline Status */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-extrabold ${getCategoryBadgeClasses(
                        post.category,
                      )}`}
                    >
                      <CategoryStyleIcon category={post.category} />
                      <span>{getCategoryLabel(post.category, lang)}</span>
                    </span>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {post.isPinned && (
                        <span className="inline-flex items-center gap-1 rounded-lg border border-[#142D8C]/25 bg-[#142D8C]/8 px-2 py-0.5 text-[11px] font-extrabold text-[#142D8C]">
                          <Pin className="h-3 w-3" aria-hidden="true" />
                          <span>{isEn ? 'Pinned' : 'مثبّت'}</span>
                        </span>
                      )}
                      {statusMeta && (
                        <span
                          data-testid={`card-status-${post.id}`}
                          className={`inline-flex items-center rounded-lg border px-2 py-0.5 text-[11px] font-extrabold ${statusMeta.classes}`}
                        >
                          {statusMeta.label}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Subject Name */}
                  <p className="text-xs font-extrabold text-[#007A65]">
                    {post.subjectName}
                  </p>

                  {/* Title & Details */}
                  <div>
                    <h3 className="text-base font-black leading-snug text-[#0F2942] break-words sm:text-lg">
                      {post.title}
                    </h3>
                    <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#334E68] break-words">
                      {post.details}
                    </p>
                  </div>

                  {/* Live Countdown Timer (when dueDate exists) */}
                  {countdown.hasDeadline && (
                    <div
                      data-testid={`card-countdown-${post.id}`}
                      className="rounded-xl border border-[#0F2942]/10 bg-[#0F2942]/6 p-3"
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[#46607A]">
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarClock className="h-3.5 w-3.5 text-[#142D8C]" aria-hidden="true" />
                          <span>{isEn ? 'Submission Countdown' : 'الوقت المتبقي للتسليم'}</span>
                        </span>
                        <span className="text-[11px] font-semibold text-[#334E68]">
                          {formatDueDateDisplay(post.dueDate, lang)}
                        </span>
                      </div>

                      <div
                        dir="ltr"
                        className="mt-2 grid grid-cols-3 gap-2 text-center font-mono tabular-nums"
                      >
                        <div className="rounded-lg border border-[#0F2942]/8 bg-white px-2 py-1.5">
                          <div className="text-base font-black text-[#0F2942]">
                            {pad2(countdown.days)}
                          </div>
                          <div className="font-sans text-[10px] font-bold text-[#46607A]">
                            {isEn ? 'Days' : 'أيام'}
                          </div>
                        </div>
                        <div className="rounded-lg border border-[#0F2942]/8 bg-white px-2 py-1.5">
                          <div className="text-base font-black text-[#142D8C]">
                            {pad2(countdown.hours)}
                          </div>
                          <div className="font-sans text-[10px] font-bold text-[#46607A]">
                            {isEn ? 'Hours' : 'ساعات'}
                          </div>
                        </div>
                        <div className="rounded-lg border border-[#0F2942]/8 bg-white px-2 py-1.5">
                          <div className="text-base font-black text-[#007A65]">
                            {pad2(countdown.minutes)}
                          </div>
                          <div className="font-sans text-[10px] font-bold text-[#46607A]">
                            {isEn ? 'Minutes' : 'دقائق'}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Actions & Author Footer */}
                <div className="mt-4 space-y-3 border-t border-[#0F2942]/10 pt-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      data-testid={`copy-details-btn-${post.id}`}
                      onClick={() => void handleCopyDetails(post)}
                      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border px-3 py-2 text-xs font-extrabold transition-colors ${
                        isCopied
                          ? 'border-[#00A884]/40 bg-[#00A884]/12 text-[#007A65]'
                          : 'border-[#0F2942]/15 bg-white text-[#0F2942] hover:border-[#142D8C] hover:text-[#142D8C]'
                      }`}
                    >
                      {isCopied ? (
                        <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span>
                        {isCopied
                          ? isEn
                            ? 'Copied'
                            : 'تم النسخ'
                          : isEn
                            ? 'Copy Details'
                            : 'نسخ التفاصيل'}
                      </span>
                    </button>

                    {post.attachmentUrl && (
                      <a
                        href={post.attachmentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid={`attachment-link-${post.id}`}
                        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#142D8C] px-3 py-2 text-xs font-extrabold text-white shadow-xs transition-colors hover:bg-[#0F2370]"
                      >
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{isEn ? 'Open Attachment' : 'فتح المرفق'}</span>
                      </a>
                    )}
                  </div>

                  {/* Author & Publish Timestamp Footer */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-[#46607A]">
                    <span className="truncate">
                      {post.authorName}
                      {post.authorDepartment ? ` · ${post.authorDepartment}` : ''}
                    </span>
                    <span className="shrink-0">
                      {formatPublishedAtDisplay(post.createdAtMs, lang)}
                    </span>
                  </div>

                  {/* Supervisor Inline Card Controls (Visible only in Admin Mode) */}
                  {activeAdmin && (
                    <div
                      data-testid={`card-admin-controls-${post.id}`}
                      className="flex flex-wrap items-center justify-end gap-1.5 border-t border-[#0F2942]/10 pt-2.5"
                    >
                      <button
                        type="button"
                        onClick={() => void handleInlineTogglePin(post)}
                        aria-label={
                          post.isPinned
                            ? `إلغاء تثبيت ${post.title}`
                            : `تثبيت ${post.title}`
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-[#0F2942]/12 bg-white px-2.5 py-1 text-[11px] font-bold text-[#334E68] hover:border-[#142D8C] hover:text-[#142D8C]"
                      >
                        {post.isPinned ? (
                          <PinOff className="h-3 w-3" aria-hidden="true" />
                        ) : (
                          <Pin className="h-3 w-3" aria-hidden="true" />
                        )}
                        <span>{post.isPinned ? (isEn ? 'Unpin' : 'إلغاء التثبيت') : isEn ? 'Pin' : 'تثبيت'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setEditingPost(post);
                          setPortalOpen(true);
                        }}
                        aria-label={`تعديل ${post.title}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#00A884]/35 bg-[#00A884]/10 px-2.5 py-1 text-[11px] font-bold text-[#007A65] hover:bg-[#00A884]/20"
                      >
                        <Edit3 className="h-3 w-3" aria-hidden="true" />
                        <span>{isEn ? 'Edit' : 'تعديل'}</span>
                      </button>

                      {inlineDeleteId === post.id ? (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => void handleInlineDelete(post.id)}
                            className="rounded-lg bg-red-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-red-700"
                          >
                            {isEn ? 'Confirm' : 'تأكيد'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setInlineDeleteId(null)}
                            className="rounded-lg border border-[#0F2942]/15 px-2 py-1 text-[11px] font-bold text-[#46607A]"
                          >
                            {isEn ? 'Cancel' : 'إلغاء'}
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setInlineDeleteId(post.id)}
                          aria-label={`حذف ${post.title}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-[11px] font-bold text-red-700 hover:bg-red-100"
                        >
                          <Trash2 className="h-3 w-3" aria-hidden="true" />
                          <span>{isEn ? 'Delete' : 'حذف'}</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Supervisors Portal & Control Panel Modal */}
      <AdminPortalModal
        isOpen={portalOpen}
        onClose={() => setPortalOpen(false)}
        lang={lang}
        activeAdmin={activeAdmin}
        onLoginSuccess={handleLoginSuccess}
        onLogout={handleLogout}
        posts={posts}
        cloudAdmins={cloudAdmins}
        editingPost={editingPost}
        onClearEditingPost={() => setEditingPost(null)}
        onSelectPostToEdit={(post) => setEditingPost(post)}
      />
    </section>
  );
}
