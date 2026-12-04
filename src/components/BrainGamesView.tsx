import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Anchor,
  ArrowLeft,
  ArrowRight,
  Brain,
  Calculator,
  Check,
  Compass,
  Crown,
  Flame,
  Gamepad2,
  Gem,
  Grid3X3,
  LayoutGrid,
  Leaf,
  Palette,
  Play,
  RotateCcw,
  Shuffle,
  Sparkles,
  Star,
  Sun,
  Trophy,
  Zap,
} from 'lucide-react';
import {
  appendSequenceStep,
  calculateMemoryStars,
  createMemoryDeck,
  createNumberSprintBoard,
  evaluateNumberSprintTap,
  evaluateSequenceInput,
  formatSprintTime,
  isCardPairMatch,
  loadBrainGameBests,
  pickRandomOtherGame,
  saveBrainGameBests,
  type BrainGameBests,
  type BrainGameId,
  type MemoryCardItem,
  type MemorySymbolId,
} from '../game/brainGames';
import { formatClock } from '../game/engine';
import { UI_COPY, type Language } from '../i18n/translations';
import { soundEngine } from '../utils/sound';
import { ColorStroopGame, PatternMatrixGame, QuickMathGame } from './BrainGamesExtra';

interface BrainGamesViewProps {
  lang: Language;
  onExitHome: () => void;
  onBackToStudy: () => void;
}

const SYMBOL_STYLE: Record<
  MemorySymbolId,
  { color: string; bg: string; border: string; arName: string; enName: string }
> = {
  compass: {
    color: '#142D8C',
    bg: 'rgba(20, 45, 140, 0.12)',
    border: 'rgba(20, 45, 140, 0.35)',
    arName: 'بوصلة',
    enName: 'Compass',
  },
  crown: {
    color: '#D97706',
    bg: 'rgba(245, 158, 11, 0.14)',
    border: 'rgba(245, 158, 11, 0.4)',
    arName: 'تاج',
    enName: 'Crown',
  },
  sun: {
    color: '#EA580C',
    bg: 'rgba(234, 88, 12, 0.13)',
    border: 'rgba(234, 88, 12, 0.36)',
    arName: 'شمس',
    enName: 'Sun',
  },
  flame: {
    color: '#DC2626',
    bg: 'rgba(220, 38, 38, 0.12)',
    border: 'rgba(220, 38, 38, 0.35)',
    arName: 'شعلة',
    enName: 'Flame',
  },
  leaf: {
    color: '#008F72',
    bg: 'rgba(0, 168, 132, 0.14)',
    border: 'rgba(0, 168, 132, 0.4)',
    arName: 'ورقة',
    enName: 'Leaf',
  },
  star: {
    color: '#7C3AED',
    bg: 'rgba(124, 58, 237, 0.12)',
    border: 'rgba(124, 58, 237, 0.36)',
    arName: 'نجمة',
    enName: 'Star',
  },
  gem: {
    color: '#0284C7',
    bg: 'rgba(31, 168, 224, 0.14)',
    border: 'rgba(31, 168, 224, 0.42)',
    arName: 'جوهرة',
    enName: 'Gem',
  },
  anchor: {
    color: '#0F766E',
    bg: 'rgba(15, 118, 110, 0.13)',
    border: 'rgba(15, 118, 110, 0.36)',
    arName: 'مرساة',
    enName: 'Anchor',
  },
};

function MemorySymbolIcon({ symbol, className }: { symbol: MemorySymbolId; className?: string }) {
  switch (symbol) {
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'crown':
      return <Crown className={className} aria-hidden="true" />;
    case 'sun':
      return <Sun className={className} aria-hidden="true" />;
    case 'flame':
      return <Flame className={className} aria-hidden="true" />;
    case 'leaf':
      return <Leaf className={className} aria-hidden="true" />;
    case 'star':
      return <Star className={className} aria-hidden="true" />;
    case 'gem':
      return <Gem className={className} aria-hidden="true" />;
    default:
      return <Anchor className={className} aria-hidden="true" />;
  }
}

// ============================================================================
// Sub-game 1: Visual Memory Match
// ============================================================================
function MemoryMatchGame({
  lang,
  bests,
  onUpdateBests,
}: {
  lang: Language;
  bests: BrainGameBests;
  onUpdateBests: (updater: (prev: BrainGameBests) => BrainGameBests) => void;
}) {
  const m = UI_COPY[lang].games.memory;
  const [pairCount, setPairCount] = useState<6 | 8>(6);
  const [cards, setCards] = useState<MemoryCardItem[]>(() => createMemoryDeck(6));
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [started, setStarted] = useState(false);
  const [won, setWon] = useState(false);
  const lockRef = useRef(false);
  const timeoutRef = useRef<number | null>(null);

  const matchedPairs = cards.filter((c) => c.matched).length / 2;
  const bestMoves = pairCount === 6 ? bests.memoryBestMoves6 : bests.memoryBestMoves8;

  const resetBoard = useCallback((nextPairs: 6 | 8) => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    lockRef.current = false;
    setPairCount(nextPairs);
    setCards(createMemoryDeck(nextPairs));
    setFlippedIndices([]);
    setMoves(0);
    setElapsedSec(0);
    setStarted(false);
    setWon(false);
  }, []);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!started || won) return;
    const id = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [started, won]);

  const handleCardClick = (idx: number) => {
    if (lockRef.current || won) return;
    const target = cards[idx];
    if (!target || target.matched || flippedIndices.includes(idx)) return;

    if (!started) setStarted(true);
    soundEngine.playClick();

    const nextFlipped = [...flippedIndices, idx];
    setFlippedIndices(nextFlipped);

    if (nextFlipped.length === 2) {
      lockRef.current = true;
      const nextMoves = moves + 1;
      setMoves(nextMoves);

      const [firstIdx, secondIdx] = nextFlipped;
      const firstCard = cards[firstIdx];
      const secondCard = cards[secondIdx];

      if (isCardPairMatch(firstCard, secondCard)) {
        timeoutRef.current = window.setTimeout(() => {
          soundEngine.playCorrect();
          setCards((prev) => {
            const updated = prev.map((c, i) =>
              i === firstIdx || i === secondIdx ? { ...c, matched: true } : c,
            );
            const allMatched = updated.every((c) => c.matched);
            if (allMatched) {
              setWon(true);
              soundEngine.playVictory();
              onUpdateBests((prevBests) => {
                if (pairCount === 6) {
                  const best =
                    prevBests.memoryBestMoves6 === null
                      ? nextMoves
                      : Math.min(prevBests.memoryBestMoves6, nextMoves);
                  return { ...prevBests, memoryBestMoves6: best };
                }
                const best =
                  prevBests.memoryBestMoves8 === null
                    ? nextMoves
                    : Math.min(prevBests.memoryBestMoves8, nextMoves);
                return { ...prevBests, memoryBestMoves8: best };
              });
            }
            return updated;
          });
          setFlippedIndices([]);
          lockRef.current = false;
        }, 280);
      } else {
        timeoutRef.current = window.setTimeout(() => {
          setFlippedIndices([]);
          lockRef.current = false;
        }, 720);
      }
    }
  };

  const stars = won ? calculateMemoryStars(moves, pairCount) : 0;

  return (
    <div className="space-y-5" data-testid="game-memory">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-[#0F2942]">{m.title}</h2>
          <p className="mt-1 text-xs font-medium text-[#46607A] sm:text-sm">{m.desc}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {([6, 8] as const).map((size) => (
            <button
              key={size}
              type="button"
              aria-pressed={pairCount === size}
              onClick={() => {
                soundEngine.playClick();
                resetBoard(size);
              }}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                pairCount === size
                  ? 'bg-[#142D8C] text-white'
                  : 'border border-[#0F2942]/12 bg-white text-[#334E68] hover:text-[#0F2942]'
              }`}
            >
              {size === 6 ? m.easy6 : m.medium8}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              resetBoard(pairCount);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#0F2942]/15 bg-white px-3.5 py-2 text-xs font-bold text-[#0F2942] hover:bg-[#0F2942]/5"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{m.restartBtn}</span>
          </button>
        </div>
      </div>

      {/* Unified HUD Strip */}
      <dl className="grid grid-cols-2 gap-3 rounded-2xl border border-[#0F2942]/10 bg-white/85 p-4 text-center sm:grid-cols-4">
        <div>
          <dt className="text-[11px] font-bold text-[#46607A]">{m.movesLabel}</dt>
          <dd
            data-testid="memory-moves"
            className="mt-0.5 font-mono text-xl font-black text-[#0F2942] tabular-nums"
          >
            {moves}
          </dd>
        </div>
        <div>
          <dt className="text-[11px] font-bold text-[#46607A]">{m.pairsLabel}</dt>
          <dd className="mt-0.5 font-mono text-xl font-black text-[#007A65] tabular-nums">
            {matchedPairs} / {pairCount}
          </dd>
        </div>
        <div>
          <dt className="text-[11px] font-bold text-[#46607A]">{m.timeLabel}</dt>
          <dd dir="ltr" className="mt-0.5 font-mono text-xl font-black text-[#142D8C] tabular-nums">
            {formatClock(elapsedSec)}
          </dd>
        </div>
        <div>
          <dt className="text-[11px] font-bold text-[#46607A]">{m.bestLabel}</dt>
          <dd className="mt-0.5 font-mono text-xl font-black text-[#007A65] tabular-nums">
            {bestMoves !== null ? bestMoves : '—'}
          </dd>
        </div>
      </dl>

      {/* Victory Banner */}
      {won && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#00A884]/40 bg-[#00A884]/12 p-5"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#00A884] text-white shadow-sm">
              <Trophy className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <div className="flex items-center gap-1">
                {[1, 2, 3].map((n) => (
                  <Star
                    key={n}
                    className={`h-4 w-4 ${
                      n <= stars ? 'fill-amber-400 text-amber-500' : 'text-[#0F2942]/20'
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="mt-1 text-base font-black text-[#0F2942]">{m.winTitle}</p>
              <p className="text-xs font-semibold text-[#334E68] tabular-nums">
                {m.winSummaryPrefix} {moves} {m.winMovesWord} {formatClock(elapsedSec)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              resetBoard(pairCount);
            }}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#142D8C] px-5 py-2.5 text-sm font-extrabold text-white hover:bg-[#0F2370]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{m.playAgainBtn}</span>
          </button>
        </div>
      )}

      {/* Card Grid */}
      <div
        className="mx-auto grid max-w-2xl grid-cols-4 gap-3 sm:gap-4"
        data-testid="memory-board"
      >
        {cards.map((card, idx) => {
          const isRevealed = card.matched || flippedIndices.includes(idx);
          const style = SYMBOL_STYLE[card.symbol];
          const labelName = lang === 'en' ? style.enName : style.arName;

          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleCardClick(idx)}
              aria-pressed={isRevealed}
              aria-label={
                isRevealed
                  ? `${labelName}${card.matched ? ` ${m.cardMatchedSuffix}` : ''}`
                  : `${m.cardBackAria} ${idx + 1}`
              }
              className={`group relative flex aspect-square flex-col items-center justify-center rounded-2xl border-2 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D8C] ${
                card.matched
                  ? 'scale-[0.97] border-[#00A884] bg-[#00A884]/12 shadow-xs'
                  : isRevealed
                    ? 'scale-[1.02] bg-white shadow-md'
                    : 'border-[#142D8C]/20 bg-gradient-to-br from-[#142D8C] to-[#1FA8E0] text-white shadow-sm hover:-translate-y-0.5 hover:shadow-md'
              }`}
              style={
                isRevealed && !card.matched
                  ? { borderColor: style.border, backgroundColor: style.bg }
                  : undefined
              }
            >
              {isRevealed ? (
                <>
                  <span style={{ color: style.color }}>
                    <MemorySymbolIcon symbol={card.symbol} className="h-8 w-8 sm:h-10 sm:w-10" />
                  </span>
                  <span className="mt-1.5 text-[11px] font-extrabold text-[#0F2942] sm:text-xs">
                    {labelName}
                  </span>
                  {card.matched && (
                    <span className="absolute top-2 end-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#00A884] text-white">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                  )}
                </>
              ) : (
                <Sparkles className="h-7 w-7 text-white/80 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// Sub-game 2: Color & Tone Sequence (Simon)
// ============================================================================
const SEQUENCE_PADS = [
  { id: 0, base: '#00A884', glow: '#34E8C1', ring: 'rgba(0, 168, 132, 0.45)', keyHint: '1' },
  { id: 1, base: '#1FA8E0', glow: '#6DD5FA', ring: 'rgba(31, 168, 224, 0.45)', keyHint: '2' },
  { id: 2, base: '#142D8C', glow: '#5B7BFF', ring: 'rgba(20, 45, 140, 0.48)', keyHint: '3' },
  { id: 3, base: '#E69B00', glow: '#FFD166', ring: 'rgba(230, 155, 0, 0.45)', keyHint: '4' },
] as const;

function ColorSequenceGame({
  lang,
  bests,
  onUpdateBests,
}: {
  lang: Language;
  bests: BrainGameBests;
  onUpdateBests: (updater: (prev: BrainGameBests) => BrainGameBests) => void;
}) {
  const s = UI_COPY[lang].games.sequence;
  const [phase, setPhase] = useState<'idle' | 'watching' | 'input' | 'round_clear' | 'gameover'>(
    'idle',
  );
  const [sequence, setSequence] = useState<number[]>([]);
  const [inputIndex, setInputIndex] = useState(0);
  const [activePad, setActivePad] = useState<number | null>(null);
  const [reachedLevel, setReachedLevel] = useState(0);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    for (const t of timersRef.current) {
      window.clearTimeout(t);
    }
    timersRef.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const playSequence = useCallback(
    (nextSeq: number[]) => {
      clearTimers();
      setPhase('watching');
      setInputIndex(0);
      setActivePad(null);

      const stepMs = Math.max(380, 620 - nextSeq.length * 22);
      const flashMs = Math.max(220, stepMs - 180);

      nextSeq.forEach((padIdx, i) => {
        const startDelay = 350 + i * stepMs;
        const onTimer = window.setTimeout(() => {
          setActivePad(padIdx);
          soundEngine.playPadTone(padIdx);
        }, startDelay);
        const offTimer = window.setTimeout(() => {
          setActivePad(null);
        }, startDelay + flashMs);
        timersRef.current.push(onTimer, offTimer);
      });

      const doneTimer = window.setTimeout(() => {
        setActivePad(null);
        setPhase('input');
      }, 350 + nextSeq.length * stepMs + 80);
      timersRef.current.push(doneTimer);
    },
    [clearTimers],
  );

  const startNewGame = useCallback(() => {
    soundEngine.playClick();
    const firstSeq = appendSequenceStep([]);
    setSequence(firstSeq);
    setReachedLevel(0);
    playSequence(firstSeq);
  }, [playSequence]);

  const handlePadPress = useCallback(
    (padIdx: number) => {
      if (phase !== 'input') return;

      setActivePad(padIdx);
      soundEngine.playPadTone(padIdx);
      const releaseTimer = window.setTimeout(() => {
        setActivePad((curr) => (curr === padIdx ? null : curr));
      }, 190);
      timersRef.current.push(releaseTimer);

      const outcome = evaluateSequenceInput(sequence, inputIndex, padIdx);
      if (outcome === 'wrong') {
        soundEngine.playWrong();
        setPhase('gameover');
        return;
      }

      if (outcome === 'round_complete') {
        const completedLevel = sequence.length;
        setReachedLevel(completedLevel);
        onUpdateBests((prev) => ({
          ...prev,
          sequenceBestLevel: Math.max(prev.sequenceBestLevel, completedLevel),
        }));
        setPhase('round_clear');

        const nextSeq = appendSequenceStep(sequence);
        setSequence(nextSeq);
        const advanceTimer = window.setTimeout(() => {
          playSequence(nextSeq);
        }, 650);
        timersRef.current.push(advanceTimer);
        return;
      }

      setInputIndex((prev) => prev + 1);
    },
    [inputIndex, onUpdateBests, phase, playSequence, sequence],
  );

  // Keyboard 1–4 support
  useEffect(() => {
    if (phase !== 'input') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key >= '1' && e.key <= '4') {
        handlePadPress(Number(e.key) - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handlePadPress, phase]);

  const currentLevel = sequence.length;
  const statusText =
    phase === 'idle'
      ? s.statusIdle
      : phase === 'watching'
        ? s.statusWatching
        : phase === 'input'
          ? s.statusYourTurn
          : phase === 'round_clear'
            ? s.statusSuccess
            : `${s.statusGameOver} ${reachedLevel}`;

  return (
    <div className="space-y-5" data-testid="game-sequence">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-[#0F2942]">{s.title}</h2>
          <p className="mt-1 text-xs font-medium text-[#46607A] sm:text-sm">{s.desc}</p>
        </div>

        <button
          type="button"
          onClick={startNewGame}
          data-testid="sequence-start-btn"
          className="inline-flex items-center gap-2 rounded-2xl bg-[#142D8C] px-5 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-[#0F2370]"
        >
          {phase === 'idle' ? (
            <>
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>{s.startBtn}</span>
            </>
          ) : (
            <>
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{s.restartBtn}</span>
            </>
          )}
        </button>
      </div>

      {/* HUD */}
      <dl className="grid grid-cols-2 gap-3 rounded-2xl border border-[#0F2942]/10 bg-white/85 p-4 text-center">
        <div>
          <dt className="text-[11px] font-bold text-[#46607A]">{s.levelLabel}</dt>
          <dd className="mt-0.5 font-mono text-2xl font-black text-[#142D8C] tabular-nums">
            {currentLevel}
          </dd>
        </div>
        <div>
          <dt className="text-[11px] font-bold text-[#46607A]">{s.bestLevelLabel}</dt>
          <dd className="mt-0.5 font-mono text-2xl font-black text-[#007A65] tabular-nums">
            {bests.sequenceBestLevel}
          </dd>
        </div>
      </dl>

      {/* Status Pill */}
      <div
        role="status"
        aria-live="polite"
        data-testid="sequence-status"
        className={`rounded-2xl border px-4 py-3 text-center text-sm font-extrabold ${
          phase === 'gameover'
            ? 'border-red-300 bg-red-50 text-red-700'
            : phase === 'round_clear'
              ? 'border-[#00A884]/40 bg-[#00A884]/12 text-[#007A65]'
              : phase === 'input'
                ? 'border-[#1FA8E0]/45 bg-[#1FA8E0]/12 text-[#0F2942]'
                : 'border-[#0F2942]/10 bg-white/85 text-[#334E68]'
        }`}
      >
        {statusText}
      </div>

      {/* 2x2 Musical Pads */}
      <div className="mx-auto grid max-w-md grid-cols-2 gap-4" data-testid="sequence-pads">
        {SEQUENCE_PADS.map((pad, idx) => {
          const isLit = activePad === idx;
          const label = s.padLabels[idx];
          return (
            <button
              key={pad.id}
              type="button"
              disabled={phase !== 'input'}
              onClick={() => handlePadPress(idx)}
              aria-label={`${label} (${pad.keyHint})`}
              className={`relative flex aspect-square flex-col items-center justify-center rounded-3xl border-2 text-white transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D8C] ${
                isLit ? 'scale-[1.04] brightness-110' : 'opacity-90 hover:opacity-100'
              } ${phase !== 'input' ? 'cursor-default' : 'cursor-pointer active:scale-95'}`}
              style={{
                backgroundColor: isLit ? pad.glow : pad.base,
                borderColor: isLit ? '#FFFFFF' : 'rgba(255,255,255,0.4)',
                boxShadow: isLit
                  ? `0 0 0 6px ${pad.ring}, 0 18px 34px -10px ${pad.base}`
                  : '0 10px 24px -12px rgba(15, 41, 66, 0.35)',
              }}
            >
              <span className="font-mono text-2xl font-black drop-shadow-xs">{pad.keyHint}</span>
              <span className="mt-1 text-xs font-extrabold text-white/95">{label}</span>
            </button>
          );
        })}
      </div>

      <p className="text-center text-xs font-semibold text-[#46607A]">{s.keysHint}</p>
    </div>
  );
}

// ============================================================================
// Sub-game 3: Number Sprint (Schulte Grid)
// ============================================================================
function NumberSprintGame({
  lang,
  bests,
  onUpdateBests,
}: {
  lang: Language;
  bests: BrainGameBests;
  onUpdateBests: (updater: (prev: BrainGameBests) => BrainGameBests) => void;
}) {
  const sp = UI_COPY[lang].games.sprint;
  const [gridSize, setGridSize] = useState<4 | 5>(4);
  const [board, setBoard] = useState<number[]>(() => createNumberSprintBoard(4));
  const [nextExpected, setNextExpected] = useState(1);
  const [mistakes, setMistakes] = useState(0);
  const [wrongTile, setWrongTile] = useState<number | null>(null);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [finished, setFinished] = useState(false);

  const totalCount = gridSize * gridSize;
  const bestMs = gridSize === 4 ? bests.sprintBestMs16 : bests.sprintBestMs25;

  const resetSprint = useCallback((nextSize: 4 | 5) => {
    setGridSize(nextSize);
    setBoard(createNumberSprintBoard(nextSize));
    setNextExpected(1);
    setMistakes(0);
    setWrongTile(null);
    setStartedAt(null);
    setElapsedMs(0);
    setFinished(false);
  }, []);

  useEffect(() => {
    if (startedAt === null || finished) return;
    const id = window.setInterval(() => {
      setElapsedMs(Date.now() - startedAt);
    }, 100);
    return () => window.clearInterval(id);
  }, [startedAt, finished]);

  const handleTileTap = (num: number) => {
    if (finished || num < nextExpected) return;

    const now = Date.now();
    const startTs = startedAt ?? now;
    if (startedAt === null && num === 1) {
      setStartedAt(now);
    }

    const outcome = evaluateNumberSprintTap(nextExpected, num, totalCount);
    if (outcome === 'wrong') {
      soundEngine.playWrong();
      setMistakes((prev) => prev + 1);
      setWrongTile(num);
      window.setTimeout(() => {
        setWrongTile((curr) => (curr === num ? null : curr));
      }, 320);
      return;
    }

    if (outcome === 'complete') {
      const finalMs = Math.max(100, now - startTs);
      setElapsedMs(finalMs);
      setNextExpected(totalCount + 1);
      setFinished(true);
      soundEngine.playVictory();
      onUpdateBests((prev) => {
        if (gridSize === 4) {
          const best =
            prev.sprintBestMs16 === null ? finalMs : Math.min(prev.sprintBestMs16, finalMs);
          return { ...prev, sprintBestMs16: best };
        }
        const best =
          prev.sprintBestMs25 === null ? finalMs : Math.min(prev.sprintBestMs25, finalMs);
        return { ...prev, sprintBestMs25: best };
      });
      return;
    }

    soundEngine.playClick();
    setNextExpected((prev) => prev + 1);
  };

  return (
    <div className="space-y-5" data-testid="game-sprint">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-[#0F2942]">{sp.title}</h2>
          <p className="mt-1 text-xs font-medium text-[#46607A] sm:text-sm">{sp.desc}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {([4, 5] as const).map((sz) => (
            <button
              key={sz}
              type="button"
              aria-pressed={gridSize === sz}
              onClick={() => {
                soundEngine.playClick();
                resetSprint(sz);
              }}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                gridSize === sz
                  ? 'bg-[#142D8C] text-white'
                  : 'border border-[#0F2942]/12 bg-white text-[#334E68] hover:text-[#0F2942]'
              }`}
            >
              {sz === 4 ? sp.grid4 : sp.grid5}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              resetSprint(gridSize);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#0F2942]/15 bg-white px-3.5 py-2 text-xs font-bold text-[#0F2942] hover:bg-[#0F2942]/5"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{sp.restartBtn}</span>
          </button>
        </div>
      </div>

      {/* HUD */}
      <dl className="grid grid-cols-2 gap-3 rounded-2xl border border-[#0F2942]/10 bg-white/85 p-4 text-center sm:grid-cols-4">
        <div>
          <dt className="text-[11px] font-bold text-[#46607A]">{sp.nextTargetLabel}</dt>
          <dd
            data-testid="sprint-next-target"
            className="mt-0.5 font-mono text-2xl font-black text-[#142D8C] tabular-nums"
          >
            {finished ? '✓' : nextExpected}
          </dd>
        </div>
        <div>
          <dt className="text-[11px] font-bold text-[#46607A]">{sp.timerLabel}</dt>
          <dd dir="ltr" className="mt-0.5 font-mono text-2xl font-black text-[#0F2942] tabular-nums">
            {formatSprintTime(elapsedMs)}
          </dd>
        </div>
        <div>
          <dt className="text-[11px] font-bold text-[#46607A]">{sp.bestTimeLabel}</dt>
          <dd dir="ltr" className="mt-0.5 font-mono text-2xl font-black text-[#007A65] tabular-nums">
            {bestMs !== null ? formatSprintTime(bestMs) : '—'}
          </dd>
        </div>
        <div>
          <dt className="text-[11px] font-bold text-[#46607A]">{sp.mistakesLabel}</dt>
          <dd className="mt-0.5 font-mono text-2xl font-black text-amber-700 tabular-nums">
            {mistakes}
          </dd>
        </div>
      </dl>

      {!startedAt && !finished && (
        <p className="rounded-xl bg-[#00A884]/12 px-4 py-2.5 text-center text-xs font-extrabold text-[#007A65]">
          {sp.readyPrompt}
        </p>
      )}

      {finished && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#00A884]/40 bg-[#00A884]/12 p-5"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#00A884] text-white shadow-sm">
              <Zap className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-base font-black text-[#0F2942]">{sp.winTitle}</p>
              <p className="text-xs font-bold text-[#334E68] tabular-nums">
                {sp.winTimePrefix}{' '}
                <span dir="ltr" className="font-mono text-[#007A65]">
                  {formatSprintTime(elapsedMs)}
                </span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              resetSprint(gridSize);
            }}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#142D8C] px-5 py-2.5 text-sm font-extrabold text-white hover:bg-[#0F2370]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{sp.playAgainBtn}</span>
          </button>
        </div>
      )}

      {/* Schulte Grid */}
      <div
        dir="ltr"
        data-testid="sprint-board"
        className={`mx-auto grid gap-2.5 sm:gap-3 ${
          gridSize === 4 ? 'max-w-md grid-cols-4' : 'max-w-lg grid-cols-5'
        }`}
      >
        {board.map((num) => {
          const isCleared = num < nextExpected;
          const isWrong = wrongTile === num;
          return (
            <button
              key={num}
              type="button"
              disabled={isCleared || finished}
              onClick={() => handleTileTap(num)}
              aria-label={String(num)}
              className={`flex aspect-square items-center justify-center rounded-2xl border-2 font-mono text-xl font-black tabular-nums transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D8C] sm:text-2xl ${
                isCleared
                  ? 'border-[#00A884]/35 bg-[#00A884]/14 text-[#007A65] opacity-60'
                  : isWrong
                    ? 'scale-95 border-red-500 bg-red-50 text-red-700'
                    : 'border-[#0F2942]/14 bg-white text-[#0F2942] shadow-xs hover:-translate-y-0.5 hover:border-[#142D8C] hover:shadow-md active:scale-95'
              }`}
            >
              {num}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// Main Brain Break Lounge Container
// ============================================================================
export function BrainGamesView({ lang, onExitHome, onBackToStudy }: BrainGamesViewProps) {
  const [activeGame, setActiveGame] = useState<BrainGameId>('memory');
  const [bests, setBests] = useState<BrainGameBests>(() => loadBrainGameBests());

  const t = UI_COPY[lang];
  const g = t.games;
  const BackArrow = lang === 'en' ? ArrowLeft : ArrowRight;

  const handleUpdateBests = useCallback((updater: (prev: BrainGameBests) => BrainGameBests) => {
    setBests((prev) => {
      const next = updater(prev);
      saveBrainGameBests(next);
      return next;
    });
  }, []);

  const gameTabs: {
    id: BrainGameId;
    label: string;
    tag: string;
    bestText: string | null;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'memory',
      label: g.tabs.memory,
      tag: g.tabTags.memory,
      bestText: bests.memoryBestMoves6 !== null ? `${bests.memoryBestMoves6}` : null,
      icon: <Brain className="h-4 w-4" aria-hidden="true" />,
    },
    {
      id: 'sequence',
      label: g.tabs.sequence,
      tag: g.tabTags.sequence,
      bestText: bests.sequenceBestLevel > 0 ? `L${bests.sequenceBestLevel}` : null,
      icon: <Sparkles className="h-4 w-4" aria-hidden="true" />,
    },
    {
      id: 'sprint',
      label: g.tabs.sprint,
      tag: g.tabTags.sprint,
      bestText: bests.sprintBestMs16 !== null ? formatSprintTime(bests.sprintBestMs16) : null,
      icon: <Grid3X3 className="h-4 w-4" aria-hidden="true" />,
    },
    {
      id: 'stroop',
      label: g.tabs.stroop,
      tag: g.tabTags.stroop,
      bestText: bests.stroopBestScore > 0 ? `${bests.stroopBestScore}` : null,
      icon: <Palette className="h-4 w-4" aria-hidden="true" />,
    },
    {
      id: 'pattern',
      label: g.tabs.pattern,
      tag: g.tabTags.pattern,
      bestText: bests.patternBestLevel > 0 ? `L${bests.patternBestLevel}` : null,
      icon: <LayoutGrid className="h-4 w-4" aria-hidden="true" />,
    },
    {
      id: 'math',
      label: g.tabs.math,
      tag: g.tabTags.math,
      bestText: bests.mathBestScore > 0 ? `${bests.mathBestScore}` : null,
      icon: <Calculator className="h-4 w-4" aria-hidden="true" />,
    },
  ];

  const handleSurpriseMe = () => {
    soundEngine.playClick();
    setActiveGame((prev) => pickRandomOtherGame(prev));
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
      {/* Header Banner */}
      <section className="artdom-card rounded-3xl p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="artdom-cobalt-emblem flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl text-white">
              <Gamepad2 className="h-7 w-7" aria-hidden="true" />
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#00A884]/14 px-2.5 py-0.5 text-xs font-extrabold text-[#007A65]">
                {g.badge}
              </span>
              <h1 className="mt-1.5 text-2xl font-black text-[#0F2942] sm:text-3xl">{g.title}</h1>
              <p className="mt-1 max-w-2xl text-xs font-medium leading-relaxed text-[#46607A] sm:text-sm">
                {g.subtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleSurpriseMe}
              data-testid="surprise-game-btn"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#142D8C]/25 bg-[#142D8C]/8 px-3.5 py-2 text-xs font-extrabold text-[#142D8C] transition-colors hover:bg-[#142D8C] hover:text-white"
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{g.surpriseBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onBackToStudy();
              }}
              className="rounded-xl bg-[#00A884] px-3.5 py-2 text-xs font-extrabold text-white transition-colors hover:bg-[#008F72]"
            >
              {g.backToStudyBtn}
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onExitHome();
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#0F2942]/15 bg-white px-3.5 py-2 text-xs font-bold text-[#0F2942] hover:bg-[#0F2942]/5"
            >
              <BackArrow className="h-4 w-4" aria-hidden="true" />
              <span>{t.homeShort}</span>
            </button>
          </div>
        </div>

        {/* 6-Game Switcher Grid */}
        <div
          role="tablist"
          aria-label={g.tabsAria}
          className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3"
        >
          {gameTabs.map((tab) => {
            const isSelected = activeGame === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                data-testid={`game-tab-${tab.id}`}
                onClick={() => {
                  soundEngine.playClick();
                  setActiveGame(tab.id);
                }}
                className={`flex flex-col items-start justify-between gap-2 rounded-2xl border-2 px-4 py-3 text-start transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D8C] ${
                  isSelected
                    ? 'border-[#142D8C] bg-[#142D8C] text-white shadow-sm'
                    : 'border-[#0F2942]/12 bg-white/85 text-[#0F2942] hover:border-[#00A884] hover:bg-white'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-xl ${
                      isSelected ? 'bg-white/18 text-white' : 'bg-[#00A884]/12 text-[#007A65]'
                    }`}
                  >
                    {tab.icon}
                  </span>
                  <span
                    className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                      isSelected ? 'bg-white/18 text-white/95' : 'bg-[#0F2942]/6 text-[#46607A]'
                    }`}
                  >
                    {tab.bestText ? `${g.bestTagPrefix} ${tab.bestText}` : tab.tag}
                  </span>
                </div>
                <span className="text-sm font-extrabold leading-tight">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Game Arena */}
      <section className="artdom-card rounded-3xl p-6 sm:p-8">
        {activeGame === 'memory' && (
          <MemoryMatchGame lang={lang} bests={bests} onUpdateBests={handleUpdateBests} />
        )}
        {activeGame === 'sequence' && (
          <ColorSequenceGame lang={lang} bests={bests} onUpdateBests={handleUpdateBests} />
        )}
        {activeGame === 'sprint' && (
          <NumberSprintGame lang={lang} bests={bests} onUpdateBests={handleUpdateBests} />
        )}
        {activeGame === 'stroop' && (
          <ColorStroopGame lang={lang} bests={bests} onUpdateBests={handleUpdateBests} />
        )}
        {activeGame === 'pattern' && (
          <PatternMatrixGame lang={lang} bests={bests} onUpdateBests={handleUpdateBests} />
        )}
        {activeGame === 'math' && (
          <QuickMathGame lang={lang} bests={bests} onUpdateBests={handleUpdateBests} />
        )}
      </section>
    </div>
  );
}
