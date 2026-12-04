import assert from 'node:assert/strict';
import test from 'node:test';
import { OHS_COURSE } from '../data/courses/ohsCourse';
import {
  detectSAIntent,
  findActiveQuestionOnScreen,
  generateLocalSAReply,
} from './saLocalEngine';

test('detectSAIntent classifies hint, example, reveal_answer, schedule, and greeting intents', () => {
  assert.equal(detectSAIntent('أعطني تلميحاً'), 'hint');
  assert.equal(detectSAIntent('بسّط لي الفكرة بمثال عملي قصير'), 'example');
  assert.equal(detectSAIntent('أعطني الإجابة مع شرح مختصر للسبب'), 'reveal_answer');
  assert.equal(detectSAIntent('متى اختبار الصحة والسلامة المهنية؟'), 'schedule');
  assert.equal(detectSAIntent('مرحبا'), 'greeting');
  assert.equal(detectSAIntent('Show answer please'), 'reveal_answer');
});

test('findActiveQuestionOnScreen matches live study question and resolves shuffled option letter', () => {
  const firstQ = OHS_COURSE.questions[0];
  const correctOpt = firstQ.options[firstQ.correctIndex];
  const screenText = [
    'المذاكرة العميقة · الصحة والسلامة المهنية',
    `سؤال 1 من 56 · المحاضرة ١ · ${firstQ.slideRef}`,
    firstQ.question,
    'أ',
    firstQ.options[(firstQ.correctIndex + 1) % firstQ.options.length],
    'ب',
    correctOpt,
  ].join('\n');

  const match = findActiveQuestionOnScreen(screenText, 'ar');
  assert.ok(match, 'should detect active OHS question from screen text');
  assert.equal(match.question.id, firstQ.id);
  assert.equal(match.displayLetter, 'ب');
});

test('generateLocalSAReply gives slide-referenced hint without revealing direct answer, and reveals only on request', () => {
  const firstQ = OHS_COURSE.questions[0];
  const correctOpt = firstQ.options[firstQ.correctIndex];
  const screenText = `${firstQ.slideRef}\n${firstQ.question}\nب\n${correctOpt}`;

  const hintReply = generateLocalSAReply({
    prompt: 'أعطني تلميحاً يساعدني أفهم هذا السؤال بنفسي',
    screenContext: screenText,
    lang: 'ar',
  });
  assert.ok(hintReply.includes(firstQ.slideRef), 'hint should reference slide');
  assert.ok(!hintReply.includes(correctOpt), 'hint must not reveal direct answer');

  const answerReply = generateLocalSAReply({
    prompt: 'أعطني الإجابة مع شرح مختصر للسبب',
    screenContext: screenText,
    lang: 'ar',
  });
  assert.ok(answerReply.includes(correctOpt), 'explicit answer request should include correct option');
  assert.ok(answerReply.includes('ب'), 'explicit answer request should include displayed option letter');
});

test('generateLocalSAReply answers schedule queries and searches all 1,000 Knowledge Bank facts freely', () => {
  const scheduleReply = generateLocalSAReply({
    prompt: 'متى محاضرة واختبار الصحة والسلامة المهنية؟',
    screenContext: 'الرئيسية',
    lang: 'ar',
    referenceNow: new Date('2026-11-20T10:00:00'),
  });
  assert.ok(scheduleReply.includes('السبت'));
  assert.ok(scheduleReply.includes('د. هند نبيل'));

  const kbReply = generateLocalSAReply({
    prompt: 'اشرح لي ما هي OSHA',
    screenContext: 'الرئيسية',
    lang: 'ar',
  });
  assert.ok(kbReply.length > 40);
  assert.ok(/OSHA|السلامة|بنك المعلومات/i.test(kbReply));
});
