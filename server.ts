import 'dotenv/config';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import {
  SA_SYSTEM_INSTRUCTION,
  buildSAPromptContents,
  validateSARequest,
} from './src/utils/saAssistant.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT ?? 3000);
const VISITS_FILE = path.join(__dirname, '.artdom-visits.json');
const INITIAL_VISIT_BASE = 1200;

const activeSessions = new Map<string, number>();

function cleanupSessions() {
  const now = Date.now();
  for (const [sid, ts] of activeSessions.entries()) {
    if (now - ts > 45000) {
      activeSessions.delete(sid);
    }
  }
}

function getActiveOnlineCount(): number {
  cleanupSessions();
  return Math.max(1, activeSessions.size);
}

const SA_GEMINI_MODELS = [
  { model: 'gemini-3.1-flash-lite', thinkingLevel: undefined },
  { model: 'gemini-4-hydrogen', thinkingLevel: ThinkingLevel.LOW },
] as const;

let visitCountCache: number | null = null;
let writeQueue: Promise<void> = Promise.resolve();

function extractGeminiErrorStatus(err: unknown): number {
  const errObj = err as { status?: unknown; code?: unknown; message?: unknown } | null;
  if (typeof errObj?.status === 'number') return errObj.status;
  if (typeof errObj?.code === 'number') return errObj.code;
  const msg = typeof errObj?.message === 'string' ? errObj.message : String(err ?? '');
  if (/RESOURCE_EXHAUSTED|\b429\b/i.test(msg)) return 429;
  if (/PERMISSION_DENIED|\b403\b/i.test(msg)) return 403;
  if (/API_KEY_INVALID|INVALID_ARGUMENT|\b400\b/i.test(msg)) return 400;
  if (/NOT_FOUND|\b404\b/i.test(msg)) return 404;
  if (/UNAVAILABLE|\b503\b/i.test(msg)) return 503;
  return 502;
}

async function generateSAReplyWithRetry(
  ai: GoogleGenAI,
  contents: string,
): Promise<string | undefined> {
  let lastError: unknown;

  for (const candidate of SA_GEMINI_MODELS) {
    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        const config = candidate.thinkingLevel
          ? {
              systemInstruction: SA_SYSTEM_INSTRUCTION,
              thinkingConfig: { thinkingLevel: candidate.thinkingLevel },
            }
          : {
              systemInstruction: SA_SYSTEM_INSTRUCTION,
            };

        const response = await ai.models.generateContent({
          model: candidate.model,
          contents,
          config,
        });
        const text = response.text?.trim();
        if (text) return text;
      } catch (err) {
        lastError = err;
        const status = extractGeminiErrorStatus(err);
        // If quota exhausted or model unavailable, try the next fallback model immediately
        if (status === 429 || status === 404) {
          break;
        }
        const isTransient = status === 500 || status === 502 || status === 503 || status === 504;
        if (!isTransient) {
          throw err;
        }
        if (attempt === 0) {
          await new Promise((resolve) => setTimeout(resolve, 500));
        }
      }
    }
  }

  if (lastError) throw lastError;
  return undefined;
}

async function loadVisitCount(): Promise<number> {
  if (visitCountCache !== null) return visitCountCache;
  try {
    const raw = await fs.readFile(VISITS_FILE, 'utf8');
    const parsed = JSON.parse(raw) as { count?: unknown };
    if (
      typeof parsed.count === 'number' &&
      Number.isFinite(parsed.count) &&
      parsed.count >= INITIAL_VISIT_BASE
    ) {
      visitCountCache = Math.floor(parsed.count);
      return visitCountCache;
    }
  } catch {
    // First run or unreadable file — initialize cleanly at 700
  }
  visitCountCache = INITIAL_VISIT_BASE;
  return visitCountCache;
}

function persistVisitCount(nextCount: number): Promise<void> {
  writeQueue = writeQueue
    .then(async () => {
      const payload = JSON.stringify({
        count: nextCount,
        updatedAt: new Date().toISOString(),
      });
      await fs.writeFile(VISITS_FILE, payload, 'utf8');
    })
    .catch(() => {
      // Non-fatal persistence error; keep serving in-memory count
    });
  return writeQueue;
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json());

  app.get('/api/visits', async (_req, res) => {
    const count = await loadVisitCount();
    res.setHeader('Cache-Control', 'no-store');
    res.json({ count: Math.max(INITIAL_VISIT_BASE, count) });
  });

  app.post('/api/visits', async (req, res) => {
    const serverCount = await loadVisitCount();
    const bodyClientCount = Number(req.body?.clientCount);
    const clientCount = Number.isFinite(bodyClientCount) ? bodyClientCount : INITIAL_VISIT_BASE;
    const current = Math.max(serverCount, clientCount, INITIAL_VISIT_BASE);
    const nextCount = current + 1;
    visitCountCache = nextCount;
    await persistVisitCount(nextCount);
    res.setHeader('Cache-Control', 'no-store');
    res.json({ count: nextCount });
  });

  app.get('/api/online', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({ onlineCount: getActiveOnlineCount() });
  });

  app.post('/api/online-heartbeat', (req, res) => {
    const sessionId = typeof req.body?.sessionId === 'string' ? req.body.sessionId : 'anonymous';
    activeSessions.set(sessionId, Date.now());
    res.setHeader('Cache-Control', 'no-store');
    res.json({ onlineCount: getActiveOnlineCount() });
  });

  app.post('/api/sa-assistant', async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    const parsed = validateSARequest(req.body);
    if (!parsed.ok) {
      res.status(400).json({ error: parsed.error });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      res.status(503).json({
        error:
          parsed.data.lang === 'en'
            ? 'SA assistant is not configured yet. Please check GEMINI_API_KEY in Settings > Secrets.'
            : 'المساعد SA غير مفعّل بعد، يرجى التحقق من إعداد مفتاح Gemini في Settings > Secrets.',
        code: 'MISSING_API_KEY',
      });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const contents = buildSAPromptContents(
        parsed.data.prompt,
        parsed.data.screenContext,
        parsed.data.history,
      );

      const reply = await generateSAReplyWithRetry(ai, contents);
      if (!reply) {
        res.status(502).json({
          error:
            parsed.data.lang === 'en'
              ? 'SA could not generate a hint right now. Please try again.'
              : 'عذراً، لم يتمكن المساعد SA من صياغة التلميح الآن. حاول مرة أخرى.',
        });
        return;
      }

      res.json({ reply });
    } catch (err: unknown) {
      const status = extractGeminiErrorStatus(err);
      const errMsg = err instanceof Error ? err.message : String(err);
      console.error('SA assistant Gemini error:', status, errMsg.slice(0, 300));

      if (status === 429) {
        res.status(429).json({
          error:
            parsed.data.lang === 'en'
              ? 'SA reached the free-tier daily quota. Wait a moment or select a billing-enabled API key in Settings > Secrets to increase your quota.'
              : 'بلغ المساعد SA حد الاستخدام المجاني اليومي. يمكنك الانتظار قليلاً أو اختيار مفتاح API مفعّل عليه الفوترة من Settings > Secrets لزيادة الحصة.',
          code: 'RATE_LIMITED',
        });
        return;
      }

      if (status === 400 || status === 403) {
        res.status(status).json({
          error:
            parsed.data.lang === 'en'
              ? 'Could not authenticate with Gemini API. Please check your key in Settings > Secrets.'
              : 'تعذّر التحقق من مفتاح Gemini API، يرجى مراجعته من لوحة Settings > Secrets.',
          code: 'AUTH_ERROR',
        });
        return;
      }

      if (status === 404) {
        res.status(404).json({
          error:
            parsed.data.lang === 'en'
              ? 'The configured SA AI model is currently unavailable.'
              : 'نموذج الذكاء الاصطناعي للمساعد SA غير متاح حالياً.',
          code: 'MODEL_NOT_FOUND',
        });
        return;
      }

      res.status(502).json({
        error:
          parsed.data.lang === 'en'
            ? 'Connection error while contacting SA assistant. Please try again.'
            : 'حدث خطأ أثناء الاتصال بالمساعد SA، يرجى المحاولة مرة أخرى.',
      });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR === 'true' ? false : undefined,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ARTDOM server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start ARTDOM server:', err);
  process.exit(1);
});
