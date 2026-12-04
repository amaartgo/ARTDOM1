import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Calculator,
  Check,
  Heart,
  Palette,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import {
  createPatternRound,
  evaluateMentalMathAnswer,
  evaluatePatternTileTap,
  evaluateStroopAnswer,
  generateMentalMathQuestion,
  generateStroopRound,
  STROOP_COLORS,
  type BrainGameBests,
  type MentalMathQuestion,
  type PatternRound,
  type StroopColorId,
  type StroopRound,
} from '../game/brainGames';
import { UI_COPY, type Language } from '../i18n/translations';
import { soundEngine } from '../utils/sound';

interface ExtraGameProps {
  lang: Language;
  bests: BrainGameBests;
  onUpdateBests: (updater: (prev: BrainGameBests) => BrainGameBests) => void;
}

// ============================================================================
// Sub-game 4: Color Trick / Stroop Reflex (تحدي خداع الألوان)
// ============================================================================
const STROOP_PALETTE: Record<
  StroopColorId,
  { hex: string; bg: string; border: string; keyHint: string }
> = {
  emerald: { hex: '#009E7A', bg: '#00A884', border: '#008F72', keyHint: '1' },
  cobalt: { hex: '#142D8C', bg: '#142D8C', border: '#0F2370', keyHint: '2' },
  amber: { hex: '#D97706', bg: '#E69B00', border: '#B45309', keyHint: '3' },
  crimson: { hex: '#DC2626', bg: '#DC2626', border: '#B91C1C', keyHint: '4' },
};

const STROOP_DURATION_SEC = 30;

export function ColorStroopGame({ lang, bests, onUpdateBests }: ExtraGameProps) {
  const st = UI_COPY[lang].games.stroop;
  const [phase, setPhase] = useState<'idle' | 'playing' | 'finished'>('idle');
  const [round, setRound] = useState<StroopRound>(() => generateStroopRound());
  const [timeLeft, setTimeLeft] = useState(STROOP_DURATION_SEC);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreakRun, setBestStreakRun] = useState(0);
  const [feedback, setFeedback] = useState<'none' | 'hit' | 'miss'>('none');
  const feedbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current !== null) window.clearTimeout(feedbackTimerRef.current);
    };
  }, []);

  const startGame = useCallback(() => {
    soundEngine.playClick();
    setPhase('playing');
    setTimeLeft(STROOP_DURATION_SEC);
    setScore(0);
    setStreak(0);
    setBestStreakRun(0);
    setFeedback('none');
    setRound(generateStroopRound());
  }, []);

  useEffect(() => {
    if (phase !== 'playing') return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setPhase('finished');
          soundEngine.playVictory();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  const handleChooseColor = useCallback(
    (chosen: StroopColorId) => {
      if (phase !== 'playing') return;
      const result = evaluateStroopAnswer(round, chosen, streak);

      if (feedbackTimerRef.current !== null) window.clearTimeout(feedbackTimerRef.current);
      if (result.correct) {
        soundEngine.playCorrect();
        const nextScore = score + result.pointsEarned;
        setScore(nextScore);
        setStreak(result.nextStreak);
        setBestStreakRun((prev) => Math.max(prev, result.nextStreak));
        setFeedback('hit');
        onUpdateBests((prev) => ({
          ...prev,
          stroopBestScore: Math.max(prev.stroopBestScore, nextScore),
        }));
      } else {
        soundEngine.playWrong();
        setStreak(0);
        setFeedback('miss');
      }

      feedbackTimerRef.current = window.setTimeout(() => setFeedback('none'), 220);
      setRound(generateStroopRound());
    },
    [onUpdateBests, phase, round, score, streak],
  );

  // Keyboard 1–4 shortcuts
  useEffect(() => {
    if (phase !== 'playing') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key >= '1' && e.key <= '4') {
        const colorId = STROOP_COLORS[Number(e.key) - 1];
        if (colorId) handleChooseColor(colorId);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleChooseColor, phase]);

  return (
    <div className="space-y-5" data-testid="game-stroop">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-[#0F2942]">{st.title}</h2>
          <p className="mt-1 text-xs font-medium text-[#46607A] sm:text-sm">{st.desc}</p>
        </div>

        <button
          type="button"
          onClick={startGame}
          data-testid="stroop-start-btn"
          className="inline-flex items-center gap-2 rounded-2xl bg-[#142D8C] px-5 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-[#0F2370]"
        >
          {phase === 'idle' ? (
            <>
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>{st.startBtn}</span>
            </>
          ) : (
            <>
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{st.restartBtn}</span>
            </>
          )}
        </button>
      </div>

      {/* Unified HUD */}
      <dl className="grid grid-cols-2 gap-3 rounded-2xl border border-[#0F2942]/10 bg-white/85 p-4 text-center sm:grid-cols-4">
        <div>
          <dt className="text-[11px] font-bold text-[#46607A]">{st.scoreLabel}</dt>
          <dd
            data-testid="stroop-score"
            className="mt-0.5 font-mono text-2xl font-black text-[#142D8C] tabular-nums"
          >
            {score}
          </dd>
        </div>
        <div>
          <dt className="text-[11px] font-bold text-[#46607A]">{st.streakLabel}</dt>
          <dd className="mt-0.5 font-mono text-2xl font-black text-[#007A65] tabular-nums">
            {streak}
          </dd>
        </div>
        <div>
          <dt className="text-[11px] font-bold text-[#46607A]">{st.timeLabel}</dt>
          <dd
            dir="ltr"
            className={`mt-0.5 font-mono text-2xl font-black tabular-nums ${
              timeLeft <= 6 && phase === 'playing' ? 'text-red-600' : 'text-[#0F2942]'
            }`}
          >
            {timeLeft}s
          </dd>
        </div>
        <div>
          <dt className="text-[11px] font-bold text-[#46607A]">{st.bestLabel}</dt>
          <dd className="mt-0.5 font-mono text-2xl font-black text-[#007A65] tabular-nums">
            {bests.stroopBestScore}
          </dd>
        </div>
      </dl>

      {phase === 'finished' && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#00A884]/40 bg-[#00A884]/12 p-5"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#00A884] text-white shadow-sm">
              <Trophy className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-base font-black text-[#0F2942]">{st.finishTitle}</p>
              <p className="text-xs font-bold text-[#334E68] tabular-nums">
                {st.finishSummaryPrefix} {score} {st.finishPointsWord} {bestStreakRun}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={startGame}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#142D8C] px-5 py-2.5 text-sm font-extrabold text-white hover:bg-[#0F2370]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{st.restartBtn}</span>
          </button>
        </div>
      )}

      {/* Word Display Arena */}
      <div
        className={`mx-auto max-w-lg rounded-3xl border-2 bg-white p-8 text-center shadow-xs transition-all duration-150 ${
          feedback === 'hit'
            ? 'border-[#00A884] bg-[#00A884]/5'
            : feedback === 'miss'
              ? 'border-red-500 bg-red-50'
              : 'border-[#0F2942]/12'
        }`}
      >
        {phase === 'idle' ? (
          <div className="space-y-3 py-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#142D8C]/10 text-[#142D8C]">
              <Palette className="h-7 w-7" aria-hidden="true" />
            </div>
            <p className="text-sm font-bold text-[#334E68]">{st.idlePrompt}</p>
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-wide text-[#46607A]">
              {st.ruleHint}
            </p>
            <p
              data-testid="stroop-word"
              data-ink={round.inkColor}
              className="py-3 text-5xl font-black tracking-tight sm:text-6xl"
              style={{ color: STROOP_PALETTE[round.inkColor].hex }}
            >
              {st.colorNames[round.wordColor]}
            </p>
          </div>
        )}
      </div>

      {/* 4 Ink Color Answer Buttons */}
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-3 sm:grid-cols-4">
        {STROOP_COLORS.map((colorId) => {
          const pal = STROOP_PALETTE[colorId];
          const label = st.colorNames[colorId];
          return (
            <button
              key={colorId}
              type="button"
              disabled={phase !== 'playing'}
              data-testid={`stroop-btn-${colorId}`}
              onClick={() => handleChooseColor(colorId)}
              aria-label={`${label} (${pal.keyHint})`}
              className={`flex items-center justify-center gap-2 rounded-2xl border-2 px-4 py-3.5 text-sm font-black text-white shadow-sm transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D8C] ${
                phase !== 'playing'
                  ? 'cursor-default opacity-50'
                  : 'cursor-pointer hover:-translate-y-0.5 hover:brightness-105 active:scale-95'
              }`}
              style={{ backgroundColor: pal.bg, borderColor: pal.border }}
            >
              <span className="rounded-md bg-white/25 px-1.5 py-0.5 font-mono text-xs">
                {pal.keyHint}
              </span>
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      <p className="text-center text-xs font-semibold text-[#46607A]">{st.keysHint}</p>
    </div>
  );
}

// ============================================================================
// Sub-game 5: Spatial Flash Matrix (الوميض المكاني)
// ============================================================================
export function PatternMatrixGame({ lang, bests, onUpdateBests }: ExtraGameProps) {
  const pm = UI_COPY[lang].games.pattern;
  const [phase, setPhase] = useState<'idle' | 'preview' | 'recall' | 'clear' | 'gameover'>('idle');
  const [round, setRound] = useState<PatternRound>(() => createPatternRound(1));
  const [foundIndices, setFoundIndices] = useState<number[]>([]);
  const [wrongIndex, setWrongIndex] = useState<number | null>(null);
  const [lives, setLives] = useState(3);
  const [highestCleared, setHighestCleared] = useState(0);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const launchLevel = useCallback(
    (levelNum: number) => {
      clearTimers();
      const nextRound = createPatternRound(levelNum);
      setRound(nextRound);
      setFoundIndices([]);
      setWrongIndex(null);
      setPhase('preview');

      const hideTimer = window.setTimeout(() => {
        setPhase('recall');
      }, nextRound.previewMs);
      timersRef.current.push(hideTimer);
    },
    [clearTimers],
  );

  const startNewGame = useCallback(() => {
    soundEngine.playClick();
    setLives(3);
    setHighestCleared(0);
    launchLevel(1);
  }, [launchLevel]);

  const handleCellTap = (cellIdx: number) => {
    if (phase !== 'recall') return;
    const outcome = evaluatePatternTileTap(round.targetIndices, foundIndices, cellIdx);
    if (outcome === 'already') return;

    if (outcome === 'wrong') {
      soundEngine.playWrong();
      setWrongIndex(cellIdx);
      const clearWrong = window.setTimeout(() => {
        setWrongIndex((curr) => (curr === cellIdx ? null : curr));
      }, 360);
      timersRef.current.push(clearWrong);

      const nextLives = lives - 1;
      setLives(nextLives);
      if (nextLives <= 0) {
        setPhase('gameover');
      }
      return;
    }

    const updatedFound = [...foundIndices, cellIdx];
    setFoundIndices(updatedFound);

    if (outcome === 'level_complete') {
      soundEngine.playCorrect();
      const cleared = round.level;
      setHighestCleared(cleared);
      onUpdateBests((prev) => ({
        ...prev,
        patternBestLevel: Math.max(prev.patternBestLevel, cleared),
      }));
      setPhase('clear');

      const nextTimer = window.setTimeout(() => {
        launchLevel(cleared + 1);
      }, 720);
      timersRef.current.push(nextTimer);
      return;
    }

    soundEngine.playClick();
  };

  const totalCells = round.gridSize * round.gridSize;
  const statusMsg =
    phase === 'idle'
      ? pm.statusIdle
      : phase === 'preview'
        ? pm.statusMemorize
        : phase === 'clear'
          ? pm.statusClear
          : phase === 'gameover'
            ? `${pm.statusGameOver} ${highestCleared}`
            : wrongIndex !== null
              ? pm.statusMiss
              : pm.statusRecall;

  return (
    <div className="space-y-5" data-testid="game-pattern">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-[#0F2942]">{pm.title}</h2>
          <p className="mt-1 text-xs font-medium text-[#46607A] sm:text-sm">{pm.desc}</p>
        </div>

        <button
          type="button"
          onClick={startNewGame}
          data-testid="pattern-start-btn"
          className="inline-flex items-center gap-2 rounded-2xl bg-[#142D8C] px-5 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-[#0F2370]"
        >
          {phase === 'idle' ? (
            <>
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>{pm.startBtn}</span>
            </>
          ) : (
            <>
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{pm.restartBtn}</span>
            </>
          )}
        </button>
      </div>

      {/* HUD */}
      <dl className="grid grid-cols-2 gap-3 rounded-2xl border border-[#0F2942]/10 bg-white/85 p-4 text-center sm:grid-cols-4">
        <div>
          <dt className="text-[11px] font-bold text-[#46607A]">{pm.levelLabel}</dt>
          <dd
            data-testid="pattern-level"
            className="mt-0.5 font-mono text-2xl font-black text-[#142D8C] tabular-nums"
          >
            {phase === 'idle' ? 1 : round.level}
          </dd>
        </div>
        <div>
          <dt className="text-[11px] font-bold text-[#46607A]">{pm.targetsLabel}</dt>
          <dd className="mt-0.5 font-mono text-2xl font-black text-[#007A65] tabular-nums">
            {foundIndices.length} / {round.targetIndices.length}
          </dd>
        </div>
        <div>
          <dt className="text-[11px] font-bold text-[#46607A]">{pm.livesLabel}</dt>
          <dd className="mt-1 flex items-center justify-center gap-1" aria-label={`${lives} / 3`}>
            {[1, 2, 3].map((n) => (
              <Heart
                key={n}
                className={`h-5 w-5 ${
                  n <= lives ? 'fill-red-500 text-red-500' : 'text-[#0F2942]/20'
                }`}
                aria-hidden="true"
              />
            ))}
          </dd>
        </div>
        <div>
          <dt className="text-[11px] font-bold text-[#46607A]">{pm.bestLevelLabel}</dt>
          <dd className="mt-0.5 font-mono text-2xl font-black text-[#007A65] tabular-nums">
            {bests.patternBestLevel}
          </dd>
        </div>
      </dl>

      {/* Status Bar */}
      <div
        role="status"
        aria-live="polite"
        data-testid="pattern-status"
        className={`rounded-2xl border px-4 py-3 text-center text-sm font-extrabold ${
          phase === 'gameover'
            ? 'border-red-300 bg-red-50 text-red-700'
            : phase === 'clear'
              ? 'border-[#00A884]/40 bg-[#00A884]/12 text-[#007A65]'
              : phase === 'preview'
                ? 'border-[#142D8C]/35 bg-[#142D8C]/10 text-[#142D8C]'
                : 'border-[#0F2942]/10 bg-white/85 text-[#334E68]'
        }`}
      >
        {statusMsg}
      </div>

      {/* Spatial Grid */}
      <div
        dir="ltr"
        data-testid="pattern-board"
        className={`mx-auto grid gap-2.5 sm:gap-3 ${
          round.gridSize === 3
            ? 'max-w-xs grid-cols-3'
            : round.gridSize === 4
              ? 'max-w-md grid-cols-4'
              : 'max-w-lg grid-cols-5'
        }`}
      >
        {Array.from({ length: totalCells }, (_, idx) => {
          const isTarget = round.targetIndices.includes(idx);
          const isFound = foundIndices.includes(idx);
          const showLit =
            (phase === 'preview' && isTarget) ||
            (phase === 'gameover' && isTarget) ||
            isFound;
          const isWrong = wrongIndex === idx;

          return (
            <button
              key={idx}
              type="button"
              disabled={phase !== 'recall' || isFound}
              data-target={isTarget ? 'true' : 'false'}
              onClick={() => handleCellTap(idx)}
              aria-label={`${pm.cellAria} ${idx + 1}`}
              className={`flex aspect-square items-center justify-center rounded-2xl border-2 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D8C] ${
                isFound
                  ? 'border-[#00A884] bg-[#00A884] text-white shadow-md'
                  : showLit
                    ? 'scale-[1.03] border-[#1FA8E0] bg-gradient-to-br from-[#142D8C] to-[#1FA8E0] text-white shadow-md'
                    : isWrong
                      ? 'scale-95 border-red-500 bg-red-100 text-red-600'
                      : 'border-[#0F2942]/14 bg-white text-[#46607A] hover:border-[#142D8C]/50 active:scale-95'
              }`}
            >
              {isFound ? (
                <Check className="h-6 w-6" aria-hidden="true" />
              ) : showLit ? (
                <Sparkles className="h-6 w-6" aria-hidden="true" />
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// Sub-game 6: Quick Mental Math Sprint (سباق الحساب الذهني)
// ============================================================================
const MATH_DURATION_SEC = 45;

export function QuickMathGame({ lang, bests, onUpdateBests }: ExtraGameProps) {
  const mm = UI_COPY[lang].games.math;
  const [phase, setPhase] = useState<'idle' | 'playing' | 'finished'>('idle');
  const [question, setQuestion] = useState<MentalMathQuestion>(() => generateMentalMathQuestion(0));
  const [timeLeft, setTimeLeft] = useState(MATH_DURATION_SEC);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [feedback, setFeedback] = useState<'none' | 'hit' | 'miss'>('none');
  const feedbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current !== null) window.clearTimeout(feedbackTimerRef.current);
    };
  }, []);

  const startSprint = useCallback(() => {
    soundEngine.playClick();
    setPhase('playing');
    setTimeLeft(MATH_DURATION_SEC);
    setScore(0);
    setStreak(0);
    setCorrectCount(0);
    setFeedback('none');
    setQuestion(generateMentalMathQuestion(0));
  }, []);

  useEffect(() => {
    if (phase !== 'playing') return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setPhase('finished');
          soundEngine.playVictory();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  const handleAnswer = useCallback(
    (chosen: number) => {
      if (phase !== 'playing') return;
      const result = evaluateMentalMathAnswer(question, chosen, streak);

      if (feedbackTimerRef.current !== null) window.clearTimeout(feedbackTimerRef.current);
      if (result.correct) {
        soundEngine.playCorrect();
        const nextScore = score + result.pointsEarned;
        setScore(nextScore);
        setStreak(result.nextStreak);
        setCorrectCount((prev) => prev + 1);
        setFeedback('hit');
        onUpdateBests((prev) => ({
          ...prev,
          mathBestScore: Math.max(prev.mathBestScore, nextScore),
        }));
      } else {
        soundEngine.playWrong();
        setStreak(0);
        setFeedback('miss');
      }

      feedbackTimerRef.current = window.setTimeout(() => setFeedback('none'), 220);
      setQuestion(generateMentalMathQuestion(result.nextStreak));
    },
    [onUpdateBests, phase, question, score, streak],
  );

  // Keyboard 1–4 shortcuts
  useEffect(() => {
    if (phase !== 'playing') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key >= '1' && e.key <= '4') {
        const val = question.options[Number(e.key) - 1];
        if (val !== undefined) handleAnswer(val);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleAnswer, phase, question.options]);

  return (
    <div className="space-y-5" data-testid="game-math">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-[#0F2942]">{mm.title}</h2>
          <p className="mt-1 text-xs font-medium text-[#46607A] sm:text-sm">{mm.desc}</p>
        </div>

        <button
          type="button"
          onClick={startSprint}
          data-testid="math-start-btn"
          className="inline-flex items-center gap-2 rounded-2xl bg-[#142D8C] px-5 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-[#0F2370]"
        >
          {phase === 'idle' ? (
            <>
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>{mm.startBtn}</span>
            </>
          ) : (
            <>
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{mm.restartBtn}</span>
            </>
          )}
        </button>
      </div>

      {/* HUD */}
      <dl className="grid grid-cols-2 gap-3 rounded-2xl border border-[#0F2942]/10 bg-white/85 p-4 text-center sm:grid-cols-4">
        <div>
          <dt className="text-[11px] font-bold text-[#46607A]">{mm.scoreLabel}</dt>
          <dd
            data-testid="math-score"
            className="mt-0.5 font-mono text-2xl font-black text-[#142D8C] tabular-nums"
          >
            {score}
          </dd>
        </div>
        <div>
          <dt className="text-[11px] font-bold text-[#46607A]">{mm.streakLabel}</dt>
          <dd className="mt-0.5 font-mono text-2xl font-black text-[#007A65] tabular-nums">
            {streak}
          </dd>
        </div>
        <div>
          <dt className="text-[11px] font-bold text-[#46607A]">{mm.timeLabel}</dt>
          <dd
            dir="ltr"
            className={`mt-0.5 font-mono text-2xl font-black tabular-nums ${
              timeLeft <= 8 && phase === 'playing' ? 'text-red-600' : 'text-[#0F2942]'
            }`}
          >
            {timeLeft}s
          </dd>
        </div>
        <div>
          <dt className="text-[11px] font-bold text-[#46607A]">{mm.bestLabel}</dt>
          <dd className="mt-0.5 font-mono text-2xl font-black text-[#007A65] tabular-nums">
            {bests.mathBestScore}
          </dd>
        </div>
      </dl>

      {phase === 'finished' && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#00A884]/40 bg-[#00A884]/12 p-5"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#00A884] text-white shadow-sm">
              <Zap className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-base font-black text-[#0F2942]">{mm.finishTitle}</p>
              <p className="text-xs font-bold text-[#334E68] tabular-nums">
                {mm.finishSummaryPrefix} {score} {mm.finishPointsWord} {correctCount}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={startSprint}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#142D8C] px-5 py-2.5 text-sm font-extrabold text-white hover:bg-[#0F2370]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{mm.restartBtn}</span>
          </button>
        </div>
      )}

      {/* Equation Arena */}
      <div
        className={`mx-auto max-w-lg rounded-3xl border-2 bg-white p-8 text-center shadow-xs transition-all duration-150 ${
          feedback === 'hit'
            ? 'border-[#00A884] bg-[#00A884]/5'
            : feedback === 'miss'
              ? 'border-red-500 bg-red-50'
              : 'border-[#0F2942]/12'
        }`}
      >
        {phase === 'idle' ? (
          <div className="space-y-3 py-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#00A884]/12 text-[#007A65]">
              <Calculator className="h-7 w-7" aria-hidden="true" />
            </div>
            <p className="text-sm font-bold text-[#334E68]">{mm.idlePrompt}</p>
          </div>
        ) : (
          <p
            dir="ltr"
            data-testid="math-expression"
            data-answer={question.answer}
            className="py-3 font-mono text-4xl font-black text-[#0F2942] tabular-nums sm:text-5xl"
          >
            {question.expression} = ?
          </p>
        )}
      </div>

      {/* 4 Answer Buttons */}
      <div dir="ltr" className="mx-auto grid max-w-lg grid-cols-2 gap-3 sm:grid-cols-4">
        {question.options.map((opt, idx) => (
          <button
            key={`${opt}-${idx}`}
            type="button"
            disabled={phase !== 'playing'}
            data-testid={`math-opt-${opt}`}
            onClick={() => handleAnswer(opt)}
            aria-label={`${opt} (${idx + 1})`}
            className={`flex flex-col items-center justify-center rounded-2xl border-2 py-4 font-mono text-2xl font-black tabular-nums transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D8C] ${
              phase !== 'playing'
                ? 'cursor-default border-[#0F2942]/10 bg-white/60 text-[#46607A] opacity-55'
                : 'cursor-pointer border-[#0F2942]/14 bg-white text-[#0F2942] shadow-xs hover:-translate-y-0.5 hover:border-[#142D8C] hover:text-[#142D8C] hover:shadow-md active:scale-95'
            }`}
          >
            <span>{opt}</span>
            <span className="mt-1 text-[10px] font-bold text-[#46607A]">[{idx + 1}]</span>
          </button>
        ))}
      </div>

      <p className="text-center text-xs font-semibold text-[#46607A]">{mm.keysHint}</p>
    </div>
  );
}
