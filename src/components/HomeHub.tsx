import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Crown,
  Eye,
  Flame,
  Gamepad2,
  Globe,
  Layers,
  Library,
  PenTool,
  RotateCcw,
  Shield,
  Sparkles,
  Target,
  Timer,
  Zap,
} from 'lucide-react';
import {
  HONORED_PROFESSORS,
  type CertificateRecipientSelection,
} from '../data/appreciation';
import { KNOWLEDGE_SUBJECTS } from '../data/knowledgeBank/registry';
import { ResearchWordCounter } from './ResearchWordCounter';
import { EnglishConversationGenerator } from './EnglishConversationGenerator';
import { UniversityToolkitHub } from './UniversityToolkitHub';
import type { KnowledgeSubjectId } from '../data/knowledgeBank/types';
import { localizeCourse } from '../data/courses/localize';
import type { CourseModule, LectureId } from '../data/courses/types';
import {
  ACHIEVEMENTS,
  getLectureMasteryStats,
  getRankForXp,
  getRankProgressPercent,
  type AchievementDef,
  type GameMode,
  type LearnerProfile,
} from '../game/engine';
import { UI_COPY, type Language } from '../i18n/translations';
import { soundEngine } from '../utils/sound';
import { formatVisitCount } from '../utils/visits';
import { ExamHistoryDropdown, ExamHistoryTriggerButton } from './ExamHistoryDropdown';
import { TopLeaderboardView } from './TopLeaderboardView';
import {
  loadShadowProfile,
  getShadowTier,
  getShadowProgressPercent,
  renderShadowCertificateToPngDataUrl,
  type ShadowProfile,
} from '../game/shadowSystem';
import { ShadowMastersModal } from './ShadowMastersModal';
import { AssignmentsBoard } from './AssignmentsBoard';

interface HomeHubProps {
  course: CourseModule;
  courses: readonly CourseModule[];
  onSelectCourse: (courseId: string) => void;
  profile: LearnerProfile;
  onStartMode: (mode: GameMode, lectureId?: LectureId) => void;
  onOpenCertificate: (selection?: CertificateRecipientSelection) => void;
  onOpenKnowledgeBank: (subjectId?: KnowledgeSubjectId) => void;
  onOpenWaitingRoom: () => void;
  onOpenDrawingTablet: () => void;
  onResetProfile: () => void;
  lang: Language;
  visitCount: number | null;
  onlineCount: number | null;
  enabledBeforeSessions: boolean;
  onToggleEnabledBeforeSessions: () => void;
}

function BadgeIcon({ name, className }: { name: AchievementDef['icon']; className?: string }) {
  switch (name) {
    case 'shield':
      return <Shield className={className} />;
    case 'flame':
      return <Flame className={className} />;
    case 'zap':
      return <Zap className={className} />;
    case 'book':
      return <BookOpen className={className} />;
    case 'target':
      return <Target className={className} />;
    case 'crown':
      return <Crown className={className} />;
    case 'check':
      return <CheckCircle2 className={className} />;
    default:
      return <Award className={className} />;
  }
}

export function HomeHub({
  course,
  courses,
  onSelectCourse,
  profile,
  onStartMode,
  onOpenCertificate,
  onOpenKnowledgeBank,
  onOpenWaitingRoom,
  onOpenDrawingTablet,
  onResetProfile,
  lang,
  visitCount,
  onlineCount,
  enabledBeforeSessions,
  onToggleEnabledBeforeSessions,
}: HomeHubProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [shadowProfile] = useState<ShadowProfile>(() => loadShadowProfile());
  const [showShadowMasters, setShowShadowMasters] = useState(false);
  const shadowTier = getShadowTier(shadowProfile.shadowPoints);
  const shadowProgress = getShadowProgressPercent(shadowProfile.shadowPoints);

  const t = UI_COPY[lang];
  const h = t.home;
  const localizedCourse = useMemo(() => localizeCourse(course, lang), [course, lang]);
  const localizedCourses = useMemo(
    () => courses.map((c) => localizeCourse(c, lang)),
    [courses, lang],
  );
  const ForwardArrow = lang === 'en' ? ArrowRight : ArrowLeft;

  const isUnitCourse = course.unitType === 'unit';
  const totalPerExam = course.lectures.length * (course.examPerLecture ?? 5);

  const rank = getRankForXp(profile.xp);
  const rankProgress = getRankProgressPercent(profile.xp);
  const lectureMastery = getLectureMasteryStats(profile, course);
  const totalQuestions = course.questions.length;
  const overallMasteryPercent =
    totalQuestions > 0 ? Math.round((profile.masteredIds.length / totalQuestions) * 100) : 0;
  const unlockedSet = new Set(profile.unlockedBadges);

  const launchMode = (mode: GameMode, lectureId?: LectureId) => {
    soundEngine.playClick();
    onStartMode(mode, lectureId);
  };

  return (
    <div className="mx-auto w-full min-w-0 max-w-6xl space-y-8 px-3 py-6 sm:space-y-10 sm:px-6 sm:py-10">
      {/* ==================== LEVEL 1: TOP HEADER & LIVE STATUS ==================== */}
      <div className="w-full min-w-0 max-w-full space-y-6" data-zone="level-1-header-status">
        {/* TOP IDENTITY & LIVE STATUS BAR */}
        <section
          aria-label={h.platformTag}
          className="artdom-card w-full min-w-0 max-w-full rounded-3xl px-4 py-4 sm:px-6"
        >
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 sm:gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <span className="artdom-logo-badge inline-flex shrink-0 items-center rounded-xl border border-[#0F2942]/10 bg-white px-3 py-1.5 shadow-xs">
                <img
                  src="/assets/aistudio/artdom_logo_f7e2ef1d.png"
                  alt="ARTDOM"
                  className="h-6 w-auto object-contain sm:h-7"
                />
              </span>
              <div className="min-w-0 leading-tight">
                <p className="text-sm font-black text-[#0F2942] sm:text-base">{h.platformTag}</p>
                <p className="text-xs font-semibold text-[#46607A] break-words">
                  {h.currentCoursePrefix} {localizedCourse.title}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {onlineCount !== null && (
                <div
                  aria-label={`${t.onlineNowAria}: ${onlineCount}`}
                  title={`${t.onlineNowLabel}: ${onlineCount}`}
                  data-testid="home-online-counter"
                  className="inline-flex items-center gap-2 rounded-2xl border border-emerald-500/35 bg-white/90 px-3.5 py-2 text-xs font-bold text-[#0F2942] shadow-xs"
                >
                  <span className="relative flex h-3 w-3 items-center justify-center">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
                  </span>
                  <span className="text-[#46607A]">{t.onlineNowLabel}:</span>
                  <span className="font-mono text-sm font-black text-emerald-700 tabular-nums" dir="ltr">
                    {onlineCount}
                  </span>
                </div>
              )}
              {visitCount !== null && (
                <div
                  aria-label={`${t.visitsAria}: ${formatVisitCount(visitCount)}`}
                  title={`${t.visitsLabel}: ${formatVisitCount(visitCount)}`}
                  data-testid="home-visits-counter"
                  className="inline-flex items-center gap-2 rounded-2xl border border-[#00A884]/30 bg-white/90 px-3.5 py-2 text-xs font-bold text-[#0F2942] shadow-xs"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#00A884]/14 text-[#007A65]">
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-[#46607A]">{t.visitsLabel}</span>
                  <span className="font-mono text-sm font-black text-[#142D8C] tabular-nums" dir="ltr">
                    {formatVisitCount(visitCount)}
                  </span>
                </div>
              )}
              <div
                aria-label={`${profile.xp.toLocaleString('en-US')} XP`}
                data-testid="home-xp-counter"
                className="inline-flex items-center gap-2 rounded-2xl border border-[#142D8C]/25 bg-white/90 px-3.5 py-2 text-xs font-bold text-[#0F2942] shadow-xs"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#142D8C]/12 text-[#142D8C]">
                  <Award className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-mono text-sm font-black text-[#142D8C] tabular-nums" dir="ltr">
                  {profile.xp.toLocaleString('en-US')} XP
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* HERO: ARTDOM Creative Platform + Active Modular Course */}
        <section aria-labelledby="hero-heading" className="artdom-card w-full min-w-0 max-w-full rounded-3xl p-4 sm:p-10">
          <div className="grid w-full min-w-0 grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="min-w-0 space-y-5 lg:col-span-8">
              <div className="flex min-w-0 flex-wrap items-center gap-3 sm:gap-4">
                <div className="artdom-cobalt-emblem flex max-w-full items-center gap-3 rounded-2xl px-4 py-2.5 text-white">
                  <Sparkles className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" aria-hidden="true" />
                  <div className="min-w-0 leading-tight">
                    <p className="text-xs font-medium text-white/80">{h.platformTag}</p>
                    <p className="text-sm font-extrabold break-words">
                      {h.currentCoursePrefix} {localizedCourse.title}
                    </p>
                  </div>
                </div>
                <p className="text-sm font-medium text-[#46607A]">
                  {localizedCourse.lectures.length} {isUnitCourse ? h.unitsCount : h.lecturesCount} ·{' '}
                  {totalQuestions} {h.interactiveQuestions}
                </p>
              </div>

              <h1
                id="hero-heading"
                className="text-2xl font-black leading-[1.35] text-[#0F2942] break-words sm:text-4xl lg:text-[2.6rem]"
              >
                {h.heroPrefix} <mark className="artdom-highlight font-black">{h.heroHighlight}</mark>{' '}
                {h.heroMiddle} {localizedCourse.title}
                {h.heroSuffix ? ` ${h.heroSuffix}` : ''}
              </h1>

              <p className="max-w-2xl text-sm leading-relaxed text-[#334E68] sm:text-lg">
                {localizedCourse.description} {h.heroPlatformNote}
              </p>

              {/* Active Course Credit Strip */}
              <div className="rounded-2xl border border-[#00A884]/30 bg-white/80 px-4 py-3 text-xs leading-relaxed text-[#1E3A5F]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-extrabold text-[#007A65]">
                    <Layers className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {localizedCourse.institution} - {localizedCourse.title} -{' '}
                      {localizedCourse.instructor}
                    </span>
                  </span>
                  <span className="font-mono font-bold text-[#46607A]" dir="ltr">
                    {localizedCourse.code}
                  </span>
                </div>
                <p className="mt-1.5 font-medium text-[#334E68]">{localizedCourse.sourceNotice}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => launchMode('study')}
                  className="inline-flex items-center gap-2.5 rounded-2xl bg-[#142D8C] px-6 py-3.5 text-base font-bold text-white shadow-md transition-colors hover:bg-[#0F2370] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D8C]"
                >
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                  <span>{h.startStudyBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => launchMode('exam')}
                  className="inline-flex items-center gap-2.5 rounded-2xl border-2 border-[#00A884] bg-white/90 px-6 py-3.5 text-base font-bold text-[#007A65] transition-colors hover:bg-[#00A884]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A884]"
                >
                  <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                  <span>{h.startExamBtn}</span>
                </button>
              </div>
            </div>

            {/* Learner Progress Card (XP & Mastery Status) */}
            <div className="flex min-w-0 flex-col lg:col-span-4">
              <aside
                aria-label={h.profileAria}
                className="flex h-full w-full min-w-0 max-w-full flex-col justify-between rounded-2xl border border-[#0F2942]/10 bg-white/85 p-4 shadow-sm sm:p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#46607A]">
                      {h.currentRank} {rank.level}
                    </p>
                    <h2 className="mt-1 text-xl font-extrabold text-[#0F2942]">
                      {lang === 'en' ? rank.englishTitle : rank.title}
                    </h2>
                    <p className="font-mono text-xs text-[#46607A]" dir={lang === 'en' ? 'rtl' : 'ltr'}>
                      {lang === 'en' ? rank.title : rank.englishTitle}
                    </p>
                  </div>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#00A884]/14 text-[#007A65]">
                    <Award className="h-6 w-6" aria-hidden="true" />
                  </div>
                </div>

                <div className="mt-5">
                  <div className="flex items-center justify-between text-xs font-bold text-[#334E68] tabular-nums">
                    <span dir="ltr">{profile.xp.toLocaleString('en-US')} XP</span>
                    <span>
                      {rank.nextXp !== null
                        ? `${h.nextGoal} ${rank.nextXp.toLocaleString('en-US')} XP`
                        : h.maxRankDone}
                    </span>
                  </div>
                  <div
                    className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#0F2942]/10"
                    role="progressbar"
                    aria-valuenow={rankProgress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={h.rankProgressAria}
                  >
                    <div
                      className="h-full rounded-full bg-gradient-to-l from-[#00A884] to-[#142D8C] transition-all duration-300"
                      style={{ width: `${rankProgress}%` }}
                    />
                  </div>
                </div>

                <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-[#0F2942]/10 pt-4 text-center">
                  <div>
                    <dt className="text-xs text-[#46607A]">{h.masteryLabel}</dt>
                    <dd className="mt-0.5 font-mono text-lg font-bold text-[#0F2942] tabular-nums">
                      {overallMasteryPercent}%
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#46607A]">{h.bestStreakLabel}</dt>
                    <dd className="mt-0.5 font-mono text-lg font-bold text-[#007A65] tabular-nums">
                      {profile.bestStreak}×
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#46607A]">{h.bestExamLabel}</dt>
                    <dd className="mt-0.5 font-mono text-lg font-bold text-[#142D8C] tabular-nums">
                      {profile.examsCompleted > 0 ? `${profile.bestExamPercent}%` : '—'}
                    </dd>
                  </div>
                </dl>
              </aside>
            </div>
          </div>
        </section>
      </div>

      {/* ==================== LEVEL 2: ACADEMIC & LECTURES CORE ==================== */}
      <div className="w-full min-w-0 max-w-full space-y-6" data-zone="level-2-academic-core">
        {/* FOUR-SECTION COURSE SWITCHER */}
        {localizedCourses.length > 1 && (
          <section aria-label={h.sectionsAria} className="artdom-card w-full min-w-0 max-w-full rounded-3xl p-4 sm:p-6">
            <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 pb-4">
              <div className="min-w-0">
                <h2 className="text-base font-black text-[#0F2942] sm:text-xl">{h.sectionsTitle}</h2>
                <p className="mt-0.5 text-xs font-medium text-[#46607A] sm:text-sm">
                  {h.sectionsSubtitle}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <ExamHistoryTriggerButton
                  count={profile.examHistory.length}
                  isOpen={historyOpen}
                  onClick={() => setHistoryOpen((prev) => !prev)}
                  lang={lang}
                />
              </div>
            </div>

            <ExamHistoryDropdown
              course={course}
              examHistory={profile.examHistory}
              lang={lang}
              variant="inline-panel"
              isOpen={historyOpen}
              onToggleOpen={() => setHistoryOpen((prev) => !prev)}
              onStudyLecture={(lectureId) => launchMode('study', lectureId)}
              onStartExam={() => launchMode('exam')}
            />

            <div className="mt-4 grid w-full min-w-0 grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-4">
              {localizedCourses.map((item) => {
                const isActive = item.id === course.id;
                const itemIsUnits = item.unitType === 'unit';
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      if (!isActive) {
                        soundEngine.playClick();
                        onSelectCourse(item.id);
                      }
                    }}
                    aria-pressed={isActive}
                    className={`group flex h-full w-full min-w-0 max-w-full flex-col justify-between rounded-2xl border-2 p-4 text-start transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D8C] sm:p-5 ${
                      isActive
                        ? 'border-[#142D8C] bg-[#142D8C]/6 shadow-sm'
                        : 'border-[#0F2942]/12 bg-white/85 hover:border-[#00A884] hover:bg-white'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-extrabold ${
                            isActive
                              ? 'bg-[#142D8C] text-white'
                              : 'bg-[#0F2942]/8 text-[#334E68] group-hover:bg-[#00A884]/14 group-hover:text-[#007A65]'
                          }`}
                        >
                          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{isActive ? h.activeSectionBadge : h.switchSectionCta}</span>
                        </span>
                        <span className="font-mono text-xs font-bold text-[#46607A]" dir="ltr">
                          {item.code}
                        </span>
                      </div>

                      <h3 className="mt-3 text-lg font-black text-[#0F2942] sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs font-bold text-[#007A65]">
                        {item.institution} · {item.instructor}
                      </p>
                    </div>

                    <p className="mt-3 border-t border-[#0F2942]/10 pt-2.5 text-xs font-semibold text-[#46607A] tabular-nums">
                      {item.lectures.length} {itemIsUnits ? h.unitsCount : h.lecturesCount} ·{' '}
                      {item.questions.length} {h.interactiveQuestions}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>
        )}

      {/* THREE EDUCATIONAL MODES */}
      <section aria-labelledby="modes-heading" className="w-full min-w-0 max-w-full space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2 px-1">
          <div className="min-w-0">
            <h2 id="modes-heading" className="text-xl font-black text-white drop-shadow-xs sm:text-2xl">
              {h.modesHeading}
            </h2>
            <p className="text-xs font-medium text-white/90 sm:text-sm">{h.modesSubheading}</p>
          </div>
        </div>

        <div className="grid w-full min-w-0 grid-cols-1 gap-5 md:grid-cols-3">
          {/* Mode 1: Deep Study */}
          <article className="artdom-card flex h-full w-full min-w-0 max-w-full flex-col justify-between rounded-3xl p-4 transition-transform duration-200 hover:-translate-y-0.5 sm:p-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#00A884] text-white shadow-sm">
                  <BookOpen className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="text-xs font-bold text-[#46607A]">{h.mode1Tag}</span>
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-[#0F2942] sm:text-xl">{h.mode1Title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#334E68]">{h.mode1Desc}</p>
              <p className="mt-4 text-xs font-semibold text-[#46607A]">
                {profile.masteredIds.length} / {totalQuestions} {h.mode1MetaMastered} ·{' '}
                {profile.bookmarkedIds.length} {h.mode1MetaSaved}
              </p>
            </div>
            <button
              type="button"
              onClick={() => launchMode('study')}
              className="mt-6 inline-flex w-full items-center justify-between rounded-2xl bg-[#00A884] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#008F72]"
            >
              <span>{h.mode1Cta}</span>
              <ForwardArrow className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </article>

          {/* Mode 2: Timed Speed Review */}
          <article className="artdom-card flex h-full w-full min-w-0 max-w-full flex-col justify-between rounded-3xl p-4 transition-transform duration-200 hover:-translate-y-0.5 sm:p-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1FA8E0] text-white shadow-sm">
                  <Timer className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="text-xs font-bold text-[#46607A]">{h.mode2Tag}</span>
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-[#0F2942] sm:text-xl">{h.mode2Title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#334E68]">{h.mode2Desc}</p>
              <p className="mt-4 text-xs font-semibold text-[#46607A] tabular-nums">
                {h.mode2MetaRounds} {profile.timedRoundsCompleted} · {h.mode2MetaBest}{' '}
                <span dir="ltr">{profile.bestTimedScore.toLocaleString('en-US')} XP</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => launchMode('timed')}
              className="mt-6 inline-flex w-full items-center justify-between rounded-2xl bg-[#0F7FB3] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0C6894]"
            >
              <span>{h.mode2Cta}</span>
              <ForwardArrow className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </article>

          {/* Mode 3: Proactive Comprehensive Exam */}
          <article className="artdom-card flex h-full w-full min-w-0 max-w-full flex-col justify-between rounded-3xl p-4 transition-transform duration-200 hover:-translate-y-0.5 sm:p-6">
            <div>
              <div className="flex items-center justify-between">
                <div className="artdom-cobalt-emblem flex h-12 w-12 items-center justify-center rounded-2xl text-white">
                  <ClipboardCheck className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="text-xs font-bold text-[#46607A]">
                  {h.mode3TagPrefix} {totalPerExam} {h.mode3TagSuffix}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-extrabold text-[#0F2942]">{h.mode3Title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#334E68]">{h.mode3Desc}</p>
              <p className="mt-4 text-xs font-semibold text-[#46607A] tabular-nums">
                {h.mode3MetaPass} · {h.mode3MetaExams} {profile.examsCompleted}
              </p>
            </div>
            <button
              type="button"
              onClick={() => launchMode('exam')}
              className="mt-6 inline-flex w-full items-center justify-between rounded-2xl bg-[#142D8C] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0F2370]"
            >
              <span>{h.mode3Cta}</span>
              <ForwardArrow className="h-4 w-4" aria-hidden="true" />
            </button>
          </article>
        </div>


      </section>

      {/* GENERAL KNOWLEDGE BANK PAVILION — 5 SUBJECTS × 200 GLOBAL FACTS = 1,000 */}
      <article
        aria-labelledby="home-kb-heading"
        data-testid="home-knowledge-bank-card"
        className="artdom-card w-full min-w-0 max-w-full space-y-5 rounded-3xl p-4 sm:p-7"
      >
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-start gap-3 sm:gap-4">
            <div className="artdom-cobalt-emblem flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white sm:h-12 sm:w-12">
              <Library className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
            </div>
            <div className="min-w-0 max-w-2xl flex-1">
              <p className="text-xs font-extrabold text-[#007A65]">{h.kbCardTag}</p>
              <h3
                id="home-kb-heading"
                className="mt-0.5 text-base font-black text-[#0F2942] break-words sm:text-xl"
              >
                {h.kbCardTitle}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#334E68] sm:text-sm">
                {h.kbCardDesc}
              </p>
            </div>
          </div>

          <button
            type="button"
            data-testid="home-open-kb-btn"
            onClick={() => {
              soundEngine.playClick();
              onOpenKnowledgeBank('ohs');
            }}
            className="inline-flex max-w-full items-center gap-2 rounded-2xl bg-[#142D8C] px-5 py-3 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#0F2370] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D8C] sm:whitespace-nowrap"
          >
            <Library className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{h.kbCardCta}</span>
            <ForwardArrow className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        <div className="grid w-full min-w-0 grid-cols-1 gap-3 border-t border-[#0F2942]/10 pt-4 md:grid-cols-2 lg:grid-cols-5">
          {KNOWLEDGE_SUBJECTS.map((subj) => (
            <button
              key={subj.id}
              type="button"
              data-testid={`home-kb-subj-${subj.id}`}
              onClick={() => {
                soundEngine.playClick();
                onOpenKnowledgeBank(subj.id);
              }}
              className="group flex h-full w-full min-w-0 max-w-full flex-col justify-between rounded-2xl border border-[#0F2942]/12 bg-white/85 p-3.5 text-start transition-all hover:border-[#00A884] hover:bg-white hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D8C]"
            >
              <p className="text-sm font-black leading-snug text-[#0F2942] group-hover:text-[#142D8C]">
                {lang === 'en' ? subj.titleEn : subj.titleAr}
              </p>
              <p className="mt-2.5 flex items-center justify-between text-[11px] font-bold text-[#007A65] tabular-nums">
                <span>200 {h.kbCardFactUnit}</span>
                <ForwardArrow
                  className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
              </p>
            </button>
          ))}
        </div>
      </article>

      {/* Level 2 Research & Speaking Tools Grid */}
      <div className="grid w-full min-w-0 max-w-full grid-cols-1 items-stretch gap-5 sm:gap-6 lg:grid-cols-2">
        <ResearchWordCounter lang={lang} />
        <EnglishConversationGenerator lang={lang} />
        <div className="w-full min-w-0 max-w-full lg:col-span-2">
          <UniversityToolkitHub lang={lang} />
        </div>
      </div>

      {/* Daily Announcements & Assignments Board (Directly before Lectures) */}
      <AssignmentsBoard lang={lang} />

      <section aria-labelledby="lectures-heading" className="artdom-card w-full min-w-0 max-w-full rounded-3xl p-4 sm:p-8">
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 border-b border-[#0F2942]/10 pb-5">
          <div className="min-w-0">
            <h2 id="lectures-heading" className="text-xl font-extrabold text-[#0F2942] sm:text-2xl">
              {isUnitCourse ? h.unitsHeadingPrefix : h.lecturesHeadingPrefix}{' '}
              {localizedCourse.title}
            </h2>
            <p className="mt-1 text-xs text-[#46607A] sm:text-sm">
              {isUnitCourse ? h.unitsSubheading : h.lecturesSubheading}
            </p>
          </div>
          <p className="text-xs font-bold text-[#007A65] tabular-nums sm:text-sm">
            {h.overallMastery} {profile.masteredIds.length} {h.ofWord} {totalQuestions}{' '}
            {h.questionWord}
          </p>
        </div>

        <div className="mt-6 grid w-full min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
          {localizedCourse.lectures.map((lecture) => {
            const stats = lectureMastery[lecture.id] ?? { mastered: 0, total: 0, percent: 0 };
            return (
              <button
                key={lecture.id}
                type="button"
                onClick={() => launchMode('study', lecture.id)}
                className="group flex h-full w-full min-w-0 max-w-full flex-col justify-between rounded-2xl border border-[#0F2942]/10 bg-white/85 p-4 text-start transition-all hover:border-[#00A884] hover:bg-white hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D8C] sm:p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-[#142D8C]">
                      {lecture.shortLabel} · {lecture.slideCount}{' '}
                      {isUnitCourse ? h.pagesWord : h.slidesWord}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#007A65] tabular-nums">
                      {stats.mastered}/{stats.total} ({stats.percent}%)
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-lg font-extrabold text-[#0F2942] group-hover:text-[#142D8C]">
                    {lecture.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#46607A]">
                    {lecture.summary}
                  </p>
                  <p className="mt-3 text-xs font-semibold text-[#334E68]">
                    {lecture.keyTopics.join(' · ')}
                  </p>
                </div>

                <div className="mt-4">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#0F2942]/10">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${stats.percent}%`,
                        backgroundColor: lecture.accentColor,
                      }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
      </div>

      {/* ==================== LEVEL 3: INTERACTIVE, CREATIVE & FOCUS ZONE ==================== */}
      <div className="w-full min-w-0 max-w-full space-y-6" data-zone="level-3-interactive-creative">
        <div className="grid w-full min-w-0 grid-cols-1 items-stretch gap-5 md:grid-cols-2">
          {/* 1. Shadow Profile & Shadow Masters Card */}
          <aside
            aria-label="رصيد الظل"
            className="flex h-full w-full min-w-0 max-w-full flex-col justify-between gap-5 rounded-3xl border-2 border-[#8E7CC3]/60 bg-gradient-to-br from-[#1F1B2C] via-[#2A2438] to-[#14121C] p-4 text-white shadow-md sm:p-6"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#8E7CC3]/30 text-[#D9D2EE]">
                      <Shield className="h-3.5 w-3.5 text-[#F4D27A]" />
                    </span>
                    <span className="text-xs font-extrabold tracking-wider text-[#D9D2EE] uppercase">
                      رصيد الظل والفهم العميق
                    </span>
                  </div>
                  <h2 className="mt-1.5 text-xl font-black text-white">
                    {shadowTier ? shadowTier.title : 'بداية الظل'}
                  </h2>
                  <p className="font-mono text-xs text-[#D9D2EE]" dir="ltr">
                    {shadowProfile.shadowPoints} Shadow Points
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setShowShadowMasters(true);
                  }}
                  className="inline-flex items-center gap-1 rounded-xl bg-white/10 px-3 py-1.5 text-xs font-extrabold text-[#F4D27A] transition-colors hover:bg-white/20"
                >
                  <Crown className="h-3.5 w-3.5" />
                  <span>أسياد الظل</span>
                </button>
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between text-xs font-bold text-[#D9D2EE] tabular-nums">
                  <span>التقدم نحو المستوى التالي</span>
                  <span>{shadowProgress}%</span>
                </div>
                <div
                  className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/10"
                  role="progressbar"
                  aria-valuenow={shadowProgress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-l from-[#C99B2E] to-[#8E7CC3] transition-all duration-300"
                    style={{ width: `${shadowProgress}%` }}
                  />
                </div>
              </div>
            </div>

            {shadowProfile.shadowPoints >= 60 && (
              <div className="border-t border-white/10 pt-3">
                <button
                  type="button"
                  onClick={async () => {
                    soundEngine.playClick();
                    try {
                      const dataUrl = await renderShadowCertificateToPngDataUrl(
                        'طالب المنصة المتميز',
                        shadowProfile.shadowPoints,
                      );
                      const a = document.createElement('a');
                      a.href = dataUrl;
                      a.download = 'artdom_shadow_certificate.png';
                      document.body.appendChild(a);
                      a.click();
                      document.body.removeChild(a);
                    } catch {
                      // ignore
                    }
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8E7CC3] to-[#674EA7] px-4 py-2.5 text-xs font-black text-white shadow-md transition-transform hover:scale-105"
                >
                  <Award className="h-4 w-4 text-[#F4D27A]" />
                  <span>تحميل شهادة الظل الرسمية</span>
                </button>
              </div>
            )}
          </aside>

          {/* 2. Pro Drawing Tablet Card */}
          <article
            aria-label={lang === 'en' ? 'Drawing Tablet' : 'لوحة الرسم'}
            className="artdom-card flex h-full flex-col justify-between gap-5 rounded-3xl p-6"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#142D8C] to-[#00A884] text-white shadow-sm">
                <PenTool className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="max-w-2xl">
                <span className="text-xs font-extrabold text-[#007A65]">
                  {lang === 'en' ? 'Pro Creative Canvas' : 'استوديو الرسم والتخطيط الحر'}
                </span>
                <h3 className="mt-0.5 text-lg font-black text-[#0F2942] sm:text-xl">
                  {lang === 'en' ? 'Drawing Tablet' : 'لوحة الرسم'}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#334E68] sm:text-sm">
                  {lang === 'en'
                    ? 'Smooth 60FPS digital drawing tablet with stylus pressure, rich colors, and high-res PNG export.'
                    : 'لوحة رسم ذكية فائقة السلاسة بألوان متعددة وأحجام خط احترافية وحفظ فوري بدقة عالية.'}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end">
              <button
                type="button"
                data-testid="home-open-drawing-tablet-btn"
                onClick={() => {
                  soundEngine.playClick();
                  onOpenDrawingTablet();
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-[#142D8C] to-[#00A884] px-5 py-3 text-sm font-extrabold text-white shadow-sm transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D8C] sm:w-auto"
              >
                <PenTool className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'en' ? 'Open Drawing Tablet' : 'لوحة الرسم'}</span>
                <ForwardArrow className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* 3. Waiting Room Card */}
          <section
            aria-label="غرفة الانتظار"
            className="artdom-card relative flex h-full flex-col justify-between gap-5 overflow-hidden rounded-3xl border-2 border-[#00A884]/45 bg-gradient-to-r from-[#142D8C]/12 via-[#00A884]/12 to-[#1FA8E0]/12 p-6 shadow-md"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 animate-pulse items-center justify-center rounded-2xl bg-[#00A884] text-white shadow-md">
                <Clock className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00A884]/20 px-3 py-1 text-xs font-extrabold text-[#007A65]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'ar' ? 'جلسة التهيئة والاستعداد الذهني' : 'Mental Preparation Session'}</span>
                  </span>

                  {/* Clear Toggle Switch inside the card */}
                  <button
                    type="button"
                    onClick={onToggleEnabledBeforeSessions}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-1 text-xs font-bold shadow-xs transition-all ${
                      enabledBeforeSessions
                        ? 'border-emerald-500/50 bg-emerald-500/20 text-emerald-800 dark:text-emerald-300'
                        : 'border-slate-300 bg-white/80 text-slate-600 hover:text-slate-900 dark:border-white/20 dark:bg-white/10 dark:text-white/70 dark:hover:text-white'
                    }`}
                    title={lang === 'ar' ? 'تفعيل أو إيقاف غرفة الانتظار تلقائياً قبل الجلسات والاختبارات' : 'Toggle waiting room before sessions'}
                  >
                    <span className={`h-2.5 w-2.5 rounded-full ${enabledBeforeSessions ? 'animate-pulse bg-emerald-500' : 'bg-slate-400'}`} />
                    <span>
                      {lang === 'ar'
                        ? (enabledBeforeSessions ? 'مفعّلة تلقائياً قبل الاختبارات' : 'متوقفة حالياً (انقر للتفعيل)')
                        : (enabledBeforeSessions ? 'Active Before Sessions' : 'Currently Stopped (Click to Enable)')}
                    </span>
                    <div className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors ${enabledBeforeSessions ? 'bg-emerald-600' : 'bg-slate-400'}`}>
                      <span className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${enabledBeforeSessions ? 'translate-x-3.5' : 'translate-x-0.5'}`} />
                    </div>
                  </button>
                </div>

                <h2 className="mt-2 text-lg font-black text-[#0F2942] sm:text-xl">
                  {lang === 'ar' ? 'غرفة الانتظار' : 'Waiting Room'}
                </h2>
                <p className="mt-1 text-xs font-semibold text-[#334E68] sm:text-sm">
                  {lang === 'ar'
                    ? 'تهيئة ذهنية هادئة قبل المذاكرة (جملة أستاذ • سؤال تأملي • نفس وتركيز • 1000 عنصر • 50 صوت)'
                    : 'Calm mental preparation before studying (Professor quote • Reflective question • Breathing • 1000 items • 50 sounds)'}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onOpenWaitingRoom();
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#00A884] px-5 py-3 text-sm font-extrabold text-white shadow-md transition-transform hover:scale-[1.02] hover:bg-[#008F72] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A884] sm:w-auto"
              >
                <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{lang === 'ar' ? 'ادخل غرفة الانتظار' : 'Enter Waiting Room'}</span>
                <ForwardArrow className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </section>

          {/* 4. Brain Break Lounge Card */}
          <article
            aria-label={h.breakCardTitle}
            className="artdom-card flex h-full flex-col justify-between gap-5 rounded-3xl p-6"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#00A884] to-[#1FA8E0] text-white shadow-sm">
                <Gamepad2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="max-w-2xl">
                <span className="text-xs font-extrabold text-[#007A65]">{h.breakCardTag}</span>
                <h3 className="mt-0.5 text-lg font-black text-[#0F2942] sm:text-xl">
                  {h.breakCardTitle}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#334E68] sm:text-sm">
                  {h.breakCardDesc}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => launchMode('games')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-[#142D8C] bg-white px-5 py-3 text-sm font-extrabold text-[#142D8C] transition-colors hover:bg-[#142D8C] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D8C] sm:w-auto"
              >
                <Gamepad2 className="h-4 w-4" aria-hidden="true" />
                <span>{h.breakCardCta}</span>
                <ForwardArrow className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>
      </div>

      {/* ==================== LEVEL 4: RECOGNITION & HONOR ZONE ==================== */}
      <div className="w-full min-w-0 max-w-full space-y-6" data-zone="level-4-recognition-honor">
        {/* TOP 5 ELITE LEADERBOARD & CERTIFICATE PAVILION */}
        <TopLeaderboardView lang={lang} currentStudentXp={profile.xp} onOpenExam={() => launchMode('exam')} />



      {/* DISTINGUISHED ARTDOM ROYAL HONOR PAVILION — APPRECIATION CERTIFICATE SPOTLIGHT */}
      <section
        aria-labelledby="honor-pavilion-heading"
        data-testid="home-certificate-spotlight"
        className="artdom-honor-pavilion relative w-full min-w-0 max-w-full overflow-hidden rounded-3xl p-4 sm:p-8"
      >
        {/* Subtle decorative corner accent lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-[1.2rem] border border-[#F4D27A]/25"
        />

        <div className="relative z-10 grid items-center gap-6 lg:grid-cols-12">
          {/* Start Column: Tribute Headline, Citation & Primary Gilded CTA */}
          <div className="space-y-4 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="artdom-logo-badge inline-flex items-center rounded-xl bg-white px-3 py-1.5 shadow-sm">
                <img
                  src="/assets/aistudio/artdom_logo_f7e2ef1d.png"
                  alt="ARTDOM"
                  className="h-5 w-auto object-contain"
                />
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#F4D27A]/45 bg-[#F4D27A]/14 px-3 py-1 text-xs font-extrabold text-[#F4D27A]">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{h.certCardTag}</span>
              </span>
            </div>

            <h2
              id="honor-pavilion-heading"
              className="text-2xl font-black leading-snug text-white sm:text-3xl"
            >
              {h.certCardTitle}
            </h2>

            <p className="text-sm font-medium leading-relaxed text-[#D9ECF8] sm:text-base">
              «{h.certCardDesc}»
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                data-testid="home-open-certificate-btn"
                onClick={() => {
                  soundEngine.playClick();
                  onOpenCertificate('all');
                }}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-l from-[#D4A638] to-[#F2CA66] px-5 py-3 text-sm font-black text-[#0B1B54] shadow-md transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4D27A]"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>{h.certCardCta}</span>
                <ForwardArrow className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="text-xs font-extrabold text-[#6CEAD6]">{h.certCardSignedBy}</span>
            </div>
          </div>

          {/* End Column: Interactive 4-Professor Ceremonial Honor Medallions */}
          <div className="space-y-2.5 lg:col-span-6" dir={lang === 'en' ? 'ltr' : 'rtl'} lang={lang}>
            <div className="grid grid-cols-2 gap-3">
              {HONORED_PROFESSORS.map((prof) => (
                <button
                  key={prof.id}
                  type="button"
                  data-testid={`home-cert-prof-${prof.id}`}
                  onClick={() => {
                    soundEngine.playClick();
                    onOpenCertificate(prof.id);
                  }}
                  className="pavilion-plaque group flex h-full flex-col items-start justify-between rounded-2xl border p-3.5 text-start transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4D27A] sm:p-4"
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className="h-1.5 w-8 rounded-full"
                      style={{ backgroundColor: prof.accentColor }}
                      aria-hidden="true"
                    />
                    <Award
                      className="h-4 w-4 text-[#F4D27A] opacity-80 transition-transform group-hover:scale-110"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2.5 text-base font-black text-white sm:text-lg">
                    {lang === 'en' ? prof.nameEn : prof.name}
                  </p>
                  <p className="mt-0.5 text-[11px] font-bold text-[#8CEEE0] sm:text-xs">
                    {lang === 'en' ? prof.courseTitleEn : prof.courseTitle}
                  </p>
                </button>
              ))}
            </div>
            <p className="text-center text-[11px] font-semibold text-[#C9E0F2]">
              {h.certCardClickHint}
            </p>
          </div>
        </div>
      </section>

      {/* GAMIFICATION BADGES & RESET */}
      <section aria-labelledby="badges-heading" className="artdom-card rounded-3xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="badges-heading" className="text-xl font-extrabold text-[#0F2942]">
              {h.badgesHeading}
            </h2>
            <p className="mt-1 text-sm text-[#46607A] tabular-nums">
              {h.badgesEarnedPrefix} {profile.unlockedBadges.length} {h.ofWord}{' '}
              {ACHIEVEMENTS.length} {h.badgesEarnedSuffix}
            </p>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#46607A] transition-colors hover:bg-[#0F2942]/6 hover:text-[#0F2942]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{h.resetBtn}</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-1.5 text-xs">
              <span className="font-bold text-red-800">{h.resetConfirmPrompt}</span>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onResetProfile();
                  setConfirmReset(false);
                }}
                className="rounded-lg bg-red-700 px-2.5 py-1 font-bold text-white hover:bg-red-800"
              >
                {h.resetConfirmYes}
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg px-2 py-1 font-semibold text-[#334E68] hover:bg-white"
              >
                {h.cancelBtn}
              </button>
            </div>
          )}
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENTS.map((badge) => {
            const unlocked = unlockedSet.has(badge.id);
            const localizedBadge =
              t.achievements[badge.id as keyof typeof t.achievements] ?? badge;
            return (
              <div
                key={badge.id}
                className={`flex h-full items-start gap-3 rounded-2xl border p-4 transition-colors ${
                  unlocked
                    ? 'border-[#00A884]/40 bg-[#00A884]/8'
                    : 'border-[#0F2942]/10 bg-white/60 opacity-75'
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    unlocked
                      ? 'bg-[#142D8C] text-white'
                      : 'bg-[#0F2942]/8 text-[#46607A]'
                  }`}
                >
                  <BadgeIcon name={badge.icon} className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-[#0F2942]">{localizedBadge.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#46607A]">
                    {localizedBadge.description}
                  </p>
                  <p
                    className={`mt-1.5 text-[11px] font-bold ${
                      unlocked ? 'text-[#007A65]' : 'text-[#627D98]'
                    }`}
                  >
                    {unlocked ? h.badgeUnlocked : h.badgeInProgress}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      </div>

      {/* ==================== LEVEL 5: ABOUT & FOOTER LEAD-IN ==================== */}
      <div className="w-full min-w-0 max-w-full space-y-6" data-zone="level-5-about">

      {/* ABOUT ARTDOM, MISSION, GOALS & VALUES SECTION */}
      <section
        aria-labelledby="about-artdom-heading"
        className="artdom-card w-full min-w-0 max-w-full space-y-8 rounded-3xl p-4 sm:p-10"
      >
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 rounded-2xl bg-[#142D8C]/10 px-4 py-1.5 text-xs font-black text-[#142D8C]">
            <Sparkles className="h-4 w-4 text-[#00A884]" aria-hidden="true" />
            <span>منصة المبدعين ARTDOM</span>
          </div>
          <h2
            id="about-artdom-heading"
            className="text-2xl font-black text-[#0F2942] sm:text-3xl"
          >
            عن منصة المبدعين ARTDOM
          </h2>
        </div>

        {/* Overview & Mission Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* نبذة عنا */}
          <div className="h-full space-y-3 rounded-2xl border border-[#0F2942]/12 bg-white/90 p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#142D8C] text-white">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-extrabold text-[#0F2942]">نبذة عنا</h3>
            </div>
            <p className="text-sm leading-relaxed text-[#334E68]">
              ARTDOM هي منصة المبدعين ومجتمع طلابي تفاعلي مستقل، صُممت برؤية إبداعية وتقنية حديثة لتحويل رحلة المذاكرة الجامعية من التلقين التقليدي إلى تجربة تفاعلية ذكية وممتعة. تجمع المنصة بين التنظيم الأكاديمي الدقيق، وبنوك الأسئلة الشاملة، وأساليب التلعيب (Gamification)، والمساعدة الذكية المدعومة بالذكاء الاصطناعي، لتمكين الطلاب من فهم المقررات بعمق والاستعداد للاختبارات بثقة وإبداع.
            </p>
          </div>

          {/* الرسالة */}
          <div className="h-full space-y-3 rounded-2xl border border-[#00A884]/30 bg-white/90 p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00A884] text-white">
                <Target className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-extrabold text-[#0F2942]">الرسالة</h3>
            </div>
            <p className="text-sm leading-relaxed text-[#334E68]">
              تقديم بيئة تعليمية وتفاعلية ملهمة تدمج بين التصميم البصري الذكي والتقنيات التفاعلية الحديثة، لتبسيط المعرفة، وتحفيز روح التنافس الإيجابي، ومساعدة كل طالب على اكتشاف قدراته وتحقيق التفوق الأكاديمي.
            </p>
          </div>
        </div>

        {/* الأهداف */}
        <div className="space-y-4">
          <div className="flex items-center gap-3 border-b border-[#0F2942]/10 pb-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#142D8C]/10 text-[#142D8C]">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-black text-[#0F2942]">الأهداف</h3>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="h-full space-y-2 rounded-2xl border border-[#0F2942]/10 bg-white/85 p-5 shadow-xs">
              <h4 className="text-sm font-extrabold text-[#142D8C]">تعزيز الفهم العميق</h4>
              <p className="text-xs leading-relaxed text-[#46607A]">
                تحويل المقررات الدراسية إلى اختبارات تفاعلية ومسارات مراجعة ذكية تقيس الفهم الحقيقي وترسخ المعلومة.
              </p>
            </div>
            <div className="h-full space-y-2 rounded-2xl border border-[#0F2942]/10 bg-white/85 p-5 shadow-xs">
              <h4 className="text-sm font-extrabold text-[#142D8C]">خلق بيئة تنافسية محفزة</h4>
              <p className="text-xs leading-relaxed text-[#46607A]">
                ترسيخ ثقافة الإنجاز المستمر عبر نظام النقاط (XP) ولوحة شرف المتصدرين وشهادات التقدير الفورية.
              </p>
            </div>
            <div className="h-full space-y-2 rounded-2xl border border-[#0F2942]/10 bg-white/85 p-5 shadow-xs">
              <h4 className="text-sm font-extrabold text-[#142D8C]">دعم التعلم الذاتي الذكي</h4>
              <p className="text-xs leading-relaxed text-[#46607A]">
                توفير مساعد تعليمي تفاعلي (SA) يرافق الطالب ويبسط المفاهيم الصعبة بأسلوب سلس ومباشر.
              </p>
            </div>
            <div className="h-full space-y-2 rounded-2xl border border-[#0F2942]/10 bg-white/85 p-5 shadow-xs">
              <h4 className="text-sm font-extrabold text-[#142D8C]">الارتقاء بتجربة المستخدم</h4>
              <p className="text-xs leading-relaxed text-[#46607A]">
                بناء منصة عصرية سريعة ومنظمة تحترم وقت الطالب وتمنحه تجربة بصرية مريحة ومحفزة للإبداع.
              </p>
            </div>
          </div>
        </div>

        {/* القيم */}
        <div className="space-y-4">
          <div className="flex items-center gap-3 border-b border-[#0F2942]/10 pb-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#00A884]/10 text-[#007A65]">
              <Award className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-black text-[#0F2942]">القيم</h3>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="h-full space-y-2 rounded-2xl border border-[#0F2942]/10 bg-white/85 p-5 shadow-xs">
              <h4 className="text-sm font-extrabold text-[#007A65]">الإبداع والابتكار</h4>
              <p className="text-xs leading-relaxed text-[#46607A]">
                نؤمن بأن التصميم الجيد والتفكير الإبداعي يصنعان الفارق في جودة التعلم.
              </p>
            </div>
            <div className="h-full space-y-2 rounded-2xl border border-[#0F2942]/10 bg-white/85 p-5 shadow-xs">
              <h4 className="text-sm font-extrabold text-[#007A65]">التشاركية والدعم</h4>
              <p className="text-xs leading-relaxed text-[#46607A]">
                مجتمع طلابي يقوم على التعاون وتبادل المعرفة وروح الفريق الواحد.
              </p>
            </div>
            <div className="h-full space-y-2 rounded-2xl border border-[#0F2942]/10 bg-white/85 p-5 shadow-xs">
              <h4 className="text-sm font-extrabold text-[#007A65]">التميز والجودة</h4>
              <p className="text-xs leading-relaxed text-[#46607A]">
                الالتزام بالدقة في صياغة المحتوى المعرفي والوضوح في بناء التجربة التفاعلية.
              </p>
            </div>
            <div className="h-full space-y-2 rounded-2xl border border-[#0F2942]/10 bg-white/85 p-5 shadow-xs">
              <h4 className="text-sm font-extrabold text-[#007A65]">الشغف والاستمرارية</h4>
              <p className="text-xs leading-relaxed text-[#46607A]">
                جعل طلب العلم رحلة متجددة مليئة بالفضول، التحفيز، وتقدير كل خطوة نجاح.
              </p>
            </div>
          </div>
        </div>
      </section>
      </div>

      {showShadowMasters && (
        <ShadowMastersModal onClose={() => setShowShadowMasters(false)} />
      )}
    </div>
  );
}
