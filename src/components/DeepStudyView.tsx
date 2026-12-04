import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  CheckCircle2,
  Clock,
  Lightbulb,
  RotateCcw,
  Shield,
  Sparkles,
  Timer,
  Volume2,
  XCircle,
} from 'lucide-react';
import { localizeCourse, localizeQuestion } from '../data/courses/localize';
import type { CourseModule, LectureId } from '../data/courses/types';
import {
  calculateAnswerXp,
  filterStudyQuestions,
  formatClock,
  type LearnerProfile,
} from '../game/engine';
import {
  loadShadowProfile,
  saveShadowProfile,
  isQuestionShadowEligible,
  generateShadowQuestion,
  type ShadowProfile,
} from '../game/shadowSystem';
import { OPTION_LETTERS, UI_COPY, type Language } from '../i18n/translations';
import { soundEngine } from '../utils/sound';
import { HighlightedText, SafetySignVisual } from './HighlightedText';
import { LectureMirror } from './LectureMirror';
import { LectureVoice } from './LectureVoice';
import { ShadowQuestionModal } from './ShadowQuestionModal';

export type StudyFilter = LectureId | 'all' | 'bookmarked' | 'weak';
type FocusTimerOption = 0 | 30 | 45;

interface DeepStudyViewProps {
  course: CourseModule;
  profile: LearnerProfile;
  initialFilter?: StudyFilter;
  onRecordAnswer: (questionId: string, correct: boolean, xpDelta: number, streak: number) => void;
  onToggleBookmark: (questionId: string) => void;
  onExitHome: () => void;
  onStartExam: () => void;
  lang: Language;
}

export function DeepStudyView({
  course,
  profile,
  initialFilter = 'all',
  onRecordAnswer,
  onToggleBookmark,
  onExitHome,
  onStartExam,
  lang,
}: DeepStudyViewProps) {
  const [filter, setFilter] = useState<StudyFilter>(initialFilter);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [sessionStreak, setSessionStreak] = useState(0);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionAnswered, setSessionAnswered] = useState(0);
  const [lastXpAwarded, setLastXpAwarded] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [sessionAnswers, setSessionAnswers] = useState<Record<string, number>>({});
  const [showLectureMirror, setShowLectureMirror] = useState(false);
  const [showLectureVoice, setShowLectureVoice] = useState(false);

  const [shadowProfile, setShadowProfile] = useState<ShadowProfile>(() => loadShadowProfile());
  const [showShadowModal, setShowShadowModal] = useState(false);

  const handleCloseShadowModal = (correct: boolean) => {
    if (!currentQuestion) return;
    const nextUsed = Array.from(new Set([...shadowProfile.usedShadowQuestionIds, currentQuestion.id]));
    const nextPoints = correct ? shadowProfile.shadowPoints + 5 : shadowProfile.shadowPoints;
    const nextProfile = { ...shadowProfile, shadowPoints: nextPoints, usedShadowQuestionIds: nextUsed };
    setShadowProfile(nextProfile);
    saveShadowProfile(nextProfile);
    setShowShadowModal(false);
  };

  // Live session stopwatch + optional per-question focus timer
  const [sessionElapsedSec, setSessionElapsedSec] = useState(0);
  const [focusTimerLimit, setFocusTimerLimit] = useState<FocusTimerOption>(0);
  const [focusSecondsLeft, setFocusSecondsLeft] = useState<number>(0);

  const [deckSeedVersion, setDeckSeedVersion] = useState(0);

  const t = UI_COPY[lang];
  const s = t.study;
  const optionLetters = OPTION_LETTERS[lang];
  const BackArrow = lang === 'en' ? ArrowLeft : ArrowRight;
  const ForwardArrow = lang === 'en' ? ArrowRight : ArrowLeft;

  const localizedCourse = useMemo(() => localizeCourse(course, lang), [course, lang]);
  const isUnitCourse = course.unitType === 'unit';

  const focusTimerOptions: { value: FocusTimerOption; label: string }[] = [
    { value: 0, label: s.openTime },
    { value: 30, label: `30 ${s.secUnit}` },
    { value: 45, label: `45 ${s.secUnit}` },
  ];

  const deck = useMemo(() => {
    return filterStudyQuestions({
      lectureFilter: filter,
      profile,
      questions: course.questions,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, deckSeedVersion, course.id]);

  useEffect(() => {
    setFilter(initialFilter);
    setCurrentIndex(0);
    setSelectedOption(null);
    setShowHint(false);
    setCompleted(false);
    setSessionElapsedSec(0);
    setDeckSeedVersion((v) => v + 1);
  }, [initialFilter, course.id]);

  const currentQuestion = deck[currentIndex];
  const displayQuestion = currentQuestion ? localizeQuestion(currentQuestion, lang) : undefined;
  const isAnswered = selectedOption !== null;
  const isBookmarked = currentQuestion ? profile.bookmarkedIds.includes(currentQuestion.id) : false;

  // Session elapsed stopwatch (runs while studying)
  useEffect(() => {
    if (completed || deck.length === 0) return;
    const id = window.setInterval(() => {
      setSessionElapsedSec((sec) => sec + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [completed, deck.length]);

  // Reset per-question focus timer when question or timer mode changes
  useEffect(() => {
    setFocusSecondsLeft(focusTimerLimit);
  }, [currentIndex, focusTimerLimit, filter, deckSeedVersion]);

  // Per-question optional focus countdown
  useEffect(() => {
    if (focusTimerLimit === 0 || isAnswered || completed || !currentQuestion) return;
    if (focusSecondsLeft <= 0) return;

    const id = window.setInterval(() => {
      setFocusSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          soundEngine.playTimeOut();
          return 0;
        }
        const next = prev - 1;
        if (next <= 5 && next > 0) {
          soundEngine.playTick(true);
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(id);
  }, [focusTimerLimit, isAnswered, completed, currentQuestion, focusSecondsLeft]);

  const switchFilter = (nextFilter: StudyFilter) => {
    soundEngine.playClick();
    setFilter(nextFilter);
    setCurrentIndex(0);
    setSelectedOption(null);
    setShowHint(false);
    setCompleted(false);
    setShowLectureMirror(false);
    setSessionAnswers({});
    setSessionCorrect(0);
    setSessionAnswered(0);
    setSessionStreak(0);
    setSessionElapsedSec(0);
    setDeckSeedVersion((v) => v + 1);
  };

  const handleSelectOption = (optionIndex: number) => {
    if (!currentQuestion || isAnswered) return;
    setSelectedOption(optionIndex);
    setSessionAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
    const isCorrect = optionIndex === currentQuestion.correctIndex;
    const nextStreak = isCorrect ? sessionStreak + 1 : 0;
    const score = calculateAnswerXp({
      correct: isCorrect,
      difficulty: currentQuestion.difficulty,
      mode: 'study',
      streakAfterAnswer: nextStreak,
      usedHint: showHint,
    });

    if (isCorrect) {
      if (nextStreak >= 3) {
        soundEngine.playStreak();
      } else {
        soundEngine.playCorrect();
      }
    } else {
      soundEngine.playWrong();
    }

    setSessionStreak(nextStreak);
    setSessionAnswered((n) => n + 1);
    if (isCorrect) setSessionCorrect((n) => n + 1);
    setLastXpAwarded(score.totalXp);
    onRecordAnswer(currentQuestion.id, isCorrect, score.totalXp, nextStreak);
  };

  const handleNext = () => {
    if (currentIndex + 1 >= deck.length) {
      soundEngine.playVictory();
      setCompleted(true);
      setShowLectureMirror(true);
      return;
    }
    soundEngine.playClick();
    setCurrentIndex((i) => i + 1);
    setSelectedOption(null);
    setShowHint(false);
    setLastXpAwarded(0);
  };

  const handlePrev = () => {
    if (currentIndex === 0) return;
    soundEngine.playClick();
    setCurrentIndex((i) => i - 1);
    setSelectedOption(null);
    setShowHint(false);
    setLastXpAwarded(0);
  };

  // Keyboard shortcuts: 1-4 to pick option, Enter to advance when answered
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!currentQuestion || completed) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (!isAnswered && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < currentQuestion.options.length) {
          handleSelectOption(idx);
        }
      } else if (isAnswered && e.key === 'Enter') {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const filterTabs: { id: StudyFilter; label: string }[] = [
    { id: 'all', label: isUnitCourse ? s.allUnits : s.allLectures },
    ...localizedCourse.lectures.map((l) => ({ id: l.id as StudyFilter, label: l.shortLabel })),
    { id: 'bookmarked', label: `${s.bookmarked} (${profile.bookmarkedIds.length})` },
    { id: 'weak', label: `${s.weak} (${profile.wrongIds.length})` },
  ];

  const focusExpired = focusTimerLimit > 0 && focusSecondsLeft === 0 && !isAnswered;
  const focusUrgent = focusTimerLimit > 0 && focusSecondsLeft <= 5 && focusSecondsLeft > 0;

  return (
    <div className="mx-auto max-w-4xl space-y-5 px-4 py-6 sm:px-6">
      {/* Header, Time Controls & Filter Bar */}
      <section className="artdom-card rounded-3xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#00A884] text-white">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-xl font-black text-[#0F2942] sm:text-2xl">
                {s.titlePrefix} · {localizedCourse.title}
              </h1>
              <p className="text-xs font-medium text-[#46607A]">
                {isUnitCourse ? s.subtitleUnits : s.subtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Live Session Stopwatch */}
            <div
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#0F2942]/12 bg-white px-3 py-1.5 text-xs font-bold text-[#0F2942]"
              aria-label={s.sessionTimeAria}
            >
              <Clock className="h-4 w-4 text-[#007A65]" aria-hidden="true" />
              <span className="text-[#46607A]">{s.sessionTimeLabel}</span>
              <span dir="ltr" className="font-mono font-extrabold tabular-nums">
                {formatClock(sessionElapsedSec)}
              </span>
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
              <span>{t.backHome}</span>
            </button>
          </div>
        </div>

        {/* Filter Tabs + Focus Timer Selector */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#0F2942]/10 pt-4">
          <div role="tablist" aria-label={s.filterAria} className="flex flex-wrap gap-1.5">
            {filterTabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={String(tab.id)}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => switchFilter(tab.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
                    active
                      ? 'bg-[#142D8C] text-white shadow-xs'
                      : 'border border-[#0F2942]/10 bg-white/85 text-[#334E68] hover:bg-white hover:text-[#0F2942]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Optional Focus Timer Selector */}
          <div className="flex items-center gap-1.5" role="group" aria-label={s.questionTimerAria}>
            <Timer className="h-3.5 w-3.5 text-[#142D8C]" aria-hidden="true" />
            <span className="text-xs font-bold text-[#46607A]">{s.questionTimerLabel}</span>
            {focusTimerOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                aria-pressed={focusTimerLimit === opt.value}
                onClick={() => {
                  soundEngine.playClick();
                  setFocusTimerLimit(opt.value);
                  setFocusSecondsLeft(opt.value);
                }}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                  focusTimerLimit === opt.value
                    ? 'bg-[#00A884] text-white'
                    : 'border border-[#0F2942]/10 bg-white text-[#334E68] hover:text-[#0F2942]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Empty Filter State */}
      {deck.length === 0 ? (
        <section className="artdom-card rounded-3xl p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#00A884]/12 text-[#007A65]">
            <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-xl font-extrabold text-[#0F2942]">
            {filter === 'bookmarked' ? s.emptyBookmarkedTitle : s.emptyWeakTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#46607A]">
            {filter === 'bookmarked' ? s.emptyBookmarkedDesc : s.emptyWeakDesc}
          </p>
          <button
            type="button"
            onClick={() => switchFilter('all')}
            className="mt-5 rounded-2xl bg-[#142D8C] px-5 py-3 text-sm font-bold text-white hover:bg-[#0F2370]"
          >
            {isUnitCourse ? s.browseAllUnitsBtn : s.browseAllBtn}
          </button>
        </section>
      ) : completed ? (
        /* Completion Card */
        <>
          <section className="artdom-card rounded-3xl p-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#00A884] text-white shadow-md">
              <Sparkles className="h-8 w-8" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-2xl font-black text-[#0F2942]">{s.completedTitle}</h2>
            <p className="mt-2 text-sm text-[#334E68] tabular-nums">
              {s.completedSummaryPrefix} {sessionCorrect} {t.home.ofWord} {sessionAnswered}{' '}
              {t.home.questionWord} (
              {sessionAnswered > 0 ? Math.round((sessionCorrect / sessionAnswered) * 100) : 0}%){' '}
              {s.completedSummaryDuring}{' '}
              <span dir="ltr" className="inline-block font-mono font-bold text-[#142D8C]">
                {formatClock(sessionElapsedSec)}
              </span>
              .
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowLectureVoice(true);
                }}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#00A884] to-[#1FA8E0] px-6 py-3 text-sm font-bold text-white shadow-md hover:opacity-95 transition-all"
              >
                <Volume2 className="h-4 w-4" aria-hidden="true" />
                <span>اسمع ملخصك الصوتي</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowLectureMirror(true);
                }}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#00A884] px-6 py-3 text-sm font-bold text-white hover:bg-[#008F72] shadow-md"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>عرض مرآة المحاضرة (Lecture Mirror)</span>
              </button>
              <button
                type="button"
                onClick={() => switchFilter(filter)}
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#00A884] bg-white px-5 py-3 text-sm font-bold text-[#007A65] hover:bg-[#00A884]/10"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>{s.retryStudyBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onStartExam();
                }}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#142D8C] px-6 py-3 text-sm font-bold text-white hover:bg-[#0F2370]"
              >
                <span>{s.goToExamBtn}</span>
                <ForwardArrow className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </section>

          {showLectureVoice && (
            <div className="mt-6">
              <LectureVoice
                courseTitle={localizedCourse.title}
                correctCount={sessionCorrect}
                totalCount={sessionAnswered}
                elapsedSec={sessionElapsedSec}
                questions={deck}
                answers={sessionAnswers}
                lang={lang}
                onClose={() => setShowLectureVoice(false)}
              />
            </div>
          )}

          {showLectureMirror && (
            <LectureMirror
              questions={deck}
              answers={sessionAnswers}
              lectureTitle={
                typeof filter === 'number'
                  ? localizedCourse.lectures.find((l) => l.id === filter)?.title ?? `محاضرة ${filter}`
                  : localizedCourse.title
              }
              lang={lang}
              onClose={() => setShowLectureMirror(false)}
              onRetake={() => switchFilter(filter)}
            />
          )}
        </>
      ) : displayQuestion ? (
        /* Active Question Card */
        <section aria-live="polite" className="artdom-card rounded-3xl p-6 sm:p-7">
          {/* Progress & Metadata Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-bold text-[#46607A] tabular-nums">
              {s.questionCounter} {currentIndex + 1} {t.home.ofWord} {deck.length} ·{' '}
              {displayQuestion.slideRef} · {s.difficulty[displayQuestion.difficulty]}
            </p>
            <div className="flex items-center gap-2">
              {focusTimerLimit > 0 && (
                <span
                  dir="ltr"
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-mono text-xs font-black tabular-nums ${
                    focusExpired
                      ? 'bg-amber-100 text-amber-900'
                      : focusUrgent
                        ? 'bg-red-100 text-red-700'
                        : 'bg-[#142D8C]/10 text-[#142D8C]'
                  }`}
                >
                  <Timer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{focusSecondsLeft}s</span>
                </span>
              )}
              {displayQuestion.englishTerm && (
                <span className="font-mono text-xs font-semibold text-[#142D8C]" dir="ltr">
                  {displayQuestion.englishTerm}
                </span>
              )}
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onToggleBookmark(displayQuestion.id);
                }}
                aria-pressed={isBookmarked}
                aria-label={isBookmarked ? s.bookmarkRemoveAria : s.bookmarkAddAria}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                  isBookmarked
                    ? 'border-[#142D8C] bg-[#142D8C]/10 text-[#142D8C]'
                    : 'border-[#0F2942]/12 bg-white text-[#46607A] hover:text-[#0F2942]'
                }`}
              >
                {isBookmarked ? (
                  <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Bookmark className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{isBookmarked ? s.savedLabel : s.saveLabel}</span>
              </button>
            </div>
          </div>

          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#0F2942]/10">
            <div
              className="h-full rounded-full bg-gradient-to-l from-[#00A884] to-[#1FA8E0] transition-all duration-300"
              style={{ width: `${Math.round(((currentIndex + 1) / deck.length) * 100)}%` }}
            />
          </div>

          {focusExpired && (
            <div className="mt-3 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-900">
              {s.focusExpiredNotice}
            </div>
          )}

          {/* Question Content */}
          <div className="mt-5">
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

          {/* Hint Disclosure */}
          <div className="mt-3.5">
            {!showHint ? (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowHint(true);
                }}
                disabled={isAnswered}
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold text-[#007A65] transition-colors hover:bg-[#00A884]/10 disabled:opacity-45"
              >
                <Lightbulb className="h-4 w-4" aria-hidden="true" />
                <span>{isUnitCourse ? s.showHintUnitBtn : s.showHintBtn}</span>
              </button>
            ) : (
              <div className="rounded-2xl border border-[#00A884]/30 bg-[#00A884]/8 px-4 py-3 text-sm text-[#0F2942]">
                <span className="font-extrabold text-[#007A65]">{s.hintPrefix} </span>
                {displayQuestion.hint}
              </div>
            )}
          </div>

          {/* Answer Options */}
          <div className="mt-4 grid gap-2.5" role="group" aria-label={s.optionsAria}>
            {displayQuestion.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrectOption = idx === displayQuestion.correctIndex;

              let stateStyle =
                'border-[#0F2942]/12 bg-white/90 text-[#0F2942] hover:border-[#142D8C] hover:bg-white';
              if (isAnswered) {
                if (isCorrectOption) {
                  stateStyle = 'border-[#00A884] bg-[#00A884]/12 text-[#0F2942]';
                } else if (isSelected && !isCorrectOption) {
                  stateStyle = 'border-red-500 bg-red-50 text-[#0F2942]';
                } else {
                  stateStyle = 'border-[#0F2942]/8 bg-white/60 text-[#46607A] opacity-75';
                }
              }

              return (
                <button
                  key={`${displayQuestion.id}-opt-${idx}`}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(idx)}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl border-2 p-3.5 text-start transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D8C] ${stateStyle}`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold ${
                        isAnswered && isCorrectOption
                          ? 'bg-[#00A884] text-white'
                          : isAnswered && isSelected && !isCorrectOption
                            ? 'bg-red-600 text-white'
                            : 'bg-[#0F2942]/8 text-[#142D8C]'
                      }`}
                    >
                      {optionLetters[idx] ?? idx + 1}
                    </span>
                    <span className="text-sm font-semibold leading-relaxed sm:text-base">{opt}</span>
                  </div>

                  {isAnswered && isCorrectOption && (
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-extrabold text-[#007A65]">
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                      <span>{s.correctBadge}</span>
                    </span>
                  )}
                  {isAnswered && isSelected && !isCorrectOption && (
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-extrabold text-red-700">
                      <XCircle className="h-5 w-5" aria-hidden="true" />
                      <span>{s.wrongBadge}</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Detailed Explanation */}
          {isAnswered && (
            <div
              className={`mt-5 rounded-2xl border p-5 ${
                selectedOption === displayQuestion.correctIndex
                  ? 'border-[#00A884]/35 bg-[#00A884]/8'
                  : 'border-amber-300 bg-amber-50/90'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-black text-[#0F2942]">
                  {selectedOption === displayQuestion.correctIndex ? s.correctTitle : s.wrongTitle}
                </p>
                {lastXpAwarded > 0 && (
                  <span
                    dir="ltr"
                    className="inline-block font-mono text-xs font-extrabold text-[#007A65] tabular-nums"
                  >
                    +{lastXpAwarded} XP
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#1E3A5F]">
                {displayQuestion.explanation}
              </p>
              <p className="mt-2.5 text-xs font-semibold text-[#46607A]">
                {s.refPrefix} {displayQuestion.slideRef}
              </p>
            </div>
          )}

          {/* Shadow Question Trigger & Modal */}
          {isAnswered &&
            selectedOption === displayQuestion.correctIndex &&
            currentQuestion &&
            isQuestionShadowEligible(currentQuestion.id) &&
            !shadowProfile.usedShadowQuestionIds.includes(currentQuestion.id) && (
              <div className="mt-4 flex items-center justify-center animate-fade-in">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setShowShadowModal(true);
                  }}
                  className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#8E7CC3] bg-gradient-to-r from-[#2A2438] via-[#1F1B2C] to-[#14121C] px-5 py-3 text-sm font-extrabold text-white shadow-lg transition-transform hover:scale-105"
                >
                  <Shield className="h-4 w-4 text-[#C99B2E]" aria-hidden="true" />
                  <span>شوف سؤال الظل</span>
                </button>
              </div>
            )}

          {showShadowModal && currentQuestion && (
            <ShadowQuestionModal
              shadowData={generateShadowQuestion(currentQuestion)}
              onClose={handleCloseShadowModal}
            />
          )}

          {/* Footer Navigation Controls */}
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#0F2942]/10 pt-4">
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#0F2942]/15 bg-white px-4 py-2.5 text-sm font-bold text-[#0F2942] hover:bg-[#0F2942]/5 disabled:opacity-40"
            >
              <BackArrow className="h-4 w-4" aria-hidden="true" />
              <span>{s.prevBtn}</span>
            </button>

            <span className="hidden text-xs text-[#46607A] sm:inline">{s.shortcutsHint}</span>

            <button
              type="button"
              onClick={handleNext}
              className={`inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-bold text-white transition-colors ${
                isAnswered
                  ? 'bg-[#142D8C] hover:bg-[#0F2370]'
                  : 'bg-[#46607A] hover:bg-[#334E68]'
              }`}
            >
              <span>
                {currentIndex + 1 >= deck.length
                  ? s.finishBtn
                  : isAnswered
                    ? s.nextBtn
                    : s.skipBtn}
              </span>
              <ForwardArrow className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      ) : null}
    </div>
  );
}
