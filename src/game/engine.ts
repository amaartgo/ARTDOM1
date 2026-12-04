import { OHS_COURSE } from '../data/courses/ohsCourse';
import type {
  CourseModule,
  CourseQuestion,
  Difficulty,
  LectureId,
  LectureMeta,
} from '../data/courses/types';

export type GameMode = 'home' | 'schedules' | 'study' | 'timed' | 'exam' | 'games' | 'knowledge' | 'certificate';

export interface RankInfo {
  level: number;
  title: string;
  englishTitle: string;
  minXp: number;
  nextXp: number | null;
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  icon: 'shield' | 'flame' | 'zap' | 'award' | 'book' | 'target' | 'check' | 'crown';
}

export interface ExamAttemptLectureStat {
  lectureId: LectureId;
  correct: number;
  total: number;
  percent: number;
}

export interface ExamRecord {
  id: string;
  attemptNumber?: number;
  completedAt: string;
  scorePercent: number;
  correctCount: number;
  totalQuestions: number;
  passed: boolean;
  durationSec: number;
  weakestLectureId?: LectureId | null;
  byLecture?: ExamAttemptLectureStat[];
}

export interface ExamAttemptComparisonItem {
  record: ExamRecord;
  attemptNumber: number;
  deltaFromPrevious: number | null;
}

export interface LectureTrendStat {
  lectureId: LectureId;
  avgPercent: number;
  firstPercent: number;
  latestPercent: number;
  delta: number;
  attemptsCount: number;
}

export interface ExamHistoryComparison {
  totalAttempts: number;
  chronological: ExamAttemptComparisonItem[];
  firstPercent: number | null;
  latestPercent: number | null;
  bestPercent: number | null;
  worstPercent: number | null;
  averagePercent: number | null;
  overallDelta: number | null;
  lastStepDelta: number | null;
  trend: 'empty' | 'single' | 'improving' | 'declining' | 'steady';
  lectureTrends: LectureTrendStat[];
  problemLecture: LectureTrendStat | null;
  mostImprovedLecture: LectureTrendStat | null;
}

export interface LearnerProfile {
  xp: number;
  bestStreak: number;
  totalAnswered: number;
  totalCorrect: number;
  masteredIds: string[];
  bookmarkedIds: string[];
  wrongIds: string[];
  seenTimedIds: string[];
  seenExamIds: string[];
  timedRoundsCompleted: number;
  bestTimedScore: number;
  examsCompleted: number;
  bestExamPercent: number;
  examHistory: ExamRecord[];
  unlockedBadges: string[];
}

export interface AnswerScoreBreakdown {
  baseXp: number;
  difficultyBonus: number;
  speedBonus: number;
  multiplier: number;
  totalXp: number;
}

export interface LectureDiagnostic {
  lectureId: LectureId;
  shortLabel: string;
  title: string;
  correct: number;
  total: number;
  percent: number;
  status: 'strong' | 'moderate' | 'needs_review';
}

export interface ExamDiagnosticReport {
  correctCount: number;
  totalQuestions: number;
  scorePercent: number;
  passed: boolean;
  verdictTitle: string;
  verdictSummary: string;
  byLecture: LectureDiagnostic[];
  weakestLectureId: LectureId | null;
  xpAwarded: number;
  durationSec: number;
}

export const RANKS: RankInfo[] = [
  { level: 1, title: 'مُستكشف مبتدئ', englishTitle: 'Creative Explorer', minXp: 0, nextXp: 250 },
  { level: 2, title: 'متعلّم متقدّم', englishTitle: 'Focused Learner', minXp: 250, nextXp: 650 },
  { level: 3, title: 'مُتقِن المحاور', englishTitle: 'Module Specialist', minXp: 650, nextXp: 1200 },
  { level: 4, title: 'خبير المقرر', englishTitle: 'Subject Expert', minXp: 1200, nextXp: 2000 },
  { level: 5, title: 'رائد التميّز ARTDOM', englishTitle: 'ARTDOM Master', minXp: 2000, nextXp: null },
];

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first_step',
    title: 'الانطلاقة الأولى',
    description: 'أجب عن أول 5 أسئلة صحيحة في أي مسار تعليمي.',
    icon: 'shield',
  },
  {
    id: 'streak_5',
    title: 'سلسلة الإتقان ×5',
    description: 'حقق 5 إجابات صحيحة متتالية دون خطأ.',
    icon: 'flame',
  },
  {
    id: 'speed_runner',
    title: 'بطل المراجعة السريعة',
    description: 'أكمل جولة كاملة في وضع المراجعة السريعة الموقوتة.',
    icon: 'zap',
  },
  {
    id: 'lecture_master',
    title: 'متقِن محاضرة كاملة',
    description: 'أتقن 80% فأكثر من أسئلة أي محاضرة في المادة.',
    icon: 'book',
  },
  {
    id: 'proactive_pass',
    title: 'جاهز للاختبار الشامل',
    description: 'اجتز الاختبار الاستباقي الشامل بنسبة 70% فأكثر.',
    icon: 'target',
  },
  {
    id: 'artdom_excellence',
    title: 'امتياز ARTDOM الإبداعي',
    description: 'حقق 90% فأكثر في الاختبار الاستباقي الشامل.',
    icon: 'crown',
  },
  {
    id: 'curriculum_half',
    title: 'نصف بنك الأسئلة',
    description: 'أتقن نصف أسئلة المادة الحالية.',
    icon: 'check',
  },
  {
    id: 'xp_1000',
    title: 'خبير الألف نقطة',
    description: 'اجمع 1,000 نقطة خبرة (XP) في مسار التعلّم.',
    icon: 'award',
  },
];

export const EXAM_PASS_THRESHOLD = 70;
export const TIMED_SECONDS_PER_QUESTION = 20;
export const TIMED_MAX_HEARTS = 3;

export function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function createInitialProfile(): LearnerProfile {
  return {
    xp: 0,
    bestStreak: 0,
    totalAnswered: 0,
    totalCorrect: 0,
    masteredIds: [],
    bookmarkedIds: [],
    wrongIds: [],
    seenTimedIds: [],
    seenExamIds: [],
    timedRoundsCompleted: 0,
    bestTimedScore: 0,
    examsCompleted: 0,
    bestExamPercent: 0,
    examHistory: [],
    unlockedBadges: [],
  };
}

/**
 * Deterministic PRNG (Mulberry32) so tests and seeded sessions are reproducible.
 */
export function createSeededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffleWithSeed<T>(items: readonly T[], seed?: number): T[] {
  const arr = [...items];
  const rand = seed !== undefined ? createSeededRandom(seed) : Math.random;
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function getRankForXp(xp: number): RankInfo {
  const safeXp = Math.max(0, Math.floor(xp));
  let current = RANKS[0];
  for (const rank of RANKS) {
    if (safeXp >= rank.minXp) {
      current = rank;
    }
  }
  return current;
}

export function getRankProgressPercent(xp: number): number {
  const rank = getRankForXp(xp);
  if (rank.nextXp === null) return 100;
  const span = rank.nextXp - rank.minXp;
  if (span <= 0) return 100;
  return Math.min(100, Math.max(0, Math.round(((xp - rank.minXp) / span) * 100)));
}

export function getStreakMultiplier(streak: number): number {
  if (streak >= 8) return 3;
  if (streak >= 5) return 2.5;
  if (streak >= 3) return 2;
  if (streak >= 2) return 1.5;
  return 1;
}

export function calculateAnswerXp(params: {
  correct: boolean;
  difficulty: Difficulty;
  mode: 'study' | 'timed';
  streakAfterAnswer: number;
  secondsRemaining?: number;
  maxSeconds?: number;
  usedHint?: boolean;
}): AnswerScoreBreakdown {
  if (!params.correct) {
    return { baseXp: 0, difficultyBonus: 0, speedBonus: 0, multiplier: 1, totalXp: 0 };
  }

  const baseXp = params.mode === 'timed' ? 30 : 20;
  const difficultyBonus =
    params.difficulty === 'hard' ? 15 : params.difficulty === 'medium' ? 8 : 0;

  let speedBonus = 0;
  if (
    params.mode === 'timed' &&
    typeof params.secondsRemaining === 'number' &&
    typeof params.maxSeconds === 'number' &&
    params.maxSeconds > 0
  ) {
    const ratio = Math.min(1, Math.max(0, params.secondsRemaining / params.maxSeconds));
    speedBonus = Math.round(ratio * 25);
  }

  const multiplier = params.mode === 'timed' ? getStreakMultiplier(params.streakAfterAnswer) : 1;
  const rawTotal = Math.round((baseXp + difficultyBonus + speedBonus) * multiplier);
  const totalXp = params.usedHint ? Math.max(10, Math.round(rawTotal * 0.75)) : rawTotal;

  return { baseXp, difficultyBonus, speedBonus, multiplier, totalXp };
}

export function getLectureMasteryStats(
  profile: LearnerProfile,
  course: CourseModule = OHS_COURSE,
): Record<LectureId, { mastered: number; total: number; percent: number }> {
  const masteredSet = new Set(profile.masteredIds);
  const result = {} as Record<LectureId, { mastered: number; total: number; percent: number }>;

  for (const lecture of course.lectures) {
    const lectureQs = course.questions.filter((q) => q.lectureId === lecture.id);
    const mastered = lectureQs.filter((q) => masteredSet.has(q.id)).length;
    const total = lectureQs.length;
    result[lecture.id] = {
      mastered,
      total,
      percent: total > 0 ? Math.round((mastered / total) * 100) : 0,
    };
  }
  return result;
}

export function evaluateUnlockedBadges(
  profile: LearnerProfile,
  course: CourseModule = OHS_COURSE,
): string[] {
  const badges = new Set(profile.unlockedBadges);
  const mastery = getLectureMasteryStats(profile, course);
  const halfThreshold = Math.max(1, Math.ceil(course.questions.length / 2));

  if (profile.totalCorrect >= 5) badges.add('first_step');
  if (profile.bestStreak >= 5) badges.add('streak_5');
  if (profile.timedRoundsCompleted >= 1) badges.add('speed_runner');
  if (Object.values(mastery).some((m) => m.total > 0 && m.percent >= 80)) {
    badges.add('lecture_master');
  }
  if (profile.bestExamPercent >= EXAM_PASS_THRESHOLD) badges.add('proactive_pass');
  if (profile.bestExamPercent >= 90) badges.add('artdom_excellence');
  if (profile.masteredIds.length >= halfThreshold) badges.add('curriculum_half');
  if (profile.xp >= 1000) badges.add('xp_1000');

  return Array.from(badges);
}

export function recordQuestionOutcome(
  profile: LearnerProfile,
  questionId: string,
  correct: boolean,
  xpDelta: number,
  currentStreak: number,
  course: CourseModule = OHS_COURSE,
): LearnerProfile {
  const mastered = new Set(profile.masteredIds);
  const wrong = new Set(profile.wrongIds);

  if (correct) {
    mastered.add(questionId);
    wrong.delete(questionId);
  } else {
    wrong.add(questionId);
  }

  const updated: LearnerProfile = {
    ...profile,
    xp: profile.xp + Math.max(0, xpDelta),
    bestStreak: Math.max(profile.bestStreak, currentStreak),
    totalAnswered: profile.totalAnswered + 1,
    totalCorrect: profile.totalCorrect + (correct ? 1 : 0),
    masteredIds: Array.from(mastered),
    wrongIds: Array.from(wrong),
  };

  return {
    ...updated,
    unlockedBadges: evaluateUnlockedBadges(updated, course),
  };
}

export function toggleBookmark(profile: LearnerProfile, questionId: string): LearnerProfile {
  const set = new Set(profile.bookmarkedIds);
  if (set.has(questionId)) {
    set.delete(questionId);
  } else {
    set.add(questionId);
  }
  return {
    ...profile,
    bookmarkedIds: Array.from(set),
  };
}

/**
 * Picks up to `count` unique items while strictly prioritizing unseen items first.
 * Only recycles already-seen items if fewer than `count` unseen items remain,
 * guaranteeing zero duplicate items within a deck and zero repeats across consecutive
 * rounds while unseen questions exist.
 */
export function pickUnseenFirst<T extends { id: string }>(
  pool: readonly T[],
  count: number,
  seenIds: readonly string[],
  seed?: number,
): T[] {
  const target = Math.min(Math.max(0, count), pool.length);
  if (target === 0) return [];

  const seenSet = new Set(seenIds);
  const unseen = pool.filter((item) => !seenSet.has(item.id));
  const seen = pool.filter((item) => seenSet.has(item.id));

  const shuffledUnseen = shuffleWithSeed(unseen, seed);
  if (shuffledUnseen.length >= target) {
    return shuffledUnseen.slice(0, target);
  }

  const neededFromSeen = target - shuffledUnseen.length;
  const seenSeed = seed !== undefined ? seed + 7919 : undefined;
  const shuffledSeen = shuffleWithSeed(seen, seenSeed);

  return [...shuffledUnseen, ...shuffledSeen.slice(0, neededFromSeen)];
}

/**
 * Records shown question IDs for anti-repetition tracking.
 * When the entire pool has been covered, resets to the latest shown batch so the
 * next session smoothly starts a fresh cycle without immediately repeating the last round.
 */
export function recordSeenIds(
  profile: LearnerProfile,
  bucket: 'timed' | 'exam',
  shownIds: readonly string[],
  totalPoolSize: number,
): LearnerProfile {
  const existing = bucket === 'timed' ? profile.seenTimedIds : profile.seenExamIds;
  const merged = new Set(existing);
  for (const id of shownIds) {
    merged.add(id);
  }

  let nextList = Array.from(merged);
  if (totalPoolSize > 0 && nextList.length >= totalPoolSize) {
    nextList = Array.from(new Set(shownIds));
  }

  return bucket === 'timed'
    ? { ...profile, seenTimedIds: nextList }
    : { ...profile, seenExamIds: nextList };
}

export function shuffleQuestionOptions(question: CourseQuestion, seed?: number): CourseQuestion {
  const defaultOrder = question.options.map((_, idx) => idx);
  if (question.questionType === 'true_false' || question.options.length <= 2) {
    return {
      ...question,
      optionOrder: question.optionOrder ?? defaultOrder,
    };
  }

  const indexed = question.options.map((text, idx) => ({
    text,
    origIdx: question.optionOrder ? question.optionOrder[idx] : idx,
    isCorrect: idx === question.correctIndex,
  }));
  const shuffled = shuffleWithSeed(indexed, seed);
  const nextCorrectIndex = shuffled.findIndex((item) => item.isCorrect);

  return {
    ...question,
    options: shuffled.map((item) => item.text),
    optionOrder: shuffled.map((item) => item.origIdx),
    correctIndex: nextCorrectIndex >= 0 ? nextCorrectIndex : 0,
  };
}

function hashQuestionId(id: string): number {
  let hash = 2166136261;
  for (let i = 0; i < id.length; i++) {
    hash ^= id.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function filterStudyQuestions(params: {
  lectureFilter: LectureId | 'all' | 'bookmarked' | 'weak';
  profile: LearnerProfile;
  questions?: readonly CourseQuestion[];
  seed?: number;
}): CourseQuestion[] {
  const pool = params.questions ?? OHS_COURSE.questions;
  let filtered: readonly CourseQuestion[];
  if (params.lectureFilter === 'all') {
    filtered = pool;
  } else if (params.lectureFilter === 'bookmarked') {
    const bookmarked = new Set(params.profile.bookmarkedIds);
    filtered = pool.filter((q) => bookmarked.has(q.id));
  } else if (params.lectureFilter === 'weak') {
    const wrong = new Set(params.profile.wrongIds);
    filtered = pool.filter((q) => wrong.has(q.id));
  } else {
    filtered = pool.filter((q) => q.lectureId === params.lectureFilter);
  }

  const baseSeed = params.seed ?? 1337;
  return filtered.map((q) => shuffleQuestionOptions(q, baseSeed + hashQuestionId(q.id)));
}

export function buildTimedDeck(params: {
  lectureFilter: LectureId | 'all';
  count?: number;
  seed?: number;
  seenIds?: readonly string[];
  questions?: readonly CourseQuestion[];
}): CourseQuestion[] {
  const pool = params.questions ?? OHS_COURSE.questions;
  const filtered =
    params.lectureFilter === 'all'
      ? pool
      : pool.filter((q) => q.lectureId === params.lectureFilter);
  const targetCount = params.count ?? 10;
  const picked = pickUnseenFirst(filtered, targetCount, params.seenIds ?? [], params.seed);

  return picked.map((q, idx) =>
    shuffleQuestionOptions(
      q,
      params.seed !== undefined ? params.seed + hashQuestionId(q.id) + idx * 31 : undefined,
    ),
  );
}

/**
 * Generates a balanced comprehensive exam stratified across all course lectures,
 * strictly prioritizing unseen questions per lecture to prevent repetition across exams.
 */
export function buildBalancedExam(params?: {
  perLecture?: number;
  seed?: number;
  seenIds?: readonly string[];
  course?: CourseModule;
}): CourseQuestion[] {
  const course = params?.course ?? OHS_COURSE;
  const perLecture = params?.perLecture ?? 5;
  const baseSeed = params?.seed;
  const seenIds = params?.seenIds ?? [];

  const picked: CourseQuestion[] = [];
  for (const lecture of course.lectures) {
    const lecturePool = course.questions.filter((q) => q.lectureId === lecture.id);
    const lectureSeed = baseSeed !== undefined ? baseSeed + lecture.id * 97 : undefined;
    picked.push(...pickUnseenFirst(lecturePool, perLecture, seenIds, lectureSeed));
  }

  return shuffleWithSeed(picked, baseSeed !== undefined ? baseSeed + 999 : undefined).map(
    (q, idx) =>
      shuffleQuestionOptions(
        q,
        baseSeed !== undefined ? baseSeed + hashQuestionId(q.id) + idx * 53 : undefined,
      ),
  );
}

export function gradeComprehensiveExam(
  examQuestions: readonly CourseQuestion[],
  answers: Readonly<Record<string, number>>,
  lectures: readonly LectureMeta[] = OHS_COURSE.lectures,
  durationSec = 0,
): ExamDiagnosticReport {
  const totalQuestions = examQuestions.length;
  let correctCount = 0;

  const lectureStats = new Map<LectureId, { correct: number; total: number }>();
  for (const lecture of lectures) {
    lectureStats.set(lecture.id, { correct: 0, total: 0 });
  }

  for (const q of examQuestions) {
    const selected = answers[q.id];
    const isCorrect = selected !== undefined && selected === q.correctIndex;
    if (isCorrect) correctCount += 1;

    const bucket = lectureStats.get(q.lectureId);
    if (bucket) {
      bucket.total += 1;
      if (isCorrect) bucket.correct += 1;
    }
  }

  const scorePercent =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const passed = scorePercent >= EXAM_PASS_THRESHOLD;

  const byLecture: LectureDiagnostic[] = lectures.map((lecture) => {
    const bucket = lectureStats.get(lecture.id) ?? { correct: 0, total: 0 };
    const percent =
      bucket.total > 0 ? Math.round((bucket.correct / bucket.total) * 100) : 0;
    const status: LectureDiagnostic['status'] =
      percent >= 80 ? 'strong' : percent >= 60 ? 'moderate' : 'needs_review';
    return {
      lectureId: lecture.id,
      shortLabel: lecture.shortLabel,
      title: lecture.title,
      correct: bucket.correct,
      total: bucket.total,
      percent,
      status,
    };
  });

  const nonEmptyLectures = byLecture.filter((item) => item.total > 0);
  let weakestLectureId: LectureId | null = null;
  if (nonEmptyLectures.length > 0) {
    const sorted = [...nonEmptyLectures].sort((a, b) => a.percent - b.percent);
    if (sorted[0].percent < 100) {
      weakestLectureId = sorted[0].lectureId;
    }
  }

  let verdictTitle = 'تحتاج إلى مراجعة مركّزة قبل الاختبار';
  let verdictSummary =
    'حددنا لك المحاضرات الأقل درجة أدناه لتبدأ بها مباشرة في وضع المذاكرة العميقة وترفع جاهزيتك.';
  if (scorePercent >= 90) {
    verdictTitle = 'امتياز استثنائي — جاهزية كاملة للاختبار';
    verdictSummary =
      'استيعابك لمحاور المادة ومفاهيم المحاضرات متقن جداً ويفوق معيار التميّز.';
  } else if (scorePercent >= EXAM_PASS_THRESHOLD) {
    verdictTitle = 'اجتياز ناجح — مستوى استيعاب قوي';
    verdictSummary =
      'اجتزت الاختبار الاستباقي بنجاح؛ راجع المحاور ذات النسبة المتوسطة للوصول إلى الدرجة الكاملة.';
  }

  const xpAwarded = correctCount * 15 + (passed ? 80 : 25);

  return {
    correctCount,
    totalQuestions,
    scorePercent,
    passed,
    verdictTitle,
    verdictSummary,
    byLecture,
    weakestLectureId,
    xpAwarded,
    durationSec: Math.max(1, Math.round(durationSec)),
  };
}

export function applyExamResultToProfile(
  profile: LearnerProfile,
  examQuestions: readonly CourseQuestion[],
  answers: Readonly<Record<string, number>>,
  durationSec: number,
  course: CourseModule = OHS_COURSE,
): { profile: LearnerProfile; report: ExamDiagnosticReport } {
  const report = gradeComprehensiveExam(examQuestions, answers, course.lectures, durationSec);
  const mastered = new Set(profile.masteredIds);
  const wrong = new Set(profile.wrongIds);

  for (const q of examQuestions) {
    if (answers[q.id] === q.correctIndex) {
      mastered.add(q.id);
      wrong.delete(q.id);
    } else {
      wrong.add(q.id);
    }
  }

  const nextAttemptNumber = profile.examsCompleted + 1;
  const record: ExamRecord = {
    id: `exam-${Date.now()}-${nextAttemptNumber}`,
    attemptNumber: nextAttemptNumber,
    completedAt: new Date().toISOString(),
    scorePercent: report.scorePercent,
    correctCount: report.correctCount,
    totalQuestions: report.totalQuestions,
    passed: report.passed,
    durationSec: report.durationSec,
    weakestLectureId: report.weakestLectureId,
    byLecture: report.byLecture.map((item) => ({
      lectureId: item.lectureId,
      correct: item.correct,
      total: item.total,
      percent: item.percent,
    })),
  };

  const nextProfile: LearnerProfile = {
    ...profile,
    xp: profile.xp + report.xpAwarded,
    totalAnswered: profile.totalAnswered + report.totalQuestions,
    totalCorrect: profile.totalCorrect + report.correctCount,
    masteredIds: Array.from(mastered),
    wrongIds: Array.from(wrong),
    examsCompleted: nextAttemptNumber,
    bestExamPercent: Math.max(profile.bestExamPercent, report.scorePercent),
    examHistory: [record, ...profile.examHistory].slice(0, 30),
  };

  return {
    profile: {
      ...nextProfile,
      unlockedBadges: evaluateUnlockedBadges(nextProfile, course),
    },
    report,
  };
}

/**
 * Analyzes a learner's exam history chronologically (Attempt 1 -> Attempt N)
 * to compute step-by-step score deltas, overall progression trend, and
 * recurring problem lecture/unit across attempts.
 */
export function buildExamHistoryComparison(
  history: readonly ExamRecord[],
  lectures: readonly LectureMeta[] = OHS_COURSE.lectures,
): ExamHistoryComparison {
  if (history.length === 0) {
    return {
      totalAttempts: 0,
      chronological: [],
      firstPercent: null,
      latestPercent: null,
      bestPercent: null,
      worstPercent: null,
      averagePercent: null,
      overallDelta: null,
      lastStepDelta: null,
      trend: 'empty',
      lectureTrends: [],
      problemLecture: null,
      mostImprovedLecture: null,
    };
  }

  // `examHistory` is stored newest-first; reverse to get Attempt 1 -> Attempt N
  const ordered = [...history].reverse();

  const chronological: ExamAttemptComparisonItem[] = ordered.map((record, idx) => {
    const attemptNumber = record.attemptNumber ?? idx + 1;
    const prev = idx > 0 ? ordered[idx - 1] : null;
    const deltaFromPrevious = prev ? record.scorePercent - prev.scorePercent : null;
    return {
      record,
      attemptNumber,
      deltaFromPrevious,
    };
  });

  const scores = ordered.map((r) => r.scorePercent);
  const firstPercent = scores[0];
  const latestPercent = scores[scores.length - 1];
  const bestPercent = Math.max(...scores);
  const worstPercent = Math.min(...scores);
  const averagePercent = Math.round(scores.reduce((sum, s) => sum + s, 0) / scores.length);
  const overallDelta = ordered.length >= 2 ? latestPercent - firstPercent : null;
  const lastStepDelta =
    ordered.length >= 2 ? latestPercent - scores[scores.length - 2] : null;

  let trend: ExamHistoryComparison['trend'] = 'single';
  if (ordered.length >= 2 && overallDelta !== null) {
    if (overallDelta > 0) trend = 'improving';
    else if (overallDelta < 0) trend = 'declining';
    else trend = 'steady';
  }

  // Aggregate per-lecture performance across all attempts that include `byLecture`
  const lectureTrends: LectureTrendStat[] = [];
  for (const lecture of lectures) {
    const percents: number[] = [];
    for (const rec of ordered) {
      const stat = rec.byLecture?.find((b) => b.lectureId === lecture.id && b.total > 0);
      if (stat) {
        percents.push(stat.percent);
      }
    }
    if (percents.length > 0) {
      const avgPercent = Math.round(
        percents.reduce((sum, p) => sum + p, 0) / percents.length,
      );
      const firstLec = percents[0];
      const latestLec = percents[percents.length - 1];
      lectureTrends.push({
        lectureId: lecture.id,
        avgPercent,
        firstPercent: firstLec,
        latestPercent: latestLec,
        delta: latestLec - firstLec,
        attemptsCount: percents.length,
      });
    }
  }

  let problemLecture: LectureTrendStat | null = null;
  if (lectureTrends.length > 0) {
    const sortedByLowest = [...lectureTrends].sort((a, b) => {
      if (a.avgPercent !== b.avgPercent) return a.avgPercent - b.avgPercent;
      return a.latestPercent - b.latestPercent;
    });
    if (sortedByLowest[0].avgPercent < 100) {
      problemLecture = sortedByLowest[0];
    }
  }

  let mostImprovedLecture: LectureTrendStat | null = null;
  if (ordered.length >= 2 && lectureTrends.length > 0) {
    const improved = lectureTrends
      .filter((item) => item.attemptsCount >= 2 && item.delta > 0)
      .sort((a, b) => b.delta - a.delta);
    if (improved.length > 0) {
      mostImprovedLecture = improved[0];
    }
  }

  return {
    totalAttempts: ordered.length,
    chronological,
    firstPercent,
    latestPercent,
    bestPercent,
    worstPercent,
    averagePercent,
    overallDelta,
    lastStepDelta,
    trend,
    lectureTrends,
    problemLecture,
    mostImprovedLecture,
  };
}

function getProfileStorageKey(courseId: string): string {
  return `artdom_course_profile_v2_${courseId}`;
}

export function loadLearnerProfile(courseId = OHS_COURSE.id): LearnerProfile {
  if (typeof window === 'undefined') return createInitialProfile();
  try {
    const raw = window.localStorage.getItem(getProfileStorageKey(courseId));
    if (!raw) return createInitialProfile();
    const parsed = JSON.parse(raw) as Partial<LearnerProfile>;
    const base = createInitialProfile();
    return {
      ...base,
      ...parsed,
      masteredIds: Array.isArray(parsed.masteredIds) ? parsed.masteredIds : [],
      bookmarkedIds: Array.isArray(parsed.bookmarkedIds) ? parsed.bookmarkedIds : [],
      wrongIds: Array.isArray(parsed.wrongIds) ? parsed.wrongIds : [],
      seenTimedIds: Array.isArray(parsed.seenTimedIds) ? parsed.seenTimedIds : [],
      seenExamIds: Array.isArray(parsed.seenExamIds) ? parsed.seenExamIds : [],
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
    };
  } catch {
    return createInitialProfile();
  }
}

export function saveLearnerProfile(profile: LearnerProfile, courseId = OHS_COURSE.id): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(getProfileStorageKey(courseId), JSON.stringify(profile));
  } catch {
    // Ignore quota or storage restriction errors cleanly.
  }
}
