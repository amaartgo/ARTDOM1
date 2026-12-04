import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EXAM_SCHEDULE,
  LECTURE_SCHEDULE,
  SCHEDULE_SUBJECTS,
  filterLecturesBySubject,
  isValidJoinUrl,
  sortAndAnnotateExams,
  sortLecturesByDay,
} from './schedulesData';

test('Academic Schedules define all 5 required subjects and complete Fall 2026 lecture & exam entries', () => {
  assert.equal(SCHEDULE_SUBJECTS.length, 5);
  const subjectIds = new Set(SCHEDULE_SUBJECTS.map((s) => s.id));
  assert.deepEqual(subjectIds, new Set(['cis', 'ohs', 'ethics', 'mgt', 'english']));

  assert.equal(LECTURE_SCHEDULE.length, 5);
  assert.equal(EXAM_SCHEDULE.length, 5);

  for (const lecture of LECTURE_SCHEDULE) {
    assert.ok(subjectIds.has(lecture.subjectId));
    assert.ok(lecture.subjectAr.trim().length > 0);
    assert.ok(lecture.dayAr.trim().length > 0);
    assert.ok(lecture.timeRangeAr.trim().length > 0);
    assert.ok(lecture.notesAr.trim().length > 0);
  }

  for (const exam of EXAM_SCHEDULE) {
    assert.ok(subjectIds.has(exam.subjectId));
    assert.ok(exam.examTypeAr.trim().length > 0);
    assert.ok(exam.displayDate.trim().length > 0);
    assert.ok(exam.startTimeAr.trim().length > 0);
    assert.ok(exam.durationAr.trim().length > 0);
  }
});

test('filterLecturesBySubject sorts lectures by academic day order and filters cleanly by subject', () => {
  const allSorted = sortLecturesByDay([...LECTURE_SCHEDULE].reverse());
  assert.deepEqual(
    allSorted.map((l) => l.dayOrder),
    [0, 1, 2, 3, 5],
  );
  assert.deepEqual(
    allSorted.map((l) => l.subjectId),
    ['ohs', 'ethics', 'cis', 'english', 'mgt'],
  );

  const cisOnly = filterLecturesBySubject(LECTURE_SCHEDULE, 'cis');
  assert.equal(cisOnly.length, 1);
  assert.equal(cisOnly[0].dayAr, 'الاثنين');
  assert.equal(cisOnly[0].timeRangeAr, '03:00 م – 06:00 م');

  const allViaFilter = filterLecturesBySubject(LECTURE_SCHEDULE, 'all');
  assert.equal(allViaFilter.length, 5);
});

test('sortAndAnnotateExams orders exams chronologically and marks the single nearest upcoming exam accurately', () => {
  // Before exam week starts: Nov 20, 2026 -> all 5 upcoming, Nov 23 (MGT) is next
  const beforeWeek = sortAndAnnotateExams(EXAM_SCHEDULE, new Date(2026, 10, 20, 9, 0));
  assert.deepEqual(
    beforeWeek.map((e) => e.dateIso),
    ['2026-11-23', '2026-11-25', '2026-11-28', '2026-11-30', '2026-12-01'],
  );
  assert.equal(beforeWeek[0].isNextUpcoming, true);
  assert.equal(beforeWeek[0].status, 'next');
  assert.equal(beforeWeek[0].subjectId, 'mgt');
  assert.equal(beforeWeek[0].daysDelta, 3);
  assert.equal(beforeWeek.filter((e) => e.isNextUpcoming).length, 1);

  // Mid exam week: Nov 30, 2026 at 08:00 AM -> Nov 30 (CIS) is today's next upcoming, Dec 01 upcoming, earlier 3 completed
  const midWeek = sortAndAnnotateExams(EXAM_SCHEDULE, new Date(2026, 10, 30, 8, 0));
  assert.equal(midWeek[0].subjectId, 'cis');
  assert.equal(midWeek[0].isNextUpcoming, true);
  assert.equal(midWeek[0].status, 'next');
  assert.equal(midWeek[0].daysDelta, 0);
  assert.equal(midWeek[1].subjectId, 'ohs');
  assert.equal(midWeek[1].status, 'upcoming');
  assert.equal(midWeek[1].daysDelta, 1);
  assert.deepEqual(
    midWeek.slice(2).map((e) => e.status),
    ['completed', 'completed', 'completed'],
  );

  // After all exams finish: Dec 5, 2026 -> all 5 completed, 0 marked next
  const afterWeek = sortAndAnnotateExams(EXAM_SCHEDULE, new Date(2026, 11, 5, 10, 0));
  assert.equal(afterWeek.filter((e) => e.isNextUpcoming).length, 0);
  assert.ok(afterWeek.every((e) => e.status === 'completed'));
});

test('isValidJoinUrl accepts http/https links and rejects empty or unsafe values', () => {
  assert.equal(isValidJoinUrl('https://meet.google.com/abc-defg-hij'), true);
  assert.equal(isValidJoinUrl('http://example.edu/live'), true);
  assert.equal(isValidJoinUrl(''), false);
  assert.equal(isValidJoinUrl(undefined), false);
  assert.equal(isValidJoinUrl('javascript:alert(1)'), false);
});
