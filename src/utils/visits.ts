export const INITIAL_VISIT_BASE = 1200;
export const INITIAL_VISIT_COUNT = INITIAL_VISIT_BASE + 1;

export const VISIT_LOCAL_COUNT_KEY = 'artdom_total_visits';
export const OLD_VISIT_LOCAL_COUNT_KEY = 'artdom_last_visits_count';
const SESSION_ID_KEY = 'artdom_session_id';

/**
 * Formats a visit count cleanly with Western/Latin digits for tabular consistency
 * across both Arabic and English modes.
 */
export function formatVisitCount(count: number): string {
  const safe = Number.isFinite(count) && count >= 0 ? Math.floor(count) : 0;
  return safe.toLocaleString('en-US');
}

/**
 * Pure helper to compute the next visit count from a persisted numeric value.
 * Baseline is 1200; every new visit increments by 1.
 */
export function incrementVisitCounter(current: number): number {
  const base =
    Number.isFinite(current) && current >= INITIAL_VISIT_BASE
      ? Math.floor(current)
      : INITIAL_VISIT_BASE;
  return base + 1;
}

function readLocalFallbackCount(): number {
  if (typeof window === 'undefined') return INITIAL_VISIT_BASE;
  try {
    const raw =
      window.localStorage.getItem(VISIT_LOCAL_COUNT_KEY) ||
      window.localStorage.getItem(OLD_VISIT_LOCAL_COUNT_KEY) ||
      window.localStorage.getItem('artdom_visit_local_count_v4');
    const parsed = raw ? Number.parseInt(raw, 10) : INITIAL_VISIT_BASE;
    return Number.isFinite(parsed) && parsed >= INITIAL_VISIT_BASE ? parsed : INITIAL_VISIT_BASE;
  } catch {
    return INITIAL_VISIT_BASE;
  }
}

function writeLocalFallbackCount(count: number): void {
  if (typeof window === 'undefined') return;
  try {
    const safe = Math.max(INITIAL_VISIT_BASE, Math.floor(count));
    window.localStorage.setItem(VISIT_LOCAL_COUNT_KEY, String(safe));
    window.localStorage.setItem(OLD_VISIT_LOCAL_COUNT_KEY, String(safe));
  } catch {
    // Ignore storage restrictions
  }
}

function getOrCreateSessionId(): string {
  if (typeof window === 'undefined') return 'server-side';
  try {
    let sid = window.localStorage.getItem(SESSION_ID_KEY);
    if (!sid) {
      sid = Math.random().toString(36).substring(2, 11) + Date.now().toString(36);
      window.localStorage.setItem(SESSION_ID_KEY, sid);
    }
    return sid;
  } catch {
    return 'fallback-sid';
  }
}

/**
 * Registers a platform visit on every page load/refresh/new tab via `/api/visits`.
 * Compares server count, localStorage (artdom_total_visits), and minimum 1200 using Math.max, increments by 1, and saves immediately.
 */
export async function registerPlatformVisit(): Promise<number> {
  const clientCount = readLocalFallbackCount();
  const nextLocal = incrementVisitCounter(clientCount);
  writeLocalFallbackCount(nextLocal);

  try {
    const response = await fetch('/api/visits', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ clientCount }),
    });

    if (response.ok) {
      const data = (await response.json()) as { count?: unknown };
      if (typeof data.count === 'number' && Number.isFinite(data.count) && data.count >= INITIAL_VISIT_BASE) {
        const count = Math.max(INITIAL_VISIT_BASE, nextLocal, Math.floor(data.count));
        writeLocalFallbackCount(count);
        return count;
      }
    }
  } catch {
    // Graceful offline fallback below
  }

  return nextLocal;
}

/**
 * Sends online session heartbeat to track live online users.
 */
export async function sendOnlineHeartbeat(): Promise<number> {
  const sessionId = getOrCreateSessionId();
  try {
    const res = await fetch('/api/online-heartbeat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ sessionId }),
    });
    if (res.ok) {
      const data = (await res.json()) as { onlineCount?: unknown };
      if (typeof data.onlineCount === 'number' && Number.isFinite(data.onlineCount)) {
        return Math.max(1, Math.floor(data.onlineCount));
      }
    }
  } catch {
    // offline fallback
  }
  return 1;
}
