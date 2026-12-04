import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flame,
  Heart,
  Play,
  RotateCcw,
  Timer,
  Trophy,
  Volume2,
  XCircle,
  Zap,
} from 'lucide-react';
import { localizeCourse, localizeQuestion } from '../data/courses/localize';
import type { CourseModule, CourseQuestion, LectureId } from '../data/courses/types';
import {
  buildTimedDeck,
  calculateAnswerXp,
  formatClock,
  getStreakMultiplier,
  TIMED_MAX_HEARTS,
  TIMED_SECONDS_PER_QUESTION,
} from '../game/engine';
import { OPTION_LETTERS, UI_COPY, type Language } from '../i18n/translations';
import { soundEngine } from '../utils/sound';
import { HighlightedText, SafetySignVisual } from './HighlightedText';
import { LectureVoice } from './LectureVoice';

interface TimedReviewViewProps {
  course: CourseModule;
  seenIds: readonly string[];
  autoStart?: boolean;
  seed?: number;
  onRecordAnswer: (questionId: string, correct: boolean, xpDelta: number, streak: number) => void;
  onRecordSeenIds: (ids: string[]) => void;
  onCompleteRound: (roundXp: number) => void;
  onExitHome: () => void;
  onSwitchToWeakStudy: () => void;
  lang: Language;
}

const TIMER_CHOICES = [15, 20, 30] as const;

export function TimedReviewView({
  course,
  seenIds,
  autoStart = false,
  seed,
  onRecordAnswer,
  onRecordSeenIds,
  onCompleteRound,
  onExitHome,
  onSwitchToWeakStudy,
  lang,
}: TimedReviewViewProps) {
  const [phase, setPhase] = useState<'lobby' | 'playing' | 'summary'>('lobby');
  const [lectureScope, setLectureScope] = useState<LectureId | 'all'>('all');
  const [roundSize, setRoundSize] = useState<number>(10);
  const [secondsPerQuestion, setSecondsPerQuestion] = useState<number>(TIMED_SECONDS_PER_QUESTION);

  const [deck, setDeck] = useState<CourseQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(TIMED_SECONDS_PER_QUESTION);
  const [roundElapsedSec, setRoundElapsedSec] = useState(0);
  const [hearts, setHearts] = useState(TIMED_MAX_HEARTS);
  const [streak, setStreak] = useState(0);
  const [bestRoundStreak, setBestRoundStreak] = useState(0);
  const [roundXp, setRoundXp] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [timedOut, setTimedOut] = useState(false);
  const [lastXpGain, setLastXpGain] = useState(0);
  const [showVoiceSummary, setShowVoiceSummary] = useState(false);

  const t = UI_COPY[lang];
  const tm = t.timed;
  const optionLetters = OPTION_LETTERS[lang];
  const BackArrow = lang === 'en' ? ArrowLeft : ArrowRight;
  const ForwardArrow = lang === 'en' ? ArrowRight : ArrowLeft;
  const localizedCourse = useMemo(() => localizeCourse(course, lang), [course, lang]);
  const isUnitCourse = course.unitType === 'unit';

  const scopedPool =
    lectureScope === 'all'
      ? course.questions
      : course.questions.filter((q) => q.lectureId === lectureScope);
  const seenSet = new Set(seenIds);
  const remainingUnseenCount = scopedPool.filter((q) => !seenSet.has(q.id)).length;

  const startRound = useCallback(
    (
      scope: LectureId | 'all' = lectureScope,
      count: number = roundSize,
      secPerQ: number = secondsPerQuestion,
    ) => {
      soundEngine.playClick();
      const nextDeck = buildTimedDeck({
        lectureFilter: scope,
        count,
        seed,
        seenIds,
        questions: course.questions,
      });
      onRecordSeenIds(nextDeck.map((q) => q.id));
      setDeck(nextDeck);
      setIndex(0);
      setSecondsLeft(secPerQ);
      setRoundElapsedSec(0);
      setHearts(TIMED_MAX_HEARTS);
      setStreak(0);
      setBestRoundStreak(0);
      setRoundXp(0);
      setCorrectCount(0);
      setAnsweredCount(0);
      setSelectedOption(null);
      setTimedOut(false);
      setLastXpGain(0);
      setPhase('playing');
    },
    [course.questions, lectureScope, onRecordSeenIds, roundSize, secondsPerQuestion, seed, seenIds],
  );

  useEffect(() => {
    if (autoStart && phase === 'lobby') {
      startRound('all', 10, TIMED_SECONDS_PER_QUESTION);
    }
  }, [autoStart, phase, startRound]);

  const currentQuestion = deck[index];
  const displayQuestion = currentQuestion ? localizeQuestion(currentQuestion, lang) : undefined;
  const isLocked = selectedOption !== null || timedOut;

  const finishRound = useCallback(
    (finalXp: number) => {
      soundEngine.playVictory();
      setPhase('summary');
      onCompleteRound(finalXp);
    },
    [onCompleteRound],
  );

  // Total round elapsed time tracker
  useEffect(() => {
    if (phase !== 'playing') return;
    const id = window.setInterval(() => {
      setRoundElapsedSec((sec) => sec + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  // Per-question countdown timer with audio tick in final 5 seconds
  useEffect(() => {
    if (phase !== 'playing' || isLocked || !currentQuestion) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          soundEngine.playTimeOut();
          setTimedOut(true);
          setStreak(0);
          setAnsweredCount((n) => n + 1);
          setHearts((h) => Math.max(0, h - 1));
          setLastXpGain(0);
          onRecordAnswer(currentQuestion.id, false, 0, 0);
          return 0;
        }
        const next = prev - 1;
        if (next <= 5 && next > 0) {
          soundEngine.playTick(true);
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [phase, isLocked, currentQuestion, onRecordAnswer]);

  const handleAnswer = (optionIdx: number) => {
    if (phase !== 'playing' || isLocked || !currentQuestion) return;
    setSelectedOption(optionIdx);

    const isCorrect = optionIdx === currentQuestion.correctIndex;
    const nextStreak = isCorrect ? streak + 1 : 0;
    const score = calculateAnswerXp({
      correct: isCorrect,
      difficulty: currentQuestion.difficulty,
      mode: 'timed',
      streakAfterAnswer: nextStreak,
      secondsRemaining: secondsLeft,
      maxSeconds: secondsPerQuestion,
    });

    if (isCorrect) {
      if (nextStreak >= 2) {
        soundEngine.playStreak();
      } else {
        soundEngine.playCorrect();
      }
    } else {
      soundEngine.playWrong();
    }

    setAnsweredCount((n) => n + 1);
    setStreak(nextStreak);
    setBestRoundStreak((b) => Math.max(b, nextStreak));
    setLastXpGain(score.totalXp);

    if (isCorrect) {
      setCorrectCount((c) => c + 1);
      setRoundXp((xp) => xp + score.totalXp);
    } else {
      setHearts((h) => Math.max(0, h - 1));
    }

    onRecordAnswer(currentQuestion.id, isCorrect, score.totalXp, nextStreak);
  };

  const handleAdvance = () => {
    if (hearts <= 0 || index + 1 >= deck.length) {
      finishRound(roundXp);
      return;
    }
    soundEngine.playClick();
    setIndex((i) => i + 1);
    setSecondsLeft(secondsPerQuestion);
    setSelectedOption(null);
    setTimedOut(false);
    setLastXpGain(0);
  };

  useEffect(() => {
    if (phase !== 'playing' || !currentQuestion) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (!isLocked && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < currentQuestion.options.length) {
          handleAnswer(idx);
        }
      } else if (isLocked && e.key === 'Enter') {
        e.preventDefault();
        handleAdvance();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (phase === 'lobby') {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <section className="artdom-card rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1FA8E0] text-white shadow-sm">
                <Timer className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#1FA8E0]/14 px-3 py-0.5 text-xs font-black text-[#0C6894] mb-1">
                  <span>غرفة الانتظار وجاهزية التحدي (Lobby)</span>
                </div>
                <h1 className="text-2xl font-black text-[#0F2942]">{tm.title}</h1>
                <p className="text-xs font-medium text-[#46607A]">
                  {localizedCourse.title} · {tm.subtitleSuffix}
                </p>
              </div>
            </div>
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

          <dl className="mt-6 grid grid-cols-3 gap-3 rounded-2xl border border-[#0F2942]/10 bg-white/80 p-4 text-center">
            <div>
              <dt className="text-xs text-[#46607A]">{tm.timePerQ}</dt>
              <dd className="mt-1 text-lg font-extrabold text-[#0F2942] tabular-nums">
                <span className="font-mono">{secondsPerQuestion}</span> {tm.secUnit}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#46607A]">{tm.heartsLabel}</dt>
              <dd className="mt-1 text-lg font-extrabold text-red-600 tabular-nums">
                <span className="font-mono">{TIMED_MAX_HEARTS}</span> {tm.heartsUnit}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#46607A]">{tm.availableQuestions}</dt>
              <dd className="mt-1 font-mono text-lg font-extrabold text-[#007A65] tabular-nums">
                {remainingUnseenCount} / {scopedPool.length}
              </dd>
            </div>
          </dl>

          {/* Controls: Scope + Timer + Count */}
          <div className="mt-6 space-y-5">
            <div>
              <p className="text-sm font-extrabold text-[#0F2942]">{tm.scopeLabel}</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setLectureScope('all');
                  }}
                  aria-pressed={lectureScope === 'all'}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                    lectureScope === 'all'
                      ? 'bg-[#142D8C] text-white'
                      : 'border border-[#0F2942]/12 bg-white text-[#334E68] hover:text-[#0F2942]'
                  }`}
                >
                  {isUnitCourse ? tm.allUnits : tm.allLectures} ({localizedCourse.lectures.length})
                </button>
                {localizedCourse.lectures.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setLectureScope(l.id);
                    }}
                    aria-pressed={lectureScope === l.id}
                    className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                      lectureScope === l.id
                        ? 'bg-[#142D8C] text-white'
                        : 'border border-[#0F2942]/12 bg-white text-[#334E68] hover:text-[#0F2942]'
                    }`}
                  >
                    {l.shortLabel}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm font-extrabold text-[#0F2942]">{tm.timePerQ}</p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {TIMER_CHOICES.map((sec) => (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setSecondsPerQuestion(sec);
                      }}
                      aria-pressed={secondsPerQuestion === sec}
                      className={`whitespace-nowrap rounded-xl px-4 py-2 text-xs font-bold tabular-nums transition-colors ${
                        secondsPerQuestion === sec
                          ? 'bg-[#142D8C] text-white'
                          : 'border border-[#0F2942]/12 bg-white text-[#334E68] hover:text-[#0F2942]'
                      }`}
                    >
                      <span className="font-mono">{sec}</span> {tm.secUnit}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-extrabold text-[#0F2942]">{tm.roundCountLabel}</p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {[8, 10, 12].map((count) => (
                    <button
                      key={count}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setRoundSize(count);
                      }}
                      aria-pressed={roundSize === count}
                      className={`whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-bold tabular-nums transition-colors ${
                        roundSize === count
                          ? 'bg-[#00A884] text-white'
                          : 'border border-[#0F2942]/12 bg-white text-[#334E68] hover:text-[#0F2942]'
                      }`}
                    >
                      <span className="font-mono">{count}</span> {tm.questionsUnit}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-end">
            <button
              type="button"
              onClick={() => startRound(lectureScope, roundSize, secondsPerQuestion)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#142D8C] px-6 py-4 text-base font-extrabold text-white shadow-md transition-colors hover:bg-[#0F2370] sm:w-auto"
            >
              <Play className="h-5 w-5" aria-hidden="true" />
              <span>{tm.startBtn}</span>
            </button>
          </div>
        </section>
      </div>
    );
  }

  if (phase === 'summary') {
    const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
    const survived = hearts > 0;
    return (
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <section className="artdom-card rounded-3xl p-6 text-center sm:p-10">
          <div
            className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl text-white shadow-md ${
              survived ? 'bg-[#00A884]' : 'bg-[#142D8C]'
            }`}
          >
            <Trophy className="h-8 w-8" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-2xl font-black text-[#0F2942] sm:text-3xl">
            {survived ? tm.summaryWinTitle : tm.summaryLoseTitle}
          </h1>
          <p className="mt-2 text-sm text-[#46607A]">
            {survived ? tm.summaryWinDesc : tm.summaryLoseDesc}
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-[#0F2942]/10 bg-white/85 p-5 sm:grid-cols-4">
            <div>
              <dt className="text-xs text-[#46607A]">{tm.roundXpLabel}</dt>
              <dd
                dir="ltr"
                className="mt-1 font-mono text-2xl font-extrabold text-[#007A65] tabular-nums"
              >
                +{roundXp} XP
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#46607A]">{tm.accuracyLabel}</dt>
              <dd className="mt-1 font-mono text-2xl font-extrabold text-[#0F2942] tabular-nums">
                {accuracy}%
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#46607A]">{tm.bestStreakLabel}</dt>
              <dd className="mt-1 font-mono text-2xl font-extrabold text-[#142D8C] tabular-nums">
                {bestRoundStreak}×
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#46607A]">{tm.elapsedLabel}</dt>
              <dd
                dir="ltr"
                className="mt-1 font-mono text-2xl font-extrabold text-[#0F2942] tabular-nums"
              >
                {formatClock(roundElapsedSec)}
              </dd>
            </div>
          </dl>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setShowVoiceSummary(true);
              }}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#00A884] to-[#1FA8E0] px-6 py-3 text-sm font-bold text-white shadow-md hover:opacity-95 transition-all"
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              <span>اسمع ملخصك الصوتي</span>
            </button>
            <button
              type="button"
              onClick={() => startRound(lectureScope, roundSize, secondsPerQuestion)}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#142D8C] px-6 py-3 text-sm font-bold text-white hover:bg-[#0F2370]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{tm.newRoundBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onSwitchToWeakStudy();
              }}
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#00A884] bg-white px-5 py-3 text-sm font-bold text-[#007A65] hover:bg-[#00A884]/10"
            >
              <span>{tm.reviewMistakesBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onExitHome();
              }}
              className="rounded-2xl px-4 py-3 text-sm font-bold text-[#46607A] hover:bg-[#0F2942]/6"
            >
              {t.backHome}
            </button>
          </div>

          {showVoiceSummary && (
            <div className="mt-6">
              <LectureVoice
                courseTitle={localizedCourse.title}
                correctCount={correctCount}
                totalCount={answeredCount}
                elapsedSec={roundElapsedSec}
                questions={deck}
                answers={{}}
                lang={lang}
                onClose={() => setShowVoiceSummary(false)}
              />
            </div>
          )}
        </section>
      </div>
    );
  }

  if (!displayQuestion) return null;

  const timerPercent = Math.round((secondsLeft / secondsPerQuestion) * 100);
  const multiplier = getStreakMultiplier(Math.max(1, streak));
  const timerUrgent = secondsLeft <= 5;

  return (
    <div className="mx-auto max-w-4xl space-y-5 px-4 py-7 sm:px-6">
      {/* Live Gamified HUD */}
      <section aria-label={tm.hudAria} className="artdom-card rounded-3xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="text-sm font-extrabold text-[#0F2942] tabular-nums">
              {t.study.questionCounter}{' '}
              <span className="font-mono">
                {index + 1} / {deck.length}
              </span>
            </span>
            <div
              className="flex items-center gap-1"
              aria-label={`${tm.heartsAria}: ${hearts} / ${TIMED_MAX_HEARTS}`}
            >
              {Array.from({ length: TIMED_MAX_HEARTS }).map((_, idx) => (
                <Heart
                  key={idx}
                  className={`h-5 w-5 transition-colors ${
                    idx < hearts ? 'fill-red-500 text-red-500' : 'text-[#0F2942]/20'
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>
            <span
              dir="ltr"
              className="hidden items-center gap-1 font-mono text-xs font-bold text-[#46607A] tabular-nums sm:inline-flex"
            >
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {formatClock(roundElapsedSec)}
            </span>
          </div>

          <div className="flex items-center gap-4 tabular-nums">
            <div className="flex items-center gap-1.5 text-sm font-extrabold text-[#142D8C]">
              <Flame className="h-4 w-4 text-amber-500" aria-hidden="true" />
              <span>
                {tm.streakLabel} {streak}
              </span>
              {streak >= 2 && (
                <span className="font-mono text-xs text-[#007A65]">(×{multiplier})</span>
              )}
            </div>

            <div className="flex items-center gap-1 font-mono text-sm font-extrabold text-[#007A65]">
              <Zap className="h-4 w-4" aria-hidden="true" />
              <span dir="ltr">{roundXp} XP</span>
            </div>

            <div
              className={`flex items-center gap-1.5 font-mono text-base font-black ${
                timerUrgent ? 'text-red-600' : 'text-[#0F2942]'
              }`}
              aria-live="off"
            >
              <Timer className="h-4 w-4" aria-hidden="true" />
              <span dir="ltr">{secondsLeft}s</span>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setPhase('lobby');
              }}
              className="rounded-xl border border-[#0F2942]/15 bg-white px-3 py-1.5 text-xs font-bold text-[#46607A] transition-colors hover:bg-[#0F2942]/5 hover:text-[#0F2942]"
            >
              {tm.exitBtn}
            </button>
          </div>
        </div>

        {/* Countdown bar */}
        <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[#0F2942]/10">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              timerUrgent
                ? 'bg-red-500'
                : 'bg-gradient-to-l from-[#00A884] via-[#1FA8E0] to-[#142D8C]'
            }`}
            style={{ width: `${timerPercent}%` }}
          />
        </div>
      </section>

      {/* Active Timed Question Card */}
      <section className="artdom-card rounded-3xl p-6 sm:p-8" data-question-id={displayQuestion.id}>
        <p className="text-xs font-bold text-[#46607A]">
          {displayQuestion.slideRef}
          {displayQuestion.englishTerm ? ` · ${displayQuestion.englishTerm}` : ''}
        </p>

        <div className="mt-4">
          {displayQuestion.signColor && (
            <SafetySignVisual color={displayQuestion.signColor} lang={lang} />
          )}
          <h2 className="text-xl font-extrabold leading-relaxed text-[#0F2942] sm:text-2xl">
            <HighlightedText
              text={displayQuestion.question}
              highlight={displayQuestion.highlightPhrase}
            />
          </h2>
        </div>

        <div className="mt-6 grid gap-3">
          {displayQuestion.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrect = idx === displayQuestion.correctIndex;

            let classes =
              'border-[#0F2942]/12 bg-white/90 text-[#0F2942] hover:border-[#142D8C] hover:bg-white';
            if (isLocked) {
              if (isCorrect) {
                classes = 'border-[#00A884] bg-[#00A884]/12 text-[#0F2942]';
              } else if (isSelected && !isCorrect) {
                classes = 'border-red-500 bg-red-50 text-[#0F2942]';
              } else {
                classes = 'border-[#0F2942]/8 bg-white/60 text-[#46607A] opacity-75';
              }
            }

            return (
              <button
                key={`${displayQuestion.id}-t-${idx}`}
                type="button"
                disabled={isLocked}
                onClick={() => handleAnswer(idx)}
                className={`flex w-full items-center justify-between gap-3 rounded-2xl border-2 p-4 text-start transition-all ${classes}`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold ${
                      isLocked && isCorrect
                        ? 'bg-[#00A884] text-white'
                        : isLocked && isSelected && !isCorrect
                          ? 'bg-red-600 text-white'
                          : 'bg-[#0F2942]/8 text-[#142D8C]'
                    }`}
                  >
                    {optionLetters[idx] ?? idx + 1}
                  </span>
                  <span className="text-sm font-semibold leading-relaxed sm:text-base">{opt}</span>
                </div>

                {isLocked && isCorrect && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#007A65]" aria-hidden="true" />
                )}
                {isLocked && isSelected && !isCorrect && (
                  <XCircle className="h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {isLocked && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#0F2942]/12 bg-white/85 p-4">
            <div className="min-w-0 flex-1">
              <p className="text-sm font-black text-[#0F2942]">
                {timedOut ? (
                  tm.timedOutMsg
                ) : selectedOption === displayQuestion.correctIndex ? (
                  <>
                    {tm.fastCorrectMsg}{' '}
                    <span dir="ltr" className="inline-block font-mono text-[#007A65]">
                      (+{lastXpGain} XP)
                    </span>
                  </>
                ) : (
                  tm.wrongMsg
                )}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#334E68]">
                {displayQuestion.explanation}
              </p>
            </div>
            <button
              type="button"
              onClick={handleAdvance}
              className="inline-flex shrink-0 items-center gap-2 rounded-2xl bg-[#142D8C] px-5 py-3 text-sm font-bold text-white hover:bg-[#0F2370]"
            >
              <span>
                {hearts <= 0 || index + 1 >= deck.length ? tm.showResultBtn : tm.nextQBtn}
              </span>
              <ForwardArrow className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
