import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  ChevronDown,
  Clock,
  History,
  Minus,
  Play,
  Sparkles,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import { localizeCourse } from '../data/courses/localize';
import type { CourseModule, LectureId } from '../data/courses/types';
import {
  buildExamHistoryComparison,
  EXAM_PASS_THRESHOLD,
  formatClock,
  type ExamRecord,
} from '../game/engine';
import { UI_COPY, type Language } from '../i18n/translations';
import { soundEngine } from '../utils/sound';

interface ExamHistoryDropdownProps {
  course: CourseModule;
  examHistory: readonly ExamRecord[];
  lang: Language;
  onStudyLecture: (lectureId: LectureId) => void;
  onStartExam?: () => void;
  /** Render the trigger chip alone or as a full-width collapsible card */
  variant?: 'card' | 'inline-panel';
  /** Externally controlled open state (used when trigger lives in a header row) */
  isOpen?: boolean;
  onToggleOpen?: () => void;
}

export function getAttemptOrdinalLabel(
  attemptNumber: number,
  lang: Language,
): string {
  const eh = UI_COPY[lang].examHistory;
  const idx = attemptNumber - 1;
  if (idx >= 0 && idx < eh.ordinals.length) {
    return eh.ordinals[idx];
  }
  return `${eh.attemptPrefix} ${attemptNumber}`;
}

export function ExamHistoryTriggerButton({
  count,
  isOpen,
  onClick,
  lang,
}: {
  count: number;
  isOpen: boolean;
  onClick: () => void;
  lang: Language;
}) {
  const eh = UI_COPY[lang].examHistory;
  return (
    <button
      type="button"
      onClick={() => {
        soundEngine.playClick();
        onClick();
      }}
      aria-expanded={isOpen}
      aria-label={`${eh.triggerAria} (${count})`}
      data-testid="exam-history-trigger"
      className={`inline-flex items-center gap-2 rounded-2xl border px-3.5 py-2 text-xs font-bold shadow-xs transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D8C] ${
        isOpen
          ? 'border-[#142D8C] bg-[#142D8C] text-white'
          : 'border-[#142D8C]/25 bg-white/90 text-[#0F2942] hover:border-[#142D8C] hover:bg-white'
      }`}
    >
      <span
        className={`flex h-7 w-7 items-center justify-center rounded-xl ${
          isOpen ? 'bg-white/15 text-white' : 'bg-[#142D8C]/10 text-[#142D8C]'
        }`}
      >
        <History className="h-4 w-4" aria-hidden="true" />
      </span>
      <span>{eh.triggerLabel}</span>
      <span
        className={`rounded-lg px-2 py-0.5 font-mono text-xs font-black tabular-nums ${
          isOpen ? 'bg-white/20 text-white' : 'bg-[#00A884]/15 text-[#007A65]'
        }`}
        dir="ltr"
      >
        {count}
      </span>
      <ChevronDown
        className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        aria-hidden="true"
      />
    </button>
  );
}

export function ExamHistoryDropdown({
  course,
  examHistory,
  lang,
  onStudyLecture,
  onStartExam,
  variant = 'card',
  isOpen: controlledOpen,
  onToggleOpen,
}: ExamHistoryDropdownProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const toggle = () => {
    if (onToggleOpen) {
      onToggleOpen();
    } else {
      soundEngine.playClick();
      setInternalOpen((prev) => !prev);
    }
  };

  const eh = UI_COPY[lang].examHistory;
  const localizedCourse = useMemo(() => localizeCourse(course, lang), [course, lang]);
  const comparison = useMemo(
    () => buildExamHistoryComparison(examHistory, course.lectures),
    [examHistory, course.lectures],
  );

  const getLectureShortLabel = (lectureId: LectureId): string => {
    const found = localizedCourse.lectures.find((l) => l.id === lectureId);
    return found ? `${found.shortLabel}: ${found.title}` : `#${lectureId}`;
  };

  const getLectureShortOnly = (lectureId: LectureId): string => {
    const found = localizedCourse.lectures.find((l) => l.id === lectureId);
    return found ? found.shortLabel : `#${lectureId}`;
  };

  const panelBody = (
    <div
      data-testid="exam-history-panel"
      className="mt-4 w-full min-w-0 max-w-full space-y-5 rounded-2xl border border-[#142D8C]/20 bg-white/92 p-4 shadow-sm sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#0F2942]/10 pb-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#142D8C]/10 text-[#142D8C]">
            <BarChart3 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-base font-black text-[#0F2942] sm:text-lg">
              {eh.panelTitle} — {localizedCourse.title}
            </h3>
            <p className="mt-0.5 text-xs font-medium text-[#46607A]">{eh.panelSubtitle}</p>
          </div>
        </div>
        <span className="rounded-xl bg-[#0F2942]/6 px-3 py-1 text-xs font-extrabold text-[#142D8C] tabular-nums">
          {comparison.totalAttempts}{' '}
          {comparison.totalAttempts === 1 ? eh.singleAttemptUnit : eh.attemptsUnit}
        </span>
      </div>

      {comparison.totalAttempts === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#0F2942]/20 bg-white/75 p-6 text-center">
          <p className="text-base font-extrabold text-[#0F2942]">{eh.emptyTitle}</p>
          <p className="mx-auto mt-1.5 max-w-xl text-xs leading-relaxed text-[#46607A] sm:text-sm">
            {eh.emptyDesc}
          </p>
          {onStartExam && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onStartExam();
              }}
              className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-[#142D8C] px-5 py-2.5 text-xs font-extrabold text-white transition-colors hover:bg-[#0F2370] sm:text-sm"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>{eh.startFirstExamBtn}</span>
            </button>
          )}
        </div>
      ) : (
        <>
          {/* Summary KPI Row */}
          <dl className="grid w-full min-w-0 grid-cols-1 gap-3 md:grid-cols-3 lg:grid-cols-5">
            <div className="min-w-0 rounded-2xl border border-[#0F2942]/10 bg-white p-3.5 text-center">
              <dt className="text-[11px] font-bold text-[#46607A]">{eh.firstAttemptLabel}</dt>
              <dd className="mt-1 font-mono text-xl font-black text-[#0F2942] tabular-nums">
                {comparison.firstPercent}%
              </dd>
            </div>
            <div className="min-w-0 rounded-2xl border border-[#0F2942]/10 bg-white p-3.5 text-center">
              <dt className="text-[11px] font-bold text-[#46607A]">{eh.latestAttemptLabel}</dt>
              <dd className="mt-1 font-mono text-xl font-black text-[#142D8C] tabular-nums">
                {comparison.latestPercent}%
              </dd>
            </div>
            <div className="min-w-0 rounded-2xl border border-[#0F2942]/10 bg-white p-3.5 text-center">
              <dt className="text-[11px] font-bold text-[#46607A]">{eh.overallChangeLabel}</dt>
              <dd
                dir="ltr"
                className={`mt-1 font-mono text-xl font-black tabular-nums ${
                  comparison.overallDelta === null
                    ? 'text-[#46607A]'
                    : comparison.overallDelta > 0
                      ? 'text-[#007A65]'
                      : comparison.overallDelta < 0
                        ? 'text-red-600'
                        : 'text-[#334E68]'
                }`}
              >
                {comparison.overallDelta === null
                  ? '—'
                  : comparison.overallDelta > 0
                    ? `+${comparison.overallDelta}%`
                    : `${comparison.overallDelta}%`}
              </dd>
            </div>
            <div className="min-w-0 rounded-2xl border border-[#0F2942]/10 bg-white p-3.5 text-center">
              <dt className="text-[11px] font-bold text-[#46607A]">{eh.bestScoreLabel}</dt>
              <dd className="mt-1 font-mono text-xl font-black text-[#007A65] tabular-nums">
                {comparison.bestPercent}%
              </dd>
            </div>
            <div className="min-w-0 rounded-2xl border border-[#0F2942]/10 bg-white p-3.5 text-center">
              <dt className="text-[11px] font-bold text-[#46607A]">{eh.avgScoreLabel}</dt>
              <dd className="mt-1 font-mono text-xl font-black text-[#0F2942] tabular-nums">
                {comparison.averagePercent}%
              </dd>
            </div>
          </dl>

          {/* Progression Verdict Banner */}
          <div
            data-testid="exam-history-verdict"
            className={`flex items-start gap-3 rounded-2xl border p-4 ${
              comparison.trend === 'improving'
                ? 'border-[#00A884]/35 bg-[#00A884]/10 text-[#0F2942]'
                : comparison.trend === 'declining'
                  ? 'border-red-300 bg-red-50 text-[#0F2942]'
                  : 'border-[#142D8C]/20 bg-[#142D8C]/8 text-[#0F2942]'
            }`}
          >
            <div
              className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                comparison.trend === 'improving'
                  ? 'bg-[#00A884] text-white'
                  : comparison.trend === 'declining'
                    ? 'bg-red-600 text-white'
                    : 'bg-[#142D8C] text-white'
              }`}
            >
              {comparison.trend === 'improving' ? (
                <TrendingUp className="h-5 w-5" aria-hidden="true" />
              ) : comparison.trend === 'declining' ? (
                <TrendingDown className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-black text-[#0F2942]">
                {comparison.trend === 'improving'
                  ? eh.trendImprovingTitle
                  : comparison.trend === 'declining'
                    ? eh.trendDecliningTitle
                    : comparison.trend === 'steady'
                      ? eh.trendSteadyTitle
                      : eh.trendSingleTitle}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#334E68]">
                {comparison.trend === 'improving' && comparison.overallDelta !== null ? (
                  <>
                    {eh.trendImprovingPrefix}{' '}
                    <span dir="ltr" className="font-mono font-black text-[#007A65]">
                      +{comparison.overallDelta}%
                    </span>{' '}
                    {eh.trendImprovingSuffix}
                  </>
                ) : comparison.trend === 'declining' && comparison.overallDelta !== null ? (
                  <>
                    {eh.trendDecliningPrefix}{' '}
                    <span dir="ltr" className="font-mono font-black text-red-700">
                      {Math.abs(comparison.overallDelta)}%
                    </span>{' '}
                    {eh.trendDecliningSuffix}
                  </>
                ) : comparison.trend === 'steady' ? (
                  eh.trendSteadyDesc
                ) : (
                  eh.trendSingleDesc
                )}
              </p>
            </div>
          </div>

          {/* Chronological Attempts List (1st, 2nd, 3rd ... 6th ...) */}
          <div>
            <h4 className="text-sm font-extrabold text-[#0F2942]">{eh.attemptsListHeading}</h4>
            <ol className="mt-3 space-y-2.5" data-testid="exam-history-attempts-list">
              {comparison.chronological.map((item) => {
                const { record, attemptNumber, deltaFromPrevious } = item;
                const ordinal = getAttemptOrdinalLabel(attemptNumber, lang);
                const passed = record.scorePercent >= EXAM_PASS_THRESHOLD;
                const barColor =
                  record.scorePercent >= 85
                    ? 'bg-[#00A884]'
                    : record.scorePercent >= EXAM_PASS_THRESHOLD
                      ? 'bg-[#1FA8E0]'
                      : 'bg-amber-500';

                return (
                  <li
                    key={record.id}
                    className="rounded-2xl border border-[#0F2942]/10 bg-white p-3.5 sm:p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center justify-center rounded-lg bg-[#142D8C] px-2.5 py-1 text-xs font-extrabold text-white">
                          {ordinal}
                        </span>
                        <span className="font-mono text-base font-black text-[#0F2942] tabular-nums">
                          {record.scorePercent}%
                        </span>
                        <span className="text-xs font-semibold text-[#46607A] tabular-nums">
                          ({record.correctCount} / {record.totalQuestions})
                        </span>
                        <span
                          className={`rounded-lg px-2 py-0.5 text-[11px] font-bold ${
                            passed
                              ? 'bg-[#00A884]/14 text-[#007A65]'
                              : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          {passed ? eh.passedTag : eh.reviewTag}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        {deltaFromPrevious === null ? (
                          <span className="rounded-lg bg-[#0F2942]/6 px-2 py-0.5 font-bold text-[#46607A]">
                            {eh.baselineTag}
                          </span>
                        ) : deltaFromPrevious > 0 ? (
                          <span
                            dir="ltr"
                            className="inline-flex items-center gap-0.5 rounded-lg bg-[#00A884]/14 px-2 py-0.5 font-mono font-extrabold text-[#007A65] tabular-nums"
                          >
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            +{deltaFromPrevious}%
                          </span>
                        ) : deltaFromPrevious < 0 ? (
                          <span
                            dir="ltr"
                            className="inline-flex items-center gap-0.5 rounded-lg bg-red-100 px-2 py-0.5 font-mono font-extrabold text-red-700 tabular-nums"
                          >
                            <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                            {deltaFromPrevious}%
                          </span>
                        ) : (
                          <span
                            dir="ltr"
                            className="inline-flex items-center gap-0.5 rounded-lg bg-[#0F2942]/8 px-2 py-0.5 font-mono font-bold text-[#46607A] tabular-nums"
                          >
                            <Minus className="h-3 w-3" aria-hidden="true" />
                            0%
                          </span>
                        )}

                        <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#46607A] tabular-nums">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          <span dir="ltr">{formatClock(record.durationSec)}</span>
                        </span>
                      </div>
                    </div>

                    {/* Visual comparison bar */}
                    <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#0F2942]/10">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                        style={{ width: `${Math.max(4, record.scorePercent)}%` }}
                      />
                    </div>

                    {/* Per-attempt weakness hint */}
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-[#46607A]">
                      {record.weakestLectureId ? (
                        <span>
                          {eh.weakestInAttemptLabel}{' '}
                          <strong className="text-[#0F2942]">
                            {getLectureShortOnly(record.weakestLectureId)}
                          </strong>
                        </span>
                      ) : (
                        <span className="text-[#007A65]">{eh.perfectAttemptLabel}</span>
                      )}

                      {record.byLecture && record.byLecture.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {record.byLecture.map((lec) => (
                            <span
                              key={lec.lectureId}
                              className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold tabular-nums ${
                                lec.percent >= 80
                                  ? 'bg-[#00A884]/12 text-[#007A65]'
                                  : lec.percent >= 60
                                    ? 'bg-amber-50 text-amber-800'
                                    : 'bg-red-50 text-red-700'
                              }`}
                            >
                              {getLectureShortOnly(lec.lectureId)}: {lec.percent}%
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Cross-Attempt Problem Diagnosis ("أين الإشكالية؟") */}
          {comparison.lectureTrends.length > 0 && (
            <div
              data-testid="exam-history-problem-diagnosis"
              className="rounded-2xl border border-[#0F2942]/12 bg-white p-4 sm:p-5"
            >
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-600" aria-hidden="true" />
                <h4 className="text-sm font-extrabold text-[#0F2942]">{eh.problemBoxTitle}</h4>
              </div>

              {comparison.problemLecture ? (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300/70 bg-amber-50/90 p-3.5">
                  <div className="space-y-1 text-xs">
                    <p className="font-extrabold text-amber-900">
                      {eh.problemHighlightPrefix}{' '}
                      <span className="underline">
                        {getLectureShortLabel(comparison.problemLecture.lectureId)}
                      </span>{' '}
                      ({eh.problemAvgLabel}{' '}
                      <span dir="ltr" className="font-mono">
                        {comparison.problemLecture.avgPercent}%
                      </span>
                      )
                    </p>
                    {comparison.mostImprovedLecture &&
                      comparison.mostImprovedLecture.lectureId !==
                        comparison.problemLecture.lectureId && (
                        <p className="font-bold text-[#007A65]">
                          {eh.mostImprovedPrefix}{' '}
                          {getLectureShortOnly(comparison.mostImprovedLecture.lectureId)} (
                          <span dir="ltr" className="font-mono">
                            +{comparison.mostImprovedLecture.delta}%
                          </span>
                          )
                        </p>
                      )}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onStudyLecture(comparison.problemLecture!.lectureId);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#142D8C] px-3.5 py-2 text-xs font-extrabold text-white transition-colors hover:bg-[#0F2370]"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{eh.reviewProblemBtn}</span>
                  </button>
                </div>
              ) : (
                <p className="mt-3 rounded-xl bg-[#00A884]/12 p-3 text-xs font-bold text-[#007A65]">
                  {eh.allStrongMsg}
                </p>
              )}

              {/* Per-lecture cross-attempt average grid */}
              <div className="mt-3.5 grid w-full min-w-0 grid-cols-1 gap-2.5 md:grid-cols-2">
                {comparison.lectureTrends.map((trend) => (
                  <div
                    key={trend.lectureId}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[#0F2942]/10 bg-white/85 px-3 py-2.5 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-extrabold text-[#0F2942]">
                        {getLectureShortLabel(trend.lectureId)}
                      </p>
                      {trend.attemptsCount >= 2 && (
                        <p className="mt-0.5 text-[11px] font-semibold text-[#46607A] tabular-nums">
                          {eh.firstToLatestLabel}{' '}
                          <span dir="ltr" className="font-mono">
                            {trend.firstPercent}% → {trend.latestPercent}%
                          </span>
                        </p>
                      )}
                    </div>
                    <div className="shrink-0 text-end">
                      <span
                        className={`font-mono text-sm font-black tabular-nums ${
                          trend.avgPercent >= 80
                            ? 'text-[#007A65]'
                            : trend.avgPercent >= 60
                              ? 'text-amber-700'
                              : 'text-red-700'
                        }`}
                      >
                        {trend.avgPercent}%
                      </span>
                      {trend.attemptsCount >= 2 && (
                        <p
                          dir="ltr"
                          className={`font-mono text-[10px] font-extrabold tabular-nums ${
                            trend.delta > 0
                              ? 'text-[#007A65]'
                              : trend.delta < 0
                                ? 'text-red-600'
                                : 'text-[#46607A]'
                          }`}
                        >
                          {trend.delta > 0 ? `+${trend.delta}%` : `${trend.delta}%`}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );

  if (variant === 'inline-panel') {
    return isOpen ? panelBody : null;
  }

  return (
    <section aria-label={eh.panelTitle} className="artdom-card rounded-3xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-black text-[#0F2942] sm:text-lg">{eh.panelTitle}</h2>
          <p className="mt-0.5 text-xs font-medium text-[#46607A]">{eh.panelSubtitle}</p>
        </div>
        <ExamHistoryTriggerButton
          count={comparison.totalAttempts}
          isOpen={isOpen}
          onClick={toggle}
          lang={lang}
        />
      </div>
      {isOpen && panelBody}
    </section>
  );
}
