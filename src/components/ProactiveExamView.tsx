import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Flag,
  Play,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { localizeCourse, localizeQuestion } from '../data/courses/localize';
import type { CourseModule, CourseQuestion, LectureId } from '../data/courses/types';
import {
  buildBalancedExam,
  EXAM_PASS_THRESHOLD,
  formatClock,
  type ExamDiagnosticReport,
  type ExamRecord,
} from '../game/engine';
import { OPTION_LETTERS, UI_COPY, type Language } from '../i18n/translations';
import { soundEngine } from '../utils/sound';
import { ExamHistoryDropdown } from './ExamHistoryDropdown';
import { HighlightedText, SafetySignVisual } from './HighlightedText';

interface ProactiveExamViewProps {
  course: CourseModule;
  seenIds: readonly string[];
  examHistory: readonly ExamRecord[];
  autoStart?: boolean;
  seed?: number;
  onRecordSeenIds: (ids: string[]) => void;
  onFinishExam: (
    questions: CourseQuestion[],
    answers: Record<string, number>,
    durationSec: number,
  ) => ExamDiagnosticReport;
  onStudyLecture: (lectureId: LectureId) => void;
  onExitHome: () => void;
  lang: Language;
}

const EXAM_DURATION_CHOICES = [10, 15, 20] as const;

export function ProactiveExamView({
  course,
  seenIds,
  examHistory,
  autoStart = false,
  seed,
  onRecordSeenIds,
  onFinishExam,
  onStudyLecture,
  onExitHome,
  lang,
}: ProactiveExamViewProps) {
  const [phase, setPhase] = useState<'briefing' | 'running' | 'report'>('briefing');
  const [durationMinutes, setDurationMinutes] = useState<number>(15);
  const [totalExamSeconds, setTotalExamSeconds] = useState<number>(15 * 60);

  const [questions, setQuestions] = useState<CourseQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [secondsRemaining, setSecondsRemaining] = useState(15 * 60);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [report, setReport] = useState<ExamDiagnosticReport | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong'>('all');

  const t = UI_COPY[lang];
  const e = t.exam;
  const optionLetters = OPTION_LETTERS[lang];
  const BackArrow = lang === 'en' ? ArrowLeft : ArrowRight;
  const ForwardArrow = lang === 'en' ? ArrowRight : ArrowLeft;
  const localizedCourse = useMemo(() => localizeCourse(course, lang), [course, lang]);
  const isUnitCourse = course.unitType === 'unit';
  const perUnit = course.examPerLecture ?? 5;
  const totalPerExam = course.lectures.length * perUnit;

  const seenSet = new Set(seenIds);
  const remainingUnseenCount = course.questions.filter((q) => !seenSet.has(q.id)).length;

  const startExam = useCallback(
    (mins: number = durationMinutes) => {
      soundEngine.playClick();
      const examDeck = buildBalancedExam({
        perLecture: perUnit,
        seed,
        seenIds,
        course,
      });
      onRecordSeenIds(examDeck.map((q) => q.id));
      const durationSec = mins * 60;
      setTotalExamSeconds(durationSec);
      setQuestions(examDeck);
      setCurrentIdx(0);
      setAnswers({});
      setFlaggedIds([]);
      setSecondsRemaining(durationSec);
      setConfirmSubmit(false);
      setReport(null);
      setReviewFilter('all');
      setPhase('running');
    },
    [course, durationMinutes, onRecordSeenIds, perUnit, seed, seenIds],
  );

  useEffect(() => {
    if (autoStart && phase === 'briefing') {
      startExam(15);
    }
  }, [autoStart, phase, startExam]);

  const submitExam = useCallback(() => {
    const elapsed = Math.max(1, totalExamSeconds - secondsRemaining);
    const diagnostic = onFinishExam(questions, answers, elapsed);
    if (diagnostic.passed) {
      soundEngine.playVictory();
    } else {
      soundEngine.playClick();
    }
    setReport(diagnostic);
    setPhase('report');
  }, [answers, onFinishExam, questions, secondsRemaining, totalExamSeconds]);

  useEffect(() => {
    if (phase !== 'running') return;
    const id = window.setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          soundEngine.playTimeOut();
          return 0;
        }
        const next = prev - 1;
        if (next <= 10 && next > 0) {
          soundEngine.playTick(true);
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  // Auto-submit if countdown reaches zero
  useEffect(() => {
    if (phase === 'running' && secondsRemaining === 0 && questions.length > 0) {
      submitExam();
    }
  }, [phase, secondsRemaining, questions.length, submitExam]);

  const toggleFlag = (questionId: string) => {
    soundEngine.playClick();
    setFlaggedIds((prev) =>
      prev.includes(questionId) ? prev.filter((id) => id !== questionId) : [...prev, questionId],
    );
  };

  if (phase === 'briefing') {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <section className="artdom-card rounded-3xl p-6 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="artdom-cobalt-emblem flex h-12 w-12 items-center justify-center rounded-2xl text-white">
                <ClipboardCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h1 className="text-2xl font-black text-[#0F2942]">{e.title}</h1>
                <p className="text-xs font-medium text-[#46607A]">
                  {localizedCourse.title} · {isUnitCourse ? e.subtitleUnitsSuffix : e.subtitleSuffix}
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

          <dl className="mt-6 grid grid-cols-3 gap-3 rounded-2xl border border-[#0F2942]/10 bg-white/85 p-5 text-center">
            <div>
              <dt className="text-xs text-[#46607A]">{e.questionCountLabel}</dt>
              <dd className="mt-1 text-xl font-black text-[#0F2942] tabular-nums">
                <span className="font-mono">{totalPerExam}</span> {e.questionsUnit}
              </dd>
              <p className="text-[11px] text-[#46607A]">
                {perUnit} {isUnitCourse ? e.perUnitUnit : e.perLectureUnit}
              </p>
            </div>
            <div>
              <dt className="text-xs text-[#46607A]">{e.durationLabel}</dt>
              <dd className="mt-1 text-xl font-black text-[#142D8C] tabular-nums">
                <span className="font-mono">{durationMinutes}</span> {e.minuteUnit}
              </dd>
              <p className="text-[11px] text-[#46607A]">{e.freeNavNote}</p>
            </div>
            <div>
              <dt className="text-xs text-[#46607A]">{e.availableQuestions}</dt>
              <dd className="mt-1 font-mono text-xl font-black text-[#007A65] tabular-nums">
                {remainingUnseenCount} / {course.questions.length}
              </dd>
              <p className="text-[11px] text-[#46607A]">
                {e.passThresholdNote} {EXAM_PASS_THRESHOLD}%
              </p>
            </div>
          </dl>

          {/* Selectable Duration */}
          <div className="mt-6">
            <p className="text-sm font-extrabold text-[#0F2942]">{e.chooseDurationLabel}</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {EXAM_DURATION_CHOICES.map((mins) => (
                <button
                  key={mins}
                  type="button"
                  aria-pressed={durationMinutes === mins}
                  onClick={() => {
                    soundEngine.playClick();
                    setDurationMinutes(mins);
                  }}
                  className={`whitespace-nowrap rounded-xl px-4 py-2 text-xs font-bold tabular-nums transition-colors ${
                    durationMinutes === mins
                      ? 'bg-[#142D8C] text-white'
                      : 'border border-[#0F2942]/12 bg-white text-[#334E68] hover:text-[#0F2942]'
                  }`}
                >
                  <span className="font-mono">{mins}</span> {e.minuteUnit}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-[#0F2942]/10 bg-white/75 p-5">
            <h2 className="text-sm font-extrabold text-[#0F2942]">{e.distributionHeading}</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {localizedCourse.lectures.map((l) => (
                <li
                  key={l.id}
                  className="flex items-center justify-between gap-2 rounded-xl bg-white px-3.5 py-2.5 text-xs font-semibold text-[#1E3A5F]"
                >
                  <span>
                    {l.shortLabel}: {l.title}
                  </span>
                  <span className="shrink-0 font-bold text-[#007A65] tabular-nums">
                    {perUnit} {e.questionsPluralShort}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex justify-end">
            <button
              type="button"
              onClick={() => startExam(durationMinutes)}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#142D8C] px-7 py-4 text-base font-extrabold text-white shadow-md transition-colors hover:bg-[#0F2370] sm:w-auto"
            >
              <Play className="h-5 w-5" aria-hidden="true" />
              <span>{e.startBtn}</span>
            </button>
          </div>
        </section>

        {examHistory.length > 0 && (
          <div className="mt-6">
            <ExamHistoryDropdown
              course={course}
              examHistory={examHistory}
              lang={lang}
              onStudyLecture={onStudyLecture}
            />
          </div>
        )}
      </div>
    );
  }

  if (phase === 'report' && report) {
    const filteredReview =
      reviewFilter === 'wrong'
        ? questions.filter((q) => answers[q.id] !== q.correctIndex)
        : questions;

    const verdictTitle =
      report.scorePercent >= 90
        ? e.verdicts.excellentTitle
        : report.scorePercent >= EXAM_PASS_THRESHOLD
          ? e.verdicts.passTitle
          : e.verdicts.reviewTitle;

    const verdictSummary =
      report.scorePercent >= 90
        ? e.verdicts.excellentSummary
        : report.scorePercent >= EXAM_PASS_THRESHOLD
          ? e.verdicts.passSummary
          : e.verdicts.reviewSummary;

    return (
      <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
        {/* Verdict Summary Hero */}
        <section className="artdom-card rounded-3xl p-6 sm:p-8">
          <div className="grid items-center gap-6 md:grid-cols-12">
            <div className="space-y-3 md:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5">
                {report.passed ? (
                  <ShieldCheck className="h-6 w-6 text-[#007A65]" aria-hidden="true" />
                ) : (
                  <AlertCircle className="h-6 w-6 text-amber-600" aria-hidden="true" />
                )}
                <span
                  className={`text-sm font-extrabold ${
                    report.passed ? 'text-[#007A65]' : 'text-amber-700'
                  }`}
                >
                  {report.passed ? e.passedBadge : e.needsReviewBadge} ·{' '}
                  <span dir="ltr" className="inline-block font-mono">
                    +{report.xpAwarded} XP
                  </span>
                </span>
              </div>
              <h1 className="text-2xl font-black text-[#0F2942] sm:text-3xl">{verdictTitle}</h1>
              <p className="text-sm leading-relaxed text-[#334E68]">{verdictSummary}</p>

              <div className="flex flex-wrap gap-3 pt-2">
                {report.weakestLectureId && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onStudyLecture(report.weakestLectureId!);
                    }}
                    className="inline-flex items-center gap-2 rounded-2xl bg-[#142D8C] px-5 py-3 text-sm font-bold text-white hover:bg-[#0F2370]"
                  >
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {e.reviewWeakestPrefix}{' '}
                      {localizedCourse.lectures.find((l) => l.id === report.weakestLectureId)
                        ?.shortLabel ?? `${e.lectureWord} ${report.weakestLectureId}`}{' '}
                      {e.reviewWeakestSuffix}
                    </span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => startExam(durationMinutes)}
                  className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#00A884] bg-white px-5 py-3 text-sm font-bold text-[#007A65] hover:bg-[#00A884]/10"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>{e.retakeBtn}</span>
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
            </div>

            <div className="rounded-2xl border border-[#0F2942]/10 bg-white/90 p-6 text-center md:col-span-4">
              <p className="text-xs font-bold text-[#46607A]">{e.finalScoreLabel}</p>
              <p
                className={`mt-2 font-mono text-5xl font-black tabular-nums ${
                  report.passed ? 'text-[#007A65]' : 'text-[#142D8C]'
                }`}
              >
                {report.scorePercent}%
              </p>
              <p className="mt-2 text-xs font-bold text-[#334E68] tabular-nums">
                {report.correctCount} {e.correctOutOf} {report.totalQuestions}
              </p>
              <p className="mt-2.5 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F2942]/6 px-3 py-1 text-xs font-bold text-[#0F2942]">
                <Clock className="h-3.5 w-3.5 text-[#142D8C]" aria-hidden="true" />
                <span>{e.elapsedTimeLabel}</span>
                <span dir="ltr" className="font-mono tabular-nums">
                  {formatClock(report.durationSec)}
                </span>
              </p>
            </div>
          </div>
        </section>

        {/* Cross-Attempt Exam History & Progress Comparison Dropdown */}
        {examHistory.length > 0 && (
          <ExamHistoryDropdown
            course={course}
            examHistory={examHistory}
            lang={lang}
            onStudyLecture={onStudyLecture}
          />
        )}

        {/* Per-Lecture Diagnostic Breakdown */}
        <section aria-labelledby="diag-heading" className="artdom-card rounded-3xl p-6 sm:p-8">
          <h2 id="diag-heading" className="text-xl font-extrabold text-[#0F2942]">
            {isUnitCourse ? e.diagUnitsHeading : e.diagHeading}
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {report.byLecture.map((item) => {
              const locLec = localizedCourse.lectures.find((l) => l.id === item.lectureId);
              const shortLabel = locLec?.shortLabel ?? item.shortLabel;
              const title = locLec?.title ?? item.title;
              const statusLabel =
                item.status === 'strong'
                  ? e.statusStrong
                  : item.status === 'moderate'
                    ? e.statusModerate
                    : e.statusNeedsReview;
              const statusColor =
                item.status === 'strong'
                  ? 'text-[#007A65]'
                  : item.status === 'moderate'
                    ? 'text-amber-700'
                    : 'text-red-700';
              const barColor =
                item.status === 'strong'
                  ? 'bg-[#00A884]'
                  : item.status === 'moderate'
                    ? 'bg-amber-500'
                    : 'bg-red-500';

              return (
                <div
                  key={item.lectureId}
                  className="rounded-2xl border border-[#0F2942]/10 bg-white/90 p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-[#142D8C]">{shortLabel}</span>
                    <span className={`text-xs font-bold ${statusColor}`}>{statusLabel}</span>
                  </div>
                  <h3 className="mt-1 text-base font-extrabold text-[#0F2942]">{title}</h3>
                  <div className="mt-3 flex items-center justify-between text-xs font-bold text-[#46607A] tabular-nums">
                    <span>
                      {item.correct} / {item.total} {e.correctUnit}
                    </span>
                    <span>{item.percent}%</span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#0F2942]/10">
                    <div
                      className={`h-full rounded-full ${barColor}`}
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onStudyLecture(item.lectureId);
                    }}
                    className="mt-3 text-xs font-extrabold text-[#142D8C] hover:underline"
                  >
                    {e.openInStudyPrefix} {shortLabel} {e.openInStudySuffix}{' '}
                    {lang === 'en' ? '→' : '←'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Full Answer Key Review */}
        <section aria-labelledby="key-heading" className="artdom-card rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="key-heading" className="text-xl font-extrabold text-[#0F2942]">
              {e.keyHeading}
            </h2>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setReviewFilter('all')}
                aria-pressed={reviewFilter === 'all'}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                  reviewFilter === 'all'
                    ? 'bg-[#142D8C] text-white'
                    : 'border border-[#0F2942]/12 bg-white text-[#334E68]'
                }`}
              >
                {e.allFilter} ({questions.length})
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter('wrong')}
                aria-pressed={reviewFilter === 'wrong'}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                  reviewFilter === 'wrong'
                    ? 'bg-[#142D8C] text-white'
                    : 'border border-[#0F2942]/12 bg-white text-[#334E68]'
                }`}
              >
                {e.wrongFilter} ({questions.length - report.correctCount})
              </button>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {filteredReview.length === 0 ? (
              <p className="rounded-2xl bg-[#00A884]/10 p-4 text-center text-sm font-bold text-[#007A65]">
                {e.zeroMistakesMsg}
              </p>
            ) : (
              filteredReview.map((q) => {
                const displayQ = localizeQuestion(q, lang);
                const userAnswer = answers[q.id];
                const isCorrect = userAnswer === q.correctIndex;
                return (
                  <article
                    key={q.id}
                    className={`rounded-2xl border p-5 ${
                      isCorrect
                        ? 'border-[#00A884]/30 bg-white/90'
                        : 'border-red-200 bg-red-50/50'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#46607A]">{displayQ.slideRef}</span>
                      <span
                        className={`inline-flex items-center gap-1 font-extrabold ${
                          isCorrect ? 'text-[#007A65]' : 'text-red-700'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            <span>{e.correctAnswerTag}</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="h-4 w-4" aria-hidden="true" />
                            <span>{e.wrongAnswerTag}</span>
                          </>
                        )}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-extrabold text-[#0F2942]">
                      {displayQ.question}
                    </h3>
                    <div className="mt-3 space-y-1 text-sm">
                      <p className="text-[#007A65]">
                        <span className="font-extrabold">{e.correctAnswerLabel} </span>
                        {displayQ.options[displayQ.correctIndex]}
                      </p>
                      {!isCorrect && (
                        <p className="text-red-700">
                          <span className="font-extrabold">{e.yourAnswerLabel} </span>
                          {userAnswer !== undefined ? displayQ.options[userAnswer] : e.unansweredLabel}
                        </p>
                      )}
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#334E68]">
                      {displayQ.explanation}
                    </p>
                  </article>
                );
              })
            )}
          </div>
        </section>
      </div>
    );
  }

  const currentQuestion = questions[currentIdx];
  const displayQuestion = currentQuestion ? localizeQuestion(currentQuestion, lang) : undefined;
  if (!displayQuestion) return null;

  const answeredCount = Object.keys(answers).length;
  const unansweredCount = questions.length - answeredCount;
  const isFlagged = flaggedIds.includes(displayQuestion.id);

  return (
    <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Main Question Area */}
        <section className="artdom-card rounded-3xl p-6 sm:p-8 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0F2942]/10 pb-4">
            <p className="text-xs font-bold text-[#46607A] tabular-nums">
              {t.study.questionCounter} {currentIdx + 1} {t.home.ofWord} {questions.length} ·{' '}
              {localizedCourse.lectures.find((l) => l.id === displayQuestion.lectureId)
                ?.shortLabel ?? `${e.lectureWord} ${displayQuestion.lectureId}`}
              {displayQuestion.englishTerm ? ` · ${displayQuestion.englishTerm}` : ''}
            </p>
            <button
              type="button"
              onClick={() => toggleFlag(displayQuestion.id)}
              aria-pressed={isFlagged}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                isFlagged
                  ? 'border-amber-500 bg-amber-50 text-amber-800'
                  : 'border-[#0F2942]/15 bg-white text-[#46607A] hover:text-[#0F2942]'
              }`}
            >
              <Flag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isFlagged ? e.flaggedLabel : e.flagLabel}</span>
            </button>
          </div>

          <div className="mt-6">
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

          <div className="mt-6 grid gap-3" role="radiogroup" aria-label={e.optionsAria}>
            {displayQuestion.options.map((opt, idx) => {
              const selected = answers[displayQuestion.id] === idx;
              return (
                <button
                  key={`${displayQuestion.id}-e-${idx}`}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => {
                    soundEngine.playClick();
                    setAnswers((prev) => ({
                      ...prev,
                      [displayQuestion.id]: idx,
                    }));
                  }}
                  className={`flex w-full items-center gap-3.5 rounded-2xl border-2 p-4 text-start transition-all ${
                    selected
                      ? 'border-[#142D8C] bg-[#142D8C]/8 text-[#0F2942]'
                      : 'border-[#0F2942]/12 bg-white/90 text-[#0F2942] hover:border-[#00A884] hover:bg-white'
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold ${
                      selected ? 'bg-[#142D8C] text-white' : 'bg-[#0F2942]/8 text-[#142D8C]'
                    }`}
                  >
                    {optionLetters[idx] ?? idx + 1}
                  </span>
                  <span className="text-sm font-semibold leading-relaxed sm:text-base">{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-7 flex items-center justify-between gap-3 border-t border-[#0F2942]/10 pt-5">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setCurrentIdx((i) => Math.max(0, i - 1));
              }}
              disabled={currentIdx === 0}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#0F2942]/15 bg-white px-4 py-2.5 text-sm font-bold text-[#0F2942] hover:bg-[#0F2942]/5 disabled:opacity-40"
            >
              <BackArrow className="h-4 w-4" aria-hidden="true" />
              <span>{e.prevBtn}</span>
            </button>

            {currentIdx + 1 < questions.length ? (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setCurrentIdx((i) => Math.min(questions.length - 1, i + 1));
                }}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#142D8C] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0F2370]"
              >
                <span>{e.nextBtn}</span>
                <ForwardArrow className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setConfirmSubmit(true);
                }}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#00A884] px-6 py-2.5 text-sm font-extrabold text-white hover:bg-[#008F72]"
              >
                <span>{e.submitNowBtn}</span>
              </button>
            )}
          </div>
        </section>

        {/* Navigator & Clock Sidebar */}
        <aside aria-label={e.sidebarAria} className="artdom-card h-fit rounded-3xl p-5 lg:col-span-4">
          <div className="flex items-center justify-between border-b border-[#0F2942]/10 pb-4">
            <div className="flex items-center gap-2 text-[#0F2942]">
              <Clock className="h-5 w-5 text-[#142D8C]" aria-hidden="true" />
              <span className="text-xs font-bold text-[#46607A]">{e.remainingTimeLabel}</span>
            </div>
            <span
              dir="ltr"
              className={`font-mono text-xl font-black tabular-nums ${
                secondsRemaining <= 120 ? 'text-red-600' : 'text-[#0F2942]'
              }`}
            >
              {formatClock(secondsRemaining)}
            </span>
          </div>

          <div className="mt-4 flex items-center justify-between text-xs font-bold text-[#46607A] tabular-nums">
            <span>
              {e.answeredLabel} {answeredCount}/{questions.length}
            </span>
            <span>
              {e.flaggedCountLabel} {flaggedIds.length}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-5 gap-2">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentIdx;
              const isAnswered = answers[q.id] !== undefined;
              const flagged = flaggedIds.includes(q.id);

              let btnClass = 'border-[#0F2942]/12 bg-white text-[#334E68] hover:border-[#142D8C]';
              if (isCurrent) {
                btnClass = 'border-[#142D8C] bg-[#142D8C] text-white';
              } else if (flagged) {
                btnClass = 'border-amber-400 bg-amber-100 text-amber-900';
              } else if (isAnswered) {
                btnClass = 'border-[#00A884]/50 bg-[#00A884]/15 text-[#007A65]';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setCurrentIdx(idx);
                  }}
                  aria-label={`${e.goToQPrefix} ${idx + 1}${isAnswered ? ` ${e.answeredParen}` : ''}${flagged ? ` ${e.flaggedParen}` : ''}`}
                  className={`flex h-10 items-center justify-center rounded-xl border font-mono text-xs font-extrabold tabular-nums transition-colors ${btnClass}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="mt-5 border-t border-[#0F2942]/10 pt-4">
            {!confirmSubmit ? (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setConfirmSubmit(true);
                }}
                className="w-full rounded-2xl bg-[#00A884] px-4 py-3 text-sm font-extrabold text-white transition-colors hover:bg-[#008F72]"
              >
                {e.submitAndDiagBtn}
              </button>
            ) : (
              <div className="space-y-3 rounded-2xl border border-[#142D8C]/25 bg-white p-4">
                <p className="text-xs font-bold leading-relaxed text-[#0F2942]">
                  {unansweredCount > 0
                    ? `${e.unansweredWarnPrefix} ${unansweredCount} ${e.unansweredWarnSuffix}`
                    : e.allAnsweredConfirm}
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={submitExam}
                    className="flex-1 rounded-xl bg-[#142D8C] py-2.5 text-xs font-extrabold text-white hover:bg-[#0F2370]"
                  >
                    {e.confirmSubmitYes}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmSubmit(false)}
                    className="rounded-xl border border-[#0F2942]/15 px-3 py-2.5 text-xs font-bold text-[#334E68] hover:bg-[#0F2942]/5"
                  >
                    {e.confirmSubmitBack}
                  </button>
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
