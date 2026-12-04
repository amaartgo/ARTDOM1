export type ScheduleSubjectId = 'cis' | 'ohs' | 'ethics' | 'mgt' | 'english';

export type ScheduleTabId = 'lectures' | 'exams';

export interface ScheduleSubjectOption {
  id: ScheduleSubjectId;
  nameAr: string;
  nameEn: string;
  code: string;
}

export interface LectureScheduleItem {
  id: string;
  subjectId: ScheduleSubjectId;
  subjectAr: string;
  subjectEn: string;
  lecturerAr: string;
  lecturerEn: string;
  /** Academic week order: 0 = Saturday, 1 = Sunday, 2 = Monday, 3 = Tuesday, 4 = Wednesday, 5 = Thursday */
  dayOrder: number;
  dayAr: string;
  dayEn: string;
  /** 24-hour start time (HH:MM) used for chronological ordering within the same day */
  startTime24: string;
  timeRangeAr: string;
  timeRangeEn: string;
  durationAr: string;
  durationEn: string;
  notesAr: string;
  notesEn: string;
  /** Optional direct live-class URL; when set, a "Direct Join Link" button is rendered automatically */
  joinUrl?: string;
}

export interface ExamScheduleItem {
  id: string;
  subjectId: ScheduleSubjectId;
  subjectAr: string;
  subjectEn: string;
  lecturerAr: string;
  lecturerEn: string;
  examTypeAr: string;
  examTypeEn: string;
  /** ISO date YYYY-MM-DD for accurate chronological sorting */
  dateIso: string;
  displayDate: string;
  dayAr: string;
  dayEn: string;
  /** 24-hour start time (HH:MM) */
  startTime24: string;
  /** 24-hour end time (HH:MM) */
  endTime24: string;
  startTimeAr: string;
  startTimeEn: string;
  timeRangeAr: string;
  timeRangeEn: string;
  durationAr: string;
  durationEn: string;
  notesAr?: string;
  notesEn?: string;
}

export type ExamTimingStatus = 'next' | 'upcoming' | 'completed';

export interface AnnotatedExamItem extends ExamScheduleItem {
  status: ExamTimingStatus;
  isNextUpcoming: boolean;
  /** Whole calendar days from reference date (0 = today, 1 = tomorrow, negative = past) */
  daysDelta: number;
}

/**
 * Official attached schedule PDFs (Fall Semester 2026)
 */
export const SCHEDULE_PDF_ASSETS = {
  lecturesPdfUrl: '/assets/aistudio/_______________________da56a700.pdf',
  examsPdfUrl: '/assets/aistudio/_____________________485184f7.pdf',
} as const;

/**
 * Five academic subjects available for filtering in Academic Schedules.
 * Easy to edit or extend without modifying UI components.
 */
export const SCHEDULE_SUBJECTS: readonly ScheduleSubjectOption[] = [
  {
    id: 'cis',
    nameAr: 'مقدمة في نظم المعلومات الحاسوبية',
    nameEn: 'Intro to Computer Information Systems',
    code: 'CIS',
  },
  {
    id: 'ohs',
    nameAr: 'الصحة والسلامة المهنية',
    nameEn: 'Occupational Health & Safety',
    code: 'OHS',
  },
  {
    id: 'ethics',
    nameAr: 'الأخلاقيات المهنية',
    nameEn: 'Professional Ethics',
    code: 'ETH',
  },
  {
    id: 'mgt',
    nameAr: 'مقدمة في إدارة الأعمال',
    nameEn: 'Intro to Business Management',
    code: 'MGT',
  },
  {
    id: 'english',
    nameAr: 'اللغة الإنجليزية (1)',
    nameEn: 'English Language (1)',
    code: 'ENG',
  },
];

/**
 * Weekly Lectures Schedule Data — Fall Semester 2026 (الفصل الأول — خريف 2026)
 * Edit entries or add a `joinUrl` directly here without touching UI code.
 */
export const LECTURE_SCHEDULE: readonly LectureScheduleItem[] = [
  {
    id: 'lec-ohs-sat',
    subjectId: 'ohs',
    subjectAr: 'الصحة والسلامة المهنية',
    subjectEn: 'Occupational Health & Safety',
    lecturerAr: 'د. هند نبيل',
    lecturerEn: 'Dr. Hend Nabil',
    dayOrder: 0,
    dayAr: 'السبت',
    dayEn: 'Saturday',
    startTime24: '13:00',
    timeRangeAr: '01:00 م – 04:00 م',
    timeRangeEn: '01:00 PM – 04:00 PM',
    durationAr: '3 ساعات',
    durationEn: '3 Hours',
    notesAr: 'الفصل الأول 2026 · يُنصح بالدخول قبل الموعد بـ 10 دقائق ومراجعة شرائح المحاضرة السابقة.',
    notesEn: 'Fall Semester 2026 · Join 10 minutes early and review the previous lecture slides.',
  },
  {
    id: 'lec-ethics-sun',
    subjectId: 'ethics',
    subjectAr: 'الأخلاقيات المهنية',
    subjectEn: 'Professional Ethics',
    lecturerAr: 'د. أنس الصبري',
    lecturerEn: 'Dr. Anas Al-Sabri',
    dayOrder: 1,
    dayAr: 'الأحد',
    dayEn: 'Sunday',
    startTime24: '11:00',
    timeRangeAr: '11:00 ص – 02:00 م',
    timeRangeEn: '11:00 AM – 02:00 PM',
    durationAr: '3 ساعات',
    durationEn: '3 Hours',
    notesAr: 'الفصل الأول 2026 · تشمل مناقشة الوحدات المقررة وتطبيقات أخلاقيات المهنة.',
    notesEn: 'Fall Semester 2026 · Covers assigned course units and applied workplace ethics discussions.',
  },
  {
    id: 'lec-cis-mon',
    subjectId: 'cis',
    subjectAr: 'مقدمة في نظم المعلومات الحاسوبية',
    subjectEn: 'Intro to Computer Information Systems',
    lecturerAr: 'د. ميسون صبحي',
    lecturerEn: 'Dr. Maysoun Subhi',
    dayOrder: 2,
    dayAr: 'الاثنين',
    dayEn: 'Monday',
    startTime24: '15:00',
    timeRangeAr: '03:00 م – 06:00 م',
    timeRangeEn: '03:00 PM – 06:00 PM',
    durationAr: '3 ساعات',
    durationEn: '3 Hours',
    notesAr: 'الفصل الأول 2026 · يُفضّل تجهيز دفتر الملاحظات لمتابعة الشرح والمصطلحات التقنية.',
    notesEn: 'Fall Semester 2026 · Keep notes ready for technical terminology and systems concepts.',
  },
  {
    id: 'lec-english-tue',
    subjectId: 'english',
    subjectAr: 'اللغة الإنجليزية (1)',
    subjectEn: 'English Language (1)',
    lecturerAr: 'د. أسماء الشنطي',
    lecturerEn: 'Dr. Asma Al-Shanti',
    dayOrder: 3,
    dayAr: 'الثلاثاء',
    dayEn: 'Tuesday',
    startTime24: '10:30',
    timeRangeAr: '10:30 ص – 01:30 م',
    timeRangeEn: '10:30 AM – 01:30 PM',
    durationAr: '3 ساعات',
    durationEn: '3 Hours',
    notesAr: 'الفصل الأول 2026 · تتضمن تطبيقات القواعد والمفردات ومهارات القراءة والمحادثة.',
    notesEn: 'Fall Semester 2026 · Includes grammar practice, vocabulary building, and reading skills.',
  },
  {
    id: 'lec-mgt-thu',
    subjectId: 'mgt',
    subjectAr: 'مقدمة في إدارة الأعمال',
    subjectEn: 'Intro to Business Management',
    lecturerAr: 'د. أسماء الشنطي',
    lecturerEn: 'Dr. Asma Al-Shanti',
    dayOrder: 5,
    dayAr: 'الخميس',
    dayEn: 'Thursday',
    startTime24: '10:30',
    timeRangeAr: '10:30 ص – 01:30 م',
    timeRangeEn: '10:30 AM – 01:30 PM',
    durationAr: '3 ساعات',
    durationEn: '3 Hours',
    notesAr: 'الفصل الأول 2026 · تغطي وظائف الإدارة والتنظيم والقيادة والرقابة الإدارية.',
    notesEn: 'Fall Semester 2026 · Covers management functions: planning, organizing, leading, and control.',
  },
];

/**
 * Midterm Exams Schedule Data — Fall 2026 (جدول الاختبارات النصفية — خريف 2026)
 * Edit dates, exam types, or durations here without touching UI components.
 */
export const EXAM_SCHEDULE: readonly ExamScheduleItem[] = [
  {
    id: 'exam-mgt-mid',
    subjectId: 'mgt',
    subjectAr: 'مقدمة في إدارة الأعمال',
    subjectEn: 'Intro to Business Management',
    lecturerAr: 'د. أسماء الشنطي',
    lecturerEn: 'Dr. Asma Al-Shanti',
    examTypeAr: 'اختبار نصفي',
    examTypeEn: 'Midterm Exam',
    dateIso: '2026-11-23',
    displayDate: '23/11/2026',
    dayAr: 'الاثنين',
    dayEn: 'Monday',
    startTime24: '12:00',
    endTime24: '13:00',
    startTimeAr: '12:00 ظهراً',
    startTimeEn: '12:00 PM',
    timeRangeAr: '12:00 م – 01:00 م',
    timeRangeEn: '12:00 PM – 01:00 PM',
    durationAr: 'ساعة واحدة (60 دقيقة)',
    durationEn: '1 Hour (60 min)',
  },
  {
    id: 'exam-english-mid',
    subjectId: 'english',
    subjectAr: 'اللغة الإنجليزية (1)',
    subjectEn: 'English Language (1)',
    lecturerAr: 'د. أسماء الشنطي',
    lecturerEn: 'Dr. Asma Al-Shanti',
    examTypeAr: 'اختبار نصفي',
    examTypeEn: 'Midterm Exam',
    dateIso: '2026-11-25',
    displayDate: '25/11/2026',
    dayAr: 'الأربعاء',
    dayEn: 'Wednesday',
    startTime24: '12:00',
    endTime24: '13:00',
    startTimeAr: '12:00 ظهراً',
    startTimeEn: '12:00 PM',
    timeRangeAr: '12:00 م – 01:00 م',
    timeRangeEn: '12:00 PM – 01:00 PM',
    durationAr: 'ساعة واحدة (60 دقيقة)',
    durationEn: '1 Hour (60 min)',
  },
  {
    id: 'exam-ethics-mid',
    subjectId: 'ethics',
    subjectAr: 'الأخلاقيات المهنية',
    subjectEn: 'Professional Ethics',
    lecturerAr: 'د. أنس الصبري',
    lecturerEn: 'Dr. Anas Al-Sabri',
    examTypeAr: 'اختبار نصفي',
    examTypeEn: 'Midterm Exam',
    dateIso: '2026-11-28',
    displayDate: '28/11/2026',
    dayAr: 'السبت',
    dayEn: 'Saturday',
    startTime24: '12:00',
    endTime24: '13:00',
    startTimeAr: '12:00 ظهراً',
    startTimeEn: '12:00 PM',
    timeRangeAr: '12:00 م – 01:00 م',
    timeRangeEn: '12:00 PM – 01:00 PM',
    durationAr: 'ساعة واحدة (60 دقيقة)',
    durationEn: '1 Hour (60 min)',
  },
  {
    id: 'exam-cis-mid',
    subjectId: 'cis',
    subjectAr: 'مقدمة في نظم المعلومات الحاسوبية',
    subjectEn: 'Intro to Computer Information Systems',
    lecturerAr: 'د. ميسون صبحي',
    lecturerEn: 'Dr. Maysoun Subhi',
    examTypeAr: 'اختبار نصفي',
    examTypeEn: 'Midterm Exam',
    dateIso: '2026-11-30',
    displayDate: '30/11/2026',
    dayAr: 'الاثنين',
    dayEn: 'Monday',
    startTime24: '12:00',
    endTime24: '13:00',
    startTimeAr: '12:00 ظهراً',
    startTimeEn: '12:00 PM',
    timeRangeAr: '12:00 م – 01:00 م',
    timeRangeEn: '12:00 PM – 01:00 PM',
    durationAr: 'ساعة واحدة (60 دقيقة)',
    durationEn: '1 Hour (60 min)',
  },
  {
    id: 'exam-ohs-mid',
    subjectId: 'ohs',
    subjectAr: 'الصحة والسلامة المهنية',
    subjectEn: 'Occupational Health & Safety',
    lecturerAr: 'د. هند نبيل',
    lecturerEn: 'Dr. Hend Nabil',
    examTypeAr: 'اختبار نصفي',
    examTypeEn: 'Midterm Exam',
    dateIso: '2026-12-01',
    displayDate: '01/12/2026',
    dayAr: 'الثلاثاء',
    dayEn: 'Tuesday',
    startTime24: '12:00',
    endTime24: '13:00',
    startTimeAr: '12:00 ظهراً',
    startTimeEn: '12:00 PM',
    timeRangeAr: '12:00 م – 01:00 م',
    timeRangeEn: '12:00 PM – 01:00 PM',
    durationAr: 'ساعة واحدة (60 دقيقة)',
    durationEn: '1 Hour (60 min)',
  },
];

/**
 * Pure helper: sort lectures by academic day order, then start time.
 */
export function sortLecturesByDay(
  lectures: readonly LectureScheduleItem[],
): LectureScheduleItem[] {
  return [...lectures].sort((a, b) => {
    if (a.dayOrder !== b.dayOrder) return a.dayOrder - b.dayOrder;
    return a.startTime24.localeCompare(b.startTime24);
  });
}

/**
 * Pure helper: filter lectures by subject ('all' or specific subjectId) and return sorted by day.
 */
export function filterLecturesBySubject(
  lectures: readonly LectureScheduleItem[],
  subjectFilter: ScheduleSubjectId | 'all',
): LectureScheduleItem[] {
  const filtered =
    subjectFilter === 'all'
      ? lectures
      : lectures.filter((item) => item.subjectId === subjectFilter);
  return sortLecturesByDay(filtered);
}

function parseLocalDateTime(dateIso: string, time24: string): Date {
  const [y, m, d] = dateIso.split('-').map(Number);
  const [hh, mm] = time24.split(':').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, hh || 0, mm || 0, 0, 0);
}

function computeCalendarDaysDelta(dateIso: string, referenceNow: Date): number {
  const [y, m, d] = dateIso.split('-').map(Number);
  const targetMidnight = new Date(y, (m || 1) - 1, d || 1).getTime();
  const refMidnight = new Date(
    referenceNow.getFullYear(),
    referenceNow.getMonth(),
    referenceNow.getDate(),
  ).getTime();
  return Math.round((targetMidnight - refMidnight) / 86_400_000);
}

/**
 * Pure helper: sort exams chronologically from nearest upcoming to farthest,
 * mark the single nearest upcoming exam with `isNextUpcoming: true`, and place
 * any completed exams cleanly afterward in chronological order.
 */
export function sortAndAnnotateExams(
  exams: readonly ExamScheduleItem[],
  referenceNow: Date = new Date(),
): AnnotatedExamItem[] {
  const chronological = [...exams].sort((a, b) => {
    const cmpDate = a.dateIso.localeCompare(b.dateIso);
    if (cmpDate !== 0) return cmpDate;
    return a.startTime24.localeCompare(b.startTime24);
  });

  const nowMs = referenceNow.getTime();
  const upcoming: AnnotatedExamItem[] = [];
  const completed: AnnotatedExamItem[] = [];

  for (const exam of chronological) {
    const endMs = parseLocalDateTime(exam.dateIso, exam.endTime24).getTime();
    const daysDelta = computeCalendarDaysDelta(exam.dateIso, referenceNow);
    if (endMs >= nowMs) {
      const isFirstUpcoming = upcoming.length === 0;
      upcoming.push({
        ...exam,
        status: isFirstUpcoming ? 'next' : 'upcoming',
        isNextUpcoming: isFirstUpcoming,
        daysDelta,
      });
    } else {
      completed.push({
        ...exam,
        status: 'completed',
        isNextUpcoming: false,
        daysDelta,
      });
    }
  }

  return [...upcoming, ...completed];
}

export function isValidJoinUrl(url?: string | null): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  return /^https?:\/\/.+/i.test(trimmed);
}
