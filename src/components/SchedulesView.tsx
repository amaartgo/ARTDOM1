import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CalendarClock,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  GraduationCap,
  Timer,
  UserRound,
} from 'lucide-react';
import {
  EXAM_SCHEDULE,
  LECTURE_SCHEDULE,
  SCHEDULE_PDF_ASSETS,
  SCHEDULE_SUBJECTS,
  filterLecturesBySubject,
  isValidJoinUrl,
  sortAndAnnotateExams,
  type AnnotatedExamItem,
  type ScheduleSubjectId,
  type ScheduleTabId,
} from '../data/schedules/schedulesData';
import { UI_COPY, type Language } from '../i18n/translations';
import { soundEngine } from '../utils/sound';

interface SchedulesViewProps {
  lang: Language;
  initialTab?: ScheduleTabId;
  onExitHome: () => void;
}

function formatCountdownLabel(daysDelta: number, lang: Language): string {
  if (daysDelta === 0) return lang === 'en' ? 'Today' : 'اليوم';
  if (daysDelta === 1) return lang === 'en' ? 'Tomorrow' : 'غداً';
  if (daysDelta === 2) return lang === 'en' ? 'In 2 days' : 'بعد يومين';
  if (daysDelta > 2) {
    if (lang === 'en') return `In ${daysDelta} days`;
    return daysDelta <= 10 ? `بعد ${daysDelta} أيام` : `بعد ${daysDelta} يوماً`;
  }
  return lang === 'en' ? 'Completed' : 'منتهٍ';
}

export function SchedulesView({
  lang,
  initialTab = 'lectures',
  onExitHome,
}: SchedulesViewProps) {
  const [activeTab, setActiveTab] = useState<ScheduleTabId>(initialTab);
  const [selectedSubject, setSelectedSubject] = useState<ScheduleSubjectId | 'all'>('all');

  const t = UI_COPY[lang];
  const sc = t.schedules;
  const BackArrow = lang === 'en' ? ArrowLeft : ArrowRight;

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const filteredLectures = useMemo(
    () => filterLecturesBySubject(LECTURE_SCHEDULE, selectedSubject),
    [selectedSubject],
  );

  const annotatedExams = useMemo<AnnotatedExamItem[]>(
    () => sortAndAnnotateExams(EXAM_SCHEDULE, new Date()),
    [],
  );

  const nextExam = useMemo(
    () => annotatedExams.find((exam) => exam.isNextUpcoming) ?? null,
    [annotatedExams],
  );

  const handleSwitchTab = (tab: ScheduleTabId) => {
    if (tab !== activeTab) {
      soundEngine.playClick();
      setActiveTab(tab);
    }
  };

  const handleSelectSubject = (subjectId: ScheduleSubjectId | 'all') => {
    soundEngine.playClick();
    setSelectedSubject(subjectId);
  };

  return (
    <div
      className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 sm:py-9"
      data-testid="schedules-view"
    >
      {/* Top Header & Instant Tab Switcher */}
      <section className="artdom-card rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#007A65]">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onExitHome();
                }}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#0F2942]/12 bg-white px-3 py-1.5 text-xs font-bold text-[#0F2942] transition-colors hover:bg-[#0F2942]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D8C]"
              >
                <BackArrow className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.backHome}</span>
              </button>
              <span>{sc.kicker}</span>
            </div>

            <h1 className="text-2xl font-black leading-tight text-[#0F2942] sm:text-3xl lg:text-4xl">
              {sc.title}
            </h1>
            <p className="text-sm leading-relaxed text-[#334E68] sm:text-base">{sc.subtitle}</p>
          </div>

          {/* Summary KPI Block */}
          <dl className="grid shrink-0 grid-cols-2 gap-3 rounded-2xl border border-[#0F2942]/10 bg-white/85 px-5 py-3.5 text-center sm:min-w-[260px]">
            <div>
              <dt className="text-[11px] font-semibold text-[#46607A]">{sc.statLecturesLabel}</dt>
              <dd
                className="mt-0.5 font-mono text-xl font-black text-[#142D8C] tabular-nums"
                dir="ltr"
              >
                {LECTURE_SCHEDULE.length}
              </dd>
            </div>
            <div className="border-s border-[#0F2942]/10 ps-3">
              <dt className="text-[11px] font-semibold text-[#46607A]">{sc.statExamsLabel}</dt>
              <dd
                className="mt-0.5 font-mono text-xl font-black text-[#007A65] tabular-nums"
                dir="ltr"
              >
                {EXAM_SCHEDULE.length}
              </dd>
            </div>
          </dl>
        </div>

        {/* Two Main Instant-Switch Tabs: Lectures Schedule | Exams Schedule */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#0F2942]/10 pt-5">
          <div
            role="tablist"
            aria-label={sc.tabsAria}
            className="inline-flex w-full items-center gap-1.5 rounded-2xl border border-[#0F2942]/12 bg-white p-1.5 sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'lectures'}
              data-testid="schedules-tab-lectures"
              onClick={() => handleSwitchTab('lectures')}
              className={`inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2.5 text-xs font-extrabold transition-all sm:flex-initial sm:gap-2 sm:px-4 sm:text-sm ${
                activeTab === 'lectures'
                  ? 'bg-[#142D8C] text-white shadow-xs'
                  : 'text-[#334E68] hover:bg-[#0F2942]/5 hover:text-[#0F2942]'
              }`}
            >
              <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{sc.lecturesTab}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'exams'}
              data-testid="schedules-tab-exams"
              onClick={() => handleSwitchTab('exams')}
              className={`inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2.5 text-xs font-extrabold transition-all sm:flex-initial sm:gap-2 sm:px-4 sm:text-sm ${
                activeTab === 'exams'
                  ? 'bg-[#00A884] text-white shadow-xs'
                  : 'text-[#334E68] hover:bg-[#0F2942]/5 hover:text-[#0F2942]'
              }`}
            >
              <CalendarClock className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{sc.examsTab}</span>
            </button>
          </div>

          <a
            href={
              activeTab === 'lectures'
                ? SCHEDULE_PDF_ASSETS.lecturesPdfUrl
                : SCHEDULE_PDF_ASSETS.examsPdfUrl
            }
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-[#0F2942]/15 bg-white px-4 py-2.5 text-xs font-extrabold text-[#142D8C] transition-colors hover:border-[#142D8C] hover:bg-[#142D8C]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D8C]"
          >
            <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {activeTab === 'lectures' ? sc.openLecturesPdfBtn : sc.openExamsPdfBtn}
            </span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-75" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* TAB 1: WEEKLY LECTURES SCHEDULE */}
      {activeTab === 'lectures' && (
        <section
          role="tabpanel"
          aria-label={sc.lecturesTab}
          data-testid="schedules-lectures-panel"
          className="space-y-5"
        >
          {/* Subject Filter Bar */}
          <div className="artdom-card space-y-4 rounded-3xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-black text-[#0F2942] sm:text-xl">
                  {sc.lecturesHeading}
                </h2>
                <p className="mt-0.5 text-xs font-medium text-[#46607A] sm:text-sm">
                  {sc.lecturesSubheading}
                </p>
              </div>
              <p className="text-xs font-bold text-[#46607A] tabular-nums">
                {sc.showingPrefix}{' '}
                <strong className="text-[#142D8C]" data-testid="schedules-lectures-count">
                  {filteredLectures.length}
                </strong>{' '}
                {sc.ofWord} {LECTURE_SCHEDULE.length}
              </p>
            </div>

            <div
              role="group"
              aria-label={sc.subjectFilterAria}
              className="flex flex-wrap items-center gap-2 border-t border-[#0F2942]/10 pt-4"
            >
              <button
                type="button"
                onClick={() => handleSelectSubject('all')}
                aria-pressed={selectedSubject === 'all'}
                data-testid="schedules-filter-all"
                className={`whitespace-nowrap rounded-xl border px-3.5 py-2 text-xs font-extrabold transition-colors ${
                  selectedSubject === 'all'
                    ? 'border-[#142D8C] bg-[#142D8C] text-white'
                    : 'border-[#0F2942]/12 bg-white text-[#334E68] hover:border-[#00A884] hover:text-[#0F2942]'
                }`}
              >
                {sc.allSubjectsBtn} ({LECTURE_SCHEDULE.length})
              </button>

              {SCHEDULE_SUBJECTS.map((subj) => {
                const isSelected = selectedSubject === subj.id;
                return (
                  <button
                    key={subj.id}
                    type="button"
                    onClick={() => handleSelectSubject(subj.id)}
                    aria-pressed={isSelected}
                    data-testid={`schedules-filter-${subj.id}`}
                    className={`whitespace-nowrap rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors ${
                      isSelected
                        ? 'border-[#00A884] bg-[#00A884] text-white'
                        : 'border-[#0F2942]/12 bg-white text-[#334E68] hover:border-[#00A884] hover:text-[#0F2942]'
                    }`}
                  >
                    {lang === 'en' ? subj.nameEn : subj.nameAr}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Lectures Ordered by Day */}
          <div className="grid gap-4 md:grid-cols-2" data-testid="schedules-lectures-grid">
            {filteredLectures.map((lecture) => {
              const hasLink = isValidJoinUrl(lecture.joinUrl);
              return (
                <article
                  key={lecture.id}
                  data-testid={`lecture-card-${lecture.id}`}
                  className="artdom-card flex flex-col justify-between rounded-2xl p-5 sm:p-6"
                >
                  <div>
                    {/* Clean unboxed day & duration metadata line */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                      <span className="inline-flex items-center gap-1.5 text-[#007A65]">
                        <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{lang === 'en' ? lecture.dayEn : lecture.dayAr}</span>
                      </span>
                      <span
                        className="font-mono text-xs font-extrabold text-[#142D8C] tabular-nums"
                        dir={lang === 'en' ? 'ltr' : 'rtl'}
                      >
                        {lang === 'en' ? lecture.timeRangeEn : lecture.timeRangeAr}
                      </span>
                    </div>

                    {/* Subject Title */}
                    <h3 className="mt-2.5 text-lg font-black leading-snug text-[#0F2942]">
                      {lang === 'en' ? lecture.subjectEn : lecture.subjectAr}
                    </h3>

                    {/* Lecturer & Duration Metadata */}
                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#46607A]">
                      <span className="inline-flex items-center gap-1.5">
                        <UserRound className="h-3.5 w-3.5 shrink-0 text-[#007A65]" aria-hidden="true" />
                        <span>{lang === 'en' ? lecture.lecturerEn : lecture.lecturerAr}</span>
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 shrink-0 text-[#142D8C]" aria-hidden="true" />
                        <span>{lang === 'en' ? lecture.durationEn : lecture.durationAr}</span>
                      </span>
                    </div>

                    {/* Structured Info Grid */}
                    <dl className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-[#0F2942]/10 bg-white/85 p-3.5 text-xs">
                      <div>
                        <dt className="font-semibold text-[#46607A]">{sc.dayLabel}</dt>
                        <dd className="mt-0.5 font-extrabold text-[#0F2942]">
                          {lang === 'en' ? lecture.dayEn : lecture.dayAr}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-[#46607A]">{sc.timeLabel}</dt>
                        <dd className="mt-0.5 font-mono font-extrabold text-[#142D8C] tabular-nums">
                          {lang === 'en' ? lecture.timeRangeEn : lecture.timeRangeAr}
                        </dd>
                      </div>
                    </dl>

                    {/* Notes */}
                    <div className="mt-3.5 border-t border-[#0F2942]/10 pt-3">
                      <p className="text-[11px] font-extrabold text-[#007A65]">{sc.notesLabel}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#334E68] sm:text-[13px]">
                        {lang === 'en' ? lecture.notesEn : lecture.notesAr}
                      </p>
                    </div>
                  </div>

                  {/* Direct Join Link Button (rendered only when joinUrl is configured) */}
                  {hasLink && lecture.joinUrl && (
                    <div className="mt-4 border-t border-[#0F2942]/10 pt-3.5">
                      <a
                        href={lecture.joinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#142D8C] px-4 py-2.5 text-xs font-extrabold text-white transition-colors hover:bg-[#0F2370] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D8C]"
                      >
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{sc.joinLectureBtn}</span>
                      </a>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* TAB 2: CHRONOLOGICAL EXAMS SCHEDULE */}
      {activeTab === 'exams' && (
        <section
          role="tabpanel"
          aria-label={sc.examsTab}
          data-testid="schedules-exams-panel"
          className="space-y-5"
        >
          {/* Exam Overview Banner */}
          <div className="artdom-card flex flex-wrap items-center justify-between gap-4 rounded-3xl p-5 sm:p-6">
            <div>
              <h2 className="text-lg font-black text-[#0F2942] sm:text-xl">{sc.examsHeading}</h2>
              <p className="mt-0.5 text-xs font-medium text-[#46607A] sm:text-sm">
                {sc.examsSubheading}
              </p>
            </div>

            {nextExam && (
              <div
                data-testid="schedules-next-exam-summary"
                className="flex items-center gap-2.5 rounded-2xl border border-[#00A884]/35 bg-[#00A884]/10 px-4 py-2.5 text-xs font-extrabold text-[#007A65]"
              >
                <CalendarClock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {sc.nextExamBadge}:{' '}
                  <strong className="text-[#0F2942]">
                    {lang === 'en' ? nextExam.subjectEn : nextExam.subjectAr}
                  </strong>{' '}
                  · {nextExam.displayDate} ({formatCountdownLabel(nextExam.daysDelta, lang)})
                </span>
              </div>
            )}
          </div>

          {/* Chronological Exam Cards (Nearest -> Farthest) */}
          <div className="space-y-4" data-testid="schedules-exams-list">
            {annotatedExams.map((exam) => {
              const isNext = exam.isNextUpcoming;
              const isCompleted = exam.status === 'completed';

              return (
                <article
                  key={exam.id}
                  data-testid={`exam-card-${exam.id}`}
                  data-next-exam={isNext ? 'true' : 'false'}
                  className={`artdom-card rounded-2xl p-5 transition-colors sm:p-6 ${
                    isNext
                      ? 'ring-2 ring-[#00A884]'
                      : isCompleted
                        ? 'opacity-80'
                        : ''
                  }`}
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="space-y-2">
                      {/* Status & Exam Type Line */}
                      <div className="flex flex-wrap items-center gap-2.5">
                        {isNext && (
                          <span
                            data-testid="next-exam-badge"
                            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#00A884] px-3 py-1 text-xs font-black text-white shadow-xs"
                          >
                            <CalendarClock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>
                              {sc.nextExamBadge} · {formatCountdownLabel(exam.daysDelta, lang)}
                            </span>
                          </span>
                        )}

                        {exam.status === 'upcoming' && (
                          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#142D8C]">
                            <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{formatCountdownLabel(exam.daysDelta, lang)}</span>
                          </span>
                        )}

                        {isCompleted && (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#46607A]">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{sc.completedExamLabel}</span>
                          </span>
                        )}

                        <span className="text-xs font-bold text-[#46607A]" aria-hidden="true">
                          ·
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#007A65]">
                          <GraduationCap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{lang === 'en' ? exam.examTypeEn : exam.examTypeAr}</span>
                        </span>
                      </div>

                      {/* Subject Title */}
                      <h3 className="text-lg font-black leading-snug text-[#0F2942] sm:text-xl">
                        {lang === 'en' ? exam.subjectEn : exam.subjectAr}
                      </h3>

                      {/* Lecturer */}
                      <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#46607A]">
                        <UserRound className="h-3.5 w-3.5 shrink-0 text-[#142D8C]" aria-hidden="true" />
                        <span>{lang === 'en' ? exam.lecturerEn : exam.lecturerAr}</span>
                      </p>
                    </div>

                    {/* Crisp 4-Column Tabular Schedule Spec Strip */}
                    <dl className="grid shrink-0 grid-cols-2 gap-3 rounded-2xl border border-[#0F2942]/10 bg-white/85 p-4 text-xs sm:grid-cols-4 lg:min-w-[470px]">
                      <div>
                        <dt className="font-semibold text-[#46607A]">{sc.dateLabel}</dt>
                        <dd className="mt-1 font-mono text-sm font-black text-[#142D8C] tabular-nums">
                          <span dir="ltr" className="inline-block">
                            {exam.displayDate}
                          </span>
                        </dd>
                      </div>

                      <div>
                        <dt className="font-semibold text-[#46607A]">{sc.dayLabel}</dt>
                        <dd className="mt-1 text-sm font-black text-[#0F2942]">
                          {lang === 'en' ? exam.dayEn : exam.dayAr}
                        </dd>
                      </div>

                      <div>
                        <dt className="font-semibold text-[#46607A]">{sc.startTimeLabel}</dt>
                        <dd className="mt-1 font-mono text-sm font-black text-[#007A65] tabular-nums">
                          {lang === 'en' ? exam.startTimeEn : exam.startTimeAr}
                        </dd>
                      </div>

                      <div>
                        <dt className="font-semibold text-[#46607A]">{sc.durationLabel}</dt>
                        <dd className="mt-1 inline-flex items-center gap-1 text-xs font-extrabold text-[#0F2942]">
                          <Timer className="h-3.5 w-3.5 shrink-0 text-[#007A65]" aria-hidden="true" />
                          <span>{lang === 'en' ? exam.durationEn : exam.durationAr}</span>
                        </dd>
                      </div>
                    </dl>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
