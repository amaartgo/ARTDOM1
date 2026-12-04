import test from 'node:test';
import assert from 'node:assert/strict';
import { CIS_COURSE } from '../data/courses/cisCourse';
import { CIS_LECTURES_EN, CIS_QUESTIONS_EN } from '../data/courses/cisCourseEn';
import { ETHICS_COURSE } from '../data/courses/ethicsCourse';
import { ETHICS_LECTURES_EN, ETHICS_QUESTIONS_EN } from '../data/courses/ethicsCourseEn';
import { localizeCourse, localizeQuestion } from '../data/courses/localize';
import { MGT_COURSE } from '../data/courses/mgtCourse';
import { MGT_LECTURES_EN, MGT_QUESTIONS_EN } from '../data/courses/mgtCourseEn';
import { OHS_COURSE } from '../data/courses/ohsCourse';
import { OHS_LECTURES_EN, OHS_QUESTIONS_EN } from '../data/courses/ohsCourseEn';
import { COURSE_CATALOG, getCourseById } from '../data/courses/registry';
import {
  APPRECIATION_CITATION,
  APPRECIATION_SIGNER_TITLE,
  buildAppreciationShareText,
  HONORED_PROFESSORS,
} from '../data/appreciation';
import { formatVisitCount, incrementVisitCounter } from '../utils/visits';
import {
  ALL_BRAIN_GAME_IDS,
  appendSequenceStep,
  calculateMemoryStars,
  createMemoryDeck,
  createNumberSprintBoard,
  createPatternRound,
  evaluateMentalMathAnswer,
  evaluateNumberSprintTap,
  evaluatePatternTileTap,
  evaluateSequenceInput,
  evaluateStroopAnswer,
  formatSprintTime,
  generateMentalMathQuestion,
  generateStroopRound,
  getPatternLevelSpec,
  isCardPairMatch,
  pickRandomOtherGame,
} from './brainGames';
import {
  applyExamResultToProfile,
  buildBalancedExam,
  buildExamHistoryComparison,
  buildTimedDeck,
  calculateAnswerXp,
  createInitialProfile,
  evaluateUnlockedBadges,
  EXAM_PASS_THRESHOLD,
  filterStudyQuestions,
  formatClock,
  getLectureMasteryStats,
  getRankForXp,
  getRankProgressPercent,
  getStreakMultiplier,
  gradeComprehensiveExam,
  recordQuestionOutcome,
  recordSeenIds,
  shuffleQuestionOptions,
  toggleBookmark,
} from './engine';

function normalizeStem(text: string): string {
  return text
    .replace(/[\u064B-\u0652]/g, '')
    .replace(/[؟?!.,:()«»"'\-–—]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

test('OHS course has 56 deeply audited, zero-duplicate, strictly slide-referenced questions', () => {
  assert.equal(COURSE_CATALOG.length >= 1, true);
  assert.equal(getCourseById('ohs-2026').id, OHS_COURSE.id);
  assert.equal(OHS_COURSE.lectures.length, 4);
  assert.equal(OHS_COURSE.questions.length, 56);

  const ids = new Set<string>();
  const concepts = new Set<string>();
  const stems = new Set<string>();

  for (const lecture of OHS_COURSE.lectures) {
    const count = OHS_COURSE.questions.filter((q) => q.lectureId === lecture.id).length;
    assert.equal(count, 14, `Lecture ${lecture.id} must have 14 unique questions, got ${count}`);
  }

  for (const q of OHS_COURSE.questions) {
    assert.ok(!ids.has(q.id), `Duplicate question ID: ${q.id}`);
    ids.add(q.id);

    assert.ok(!concepts.has(q.conceptKey), `Duplicate conceptKey: ${q.conceptKey} (${q.id})`);
    concepts.add(q.conceptKey);

    const stem = normalizeStem(q.question);
    assert.ok(!stems.has(stem), `Duplicate normalized question stem: ${q.id}`);
    stems.add(stem);

    assert.ok(q.slideRef.includes('شريحة'), `Question ${q.id} must cite exact lecture slide`);
    assert.ok(q.options.length >= 2, `Question ${q.id} must have >= 2 options`);
    assert.ok(
      q.correctIndex >= 0 && q.correctIndex < q.options.length,
      `Question ${q.id} has invalid correctIndex`,
    );
    assert.ok(q.explanation.trim().length > 10, `Question ${q.id} needs an explanation`);
  }
});

test('anti-repetition guarantees zero overlap across consecutive Timed Review rounds while unseen questions remain', () => {
  let profile = createInitialProfile();
  const seenAcrossRounds = new Set<string>();

  // 5 consecutive 10-question rounds = 50 questions out of 56 -> MUST have 0 repeats!
  for (let round = 0; round < 5; round++) {
    const deck = buildTimedDeck({
      lectureFilter: 'all',
      count: 10,
      seed: 100 + round,
      seenIds: profile.seenTimedIds,
      questions: OHS_COURSE.questions,
    });
    assert.equal(deck.length, 10);

    const roundSet = new Set(deck.map((q) => q.id));
    assert.equal(roundSet.size, 10, 'Deck must never contain internal duplicates');

    for (const q of deck) {
      assert.ok(
        !seenAcrossRounds.has(q.id),
        `Repeated question ${q.id} found in round ${round + 1} before pool exhaustion`,
      );
      seenAcrossRounds.add(q.id);
    }

    profile = recordSeenIds(
      profile,
      'timed',
      deck.map((q) => q.id),
      OHS_COURSE.questions.length,
    );
  }

  assert.equal(seenAcrossRounds.size, 50);

  // Round 6 picks the remaining 6 unseen questions first + 4 recycled without internal duplicates
  const round6 = buildTimedDeck({
    lectureFilter: 'all',
    count: 10,
    seed: 999,
    seenIds: profile.seenTimedIds,
    questions: OHS_COURSE.questions,
  });
  assert.equal(new Set(round6.map((q) => q.id)).size, 10);
  const freshInRound6 = round6.filter((q) => !seenAcrossRounds.has(q.id));
  assert.equal(freshInRound6.length, 6, 'Must exhaust all 6 remaining unseen questions first');
});

test('anti-repetition guarantees zero overlap across 2 consecutive 20-question Balanced Exams', () => {
  let profile = createInitialProfile();

  const exam1 = buildBalancedExam({
    perLecture: 5,
    seed: 42,
    seenIds: profile.seenExamIds,
    course: OHS_COURSE,
  });
  assert.equal(exam1.length, 20);
  profile = recordSeenIds(
    profile,
    'exam',
    exam1.map((q) => q.id),
    OHS_COURSE.questions.length,
  );

  const exam2 = buildBalancedExam({
    perLecture: 5,
    seed: 84,
    seenIds: profile.seenExamIds,
    course: OHS_COURSE,
  });
  assert.equal(exam2.length, 20);

  const ids1 = new Set(exam1.map((q) => q.id));
  const overlap = exam2.filter((q) => ids1.has(q.id));
  assert.equal(
    overlap.length,
    0,
    `Expected 0 repeated questions between exam 1 and exam 2, got ${overlap.map((q) => q.id).join(', ')}`,
  );

  for (const lecture of OHS_COURSE.lectures) {
    assert.equal(exam1.filter((q) => q.lectureId === lecture.id).length, 5);
    assert.equal(exam2.filter((q) => q.lectureId === lecture.id).length, 5);
  }
});

test('XP scoring applies difficulty, speed bonus, streak multiplier, and hint reduction', () => {
  const wrong = calculateAnswerXp({
    correct: false,
    difficulty: 'hard',
    mode: 'timed',
    streakAfterAnswer: 4,
    secondsRemaining: 15,
    maxSeconds: 20,
  });
  assert.equal(wrong.totalXp, 0);

  const studyEasy = calculateAnswerXp({
    correct: true,
    difficulty: 'easy',
    mode: 'study',
    streakAfterAnswer: 1,
  });
  assert.equal(studyEasy.totalXp, 20);

  const studyHinted = calculateAnswerXp({
    correct: true,
    difficulty: 'hard',
    mode: 'study',
    streakAfterAnswer: 1,
    usedHint: true,
  });
  assert.equal(studyHinted.totalXp, 26);

  const timedCombo = calculateAnswerXp({
    correct: true,
    difficulty: 'hard',
    mode: 'timed',
    streakAfterAnswer: 5,
    secondsRemaining: 20,
    maxSeconds: 20,
  });
  assert.equal(timedCombo.multiplier, 2.5);
  assert.equal(timedCombo.totalXp, 175);
});

test('rank progression, streak multipliers, and clock formatter behave accurately', () => {
  assert.equal(getRankForXp(0).level, 1);
  assert.equal(getRankForXp(250).level, 2);
  assert.equal(getRankForXp(700).level, 3);
  assert.equal(getRankForXp(1500).level, 4);
  assert.equal(getRankForXp(2500).level, 5);
  assert.equal(getRankProgressPercent(2500), 100);
  assert.equal(getRankProgressPercent(125), 50);

  assert.equal(getStreakMultiplier(1), 1);
  assert.equal(getStreakMultiplier(2), 1.5);
  assert.equal(getStreakMultiplier(3), 2);
  assert.equal(getStreakMultiplier(5), 2.5);
  assert.equal(getStreakMultiplier(8), 3);

  assert.equal(formatClock(0), '00:00');
  assert.equal(formatClock(65), '01:05');
  assert.equal(formatClock(900), '15:00');
});

test('exam grading computes per-lecture diagnostics, weakest lecture, duration, and pass/fail status', () => {
  const exam = buildBalancedExam({ perLecture: 4, seed: 101, course: OHS_COURSE });
  const answers: Record<string, number> = {};

  for (const q of exam) {
    if (q.lectureId === 4) {
      answers[q.id] = (q.correctIndex + 1) % q.options.length;
    } else {
      answers[q.id] = q.correctIndex;
    }
  }

  const report = gradeComprehensiveExam(exam, answers, OHS_COURSE.lectures, 245);
  assert.equal(report.totalQuestions, 16);
  assert.equal(report.correctCount, 12);
  assert.equal(report.scorePercent, 75);
  assert.equal(report.durationSec, 245);
  assert.equal(report.passed, 75 >= EXAM_PASS_THRESHOLD);
  assert.equal(report.weakestLectureId, 4);

  const l4 = report.byLecture.find((b) => b.lectureId === 4);
  assert.equal(l4?.percent, 0);
  assert.equal(l4?.status, 'needs_review');
});

test('profile state transitions track mastery, bookmarks, wrong queue, and badge unlocks', () => {
  let profile = createInitialProfile();
  const sampleQs = OHS_COURSE.questions.slice(0, 6);

  profile = toggleBookmark(profile, sampleQs[0].id);
  assert.equal(
    filterStudyQuestions({ lectureFilter: 'bookmarked', profile, questions: OHS_COURSE.questions })
      .length,
    1,
  );

  profile = recordQuestionOutcome(profile, sampleQs[0].id, false, 0, 0, OHS_COURSE);
  assert.ok(profile.wrongIds.includes(sampleQs[0].id));
  assert.equal(
    filterStudyQuestions({ lectureFilter: 'weak', profile, questions: OHS_COURSE.questions }).length,
    1,
  );

  for (let i = 0; i < 5; i++) {
    profile = recordQuestionOutcome(profile, sampleQs[i].id, true, 30, i + 1, OHS_COURSE);
  }
  assert.equal(profile.wrongIds.length, 0);
  assert.ok(profile.unlockedBadges.includes('first_step'));
  assert.ok(profile.unlockedBadges.includes('streak_5'));

  const mastery = getLectureMasteryStats(profile, OHS_COURSE);
  assert.ok(mastery[1].mastered >= 5);

  const exam = buildBalancedExam({ perLecture: 3, seed: 7, course: OHS_COURSE });
  const perfectAnswers = Object.fromEntries(exam.map((q) => [q.id, q.correctIndex]));
  const applied = applyExamResultToProfile(profile, exam, perfectAnswers, 180, OHS_COURSE);
  assert.equal(applied.report.scorePercent, 100);
  assert.ok(applied.profile.unlockedBadges.includes('proactive_pass'));
  assert.ok(applied.profile.unlockedBadges.includes('artdom_excellence'));
  assert.equal(applied.profile.examsCompleted, 1);

  const badgesAgain = evaluateUnlockedBadges(applied.profile, OHS_COURSE);
  assert.ok(badgesAgain.includes('artdom_excellence'));
});

test('option shuffling preserves correct answer text, keeps true/false order, and spreads correctIndex', () => {
  const mcq = OHS_COURSE.questions.find((q) => q.questionType === 'mcq')!;
  const originalCorrectText = mcq.options[mcq.correctIndex];
  const shuffled = shuffleQuestionOptions(mcq, 777);
  assert.equal(shuffled.options[shuffled.correctIndex], originalCorrectText);
  assert.equal(shuffled.options.length, mcq.options.length);

  const tf = OHS_COURSE.questions.find((q) => q.questionType === 'true_false')!;
  const shuffledTf = shuffleQuestionOptions(tf, 777);
  assert.deepEqual(shuffledTf.options, tf.options);
  assert.equal(shuffledTf.correctIndex, tf.correctIndex);

  const exam = buildBalancedExam({ perLecture: 5, seed: 42, course: OHS_COURSE });
  const mcqExam = exam.filter((q) => q.questionType !== 'true_false');
  const uniquePositions = new Set(mcqExam.map((q) => q.correctIndex));
  assert.ok(
    uniquePositions.size >= 3,
    `Expected correct answers distributed across >=3 positions, got ${Array.from(uniquePositions).join(',')}`,
  );
});

test('bilingual localization translates all 56 OHS questions and 4 lectures losslessly including shuffled optionOrder', () => {
  const enCourse = localizeCourse(OHS_COURSE, 'en');
  assert.equal(enCourse.lectures.length, 4);
  assert.equal(enCourse.questions.length, 56);
  assert.equal(enCourse.institution, 'Stardom University');
  assert.equal(enCourse.instructor, 'Dr. Hend Nabil');

  for (const lecture of OHS_COURSE.lectures) {
    const enLec = OHS_LECTURES_EN[lecture.id];
    assert.ok(enLec, `Missing EN translation for lecture ${lecture.id}`);
    assert.ok(enLec.title.trim().length > 0);
  }

  for (const q of OHS_COURSE.questions) {
    const tr = OHS_QUESTIONS_EN[q.id];
    assert.ok(tr, `Missing EN translation for question ${q.id}`);
    assert.equal(
      tr.options.length,
      q.options.length,
      `Option count mismatch on ${q.id}: AR=${q.options.length}, EN=${tr.options.length}`,
    );
    assert.ok(tr.question.trim().length > 5, `Empty EN question on ${q.id}`);
    assert.ok(tr.explanation.trim().length > 10, `Empty EN explanation on ${q.id}`);
    assert.ok(tr.hint.trim().length > 5, `Empty EN hint on ${q.id}`);
    assert.ok(tr.slideRef.includes('Slide'), `EN slideRef must cite Slide on ${q.id}`);

    // Shuffle in Arabic then localize to English: correctIndex must point to the exact EN translation of the correct AR option!
    const shuffled = shuffleQuestionOptions(q, 2026);
    const localized = localizeQuestion(shuffled, 'en');
    assert.equal(localized.correctIndex, shuffled.correctIndex);
    assert.equal(
      localized.options[localized.correctIndex],
      tr.options[q.correctIndex],
      `Shuffled optionOrder localization mismatch on ${q.id}`,
    );
  }
});

test('Professional Ethics course has 7 units, 70 unique questions, and zero footnote/reference questions', () => {
  assert.equal(COURSE_CATALOG.length, 4);
  assert.equal(getCourseById('ethics-stardom').id, ETHICS_COURSE.id);
  assert.equal(ETHICS_COURSE.code, 'ETH');
  assert.equal(ETHICS_COURSE.instructor, 'د. أنس الصبري');
  assert.equal(ETHICS_COURSE.institution, 'جامعة استاردوم');
  assert.equal(ETHICS_COURSE.unitType, 'unit');
  assert.equal(ETHICS_COURSE.examPerLecture, 3);
  assert.equal(ETHICS_COURSE.lectures.length, 7);
  assert.equal(ETHICS_COURSE.questions.length, 70);

  const ids = new Set<string>();
  const concepts = new Set<string>();
  const stems = new Set<string>();
  const forbiddenFootnoteTerms = [
    'أخرجه',
    'رقم الحديث',
    'مجموع الفتاوى',
    'مدارج السالكين',
    'ينظر:',
    'تيسير الكريم الرحمن',
    'فتح الباري',
  ];

  for (const unit of ETHICS_COURSE.lectures) {
    const count = ETHICS_COURSE.questions.filter((q) => q.lectureId === unit.id).length;
    assert.equal(count, 10, `Unit ${unit.id} must have 10 unique questions, got ${count}`);
  }

  for (const q of ETHICS_COURSE.questions) {
    assert.ok(!ids.has(q.id), `Duplicate Ethics question ID: ${q.id}`);
    ids.add(q.id);

    assert.ok(!concepts.has(q.conceptKey), `Duplicate Ethics conceptKey: ${q.conceptKey}`);
    concepts.add(q.conceptKey);

    const stem = normalizeStem(q.question);
    assert.ok(!stems.has(stem), `Duplicate normalized Ethics question stem: ${q.id}`);
    stems.add(stem);

    assert.ok(q.slideRef.includes('الوحدة'), `Question ${q.id} must cite unit and page`);
    assert.ok(q.options.length >= 2, `Question ${q.id} must have >= 2 options`);
    assert.ok(
      q.correctIndex >= 0 && q.correctIndex < q.options.length,
      `Question ${q.id} has invalid correctIndex`,
    );
    assert.ok(q.explanation.trim().length > 10, `Question ${q.id} needs an explanation`);

    const allText = [q.question, ...q.options, q.explanation, q.hint].join(' ');
    for (const term of forbiddenFootnoteTerms) {
      assert.ok(
        !allText.includes(term),
        `Forbidden footnote/reference term "${term}" found in ${q.id}`,
      );
    }
  }
});

test('Professional Ethics balanced exam builds 21 questions (3 per unit) with zero overlap across 2 consecutive exams', () => {
  let profile = createInitialProfile();
  const perUnit = ETHICS_COURSE.examPerLecture ?? 3;

  const exam1 = buildBalancedExam({
    perLecture: perUnit,
    seed: 111,
    seenIds: profile.seenExamIds,
    course: ETHICS_COURSE,
  });
  assert.equal(exam1.length, 21);
  profile = recordSeenIds(
    profile,
    'exam',
    exam1.map((q) => q.id),
    ETHICS_COURSE.questions.length,
  );

  const exam2 = buildBalancedExam({
    perLecture: perUnit,
    seed: 222,
    seenIds: profile.seenExamIds,
    course: ETHICS_COURSE,
  });
  assert.equal(exam2.length, 21);

  const ids1 = new Set(exam1.map((q) => q.id));
  const overlap = exam2.filter((q) => ids1.has(q.id));
  assert.equal(
    overlap.length,
    0,
    `Expected 0 repeated Ethics questions between exam 1 and exam 2, got ${overlap.map((q) => q.id).join(', ')}`,
  );

  for (const unit of ETHICS_COURSE.lectures) {
    assert.equal(exam1.filter((q) => q.lectureId === unit.id).length, 3);
    assert.equal(exam2.filter((q) => q.lectureId === unit.id).length, 3);
  }
});

test('bilingual localization translates all 70 Professional Ethics questions and 7 units losslessly including shuffled optionOrder', () => {
  const enCourse = localizeCourse(ETHICS_COURSE, 'en');
  assert.equal(enCourse.lectures.length, 7);
  assert.equal(enCourse.questions.length, 70);
  assert.equal(enCourse.title, 'Professional Ethics');
  assert.equal(enCourse.institution, 'Stardom University');
  assert.equal(enCourse.instructor, 'Dr. Anas Al-Sabri');

  for (const unit of ETHICS_COURSE.lectures) {
    const enUnit = ETHICS_LECTURES_EN[unit.id];
    assert.ok(enUnit, `Missing EN translation for Ethics unit ${unit.id}`);
    assert.ok(enUnit.title.trim().length > 0);
  }

  for (const q of ETHICS_COURSE.questions) {
    const tr = ETHICS_QUESTIONS_EN[q.id];
    assert.ok(tr, `Missing EN translation for Ethics question ${q.id}`);
    assert.equal(
      tr.options.length,
      q.options.length,
      `Option count mismatch on ${q.id}: AR=${q.options.length}, EN=${tr.options.length}`,
    );
    assert.ok(tr.question.trim().length > 5, `Empty EN question on ${q.id}`);
    assert.ok(tr.explanation.trim().length > 10, `Empty EN explanation on ${q.id}`);
    assert.ok(tr.hint.trim().length > 5, `Empty EN hint on ${q.id}`);
    assert.ok(tr.slideRef.includes('Unit'), `EN slideRef must cite Unit on ${q.id}`);

    const shuffled = shuffleQuestionOptions(q, 2027);
    const localized = localizeQuestion(shuffled, 'en');
    assert.equal(localized.correctIndex, shuffled.correctIndex);
    assert.equal(
      localized.options[localized.correctIndex],
      tr.options[q.correctIndex],
      `Shuffled optionOrder localization mismatch on ${q.id}`,
    );
  }
});

test('CIS course has 5 lectures, 70 unique slide-referenced questions, and exact Stardom metadata', () => {
  assert.equal(COURSE_CATALOG.length, 4);
  assert.equal(getCourseById('cis-stardom').id, CIS_COURSE.id);
  assert.equal(CIS_COURSE.code, 'CIS');
  assert.equal(CIS_COURSE.title, 'مقدمة في نظم المعلومات الحاسوبية');
  assert.equal(CIS_COURSE.instructor, 'د. ميسون صبحي');
  assert.equal(CIS_COURSE.institution, 'جامعة استاردوم');
  assert.equal(CIS_COURSE.unitType, 'lecture');
  assert.equal(CIS_COURSE.examPerLecture, 4);
  assert.equal(CIS_COURSE.lectures.length, 5);
  assert.equal(CIS_COURSE.questions.length, 70);

  const ids = new Set<string>();
  const concepts = new Set<string>();
  const stems = new Set<string>();

  for (const lecture of CIS_COURSE.lectures) {
    const count = CIS_COURSE.questions.filter((q) => q.lectureId === lecture.id).length;
    assert.equal(count, 14, `CIS Lecture ${lecture.id} must have 14 unique questions, got ${count}`);
  }

  for (const q of CIS_COURSE.questions) {
    assert.ok(!ids.has(q.id), `Duplicate CIS question ID: ${q.id}`);
    ids.add(q.id);

    assert.ok(!concepts.has(q.conceptKey), `Duplicate CIS conceptKey: ${q.conceptKey}`);
    concepts.add(q.conceptKey);

    const stem = normalizeStem(q.question);
    assert.ok(!stems.has(stem), `Duplicate normalized CIS question stem: ${q.id}`);
    stems.add(stem);

    assert.ok(q.slideRef.includes('شريحة'), `CIS Question ${q.id} must cite lecture slide`);
    assert.ok(q.options.length >= 2, `CIS Question ${q.id} must have >= 2 options`);
    assert.ok(
      q.correctIndex >= 0 && q.correctIndex < q.options.length,
      `CIS Question ${q.id} has invalid correctIndex`,
    );
    assert.ok(q.explanation.trim().length > 10, `CIS Question ${q.id} needs an explanation`);
  }
});

test('CIS balanced exam builds 20 questions (4 per lecture across 5 lectures) with zero overlap across 2 consecutive exams', () => {
  let profile = createInitialProfile();
  const perLecture = CIS_COURSE.examPerLecture ?? 4;

  const exam1 = buildBalancedExam({
    perLecture,
    seed: 303,
    seenIds: profile.seenExamIds,
    course: CIS_COURSE,
  });
  assert.equal(exam1.length, 20);
  profile = recordSeenIds(
    profile,
    'exam',
    exam1.map((q) => q.id),
    CIS_COURSE.questions.length,
  );

  const exam2 = buildBalancedExam({
    perLecture,
    seed: 404,
    seenIds: profile.seenExamIds,
    course: CIS_COURSE,
  });
  assert.equal(exam2.length, 20);

  const ids1 = new Set(exam1.map((q) => q.id));
  const overlap = exam2.filter((q) => ids1.has(q.id));
  assert.equal(
    overlap.length,
    0,
    `Expected 0 repeated CIS questions between exam 1 and exam 2, got ${overlap.map((q) => q.id).join(', ')}`,
  );

  for (const lecture of CIS_COURSE.lectures) {
    assert.equal(exam1.filter((q) => q.lectureId === lecture.id).length, 4);
    assert.equal(exam2.filter((q) => q.lectureId === lecture.id).length, 4);
  }
});

test('bilingual localization translates all 70 CIS questions and 5 lectures losslessly including shuffled optionOrder', () => {
  const enCourse = localizeCourse(CIS_COURSE, 'en');
  assert.equal(enCourse.lectures.length, 5);
  assert.equal(enCourse.questions.length, 70);
  assert.equal(enCourse.title, 'Introduction to Computer Information Systems');
  assert.equal(enCourse.institution, 'Stardom University');
  assert.equal(enCourse.instructor, 'Dr. Maysoun Subhi');

  for (const lecture of CIS_COURSE.lectures) {
    const enLec = CIS_LECTURES_EN[lecture.id];
    assert.ok(enLec, `Missing EN translation for CIS lecture ${lecture.id}`);
    assert.ok(enLec.title.trim().length > 0);
  }

  for (const q of CIS_COURSE.questions) {
    const tr = CIS_QUESTIONS_EN[q.id];
    assert.ok(tr, `Missing EN translation for CIS question ${q.id}`);
    assert.equal(
      tr.options.length,
      q.options.length,
      `Option count mismatch on ${q.id}: AR=${q.options.length}, EN=${tr.options.length}`,
    );
    assert.ok(tr.question.trim().length > 5, `Empty EN question on ${q.id}`);
    assert.ok(tr.explanation.trim().length > 10, `Empty EN explanation on ${q.id}`);
    assert.ok(tr.hint.trim().length > 5, `Empty EN hint on ${q.id}`);
    assert.ok(tr.slideRef.includes('Slide'), `EN slideRef must cite Slide on ${q.id}`);

    const shuffled = shuffleQuestionOptions(q, 2028);
    const localized = localizeQuestion(shuffled, 'en');
    assert.equal(localized.correctIndex, shuffled.correctIndex);
    assert.equal(
      localized.options[localized.correctIndex],
      tr.options[q.correctIndex],
      `Shuffled optionOrder localization mismatch on ${q.id}`,
    );
  }
});

test('Business Management (MGT) course has 5 sections (4 lectures + midterm review), 79 unique referenced questions, and exact Stardom metadata', () => {
  assert.equal(COURSE_CATALOG.length, 4);
  assert.equal(getCourseById('mgt-stardom').id, MGT_COURSE.id);
  assert.equal(MGT_COURSE.code, 'MGT');
  assert.equal(MGT_COURSE.title, 'مقدمة في إدارة الأعمال');
  assert.equal(MGT_COURSE.instructor, 'د. اسماء عبيد');
  assert.equal(MGT_COURSE.institution, 'جامعة استاردوم');
  assert.equal(MGT_COURSE.unitType, 'lecture');
  assert.equal(MGT_COURSE.examPerLecture, 4);
  assert.equal(MGT_COURSE.lectures.length, 5);
  assert.equal(MGT_COURSE.questions.length, 79);

  const ids = new Set<string>();
  const concepts = new Set<string>();
  const stems = new Set<string>();

  const expectedCounts: Record<number, number> = { 1: 14, 2: 14, 3: 14, 4: 14, 5: 23 };
  for (const lecture of MGT_COURSE.lectures) {
    const count = MGT_COURSE.questions.filter((q) => q.lectureId === lecture.id).length;
    assert.equal(
      count,
      expectedCounts[lecture.id],
      `MGT Lecture ${lecture.id} must have ${expectedCounts[lecture.id]} unique questions, got ${count}`,
    );
  }

  for (const q of MGT_COURSE.questions) {
    assert.ok(!ids.has(q.id), `Duplicate MGT question ID: ${q.id}`);
    ids.add(q.id);

    assert.ok(!concepts.has(q.conceptKey), `Duplicate MGT conceptKey: ${q.conceptKey}`);
    concepts.add(q.conceptKey);

    const stem = normalizeStem(q.question);
    assert.ok(!stems.has(stem), `Duplicate normalized MGT question stem: ${q.id}`);
    stems.add(stem);

    assert.ok(
      q.slideRef.includes('شريحة') || q.slideRef.includes('صفحة'),
      `MGT Question ${q.id} must cite lecture slide or review page`,
    );
    assert.ok(q.options.length >= 2, `MGT Question ${q.id} must have >= 2 options`);
    assert.ok(
      q.correctIndex >= 0 && q.correctIndex < q.options.length,
      `MGT Question ${q.id} has invalid correctIndex`,
    );
    assert.ok(q.explanation.trim().length > 10, `MGT Question ${q.id} needs an explanation`);
  }
});

test('Business Management balanced exam builds 20 questions (4 per section across 5 sections) with zero overlap across 2 consecutive exams', () => {
  let profile = createInitialProfile();
  const perLecture = MGT_COURSE.examPerLecture ?? 4;

  const exam1 = buildBalancedExam({
    perLecture,
    seed: 505,
    seenIds: profile.seenExamIds,
    course: MGT_COURSE,
  });
  assert.equal(exam1.length, 20);
  profile = recordSeenIds(
    profile,
    'exam',
    exam1.map((q) => q.id),
    MGT_COURSE.questions.length,
  );

  const exam2 = buildBalancedExam({
    perLecture,
    seed: 606,
    seenIds: profile.seenExamIds,
    course: MGT_COURSE,
  });
  assert.equal(exam2.length, 20);

  const ids1 = new Set(exam1.map((q) => q.id));
  const overlap = exam2.filter((q) => ids1.has(q.id));
  assert.equal(
    overlap.length,
    0,
    `Expected 0 repeated MGT questions between exam 1 and exam 2, got ${overlap.map((q) => q.id).join(', ')}`,
  );

  for (const lecture of MGT_COURSE.lectures) {
    assert.equal(exam1.filter((q) => q.lectureId === lecture.id).length, 4);
    assert.equal(exam2.filter((q) => q.lectureId === lecture.id).length, 4);
  }
});

test('bilingual localization translates all 79 MGT questions and 5 sections losslessly including shuffled optionOrder', () => {
  const enCourse = localizeCourse(MGT_COURSE, 'en');
  assert.equal(enCourse.lectures.length, 5);
  assert.equal(enCourse.questions.length, 79);
  assert.equal(enCourse.title, 'Introduction to Business Management');
  assert.equal(enCourse.institution, 'Stardom University');
  assert.equal(enCourse.instructor, 'Dr. Asma Obaid');

  for (const lecture of MGT_COURSE.lectures) {
    const enLec = MGT_LECTURES_EN[lecture.id];
    assert.ok(enLec, `Missing EN translation for MGT lecture ${lecture.id}`);
    assert.ok(enLec.title.trim().length > 0);
  }

  for (const q of MGT_COURSE.questions) {
    const tr = MGT_QUESTIONS_EN[q.id];
    assert.ok(tr, `Missing EN translation for MGT question ${q.id}`);
    assert.equal(
      tr.options.length,
      q.options.length,
      `Option count mismatch on ${q.id}: AR=${q.options.length}, EN=${tr.options.length}`,
    );
    assert.ok(tr.question.trim().length > 5, `Empty EN question on ${q.id}`);
    assert.ok(tr.explanation.trim().length > 10, `Empty EN explanation on ${q.id}`);
    assert.ok(tr.hint.trim().length > 5, `Empty EN hint on ${q.id}`);
    assert.ok(
      tr.slideRef.includes('Slide') || tr.slideRef.includes('Page'),
      `EN slideRef must cite Slide or Page on ${q.id}`,
    );

    const shuffled = shuffleQuestionOptions(q, 2029);
    const localized = localizeQuestion(shuffled, 'en');
    assert.equal(localized.correctIndex, shuffled.correctIndex);
    assert.equal(
      localized.options[localized.correctIndex],
      tr.options[q.correctIndex],
      `Shuffled optionOrder localization mismatch on ${q.id}`,
    );
  }
});

test('visits counter helpers format counts and start from 910 counting 911+ per new visit', () => {
  assert.equal(formatVisitCount(0), '0');
  assert.equal(formatVisitCount(910), '910');
  assert.equal(formatVisitCount(1254), '1,254');
  assert.equal(formatVisitCount(-5), '0');
  assert.equal(incrementVisitCounter(0), 911);
  assert.equal(incrementVisitCounter(910), 911);
  assert.equal(incrementVisitCounter(911), 912);
  assert.equal(incrementVisitCounter(912), 913);
});

test('exam history comparison tracks 6 consecutive attempts chronologically, computes step deltas, and pinpoints recurring problem lecture', () => {
  let profile = createInitialProfile();
  // Simulate 6 exams on MGT_COURSE (5 sections, 4 questions each = 20 questions):
  // Lecture 1 improves steadily from 1/4 to 4/4, Lecture 3 remains the recurring problem area.
  const plans: Array<Record<number, number>> = [
    { 1: 1, 2: 3, 3: 1, 4: 2, 5: 3 }, // 10/20 = 50%
    { 1: 2, 2: 3, 3: 1, 4: 2, 5: 3 }, // 11/20 = 55% (+5)
    { 1: 2, 2: 3, 3: 2, 4: 3, 5: 3 }, // 13/20 = 65% (+10)
    { 1: 2, 2: 3, 3: 1, 4: 3, 5: 3 }, // 12/20 = 60% (-5)
    { 1: 3, 2: 4, 3: 2, 4: 3, 5: 4 }, // 16/20 = 80% (+20)
    { 1: 4, 2: 4, 3: 2, 4: 3, 5: 4 }, // 17/20 = 85% (+5)
  ];

  for (let i = 0; i < plans.length; i++) {
    const exam = buildBalancedExam({
      perLecture: 4,
      seed: 900 + i,
      seenIds: profile.seenExamIds,
      course: MGT_COURSE,
    });
    const answers: Record<string, number> = {};
    const perLecCorrect = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } as Record<number, number>;

    for (const q of exam) {
      const target = plans[i][q.lectureId];
      if (perLecCorrect[q.lectureId] < target) {
        answers[q.id] = q.correctIndex;
        perLecCorrect[q.lectureId] += 1;
      } else {
        answers[q.id] = (q.correctIndex + 1) % q.options.length;
      }
    }

    const res = applyExamResultToProfile(profile, exam, answers, 180 + i * 10, MGT_COURSE);
    profile = res.profile;
  }

  assert.equal(profile.examsCompleted, 6);
  assert.equal(profile.examHistory.length, 6);

  const comp = buildExamHistoryComparison(profile.examHistory, MGT_COURSE.lectures);
  assert.equal(comp.totalAttempts, 6);
  assert.deepEqual(
    comp.chronological.map((c) => c.attemptNumber),
    [1, 2, 3, 4, 5, 6],
  );
  assert.deepEqual(
    comp.chronological.map((c) => c.record.scorePercent),
    [50, 55, 65, 60, 80, 85],
  );
  assert.deepEqual(
    comp.chronological.map((c) => c.deltaFromPrevious),
    [null, 5, 10, -5, 20, 5],
  );
  assert.equal(comp.firstPercent, 50);
  assert.equal(comp.latestPercent, 85);
  assert.equal(comp.bestPercent, 85);
  assert.equal(comp.overallDelta, 35);
  assert.equal(comp.lastStepDelta, 5);
  assert.equal(comp.trend, 'improving');
  assert.equal(comp.problemLecture?.lectureId, 3);
  assert.equal(comp.mostImprovedLecture?.lectureId, 1);

  // Empty history behaves cleanly
  const empty = buildExamHistoryComparison([], MGT_COURSE.lectures);
  assert.equal(empty.totalAttempts, 0);
  assert.equal(empty.trend, 'empty');
  assert.equal(empty.problemLecture, null);
});

test('brain break memory games pure logic handles all 6 distinct games and random game switcher accurately', () => {
  assert.equal(ALL_BRAIN_GAME_IDS.length, 6);
  for (const id of ALL_BRAIN_GAME_IDS) {
    const picked = pickRandomOtherGame(id, 42);
    assert.notEqual(picked, id, `pickRandomOtherGame should not return current game ${id}`);
  }

  // 1) Memory Match deck integrity
  const deck6 = createMemoryDeck(6, 42);
  assert.equal(deck6.length, 12);
  const symbolCounts = new Map<string, number>();
  for (const card of deck6) {
    symbolCounts.set(card.symbol, (symbolCounts.get(card.symbol) ?? 0) + 1);
  }
  assert.equal(symbolCounts.size, 6);
  for (const count of symbolCounts.values()) {
    assert.equal(count, 2);
  }
  const firstCompass = deck6.find((c) => c.symbol === 'compass')!;
  const secondCompass = deck6.find((c) => c.symbol === 'compass' && c.uid !== firstCompass.uid)!;
  const nonCompass = deck6.find((c) => c.symbol !== 'compass')!;
  assert.equal(isCardPairMatch(firstCompass, secondCompass), true);
  assert.equal(isCardPairMatch(firstCompass, firstCompass), false);
  assert.equal(isCardPairMatch(firstCompass, nonCompass), false);
  assert.equal(calculateMemoryStars(8, 6), 3);
  assert.equal(calculateMemoryStars(12, 6), 2);
  assert.equal(calculateMemoryStars(18, 6), 1);

  // 2) Color Sequence rules
  const seq1 = appendSequenceStep([], 10);
  const seq2 = appendSequenceStep(seq1, 20);
  assert.equal(seq2.length, 2);
  assert.ok(seq2.every((p) => p >= 0 && p <= 3));
  assert.equal(evaluateSequenceInput(seq2, 0, seq2[0]), 'continue');
  assert.equal(evaluateSequenceInput(seq2, 1, seq2[1]), 'round_complete');
  assert.equal(evaluateSequenceInput(seq2, 0, (seq2[0] + 1) % 4), 'wrong');

  // 3) Number Sprint rules
  const board16 = createNumberSprintBoard(4, 77);
  assert.equal(board16.length, 16);
  assert.deepEqual(
    [...board16].sort((a, b) => a - b),
    Array.from({ length: 16 }, (_, i) => i + 1),
  );
  assert.equal(evaluateNumberSprintTap(1, 1, 16), 'advance');
  assert.equal(evaluateNumberSprintTap(1, 5, 16), 'wrong');
  assert.equal(evaluateNumberSprintTap(16, 16, 16), 'complete');
  assert.equal(formatSprintTime(12340), '12.3s');

  // 4) Color Trick (Stroop) rules
  const stroop = generateStroopRound(123);
  assert.notEqual(stroop.wordColor, stroop.inkColor);
  assert.equal(evaluateStroopAnswer(stroop, stroop.inkColor, 2).correct, true);
  assert.equal(evaluateStroopAnswer(stroop, stroop.wordColor, 2).correct, false);

  // 5) Spatial Flash Matrix rules
  const spec1 = getPatternLevelSpec(1);
  assert.equal(spec1.gridSize, 3);
  assert.equal(spec1.targetCount, 3);
  const round = createPatternRound(1, 55);
  assert.equal(round.targetIndices.length, 3);
  const firstTarget = round.targetIndices[0];
  const wrongTile = Array.from({ length: 9 }, (_, i) => i).find(
    (i) => !round.targetIndices.includes(i),
  )!;
  assert.equal(evaluatePatternTileTap(round.targetIndices, [], firstTarget), 'hit');
  assert.equal(evaluatePatternTileTap(round.targetIndices, [firstTarget], firstTarget), 'already');
  assert.equal(
    evaluatePatternTileTap(round.targetIndices, round.targetIndices.slice(0, 2), round.targetIndices[2]),
    'level_complete',
  );
  assert.equal(evaluatePatternTileTap(round.targetIndices, [], wrongTile), 'wrong');

  // 6) Quick Mental Math rules
  const mathQ = generateMentalMathQuestion(1, 99);
  assert.equal(mathQ.options.length, 4);
  assert.equal(new Set(mathQ.options).size, 4);
  assert.ok(mathQ.options.includes(mathQ.answer));
  assert.equal(evaluateMentalMathAnswer(mathQ, mathQ.answer, 3).correct, true);
  assert.equal(evaluateMentalMathAnswer(mathQ, mathQ.answer + 999, 3).correct, false);
});

test('ARTDOM Appreciation Certificate includes exact 4 professors, bilingual AR/EN localization, and signs strictly under ARTDOM Management with zero personal names or Stardom mention', () => {
  assert.equal(HONORED_PROFESSORS.length, 4);
  assert.deepEqual(
    HONORED_PROFESSORS.map((p) => p.name),
    ['د. هند نبيل', 'د. أنس الصبري', 'د. اسماء عبيد', 'د. ميسون صبحي'],
  );
  assert.deepEqual(
    HONORED_PROFESSORS.map((p) => p.nameEn),
    ['Dr. Hend Nabil', 'Dr. Anas Al-Sabri', 'Dr. Asma Obaid', 'Dr. Maysoun Subhi'],
  );
  assert.equal(
    APPRECIATION_CITATION,
    'تقديراً لجهودهم الحثيثة وإسهاماتهم المستمرة في دعم الطلبة وإثراء مسيرتهم التعليمية والإبداعية.',
  );
  assert.equal(APPRECIATION_SIGNER_TITLE, 'إدارة ARTDOM');

  const forbiddenTerms = [
    'علي المشملي',
    'سماء أحمد',
    'Ali Al-Mashmali',
    'Sama Ahmed',
    'استاردوم',
    'Stardom',
  ];

  // Arabic share text checks
  const allTextAr = buildAppreciationShareText('all', 'ar');
  assert.ok(allTextAr.includes('د. هند نبيل'));
  assert.ok(allTextAr.includes('د. أنس الصبري'));
  assert.ok(allTextAr.includes('د. اسماء عبيد'));
  assert.ok(allTextAr.includes('د. ميسون صبحي'));
  assert.ok(allTextAr.includes(APPRECIATION_CITATION));
  assert.ok(allTextAr.includes('إدارة ARTDOM'));

  // English share text checks
  const allTextEn = buildAppreciationShareText('all', 'en');
  assert.ok(allTextEn.includes('Certificate of Appreciation'));
  assert.ok(allTextEn.includes('Dr. Hend Nabil'));
  assert.ok(allTextEn.includes('Dr. Anas Al-Sabri'));
  assert.ok(allTextEn.includes('Dr. Asma Obaid'));
  assert.ok(allTextEn.includes('Dr. Maysoun Subhi'));
  assert.ok(allTextEn.includes('ARTDOM Management'));
  assert.ok(!/[\u0600-\u06FF]/.test(allTextEn), 'English share text must contain no Arabic characters');

  for (const term of forbiddenTerms) {
    assert.ok(!allTextAr.includes(term), `Arabic collective text must NOT mention ${term}`);
    assert.ok(!allTextEn.includes(term), `English collective text must NOT mention ${term}`);
  }

  for (const prof of HONORED_PROFESSORS) {
    const singleAr = buildAppreciationShareText(prof.id, 'ar');
    assert.ok(singleAr.includes(prof.name));
    assert.ok(singleAr.includes('إدارة ARTDOM'));

    const singleEn = buildAppreciationShareText(prof.id, 'en');
    assert.ok(singleEn.includes(prof.nameEn));
    assert.ok(singleEn.includes(prof.courseTitleEn));
    assert.ok(singleEn.includes('ARTDOM Management'));
    assert.ok(!/[\u0600-\u06FF]/.test(singleEn), `English single text for ${prof.id} must have no Arabic`);

    for (const term of forbiddenTerms) {
      assert.ok(!singleAr.includes(term), `Arabic single text must NOT mention ${term}`);
      assert.ok(!singleEn.includes(term), `English single text must NOT mention ${term}`);
    }
  }
});
