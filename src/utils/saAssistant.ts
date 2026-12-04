export type SARole = 'user' | 'sa';

export interface SAMessage {
  role: SARole;
  text: string;
}

export interface SAAssistantRequest {
  prompt: string;
  screenContext?: string;
  history?: SAMessage[];
  lang?: 'ar' | 'en';
}

export interface SAAssistantResponse {
  reply?: string;
  error?: string;
  code?: string;
}

export const SA_MAX_PROMPT_CHARS = 600;
export const SA_MAX_CONTEXT_CHARS = 1500;
export const SA_MAX_HISTORY_ITEMS = 6;
export const SA_MAX_HISTORY_MSG_CHARS = 500;

export const SA_SYSTEM_INSTRUCTION = `أنت "SA" مساعد ذكي تعليمي داخل منصة ARTDOM.
مهمتك مساعدة الطالب على فهم السؤال بنفسه من خلال تلميحات وشرح واضح، دون إعطاء الإجابة مباشرة إلا إذا طلبها صراحة.

قواعد الرد:
- أجب دائماً بالعربية الفصحى البسيطة (وإذا كتب الطالب سؤاله بالإنجليزية يمكنك الإجابة بالإنجليزية البسيطة بنفس القواعد التربوية).
- اجعل الرد قصيراً (2 إلى 4 جمل فقط).
- أعطِ تلميحاً يساعد الطالب على التفكير، ولا تكشف الإجابة إلا إذا قال "أعطني الإجابة" أو طلب الإجابة صراحة.
- إذا وُجد رقم شريحة في محتوى الشاشة، اذكره بشكل طبيعي.
- أعد صياغة الشرح الأصلي بطريقة أبسط أو بمثال عملي.
- استخدم أسلوباً ودياً ومشجعاً، واكتب بنص واضح دون رموز تنسيق مثل النجمات (**).`;

export function normalizeScreenContext(
  rawText: string,
  maxChars: number = SA_MAX_CONTEXT_CHARS,
): string {
  if (!rawText || typeof rawText !== 'string') return '';
  const collapsed = rawText
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return collapsed.slice(0, Math.max(0, maxChars));
}

export function sanitizeSAHistory(rawHistory: unknown): SAMessage[] {
  if (!Array.isArray(rawHistory)) return [];
  const cleaned: SAMessage[] = [];
  for (const entry of rawHistory) {
    if (!entry || typeof entry !== 'object') continue;
    const role = (entry as { role?: unknown }).role;
    const text = (entry as { text?: unknown }).text;
    if ((role !== 'user' && role !== 'sa') || typeof text !== 'string') continue;
    const trimmed = text.trim();
    if (!trimmed) continue;
    cleaned.push({
      role,
      text: trimmed.slice(0, SA_MAX_HISTORY_MSG_CHARS),
    });
  }
  return cleaned.slice(-SA_MAX_HISTORY_ITEMS);
}

export function validateSARequest(
  body: unknown,
):
  | {
      ok: true;
      data: {
        prompt: string;
        screenContext: string;
        history: SAMessage[];
        lang: 'ar' | 'en';
      };
    }
  | { ok: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'الطلب غير صالح.' };
  }

  const rawPrompt = (body as { prompt?: unknown }).prompt;
  if (typeof rawPrompt !== 'string' || rawPrompt.trim().length === 0) {
    return { ok: false, error: 'يرجى كتابة سؤالك أو طلبك أولاً.' };
  }

  const prompt = rawPrompt.trim();
  if (prompt.length > SA_MAX_PROMPT_CHARS) {
    return {
      ok: false,
      error: `الرسالة طويلة جداً (الحد الأقصى ${SA_MAX_PROMPT_CHARS} حرفاً).`,
    };
  }

  const rawContext = (body as { screenContext?: unknown }).screenContext;
  const screenContext =
    typeof rawContext === 'string' ? normalizeScreenContext(rawContext, SA_MAX_CONTEXT_CHARS) : '';

  const history = sanitizeSAHistory((body as { history?: unknown }).history);
  const rawLang = (body as { lang?: unknown }).lang;
  const lang: 'ar' | 'en' = rawLang === 'en' ? 'en' : 'ar';

  return {
    ok: true,
    data: {
      prompt,
      screenContext,
      history,
      lang,
    },
  };
}

export function buildSAPromptContents(
  prompt: string,
  screenContext: string,
  history: readonly SAMessage[] = [],
): string {
  const parts: string[] = [];

  if (screenContext.trim()) {
    parts.push(`محتوى الشاشة الحالية للطالب:\n${screenContext.trim()}`);
  }

  if (history.length > 0) {
    const transcript = history
      .map((m) => `${m.role === 'user' ? 'الطالب' : 'SA'}: ${m.text}`)
      .join('\n');
    parts.push(`سياق المحادثة السابقة:\n${transcript}`);
  }

  parts.push(`طلب الطالب الحالي: ${prompt.trim()}`);
  return parts.join('\n\n');
}
