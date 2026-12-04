import { createSeededRandom, shuffleWithSeed } from './engine';

export type BrainGameId = 'memory' | 'sequence' | 'sprint' | 'stroop' | 'pattern' | 'math';

export const ALL_BRAIN_GAME_IDS: readonly BrainGameId[] = [
  'memory',
  'sequence',
  'sprint',
  'stroop',
  'pattern',
  'math',
];

export type MemorySymbolId =
  | 'compass'
  | 'crown'
  | 'sun'
  | 'flame'
  | 'leaf'
  | 'star'
  | 'gem'
  | 'anchor';

export interface MemoryCardItem {
  uid: string;
  symbol: MemorySymbolId;
  matched: boolean;
}

export interface BrainGameBests {
  memoryBestMoves6: number | null;
  memoryBestMoves8: number | null;
  sequenceBestLevel: number;
  sprintBestMs16: number | null;
  sprintBestMs25: number | null;
  stroopBestScore: number;
  patternBestLevel: number;
  mathBestScore: number;
}

export const MEMORY_SYMBOLS: readonly MemorySymbolId[] = [
  'compass',
  'crown',
  'sun',
  'flame',
  'leaf',
  'star',
  'gem',
  'anchor',
];

const BRAIN_BESTS_STORAGE_KEY = 'artdom_brain_games_bests_v1';

export function createInitialBrainBests(): BrainGameBests {
  return {
    memoryBestMoves6: null,
    memoryBestMoves8: null,
    sequenceBestLevel: 0,
    sprintBestMs16: null,
    sprintBestMs25: null,
    stroopBestScore: 0,
    patternBestLevel: 0,
    mathBestScore: 0,
  };
}

export function loadBrainGameBests(): BrainGameBests {
  if (typeof window === 'undefined') return createInitialBrainBests();
  try {
    const raw = window.localStorage.getItem(BRAIN_BESTS_STORAGE_KEY);
    if (!raw) return createInitialBrainBests();
    const parsed = JSON.parse(raw) as Partial<BrainGameBests>;
    return {
      ...createInitialBrainBests(),
      ...parsed,
    };
  } catch {
    return createInitialBrainBests();
  }
}

export function saveBrainGameBests(bests: BrainGameBests): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(BRAIN_BESTS_STORAGE_KEY, JSON.stringify(bests));
  } catch {
    // Ignore storage restrictions
  }
}

export function pickRandomOtherGame(current: BrainGameId, seed?: number): BrainGameId {
  const candidates = ALL_BRAIN_GAME_IDS.filter((id) => id !== current);
  const rand = seed !== undefined ? createSeededRandom(seed) : Math.random;
  return candidates[Math.floor(rand() * candidates.length)] ?? candidates[0];
}

// ============================================================================
// Game 1: Memory Card Match (تطابق البطاقات)
// ============================================================================

export function createMemoryDeck(pairCount: 6 | 8, seed?: number): MemoryCardItem[] {
  const chosen = MEMORY_SYMBOLS.slice(0, pairCount);
  const raw: MemoryCardItem[] = [];
  for (const symbol of chosen) {
    raw.push({ uid: `${symbol}-a`, symbol, matched: false });
    raw.push({ uid: `${symbol}-b`, symbol, matched: false });
  }
  return shuffleWithSeed(raw, seed);
}

export function isCardPairMatch(a: MemoryCardItem, b: MemoryCardItem): boolean {
  return a.uid !== b.uid && a.symbol === b.symbol;
}

export function calculateMemoryStars(moves: number, pairCount: number): 1 | 2 | 3 {
  if (moves <= Math.ceil(pairCount * 1.5)) return 3;
  if (moves <= Math.ceil(pairCount * 2.25)) return 2;
  return 1;
}

// ============================================================================
// Game 2: Color & Tone Sequence (تسلسل الأضواء)
// ============================================================================

export function appendSequenceStep(sequence: readonly number[], seed?: number): number[] {
  const rand = seed !== undefined ? createSeededRandom(seed) : Math.random;
  const nextPad = Math.floor(rand() * 4);
  return [...sequence, nextPad];
}

export type SequenceInputOutcome = 'continue' | 'round_complete' | 'wrong';

export function evaluateSequenceInput(
  sequence: readonly number[],
  inputIndex: number,
  padIndex: number,
): SequenceInputOutcome {
  if (inputIndex < 0 || inputIndex >= sequence.length) return 'wrong';
  if (sequence[inputIndex] !== padIndex) return 'wrong';
  return inputIndex + 1 === sequence.length ? 'round_complete' : 'continue';
}

// ============================================================================
// Game 3: Number Sprint / Schulte Grid (مطاردة الأرقام)
// ============================================================================

export function createNumberSprintBoard(gridSize: 4 | 5, seed?: number): number[] {
  const total = gridSize * gridSize;
  const nums = Array.from({ length: total }, (_, idx) => idx + 1);
  return shuffleWithSeed(nums, seed);
}

export type SprintTapOutcome = 'advance' | 'complete' | 'wrong';

export function evaluateNumberSprintTap(
  expectedNext: number,
  tappedValue: number,
  totalCount: number,
): SprintTapOutcome {
  if (tappedValue !== expectedNext) return 'wrong';
  return expectedNext >= totalCount ? 'complete' : 'advance';
}

export function formatSprintTime(ms: number): string {
  const safe = Math.max(0, ms);
  return `${(safe / 1000).toFixed(1)}s`;
}

// ============================================================================
// Game 4: Color Trick / Stroop Reflex (تحدي خداع الألوان)
// ============================================================================

export type StroopColorId = 'emerald' | 'cobalt' | 'amber' | 'crimson';

export const STROOP_COLORS: readonly StroopColorId[] = [
  'emerald',
  'cobalt',
  'amber',
  'crimson',
];

export interface StroopRound {
  wordColor: StroopColorId;
  inkColor: StroopColorId;
  isMismatch: boolean;
}

export function generateStroopRound(seed?: number, forceMismatch?: boolean): StroopRound {
  const rand = seed !== undefined ? createSeededRandom(seed) : Math.random;
  const wordColor = STROOP_COLORS[Math.floor(rand() * STROOP_COLORS.length)];
  const shouldMismatch = forceMismatch !== undefined ? forceMismatch : rand() < 0.75;

  let inkColor: StroopColorId = wordColor;
  if (shouldMismatch) {
    const others = STROOP_COLORS.filter((c) => c !== wordColor);
    inkColor = others[Math.floor(rand() * others.length)];
  }

  return {
    wordColor,
    inkColor,
    isMismatch: wordColor !== inkColor,
  };
}

export function evaluateStroopAnswer(
  round: StroopRound,
  chosenColor: StroopColorId,
  currentStreak: number,
): { correct: boolean; pointsEarned: number; nextStreak: number; multiplier: number } {
  if (chosenColor !== round.inkColor) {
    return { correct: false, pointsEarned: 0, nextStreak: 0, multiplier: 1 };
  }
  const nextStreak = currentStreak + 1;
  const multiplier = Math.min(3, 1 + Math.floor(nextStreak / 3));
  return {
    correct: true,
    pointsEarned: 10 * multiplier,
    nextStreak,
    multiplier,
  };
}

// ============================================================================
// Game 5: Spatial Flash Matrix / Pattern Memory (الوميض المكاني)
// ============================================================================

export interface PatternLevelSpec {
  gridSize: 3 | 4 | 5;
  targetCount: number;
  previewMs: number;
}

export interface PatternRound {
  level: number;
  gridSize: 3 | 4 | 5;
  targetIndices: number[];
  previewMs: number;
}

export function getPatternLevelSpec(level: number): PatternLevelSpec {
  const safeLevel = Math.max(1, Math.floor(level));
  if (safeLevel <= 2) {
    return { gridSize: 3, targetCount: 2 + safeLevel, previewMs: 1300 };
  }
  if (safeLevel <= 5) {
    return { gridSize: 4, targetCount: 1 + safeLevel, previewMs: 1450 };
  }
  return {
    gridSize: 5,
    targetCount: Math.min(11, safeLevel),
    previewMs: 1600,
  };
}

export function createPatternRound(level: number, seed?: number): PatternRound {
  const spec = getPatternLevelSpec(level);
  const totalCells = spec.gridSize * spec.gridSize;
  const indices = Array.from({ length: totalCells }, (_, i) => i);
  const shuffled = shuffleWithSeed(indices, seed);
  const targetIndices = shuffled.slice(0, spec.targetCount).sort((a, b) => a - b);
  return {
    level: Math.max(1, Math.floor(level)),
    gridSize: spec.gridSize,
    targetIndices,
    previewMs: spec.previewMs,
  };
}

export type PatternTapOutcome = 'already' | 'wrong' | 'hit' | 'level_complete';

export function evaluatePatternTileTap(
  targetIndices: readonly number[],
  foundIndices: readonly number[],
  tappedIndex: number,
): PatternTapOutcome {
  if (foundIndices.includes(tappedIndex)) return 'already';
  if (!targetIndices.includes(tappedIndex)) return 'wrong';
  return foundIndices.length + 1 >= targetIndices.length ? 'level_complete' : 'hit';
}

// ============================================================================
// Game 6: Quick Mental Math Sprint (سباق الحساب الذهني)
// ============================================================================

export interface MentalMathQuestion {
  expression: string;
  answer: number;
  options: number[];
}

export function generateMentalMathQuestion(streak: number, seed?: number): MentalMathQuestion {
  const rand = seed !== undefined ? createSeededRandom(seed) : Math.random;
  const opRoll = rand();

  let a = 0;
  let b = 0;
  let expression = '';
  let answer = 0;

  if (streak >= 3 && opRoll > 0.58) {
    a = 3 + Math.floor(rand() * (streak >= 8 ? 10 : 7));
    b = 3 + Math.floor(rand() * 8);
    answer = a * b;
    expression = `${a} × ${b}`;
  } else if (opRoll > 0.45) {
    const maxVal = streak >= 6 ? 65 : 35;
    a = 12 + Math.floor(rand() * maxVal);
    b = 4 + Math.floor(rand() * Math.max(5, a - 4));
    answer = a - b;
    expression = `${a} − ${b}`;
  } else {
    const maxVal = streak >= 6 ? 55 : 28;
    a = 6 + Math.floor(rand() * maxVal);
    b = 5 + Math.floor(rand() * maxVal);
    answer = a + b;
    expression = `${a} + ${b}`;
  }

  const distractors = new Set<number>([answer]);
  const offsets = [-10, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 10];
  let guard = 0;
  while (distractors.size < 4 && guard < 40) {
    guard++;
    const delta = offsets[Math.floor(rand() * offsets.length)];
    const candidate = answer + delta;
    if (candidate >= 0 && candidate !== answer) {
      distractors.add(candidate);
    }
  }
  let fallback = answer + 1;
  while (distractors.size < 4) {
    distractors.add(fallback);
    fallback++;
  }

  const options = shuffleWithSeed(
    Array.from(distractors),
    seed !== undefined ? seed + 31 : undefined,
  );
  return { expression, answer, options };
}

export function evaluateMentalMathAnswer(
  question: MentalMathQuestion,
  chosenValue: number,
  currentStreak: number,
): { correct: boolean; pointsEarned: number; nextStreak: number; multiplier: number } {
  if (chosenValue !== question.answer) {
    return { correct: false, pointsEarned: 0, nextStreak: 0, multiplier: 1 };
  }
  const nextStreak = currentStreak + 1;
  const multiplier = Math.min(3, 1 + Math.floor(nextStreak / 3));
  return {
    correct: true,
    pointsEarned: 15 * multiplier,
    nextStreak,
    multiplier,
  };
}
