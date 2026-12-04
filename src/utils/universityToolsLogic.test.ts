import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateGpa,
  cleanPunctuation,
  convertScientificUnit,
  generateFiveLineSummary,
  generateStudyPlan,
} from './universityToolsLogic';
import { UNIVERSITY_TOOLS, TOOL_CATEGORIES } from '../data/universityToolsData';

test('calculateGpa computes 5.0 and 4.0 scale GPAs and cumulative GPA accurately', () => {
  const res5 = calculateGpa(
    [
      { id: '1', name: 'Course A', credits: 3, grade: 'A+' },
      { id: '2', name: 'Course B', credits: 3, grade: 'B' },
    ],
    5,
    4.0,
    30,
  );
  assert.equal(res5.semesterCredits, 6);
  assert.equal(res5.semesterGpa, 4.5);
  assert.equal(res5.totalCredits, 36);
  assert.equal(res5.cumulativeGpa, 4.08);

  const res4 = calculateGpa(
    [{ id: '1', name: 'Course A', credits: 4, grade: 'A+' }],
    4,
  );
  assert.equal(res4.semesterGpa, 4.0);
});

test('convertScientificUnit produces accurate length, temperature, and data math', () => {
  assert.equal(convertScientificUnit('temp', 100, 'C', 'F'), 212);
  assert.equal(convertScientificUnit('length', 2, 'km', 'm'), 2000);
  assert.equal(convertScientificUnit('data', 2, 'GB', 'MB'), 2048);
});

test('cleanPunctuation, generateFiveLineSummary, and generateStudyPlan work cleanly', () => {
  const cleaned = cleanPunctuation('مرحبا  ، كيف الحال ؟');
  assert.equal(cleaned.cleaned, 'مرحبا، كيف الحال؟');

  const summary = generateFiveLineSummary(
    'السلامة المهنية هي علم حماية العامل في بيئة العمل. تساعد خطط الطوارئ على تقليل الحوادث بنسبة كبيرة.',
  );
  assert.equal(summary.length, 2);

  const plan = generateStudyPlan(5, 8, 3);
  assert.equal(plan.length, 5);
  assert.equal(plan[4].type, 'mock');
});

test('UNIVERSITY_TOOLS catalog contains exactly the 16 selected tools across 5 categories', () => {
  assert.equal(UNIVERSITY_TOOLS.length, 16);
  const ids = new Set(UNIVERSITY_TOOLS.map((t) => t.id));
  assert.equal(ids.size, 16);
  UNIVERSITY_TOOLS.forEach((t) => {
    assert.ok(t.titleAr.length > 0 && t.titleEn.length > 0);
  });
  const totalCatCount = TOOL_CATEGORIES.filter((c) => c.id !== 'all').reduce(
    (sum, c) => sum + c.count,
    0,
  );
  assert.equal(totalCatCount, 16);
});
