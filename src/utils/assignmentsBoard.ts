export type BoardCategory = 'assignment' | 'announcement' | 'alert';
export type BoardFilter = 'all' | BoardCategory;
export type DeadlineStatus = 'available' | 'closing_soon' | 'expired' | 'none';

export interface AssignmentPost {
  id: string;
  category: BoardCategory;
  subjectName: string;
  title: string;
  details: string;
  dueDate: string | null;
  attachmentUrl: string | null;
  isPinned: boolean;
  authorName: string;
  authorDepartment: string;
  createdAtMs: number;
  updatedAtMs?: number;
}

export interface AdminAccount {
  id: string;
  fullName: string;
  department: string;
  accessCode: string;
  isCore: boolean;
  createdAtMs?: number;
}

export interface CountdownState {
  hasDeadline: boolean;
  status: DeadlineStatus;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalRemainingMs: number;
}

export const DEFAULT_CORE_ADMINS: readonly AdminAccount[] = [
  {
    id: 'core-ali-mashmali',
    fullName: 'علي محمد المشملي',
    department: 'قسم التصميم الجرافيكي',
    accessCode: 'ARTDOM-ALI-2026',
    isCore: true,
  },
  {
    id: 'core-samaa-ahmed',
    fullName: 'سماء عبدالله قسم السيد أحمد',
    department: 'قسم الأمن السيبراني',
    accessCode: 'ARTDOM-SAMAA-2026',
    isCore: true,
  },
] as const;

const CLOSING_SOON_WINDOW_MS = 24 * 60 * 60 * 1000;

export function normalizeAccessCode(code: string): string {
  return code.trim().toUpperCase();
}

export function mergeAdminsWithCore(
  cloudAdmins: readonly AdminAccount[],
): AdminAccount[] {
  const seenCodes = new Set<string>(
    DEFAULT_CORE_ADMINS.map((admin) => normalizeAccessCode(admin.accessCode)),
  );
  const additional: AdminAccount[] = [];
  for (const admin of cloudAdmins) {
    const normalized = normalizeAccessCode(admin.accessCode);
    if (!normalized || seenCodes.has(normalized)) continue;
    seenCodes.add(normalized);
    additional.push({ ...admin, isCore: false });
  }
  return [...DEFAULT_CORE_ADMINS, ...additional];
}

export function authenticateAdminByCode(
  rawCode: string,
  cloudAdmins: readonly AdminAccount[] = [],
): AdminAccount | null {
  const normalized = normalizeAccessCode(rawCode);
  if (!normalized) return null;
  const allAdmins = mergeAdminsWithCore(cloudAdmins);
  return (
    allAdmins.find(
      (admin) => normalizeAccessCode(admin.accessCode) === normalized,
    ) ?? null
  );
}

export function toTimestampMs(value: unknown): number {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value;
  }
  if (value instanceof Date) {
    const ms = value.getTime();
    return Number.isFinite(ms) ? ms : 0;
  }
  if (typeof value === 'string') {
    const parsed = Date.parse(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  if (value && typeof value === 'object') {
    const maybeTs = value as {
      toMillis?: () => number;
      seconds?: number;
      nanoseconds?: number;
    };
    if (typeof maybeTs.toMillis === 'function') {
      const ms = maybeTs.toMillis();
      return Number.isFinite(ms) ? ms : 0;
    }
    if (typeof maybeTs.seconds === 'number') {
      const ns = typeof maybeTs.nanoseconds === 'number' ? maybeTs.nanoseconds : 0;
      return maybeTs.seconds * 1000 + Math.floor(ns / 1_000_000);
    }
  }
  return 0;
}

export function normalizeCategory(raw: unknown): BoardCategory {
  if (raw === 'assignment' || raw === 'announcement' || raw === 'alert') {
    return raw;
  }
  return 'announcement';
}

export function sortAssignments(
  posts: readonly AssignmentPost[],
): AssignmentPost[] {
  return [...posts].sort((a, b) => {
    if (a.isPinned !== b.isPinned) {
      return a.isPinned ? -1 : 1;
    }
    return b.createdAtMs - a.createdAtMs;
  });
}

export function filterAssignments(
  posts: readonly AssignmentPost[],
  filter: BoardFilter,
): AssignmentPost[] {
  const sorted = sortAssignments(posts);
  if (filter === 'all') return sorted;
  return sorted.filter((item) => item.category === filter);
}

export function computeDeadlineCountdown(
  dueDate: string | null | undefined,
  nowMs: number = Date.now(),
): CountdownState {
  if (!dueDate || !dueDate.trim()) {
    return {
      hasDeadline: false,
      status: 'none',
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalRemainingMs: 0,
    };
  }

  const dueMs = Date.parse(dueDate);
  if (!Number.isFinite(dueMs)) {
    return {
      hasDeadline: false,
      status: 'none',
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalRemainingMs: 0,
    };
  }

  const diff = dueMs - nowMs;
  if (diff <= 0) {
    return {
      hasDeadline: true,
      status: 'expired',
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalRemainingMs: 0,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    hasDeadline: true,
    status: diff <= CLOSING_SOON_WINDOW_MS ? 'closing_soon' : 'available',
    days,
    hours,
    minutes,
    seconds,
    totalRemainingMs: diff,
  };
}

export function sanitizeAttachmentUrl(
  rawUrl: string | null | undefined,
): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  const lower = trimmed.toLowerCase();
  if (
    lower.startsWith('javascript:') ||
    lower.startsWith('data:') ||
    lower.startsWith('vbscript:')
  ) {
    return null;
  }

  const candidate =
    lower.startsWith('http://') || lower.startsWith('https://')
      ? trimmed
      : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    if (!parsed.hostname || !parsed.hostname.includes('.')) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function toDateTimeLocalValue(isoOrNull: string | null | undefined): string {
  if (!isoOrNull) return '';
  const ms = Date.parse(isoOrNull);
  if (!Number.isFinite(ms)) return '';
  const d = new Date(ms);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function parseDateTimeInputToIso(localVal: string): string | null {
  const trimmed = localVal.trim();
  if (!trimmed) return null;
  const ms = Date.parse(trimmed);
  if (!Number.isFinite(ms)) return null;
  return new Date(ms).toISOString();
}

export interface AssignmentDraftInput {
  category: BoardCategory;
  subjectName: string;
  title: string;
  details: string;
  dueDateInput: string;
  attachmentUrlInput: string;
  isPinned: boolean;
}

export type ValidationResult<T> =
  | { ok: true; data: T }
  | { ok: false; errorAr: string; errorEn: string };

export function validateAssignmentInput(
  input: AssignmentDraftInput,
): ValidationResult<{
  category: BoardCategory;
  subjectName: string;
  title: string;
  details: string;
  dueDate: string | null;
  attachmentUrl: string | null;
  isPinned: boolean;
}> {
  const subjectName = input.subjectName.trim();
  const title = input.title.trim();
  const details = input.details.trim();
  const rawAttachment = input.attachmentUrlInput.trim();
  const rawDueDate = input.dueDateInput.trim();

  if (!subjectName) {
    return {
      ok: false,
      errorAr: 'يرجى كتابة اسم المادة.',
      errorEn: 'Please enter the subject name.',
    };
  }
  if (!title) {
    return {
      ok: false,
      errorAr: 'يرجى كتابة عنوان الأسايمنت أو الإعلان.',
      errorEn: 'Please enter a title.',
    };
  }
  if (!details) {
    return {
      ok: false,
      errorAr: 'يرجى كتابة التفاصيل الكاملة.',
      errorEn: 'Please enter the full details.',
    };
  }

  let dueDate: string | null = null;
  if (rawDueDate) {
    dueDate = parseDateTimeInputToIso(rawDueDate);
    if (!dueDate) {
      return {
        ok: false,
        errorAr: 'تاريخ ووقت التسليم غير صالح.',
        errorEn: 'Invalid due date and time.',
      };
    }
  }

  let attachmentUrl: string | null = null;
  if (rawAttachment) {
    attachmentUrl = sanitizeAttachmentUrl(rawAttachment);
    if (!attachmentUrl) {
      return {
        ok: false,
        errorAr: 'رابط المرفق غير صالح. استخدم رابطاً يبدأ بـ https://',
        errorEn: 'Invalid attachment URL. Please use a valid https:// link.',
      };
    }
  }

  return {
    ok: true,
    data: {
      category: normalizeCategory(input.category),
      subjectName: subjectName.slice(0, 140),
      title: title.slice(0, 200),
      details: details.slice(0, 4000),
      dueDate,
      attachmentUrl,
      isPinned: Boolean(input.isPinned),
    },
  };
}

export function validateNewAdminInput(
  input: { fullName: string; department: string; accessCode: string },
  cloudAdmins: readonly AdminAccount[],
): ValidationResult<{ fullName: string; department: string; accessCode: string }> {
  const fullName = input.fullName.trim();
  const department = input.department.trim();
  const accessCode = input.accessCode.trim();

  if (fullName.length < 3) {
    return {
      ok: false,
      errorAr: 'يرجى إدخال الاسم الكامل للمشرف (3 أحرف على الأقل).',
      errorEn: 'Please enter the full name (at least 3 characters).',
    };
  }
  if (department.length < 2) {
    return {
      ok: false,
      errorAr: 'يرجى إدخال اسم القسم.',
      errorEn: 'Please enter the department name.',
    };
  }
  if (accessCode.length < 4 || /\s/.test(accessCode)) {
    return {
      ok: false,
      errorAr: 'رمز الدخول يجب أن يكون 4 أحرف على الأقل وبدون مسافات.',
      errorEn: 'Access code must be at least 4 characters with no spaces.',
    };
  }

  const normalized = normalizeAccessCode(accessCode);
  const allAdmins = mergeAdminsWithCore(cloudAdmins);
  const duplicate = allAdmins.some(
    (admin) => normalizeAccessCode(admin.accessCode) === normalized,
  );
  if (duplicate) {
    return {
      ok: false,
      errorAr: 'رمز الدخول مستخدم مسبقاً لمشرف آخر.',
      errorEn: 'This access code is already assigned to another supervisor.',
    };
  }

  return {
    ok: true,
    data: {
      fullName: fullName.slice(0, 120),
      department: department.slice(0, 120),
      accessCode: accessCode.slice(0, 64),
    },
  };
}

export function formatDueDateDisplay(
  dueDate: string | null | undefined,
  lang: 'ar' | 'en',
): string {
  if (!dueDate) return '';
  const ms = Date.parse(dueDate);
  if (!Number.isFinite(ms)) return '';
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'ar-SA', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(ms));
}

export function formatPublishedAtDisplay(
  createdAtMs: number,
  lang: 'ar' | 'en',
): string {
  if (!createdAtMs || !Number.isFinite(createdAtMs)) {
    return lang === 'en' ? 'Just now' : 'الآن';
  }
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'ar-SA', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(createdAtMs));
}

export function getCategoryLabel(
  category: BoardCategory,
  lang: 'ar' | 'en',
): string {
  if (lang === 'en') {
    if (category === 'assignment') return 'Assignment';
    if (category === 'alert') return 'Alert';
    return 'Important Announcement';
  }
  if (category === 'assignment') return 'أسايمنت';
  if (category === 'alert') return 'تنبيه';
  return 'إعلان هام';
}

export function formatAssignmentCopyText(
  post: AssignmentPost,
  lang: 'ar' | 'en',
): string {
  const categoryLabel = getCategoryLabel(post.category, lang);
  const lines: string[] = [];

  if (lang === 'en') {
    lines.push(`[${categoryLabel}] ${post.title}`);
    lines.push(`Subject: ${post.subjectName}`);
    lines.push(`Details:\n${post.details}`);
    if (post.dueDate) {
      lines.push(`Due Date: ${formatDueDateDisplay(post.dueDate, 'en')}`);
    }
    if (post.attachmentUrl) {
      lines.push(`Attachment: ${post.attachmentUrl}`);
    }
    lines.push(`Published by: ${post.authorName} (${post.authorDepartment})`);
  } else {
    lines.push(`[${categoryLabel}] ${post.title}`);
    lines.push(`المادة: ${post.subjectName}`);
    lines.push(`التفاصيل:\n${post.details}`);
    if (post.dueDate) {
      lines.push(`موعد التسليم: ${formatDueDateDisplay(post.dueDate, 'ar')}`);
    }
    if (post.attachmentUrl) {
      lines.push(`المرفق: ${post.attachmentUrl}`);
    }
    lines.push(`الناشر: ${post.authorName} — ${post.authorDepartment}`);
  }

  return lines.join('\n');
}
