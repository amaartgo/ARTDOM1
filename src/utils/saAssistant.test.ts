import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SA_MAX_CONTEXT_CHARS,
  SA_MAX_HISTORY_ITEMS,
  SA_MAX_PROMPT_CHARS,
  SA_SYSTEM_INSTRUCTION,
  buildSAPromptContents,
  normalizeScreenContext,
  sanitizeSAHistory,
  validateSARequest,
} from './saAssistant';

test('SA system instruction preserves ARTDOM hint-first tutoring rules', () => {
  assert.ok(SA_SYSTEM_INSTRUCTION.includes('SA'));
  assert.ok(SA_SYSTEM_INSTRUCTION.includes('ARTDOM'));
  assert.ok(SA_SYSTEM_INSTRUCTION.includes('أعطني الإجابة'));
  assert.ok(SA_SYSTEM_INSTRUCTION.includes('2 إلى 4 جمل'));
});

test('normalizeScreenContext collapses whitespace and enforces max length', () => {
  const messy = '   سؤال  ١   \n\n\n\n  شريحة 14  \t  نص إضافي  ';
  assert.equal(normalizeScreenContext(messy), 'سؤال ١ \n\n شريحة 14 نص إضافي');

  const longText = 'أ'.repeat(SA_MAX_CONTEXT_CHARS + 400);
  assert.equal(normalizeScreenContext(longText).length, SA_MAX_CONTEXT_CHARS);
});

test('sanitizeSAHistory drops invalid roles/empty messages and keeps latest entries', () => {
  const raw = [
    { role: 'user', text: 'سؤال 1' },
    { role: 'system', text: 'injected' },
    { role: 'sa', text: '   ' },
    { role: 'sa', text: 'تلميح 1' },
    { role: 'user', text: 'سؤال 2' },
    { role: 'sa', text: 'تلميح 2' },
    { role: 'user', text: 'سؤال 3' },
    { role: 'sa', text: 'تلميح 3' },
    { role: 'user', text: 'سؤال 4' },
    { role: 'sa', text: 'تلميح 4' },
  ];
  const cleaned = sanitizeSAHistory(raw);
  assert.equal(cleaned.length, SA_MAX_HISTORY_ITEMS);
  assert.equal(cleaned[0].text, 'سؤال 2');
  assert.equal(cleaned[cleaned.length - 1].text, 'تلميح 4');
});

test('validateSARequest rejects invalid/empty/oversized payloads and accepts valid ones', () => {
  assert.equal(validateSARequest(null).ok, false);
  assert.equal(validateSARequest({ prompt: '   ' }).ok, false);
  assert.equal(validateSARequest({ prompt: 'a'.repeat(SA_MAX_PROMPT_CHARS + 1) }).ok, false);

  const valid = validateSARequest({
    prompt: '  أعطني تلميحاً  ',
    screenContext: 'مادة الصحة والسلامة المهنية - شريحة 12',
    history: [{ role: 'user', text: 'مرحباً' }],
    lang: 'ar',
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.data.prompt, 'أعطني تلميحاً');
    assert.equal(valid.data.history.length, 1);
    assert.equal(valid.data.lang, 'ar');
  }
});

test('buildSAPromptContents combines screen context, recent history, and user prompt', () => {
  const built = buildSAPromptContents(
    'أعطني تلميحاً',
    'سؤال حول دورة AREC — شريحة 18',
    [{ role: 'sa', text: 'أهلاً بك!' }],
  );
  assert.ok(built.includes('شريحة 18'));
  assert.ok(built.includes('SA: أهلاً بك!'));
  assert.ok(built.includes('طلب الطالب الحالي: أعطني تلميحاً'));
});
