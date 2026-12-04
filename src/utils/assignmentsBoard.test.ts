import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_CORE_ADMINS,
  authenticateAdminByCode,
  computeDeadlineCountdown,
  filterAssignments,
  formatAssignmentCopyText,
  mergeAdminsWithCore,
  sanitizeAttachmentUrl,
  sortAssignments,
  toTimestampMs,
  validateAssignmentInput,
  validateNewAdminInput,
  type AdminAccount,
  type AssignmentPost,
} from './assignmentsBoard';

test('authenticateAdminByCode authenticates default core admins and cloud admins case-insensitively', () => {
  const ali = authenticateAdminByCode('  artdom-ali-2026  ');
  assert.ok(ali);
  assert.equal(ali.fullName, 'علي محمد المشملي');
  assert.equal(ali.department, 'قسم التصميم الجرافيكي');

  const samaa = authenticateAdminByCode('ARTDOM-SAMAA-2026');
  assert.ok(samaa);
  assert.equal(samaa.fullName, 'سماء عبدالله قسم السيد أحمد');
  assert.equal(samaa.department, 'قسم الأمن السيبراني');

  const cloudAdmins: AdminAccount[] = [
    {
      id: 'cloud-1',
      fullName: 'نورة القحطاني',
      department: 'قسم نظم المعلومات',
      accessCode: 'ARTDOM-NOURA-2026',
      isCore: false,
    },
  ];
  const noura = authenticateAdminByCode('artdom-noura-2026', cloudAdmins);
  assert.ok(noura);
  assert.equal(noura.fullName, 'نورة القحطاني');
  assert.equal(authenticateAdminByCode('WRONG-CODE', cloudAdmins), null);
});

test('mergeAdminsWithCore keeps core admins protected from duplicate cloud codes', () => {
  const merged = mergeAdminsWithCore([
    {
      id: 'dup',
      fullName: 'مكرر',
      department: 'قسم',
      accessCode: 'ARTDOM-ALI-2026',
      isCore: false,
    },
    {
      id: 'extra',
      fullName: 'خالد السالم',
      department: 'قسم إدارة الأعمال',
      accessCode: 'ARTDOM-KHALED-2026',
      isCore: false,
    },
  ]);

  assert.equal(merged.length, DEFAULT_CORE_ADMINS.length + 1);
  assert.equal(merged[0].fullName, 'علي محمد المشملي');
  assert.equal(merged[2].fullName, 'خالد السالم');
});

test('sortAssignments places pinned posts first and orders by newest createdAtMs', () => {
  const posts: AssignmentPost[] = [
    {
      id: '1',
      category: 'assignment',
      subjectName: 'مادة 1',
      title: 'أقدم غير مثبت',
      details: 'تفاصيل',
      dueDate: null,
      attachmentUrl: null,
      isPinned: false,
      authorName: 'علي',
      authorDepartment: 'التصميم',
      createdAtMs: 1000,
    },
    {
      id: '2',
      category: 'announcement',
      subjectName: 'مادة 2',
      title: 'أحدث غير مثبت',
      details: 'تفاصيل',
      dueDate: null,
      attachmentUrl: null,
      isPinned: false,
      authorName: 'علي',
      authorDepartment: 'التصميم',
      createdAtMs: 3000,
    },
    {
      id: '3',
      category: 'alert',
      subjectName: 'مادة 3',
      title: 'مثبت قديم',
      details: 'تفاصيل',
      dueDate: null,
      attachmentUrl: null,
      isPinned: true,
      authorName: 'سماء',
      authorDepartment: 'الأمن السيبراني',
      createdAtMs: 500,
    },
    {
      id: '4',
      category: 'alert',
      subjectName: 'مادة 4',
      title: 'مثبت أحدث',
      details: 'تفاصيل',
      dueDate: null,
      attachmentUrl: null,
      isPinned: true,
      authorName: 'سماء',
      authorDepartment: 'الأمن السيبراني',
      createdAtMs: 2000,
    },
  ];

  const sorted = sortAssignments(posts);
  assert.deepEqual(
    sorted.map((p) => p.id),
    ['4', '3', '2', '1'],
  );

  const alertsOnly = filterAssignments(posts, 'alert');
  assert.deepEqual(
    alertsOnly.map((p) => p.id),
    ['4', '3'],
  );
});

test('computeDeadlineCountdown computes available, closing_soon, expired, and none accurately', () => {
  const now = Date.UTC(2026, 11, 4, 10, 0, 0);

  const noneState = computeDeadlineCountdown(null, now);
  assert.equal(noneState.hasDeadline, false);
  assert.equal(noneState.status, 'none');

  const availableDue = new Date(now + (2 * 86400 + 3 * 3600 + 15 * 60) * 1000).toISOString();
  const availState = computeDeadlineCountdown(availableDue, now);
  assert.equal(availState.hasDeadline, true);
  assert.equal(availState.status, 'available');
  assert.equal(availState.days, 2);
  assert.equal(availState.hours, 3);
  assert.equal(availState.minutes, 15);

  const soonDue = new Date(now + (5 * 3600 + 42 * 60) * 1000).toISOString();
  const soonState = computeDeadlineCountdown(soonDue, now);
  assert.equal(soonState.status, 'closing_soon');
  assert.equal(soonState.days, 0);
  assert.equal(soonState.hours, 5);
  assert.equal(soonState.minutes, 42);

  const expiredDue = new Date(now - 60_000).toISOString();
  const expState = computeDeadlineCountdown(expiredDue, now);
  assert.equal(expState.status, 'expired');
  assert.equal(expState.days, 0);
  assert.equal(expState.hours, 0);
  assert.equal(expState.minutes, 0);
});

test('sanitizeAttachmentUrl rejects dangerous schemes and normalizes valid web URLs', () => {
  assert.equal(sanitizeAttachmentUrl('javascript:alert(1)'), null);
  assert.equal(sanitizeAttachmentUrl('data:text/html,hi'), null);
  assert.equal(sanitizeAttachmentUrl(''), null);
  assert.equal(sanitizeAttachmentUrl('https://drive.google.com/file/d/123'), 'https://drive.google.com/file/d/123');
  assert.equal(sanitizeAttachmentUrl('example.com/brief.pdf'), 'https://example.com/brief.pdf');
});

test('validateAssignmentInput and validateNewAdminInput enforce required fields and uniqueness', () => {
  const badAssign = validateAssignmentInput({
    category: 'assignment',
    subjectName: '',
    title: 'تاسك 1',
    details: 'تفاصيل',
    dueDateInput: '',
    attachmentUrlInput: '',
    isPinned: false,
  });
  assert.equal(badAssign.ok, false);

  const goodAssign = validateAssignmentInput({
    category: 'assignment',
    subjectName: 'التصميم الجرافيكي',
    title: 'تصميم بوستر',
    details: 'تسليم الملف بصيغة PDF',
    dueDateInput: '2026-12-10T23:59',
    attachmentUrlInput: 'https://artdom.edu/brief',
    isPinned: true,
  });
  assert.equal(goodAssign.ok, true);

  const dupAdmin = validateNewAdminInput(
    {
      fullName: 'مشرف جديد',
      department: 'التصميم',
      accessCode: 'artdom-ali-2026',
    },
    [],
  );
  assert.equal(dupAdmin.ok, false);

  const validAdmin = validateNewAdminInput(
    {
      fullName: 'فهد المنصور',
      department: 'قسم نظم المعلومات',
      accessCode: 'ARTDOM-FAHAD-2026',
    },
    [],
  );
  assert.equal(validAdmin.ok, true);
});

test('formatAssignmentCopyText includes title, subject, details, due date, and author', () => {
  const post: AssignmentPost = {
    id: 'p1',
    category: 'assignment',
    subjectName: 'الأمن السيبراني',
    title: 'تحليل الثغرات',
    details: 'إعداد تقرير مختصر من صفحتين',
    dueDate: '2026-12-10T18:00:00.000Z',
    attachmentUrl: null,
    isPinned: false,
    authorName: 'سماء عبدالله قسم السيد أحمد',
    authorDepartment: 'قسم الأمن السيبراني',
    createdAtMs: 1700000000000,
  };

  const arCopy = formatAssignmentCopyText(post, 'ar');
  assert.match(arCopy, /تحليل الثغرات/);
  assert.match(arCopy, /الأمن السيبراني/);
  assert.match(arCopy, /إعداد تقرير مختصر من صفحتين/);
  assert.match(arCopy, /موعد التسليم:/);
  assert.match(arCopy, /سماء عبدالله قسم السيد أحمد/);
});

test('toTimestampMs handles Firestore-like Timestamp objects and strings', () => {
  assert.equal(toTimestampMs({ toMillis: () => 123456 }), 123456);
  assert.equal(toTimestampMs({ seconds: 100, nanoseconds: 500_000_000 }), 100500);
  assert.equal(toTimestampMs('2026-12-04T10:00:00.000Z'), Date.parse('2026-12-04T10:00:00.000Z'));
});
