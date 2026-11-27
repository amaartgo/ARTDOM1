import test from 'node:test';
import assert from 'node:assert/strict';
import { localizeCourse, localizeQuestion } from '../data/courses/localize';
import { OHS_COURSE } from '../data/courses/ohsCourse';
import { OHS_LECTURES_EN, OHS_QUESTIONS_EN } from '../data/courses/ohsCourseEn';
import { COURSE_CATALOG, getCourseById } from '../data/courses/registry';
import {
  applyExamResultToProfile,
  buildBalancedExam,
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
