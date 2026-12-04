import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertTriangle,
  Check,
  ClipboardList,
  Edit3,
  Eye,
  EyeOff,
  KeyRound,
  Link2,
  LogOut,
  Megaphone,
  Pin,
  PinOff,
  Plus,
  ShieldCheck,
  Trash2,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { db } from '../firebase';
import type { Language } from '../i18n/translations';
import { soundEngine } from '../utils/sound';
import {
  authenticateAdminByCode,
  formatDueDateDisplay,
  formatPublishedAtDisplay,
  getCategoryLabel,
  mergeAdminsWithCore,
  parseDateTimeInputToIso,
  toDateTimeLocalValue,
  validateAssignmentInput,
  validateNewAdminInput,
  type AdminAccount,
  type AssignmentPost,
  type BoardCategory,
} from '../utils/assignmentsBoard';

interface AdminPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  activeAdmin: AdminAccount | null;
  onLoginSuccess: (admin: AdminAccount) => void;
  onLogout: () => void;
  posts: readonly AssignmentPost[];
  cloudAdmins: readonly AdminAccount[];
  editingPost: AssignmentPost | null;
  onClearEditingPost: () => void;
  onSelectPostToEdit: (post: AssignmentPost) => void;
}

type AdminTab = 'posts' | 'admins';

export function AdminPortalModal({
  isOpen,
  onClose,
  lang,
  activeAdmin,
  onLoginSuccess,
  onLogout,
  posts,
  cloudAdmins,
  editingPost,
  onClearEditingPost,
  onSelectPostToEdit,
}: AdminPortalModalProps) {
  const isEn = lang === 'en';

  // Login state
  const [accessCodeInput, setAccessCodeInput] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  // Dashboard tabs
  const [activeTab, setActiveTab] = useState<AdminTab>('posts');

  // Post form state
  const [category, setCategory] = useState<BoardCategory>('assignment');
  const [subjectName, setSubjectName] = useState('');
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [dueDateInput, setDueDateInput] = useState('');
  const [attachmentUrlInput, setAttachmentUrlInput] = useState('');
  const [isPinned, setIsPinned] = useState(false);
  const [postError, setPostError] = useState<string | null>(null);
  const [postSuccess, setPostSuccess] = useState<string | null>(null);
  const [isSavingPost, setIsSavingPost] = useState(false);
  const [confirmDeletePostId, setConfirmDeletePostId] = useState<string | null>(null);

  // New admin form state
  const [newAdminName, setNewAdminName] = useState('');
  const [newAdminDept, setNewAdminDept] = useState('');
  const [newAdminCode, setNewAdminCode] = useState('');
  const [adminError, setAdminError] = useState<string | null>(null);
  const [adminSuccess, setAdminSuccess] = useState<string | null>(null);
  const [isSavingAdmin, setIsSavingAdmin] = useState(false);
  const [confirmDeleteAdminId, setConfirmDeleteAdminId] = useState<string | null>(null);
  const [revealedAdminCodes, setRevealedAdminCodes] = useState<Record<string, boolean>>({});

  // Sync editingPost into form fields
  useEffect(() => {
    if (editingPost) {
      setActiveTab('posts');
      setCategory(editingPost.category);
      setSubjectName(editingPost.subjectName);
      setTitle(editingPost.title);
      setDetails(editingPost.details);
      setDueDateInput(toDateTimeLocalValue(editingPost.dueDate));
      setAttachmentUrlInput(editingPost.attachmentUrl ?? '');
      setIsPinned(editingPost.isPinned);
      setPostError(null);
      setPostSuccess(null);
    }
  }, [editingPost]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const resetPostForm = () => {
    setCategory('assignment');
    setSubjectName('');
    setTitle('');
    setDetails('');
    setDueDateInput('');
    setAttachmentUrlInput('');
    setIsPinned(false);
    setPostError(null);
    onClearEditingPost();
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    const trimmed = accessCodeInput.trim();
    if (!trimmed) {
      setLoginError(
        isEn
          ? 'Please enter the supervisor quick access code.'
          : 'يرجى إدخال رمز الدخول السريع للمشرف.',
      );
      return;
    }

    setIsAuthenticating(true);
    try {
      // Check against core admins + live cloudAdmins snapshot first
      let matched = authenticateAdminByCode(trimmed, cloudAdmins);

      // If not found in local snapshot, verify freshly against Firestore `admins` collection
      if (!matched) {
        try {
          const snap = await getDocs(collection(db, 'admins'));
          const freshCloud: AdminAccount[] = snap.docs.map((d) => {
            const data = d.data() as Record<string, unknown>;
            return {
              id: d.id,
              fullName: typeof data.fullName === 'string' ? data.fullName : '',
              department: typeof data.department === 'string' ? data.department : '',
              accessCode: typeof data.accessCode === 'string' ? data.accessCode : '',
              isCore: false,
            };
          });
          matched = authenticateAdminByCode(trimmed, freshCloud);
        } catch {
          // If Firestore admins read is blocked/offline, core admins still worked above
        }
      }

      if (!matched) {
        setLoginError(
          isEn
            ? 'Invalid supervisor access code. Please check and try again.'
            : 'رمز الدخول السريع غير صحيح. يرجى التحقق والمحاولة مرة أخرى.',
        );
        return;
      }

      soundEngine.playClick();
      setAccessCodeInput('');
      setLoginError(null);
      setActiveTab('posts');
      onLoginSuccess(matched);
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handlePostSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeAdmin) return;
    setPostError(null);
    setPostSuccess(null);

    const validated = validateAssignmentInput({
      category,
      subjectName,
      title,
      details,
      dueDateInput,
      attachmentUrlInput,
      isPinned,
    });

    if (!validated.ok) {
      setPostError(isEn ? validated.errorEn : validated.errorAr);
      return;
    }

    setIsSavingPost(true);
    try {
      if (editingPost) {
        await updateDoc(doc(db, 'assignments', editingPost.id), {
          category: validated.data.category,
          subjectName: validated.data.subjectName,
          title: validated.data.title,
          details: validated.data.details,
          dueDate: validated.data.dueDate,
          attachmentUrl: validated.data.attachmentUrl,
          isPinned: validated.data.isPinned,
          updatedAt: serverTimestamp(),
        });
        soundEngine.playClick();
        resetPostForm();
        setPostSuccess(
          isEn ? 'Post updated successfully.' : 'تم تحديث المنشور وحفظ التعديلات بنجاح.',
        );
      } else {
        await addDoc(collection(db, 'assignments'), {
          category: validated.data.category,
          subjectName: validated.data.subjectName,
          title: validated.data.title,
          details: validated.data.details,
          dueDate: validated.data.dueDate,
          attachmentUrl: validated.data.attachmentUrl,
          isPinned: validated.data.isPinned,
          authorName: activeAdmin.fullName,
          authorDepartment: activeAdmin.department,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        soundEngine.playClick();
        resetPostForm();
        setPostSuccess(
          isEn ? 'Published to the board!' : 'تم نشر البطاقة في البورد بنجاح!',
        );
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setPostError(
        isEn
          ? `Could not save to Firestore: ${msg}`
          : `تعذّر الحفظ في قاعدة البيانات السحابية: ${msg}`,
      );
    } finally {
      setIsSavingPost(false);
    }
  };

  const handleTogglePin = async (post: AssignmentPost) => {
    try {
      await updateDoc(doc(db, 'assignments', post.id), {
        isPinned: !post.isPinned,
        updatedAt: serverTimestamp(),
      });
      soundEngine.playClick();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setPostError(
        isEn ? `Failed to update pin: ${msg}` : `تعذّر تغيير حالة التثبيت: ${msg}`,
      );
    }
  };

  const handleDeletePost = async (postId: string) => {
    try {
      await deleteDoc(doc(db, 'assignments', postId));
      soundEngine.playClick();
      setConfirmDeletePostId(null);
      if (editingPost?.id === postId) {
        resetPostForm();
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setPostError(
        isEn ? `Failed to delete post: ${msg}` : `تعذّر حذف المنشور: ${msg}`,
      );
    }
  };

  const handleAddAdminSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeAdmin) return;
    setAdminError(null);
    setAdminSuccess(null);

    const validated = validateNewAdminInput(
      {
        fullName: newAdminName,
        department: newAdminDept,
        accessCode: newAdminCode,
      },
      cloudAdmins,
    );

    if (!validated.ok) {
      setAdminError(isEn ? validated.errorEn : validated.errorAr);
      return;
    }

    setIsSavingAdmin(true);
    try {
      await addDoc(collection(db, 'admins'), {
        fullName: validated.data.fullName,
        department: validated.data.department,
        accessCode: validated.data.accessCode,
        createdBy: activeAdmin.fullName,
        createdAt: serverTimestamp(),
      });
      soundEngine.playClick();
      setNewAdminName('');
      setNewAdminDept('');
      setNewAdminCode('');
      setAdminSuccess(
        isEn
          ? 'Supervisor added and activated immediately.'
          : 'تمت إضافة المشرف وحفظه في السحابة ويمكنه الدخول والنشر فوراً.',
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setAdminError(
        isEn
          ? `Could not add supervisor: ${msg}`
          : `تعذّر إضافة المشرف في Firestore: ${msg}`,
      );
    } finally {
      setIsSavingAdmin(false);
    }
  };

  const handleDeleteAdmin = async (adminId: string) => {
    try {
      await deleteDoc(doc(db, 'admins', adminId));
      soundEngine.playClick();
      setConfirmDeleteAdminId(null);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setAdminError(
        isEn ? `Could not remove supervisor: ${msg}` : `تعذّر حذف المشرف: ${msg}`,
      );
    }
  };

  const allAdmins = mergeAdminsWithCore(cloudAdmins);
  const duePreviewIso = parseDateTimeInputToIso(dueDateInput);

  const modalContent = (
    <div
      className="fixed inset-0 z-[9000] flex items-center justify-center bg-[#071426]/75 p-3 sm:p-6"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-portal-dialog-title"
        data-testid="admin-portal-dialog"
        dir={isEn ? 'ltr' : 'rtl'}
        className="artdom-card relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl shadow-2xl"
      >
        {/* Top Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0F2942]/12 bg-white/95 px-4 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="artdom-cobalt-emblem flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-white">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2
                id="admin-portal-dialog-title"
                className="text-base font-black text-[#0F2942] sm:text-lg"
              >
                {activeAdmin
                  ? isEn
                    ? 'Supervisors Control Panel — ARTDOM Creators Platform'
                    : 'لوحة تحكم المشرفين — منصة المبدعين ARTDOM'
                  : isEn
                    ? 'Supervisors Portal'
                    : 'بوابة المشرفين'}
              </h2>
              {activeAdmin ? (
                <p className="text-xs font-bold text-[#007A65]" data-testid="active-admin-identity">
                  {activeAdmin.fullName} · {activeAdmin.department}
                </p>
              ) : (
                <p className="text-xs font-medium text-[#46607A]">
                  {isEn
                    ? 'Enter your supervisor quick access code to publish and manage daily posts'
                    : 'سجّل الدخول برمز الدخول السريع لنشر وإدارة الإعلانات والأسايمنت'}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {activeAdmin && (
              <button
                type="button"
                data-testid="admin-logout-btn"
                onClick={() => {
                  soundEngine.playClick();
                  resetPostForm();
                  setActiveTab('posts');
                  setAdminError(null);
                  setAdminSuccess(null);
                  setConfirmDeleteAdminId(null);
                  onLogout();
                }}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-extrabold text-red-700 transition-colors hover:bg-red-100"
              >
                <LogOut className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{isEn ? 'Log out' : 'تسجيل الخروج'}</span>
              </button>
            )}
            <button
              type="button"
              data-testid="admin-modal-close-btn"
              onClick={onClose}
              aria-label={isEn ? 'Close Supervisors Portal' : 'إغلاق بوابة المشرفين'}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#0F2942]/12 bg-white text-[#46607A] transition-colors hover:bg-[#0F2942]/6 hover:text-[#0F2942]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {!activeAdmin ? (
            /* ==================== LOGIN VIEW ==================== */
            <form onSubmit={handleLoginSubmit} className="mx-auto max-w-md space-y-5 py-4">
              <div className="rounded-2xl border border-[#0F2942]/10 bg-white/90 p-5 shadow-xs space-y-4">
                <div className="flex items-center gap-2.5 text-[#142D8C]">
                  <KeyRound className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <h3 className="text-base font-black text-[#0F2942]">
                    {isEn ? 'Supervisor Verification' : 'التحقق من هوية المشرف'}
                  </h3>
                </div>

                <div>
                  <label
                    htmlFor="supervisor-access-code-input"
                    className="mb-1.5 block text-xs font-extrabold text-[#334E68]"
                  >
                    {isEn ? 'Supervisor Quick Access Code' : 'رمز الدخول السريع للمشرف'}
                  </label>
                  <div dir="ltr" className="relative flex items-center">
                    <input
                      id="supervisor-access-code-input"
                      data-testid="admin-code-input"
                      type={showCode ? 'text' : 'password'}
                      value={accessCodeInput}
                      onChange={(e) => {
                        setAccessCodeInput(e.target.value);
                        if (loginError) setLoginError(null);
                      }}
                      placeholder="ARTDOM-••••-2026"
                      autoComplete="off"
                      className="w-full rounded-xl border border-[#0F2942]/15 bg-white py-2.5 pl-3.5 pr-10 font-mono text-sm font-bold text-[#0F2942] outline-none transition-colors focus:border-[#142D8C]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCode((prev) => !prev)}
                      aria-label={showCode ? 'إخفاء الرمز' : 'إظهار الرمز'}
                      className="absolute right-2.5 rounded-lg p-1 text-[#46607A] hover:text-[#0F2942]"
                    >
                      {showCode ? (
                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                {loginError && (
                  <div
                    role="alert"
                    data-testid="admin-login-error"
                    className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-bold text-red-700"
                  >
                    {loginError}
                  </div>
                )}

                <button
                  type="submit"
                  data-testid="admin-login-submit-btn"
                  disabled={isAuthenticating}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#142D8C] px-5 py-3 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#0F2370] disabled:opacity-60"
                >
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {isAuthenticating
                      ? isEn
                        ? 'Verifying...'
                        : 'جارٍ التحقق...'
                      : isEn
                        ? 'Enter Control Panel'
                        : 'دخول إلى لوحة التحكم'}
                  </span>
                </button>
              </div>
            </form>
          ) : (
            /* ==================== DASHBOARD VIEW ==================== */
            <div className="space-y-6">
              {/* Navigation Tabs */}
              <div
                role="tablist"
                aria-label={isEn ? 'Supervisor Dashboard Tabs' : 'تبويبات لوحة تحكم المشرف'}
                className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#0F2942]/10 bg-white/80 p-1.5"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'posts'}
                  data-testid="admin-tab-posts"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveTab('posts');
                  }}
                  className={`inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-extrabold transition-colors sm:text-sm ${
                    activeTab === 'posts'
                      ? 'bg-[#142D8C] text-white shadow-xs'
                      : 'text-[#334E68] hover:bg-[#0F2942]/6 hover:text-[#0F2942]'
                  }`}
                >
                  <ClipboardList className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{isEn ? 'Manage Posts' : 'إدارة المنشورات'}</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'admins'}
                  data-testid="admin-tab-admins"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveTab('admins');
                  }}
                  className={`inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-extrabold transition-colors sm:text-sm ${
                    activeTab === 'admins'
                      ? 'bg-[#142D8C] text-white shadow-xs'
                      : 'text-[#334E68] hover:bg-[#0F2942]/6 hover:text-[#0F2942]'
                  }`}
                >
                  <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{isEn ? 'Manage Supervisors' : 'إدارة المشرفين'}</span>
                </button>
              </div>

              {activeTab === 'posts' ? (
                <div className="space-y-6">
                  {/* Add / Edit Post Form */}
                  <form
                    onSubmit={handlePostSubmit}
                    data-testid="admin-post-form"
                    className="space-y-4 rounded-2xl border border-[#0F2942]/12 bg-white/95 p-4 shadow-xs sm:p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0F2942]/10 pb-3">
                      <h3 className="text-base font-black text-[#0F2942]">
                        {editingPost
                          ? isEn
                            ? 'Edit Published Card'
                            : 'تعديل بطاقة منشورة'
                          : isEn
                            ? 'Add New Post to Board'
                            : 'إضافة منشور جديد للبورد'}
                      </h3>
                      {editingPost && (
                        <button
                          type="button"
                          onClick={resetPostForm}
                          className="rounded-lg border border-[#0F2942]/15 px-3 py-1 text-xs font-bold text-[#46607A] hover:bg-[#0F2942]/6"
                        >
                          {isEn ? 'Cancel Edit' : 'إلغاء التعديل'}
                        </button>
                      )}
                    </div>

                    {/* Category Selector */}
                    <div>
                      <span className="mb-1.5 block text-xs font-extrabold text-[#334E68]">
                        {isEn ? 'Category' : 'التصنيف'}
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {(
                          [
                            { id: 'assignment', labelAr: 'أسايمنت', labelEn: 'Assignment', icon: ClipboardList },
                            { id: 'announcement', labelAr: 'إعلان هام', labelEn: 'Announcement', icon: Megaphone },
                            { id: 'alert', labelAr: 'تنبيه', labelEn: 'Alert', icon: AlertTriangle },
                          ] as const
                        ).map((cat) => {
                          const Icon = cat.icon;
                          const selected = category === cat.id;
                          return (
                            <button
                              key={cat.id}
                              type="button"
                              data-testid={`post-category-${cat.id}`}
                              onClick={() => setCategory(cat.id)}
                              aria-pressed={selected}
                              className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-extrabold transition-all sm:text-sm ${
                                selected
                                  ? 'border-[#142D8C] bg-[#142D8C] text-white shadow-xs'
                                  : 'border-[#0F2942]/15 bg-white text-[#334E68] hover:border-[#00A884]'
                              }`}
                            >
                              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                              <span className="whitespace-nowrap">
                                {isEn ? cat.labelEn : cat.labelAr}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="post-subject-input"
                          className="mb-1.5 block text-xs font-extrabold text-[#334E68]"
                        >
                          {isEn ? 'Subject Name' : 'اسم المادة'}
                        </label>
                        <input
                          id="post-subject-input"
                          data-testid="post-subject-input"
                          type="text"
                          value={subjectName}
                          onChange={(e) => setSubjectName(e.target.value)}
                          placeholder={
                            isEn
                              ? 'e.g., Cybersecurity Fundamentals'
                              : 'مثال: الصحة والسلامة المهنية'
                          }
                          className="w-full rounded-xl border border-[#0F2942]/15 bg-white px-3.5 py-2.5 text-sm font-medium text-[#0F2942] outline-none focus:border-[#142D8C]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="post-title-input"
                          className="mb-1.5 block text-xs font-extrabold text-[#334E68]"
                        >
                          {isEn ? 'Title' : 'العنوان'}
                        </label>
                        <input
                          id="post-title-input"
                          data-testid="post-title-input"
                          type="text"
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          placeholder={
                            isEn
                              ? 'e.g., Week 5 Practical Assignment'
                              : 'مثال: تسليم التكليف العملي الخامس'
                          }
                          className="w-full rounded-xl border border-[#0F2942]/15 bg-white px-3.5 py-2.5 text-sm font-medium text-[#0F2942] outline-none focus:border-[#142D8C]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="post-details-input"
                        className="mb-1.5 block text-xs font-extrabold text-[#334E68]"
                      >
                        {isEn ? 'Full Details' : 'التفاصيل الكاملة'}
                      </label>
                      <textarea
                        id="post-details-input"
                        data-testid="post-details-input"
                        rows={3}
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        placeholder={
                          isEn
                            ? 'Write instructions, submission requirements, or announcement details...'
                            : 'اكتب التعليمات الكاملة وملاحظات التسليم أو نص الإعلان...'
                        }
                        className="w-full rounded-xl border border-[#0F2942]/15 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#0F2942] outline-none focus:border-[#142D8C]"
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <div className="mb-1.5 flex items-center justify-between gap-2">
                          <label
                            htmlFor="post-duedate-input"
                            className="block text-xs font-extrabold text-[#334E68]"
                          >
                            {isEn ? 'Due Date & Time (Optional)' : 'تاريخ ووقت التسليم (اختياري)'}
                          </label>
                          {dueDateInput && (
                            <button
                              type="button"
                              onClick={() => setDueDateInput('')}
                              className="text-[11px] font-bold text-[#142D8C] hover:underline"
                            >
                              {isEn ? 'Clear' : 'مسح الموعد'}
                            </button>
                          )}
                        </div>
                        <input
                          id="post-duedate-input"
                          data-testid="post-duedate-input"
                          type="datetime-local"
                          value={dueDateInput}
                          onChange={(e) => setDueDateInput(e.target.value)}
                          dir="ltr"
                          className="w-full rounded-xl border border-[#0F2942]/15 bg-white px-3.5 py-2 text-sm font-mono text-[#0F2942] outline-none focus:border-[#142D8C]"
                        />
                        {duePreviewIso && (
                          <p className="mt-1 text-[11px] font-semibold text-[#007A65]">
                            {formatDueDateDisplay(duePreviewIso, lang)}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="post-attachment-input"
                          className="mb-1.5 block text-xs font-extrabold text-[#334E68]"
                        >
                          {isEn ? 'Attachment Link (Optional)' : 'رابط مرفق (اختياري)'}
                        </label>
                        <div dir="ltr" className="relative flex items-center">
                          <Link2
                            className="pointer-events-none absolute left-3 h-4 w-4 text-[#46607A]"
                            aria-hidden="true"
                          />
                          <input
                            id="post-attachment-input"
                            data-testid="post-attachment-input"
                            type="url"
                            value={attachmentUrlInput}
                            onChange={(e) => setAttachmentUrlInput(e.target.value)}
                            placeholder="https://drive.google.com/..."
                            className="w-full rounded-xl border border-[#0F2942]/15 bg-white py-2 pl-9 pr-3.5 text-sm text-[#0F2942] outline-none focus:border-[#142D8C]"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <label className="inline-flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#0F2942]/12 bg-[#0F2942]/6 px-3.5 py-2 text-xs font-extrabold text-[#0F2942]">
                        <input
                          type="checkbox"
                          data-testid="post-pin-checkbox"
                          checked={isPinned}
                          onChange={(e) => setIsPinned(e.target.checked)}
                          className="h-4 w-4 accent-[#142D8C]"
                        />
                        <Pin className="h-3.5 w-3.5 text-[#142D8C]" aria-hidden="true" />
                        <span>{isEn ? 'Pin to top' : 'تثبيت في الأعلى (Pin)'}</span>
                      </label>

                      <button
                        type="submit"
                        data-testid="post-submit-btn"
                        disabled={isSavingPost}
                        className="inline-flex items-center gap-2 whitespace-nowrap rounded-2xl bg-[#00A884] px-5 py-2.5 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#008F72] disabled:opacity-60"
                      >
                        {editingPost ? (
                          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                        )}
                        <span>
                          {isSavingPost
                            ? isEn
                              ? 'Saving...'
                              : 'جارٍ الحفظ...'
                            : editingPost
                              ? isEn
                                ? 'Save Changes'
                                : 'حفظ التعديلات'
                              : isEn
                                ? 'Publish Post'
                                : 'نشر على البورد'}
                        </span>
                      </button>
                    </div>

                    {postError && (
                      <div
                        role="alert"
                        className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-bold text-red-700"
                      >
                        {postError}
                      </div>
                    )}
                    {postSuccess && (
                      <div
                        role="status"
                        className="rounded-xl border border-[#00A884]/35 bg-[#00A884]/12 px-3.5 py-2.5 text-xs font-bold text-[#007A65]"
                      >
                        {postSuccess}
                      </div>
                    )}
                  </form>

                  {/* Published Posts Management List */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-black text-[#0F2942]">
                      {isEn
                        ? `Published Posts (${posts.length})`
                        : `المنشورات الحالية (${posts.length})`}
                    </h3>
                    {posts.length === 0 ? (
                      <p className="rounded-2xl border border-[#0F2942]/10 bg-white/80 p-5 text-center text-xs font-semibold text-[#46607A]">
                        {isEn
                          ? 'No posts published yet. Use the form above to add the first post.'
                          : 'لا توجد منشورات حالياً. استخدم النموذج أعلاه لإضافة أول أسايمنت أو إعلان.'}
                      </p>
                    ) : (
                      <div className="space-y-2.5">
                        {posts.map((post) => (
                          <div
                            key={post.id}
                            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#0F2942]/12 bg-white/90 p-3.5 shadow-xs"
                          >
                            <div className="min-w-0 flex-1 space-y-1">
                              <div className="flex flex-wrap items-center gap-2 text-xs">
                                <span className="font-extrabold text-[#142D8C]">
                                  {getCategoryLabel(post.category, lang)}
                                </span>
                                <span aria-hidden="true" className="text-[#46607A]">
                                  ·
                                </span>
                                <span className="font-bold text-[#007A65]">{post.subjectName}</span>
                                {post.isPinned && (
                                  <>
                                    <span aria-hidden="true" className="text-[#46607A]">
                                      ·
                                    </span>
                                    <span className="inline-flex items-center gap-1 font-extrabold text-[#142D8C]">
                                      <Pin className="h-3 w-3" aria-hidden="true" />
                                      {isEn ? 'Pinned' : 'مثبّت'}
                                    </span>
                                  </>
                                )}
                              </div>
                              <p className="text-sm font-black text-[#0F2942] break-words">
                                {post.title}
                              </p>
                              <p className="text-[11px] font-medium text-[#46607A]">
                                {post.authorName} · {formatPublishedAtDisplay(post.createdAtMs, lang)}
                              </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => void handleTogglePin(post)}
                                aria-label={
                                  post.isPinned
                                    ? `إلغاء تثبيت ${post.title}`
                                    : `تثبيت ${post.title}`
                                }
                                className="inline-flex items-center gap-1 rounded-xl border border-[#0F2942]/12 bg-white px-2.5 py-1.5 text-xs font-bold text-[#334E68] hover:border-[#142D8C] hover:text-[#142D8C]"
                              >
                                {post.isPinned ? (
                                  <PinOff className="h-3.5 w-3.5" aria-hidden="true" />
                                ) : (
                                  <Pin className="h-3.5 w-3.5" aria-hidden="true" />
                                )}
                                <span>{post.isPinned ? (isEn ? 'Unpin' : 'إلغاء التثبيت') : isEn ? 'Pin' : 'تثبيت'}</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => onSelectPostToEdit(post)}
                                aria-label={`تعديل ${post.title}`}
                                className="inline-flex items-center gap-1 rounded-xl border border-[#00A884]/35 bg-[#00A884]/10 px-2.5 py-1.5 text-xs font-bold text-[#007A65] hover:bg-[#00A884]/20"
                              >
                                <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{isEn ? 'Edit' : 'تعديل'}</span>
                              </button>

                              {confirmDeletePostId === post.id ? (
                                <div className="flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => void handleDeletePost(post.id)}
                                    className="rounded-xl bg-red-600 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-red-700"
                                  >
                                    {isEn ? 'Confirm' : 'تأكيد'}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeletePostId(null)}
                                    className="rounded-xl border border-[#0F2942]/12 px-2 py-1.5 text-xs font-bold text-[#46607A]"
                                  >
                                    {isEn ? 'Cancel' : 'إلغاء'}
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeletePostId(post.id)}
                                  aria-label={`حذف ${post.title}`}
                                  className="inline-flex items-center gap-1 rounded-xl border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100"
                                >
                                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>{isEn ? 'Delete' : 'حذف'}</span>
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                /* ==================== MANAGE ADMINS TAB ==================== */
                <div className="space-y-6">
                  <form
                    onSubmit={handleAddAdminSubmit}
                    data-testid="admin-add-supervisor-form"
                    className="space-y-4 rounded-2xl border border-[#0F2942]/12 bg-white/95 p-4 shadow-xs sm:p-5"
                  >
                    <div className="flex items-center gap-2 border-b border-[#0F2942]/10 pb-3">
                      <UserPlus className="h-4 w-4 text-[#142D8C]" aria-hidden="true" />
                      <h3 className="text-base font-black text-[#0F2942]">
                        {isEn ? 'Add New Cloud Supervisor' : 'إضافة مشرف جديد (سحابياً)'}
                      </h3>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                      <div>
                        <label
                          htmlFor="new-admin-fullname"
                          className="mb-1.5 block text-xs font-extrabold text-[#334E68]"
                        >
                          {isEn ? 'Full Name' : 'الاسم الكامل'}
                        </label>
                        <input
                          id="new-admin-fullname"
                          data-testid="new-admin-fullname-input"
                          type="text"
                          value={newAdminName}
                          onChange={(e) => setNewAdminName(e.target.value)}
                          placeholder={isEn ? 'Full name' : 'مثال: أحمد خالد العتيبي'}
                          className="w-full rounded-xl border border-[#0F2942]/15 bg-white px-3.5 py-2.5 text-sm font-medium text-[#0F2942] outline-none focus:border-[#142D8C]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="new-admin-dept"
                          className="mb-1.5 block text-xs font-extrabold text-[#334E68]"
                        >
                          {isEn ? 'Department' : 'القسم'}
                        </label>
                        <input
                          id="new-admin-dept"
                          data-testid="new-admin-dept-input"
                          type="text"
                          value={newAdminDept}
                          onChange={(e) => setNewAdminDept(e.target.value)}
                          placeholder={isEn ? 'Department' : 'مثال: قسم إدارة الأعمال'}
                          className="w-full rounded-xl border border-[#0F2942]/15 bg-white px-3.5 py-2.5 text-sm font-medium text-[#0F2942] outline-none focus:border-[#142D8C]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="new-admin-code"
                          className="mb-1.5 block text-xs font-extrabold text-[#334E68]"
                        >
                          {isEn ? 'Quick Access Code' : 'رمز الدخول الخاص به'}
                        </label>
                        <input
                          id="new-admin-code"
                          data-testid="new-admin-code-input"
                          type="text"
                          value={newAdminCode}
                          onChange={(e) => setNewAdminCode(e.target.value)}
                          placeholder="ARTDOM-NAME-2026"
                          dir="ltr"
                          className="w-full rounded-xl border border-[#0F2942]/15 bg-white px-3.5 py-2.5 font-mono text-sm font-bold text-[#0F2942] outline-none focus:border-[#142D8C]"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        data-testid="add-admin-submit-btn"
                        disabled={isSavingAdmin}
                        className="inline-flex items-center gap-2 whitespace-nowrap rounded-2xl bg-[#142D8C] px-5 py-2.5 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#0F2370] disabled:opacity-60"
                      >
                        <UserPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>
                          {isSavingAdmin
                            ? isEn
                              ? 'Saving...'
                              : 'جارٍ الحفظ...'
                            : isEn
                              ? 'Add Supervisor'
                              : 'حفظ وإضافة المشرف'}
                        </span>
                      </button>
                    </div>

                    {adminError && (
                      <div
                        role="alert"
                        className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-bold text-red-700"
                      >
                        {adminError}
                      </div>
                    )}
                    {adminSuccess && (
                      <div
                        role="status"
                        className="rounded-xl border border-[#00A884]/35 bg-[#00A884]/12 px-3.5 py-2.5 text-xs font-bold text-[#007A65]"
                      >
                        {adminSuccess}
                      </div>
                    )}
                  </form>

                  {/* Supervisors List */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-black text-[#0F2942]">
                      {isEn
                        ? `Authorized Supervisors (${allAdmins.length})`
                        : `المشرفون المعتمدون (${allAdmins.length})`}
                    </h3>
                    <div className="space-y-2.5">
                      {allAdmins.map((admin) => {
                        const revealed = Boolean(revealedAdminCodes[admin.id]);
                        return (
                          <div
                            key={admin.id}
                            data-testid={`admin-row-${admin.id}`}
                            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#0F2942]/12 bg-white/90 p-3.5 shadow-xs"
                          >
                            <div className="min-w-0 space-y-0.5">
                              <div className="flex flex-wrap items-center gap-2">
                                <p className="text-sm font-black text-[#0F2942]">{admin.fullName}</p>
                                <span
                                  className={`rounded-lg px-2 py-0.5 text-[11px] font-extrabold ${
                                    admin.isCore
                                      ? 'bg-[#142D8C]/10 text-[#142D8C]'
                                      : 'bg-[#00A884]/12 text-[#007A65]'
                                  }`}
                                >
                                  {admin.isCore
                                    ? isEn
                                      ? 'Core Supervisor'
                                      : 'مشرف أساسي'
                                    : isEn
                                      ? 'Cloud Supervisor'
                                      : 'مشرف مضاف سحابياً'}
                                </span>
                              </div>
                              <p className="text-xs font-semibold text-[#46607A]">
                                {admin.department}
                              </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  setRevealedAdminCodes((prev) => ({
                                    ...prev,
                                    [admin.id]: !prev[admin.id],
                                  }))
                                }
                                className="inline-flex items-center gap-1.5 rounded-xl border border-[#0F2942]/12 bg-[#0F2942]/6 px-2.5 py-1.5 font-mono text-xs font-bold text-[#334E68]"
                              >
                                {revealed ? (
                                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                                ) : (
                                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                                )}
                                <span dir="ltr">
                                  {revealed ? admin.accessCode : '••••••••••••'}
                                </span>
                              </button>

                              {!admin.isCore &&
                                (confirmDeleteAdminId === admin.id ? (
                                  <div className="flex items-center gap-1">
                                    <button
                                      type="button"
                                      onClick={() => void handleDeleteAdmin(admin.id)}
                                      className="rounded-xl bg-red-600 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-red-700"
                                    >
                                      {isEn ? 'Confirm' : 'تأكيد'}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteAdminId(null)}
                                      className="rounded-xl border border-[#0F2942]/12 px-2 py-1.5 text-xs font-bold text-[#46607A]"
                                    >
                                      {isEn ? 'Cancel' : 'إلغاء'}
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteAdminId(admin.id)}
                                    aria-label={`حذف المشرف ${admin.fullName}`}
                                    className="inline-flex items-center gap-1 rounded-xl border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span>{isEn ? 'Delete' : 'حذف'}</span>
                                  </button>
                                ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined'
    ? createPortal(modalContent, document.body)
    : modalContent;
}
