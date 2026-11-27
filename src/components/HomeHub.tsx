import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Crown,
  Flame,
  Layers,
  RotateCcw,
  Shield,
  Sparkles,
  Target,
  Timer,
  Zap,
} from 'lucide-react';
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

interface HomeHubProps {
  course: CourseModule;
  courses: readonly CourseModule[];
  onSelectCourse: (courseId: string) => void;
  profile: LearnerProfile;
  onStartMode: (mode: GameMode, lectureId?: LectureId) => void;
  onResetProfile: () => void;
  lang: Language;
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
  onResetProfile,
  lang,
}: HomeHubProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const t = UI_COPY[lang];
  const h = t.home;
  const localizedCourse = useMemo(() => localizeCourse(course, lang), [course, lang]);
  const localizedCourses = useMemo(
    () => courses.map((c) => localizeCourse(c, lang)),
    [courses, lang],
  );
  const ForwardArrow = lang === 'en' ? ArrowRight : ArrowLeft;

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
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 sm:py-10">
      {/* HERO: ARTDOM Creative Platform + Active Modular Course */}
      <section aria-labelledby="hero-heading" className="artdom-card rounded-3xl p-6 sm:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-4">
              <div className="artdom-cobalt-emblem flex items-center gap-3 rounded-2xl px-4 py-2.5 text-white">
                <Sparkles className="h-6 w-6 shrink-0" aria-hidden="true" />
                <div className="leading-tight">
                  <p className="text-xs font-medium text-white/80">{h.platformTag}</p>
                  <p className="text-sm font-extrabold">
                    {h.currentCoursePrefix} {localizedCourse.title}
                  </p>
                </div>
              </div>
              <p className="text-sm font-medium text-[#46607A]">
                {localizedCourse.lectures.length} {h.lecturesCount} · {totalQuestions}{' '}
                {h.interactiveQuestions}
              </p>
            </div>

            <h1
              id="hero-heading"
              className="text-3xl font-black leading-[1.35] text-[#0F2942] sm:text-4xl lg:text-[2.6rem]"
            >
              {h.heroPrefix} <mark className="artdom-highlight font-black">{h.heroHighlight}</mark>{' '}
              {h.heroMiddle} {localizedCourse.title}
              {h.heroSuffix ? ` ${h.heroSuffix}` : ''}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[#334E68] sm:text-lg">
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

              {localizedCourses.length > 1 && (
                <div className="mt-2.5 flex flex-wrap gap-2 border-t border-[#0F2942]/10 pt-2.5">
                  {localizedCourses.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        onSelectCourse(item.id);
                      }}
                      aria-pressed={item.id === course.id}
                      className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
                        item.id === course.id
                          ? 'bg-[#142D8C] text-white'
                          : 'border border-[#0F2942]/12 bg-white text-[#334E68] hover:text-[#0F2942]'
                      }`}
                    >
                      {item.title}
                    </button>
                  ))}
                </div>
              )}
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

          {/* Learner Progress Card */}
          <aside
            aria-label={h.profileAria}
            className="rounded-2xl border border-[#0F2942]/10 bg-white/85 p-5 shadow-sm lg:col-span-4"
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
      </section>

      {/* THREE EDUCATIONAL MODES */}
      <section aria-labelledby="modes-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2 px-1">
          <div>
            <h2 id="modes-heading" className="text-2xl font-black text-white drop-shadow-xs">
              {h.modesHeading}
            </h2>
            <p className="text-sm font-medium text-white/90">{h.modesSubheading}</p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {/* Mode 1: Deep Study */}
          <article className="artdom-card flex flex-col justify-between rounded-3xl p-6 transition-transform duration-200 hover:-translate-y-0.5">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#00A884] text-white shadow-sm">
                  <BookOpen className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="text-xs font-bold text-[#46607A]">{h.mode1Tag}</span>
              </div>
              <h3 className="mt-4 text-xl font-extrabold text-[#0F2942]">{h.mode1Title}</h3>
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
              <ForwardArrow className="h-4 w-4" aria-hidden="true" />
            </button>
          </article>

          {/* Mode 2: Timed Speed Review */}
          <article className="artdom-card flex flex-col justify-between rounded-3xl p-6 transition-transform duration-200 hover:-translate-y-0.5">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1FA8E0] text-white shadow-sm">
                  <Timer className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="text-xs font-bold text-[#46607A]">{h.mode2Tag}</span>
              </div>
              <h3 className="mt-4 text-xl font-extrabold text-[#0F2942]">{h.mode2Title}</h3>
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
              <ForwardArrow className="h-4 w-4" aria-hidden="true" />
            </button>
          </article>

          {/* Mode 3: Proactive Comprehensive Exam */}
          <article className="artdom-card flex flex-col justify-between rounded-3xl p-6 transition-transform duration-200 hover:-translate-y-0.5">
            <div>
              <div className="flex items-center justify-between">
                <div className="artdom-cobalt-emblem flex h-12 w-12 items-center justify-center rounded-2xl text-white">
                  <ClipboardCheck className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="text-xs font-bold text-[#46607A]">{h.mode3Tag}</span>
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

      {/* LECTURE MASTERY MAP */}
      <section aria-labelledby="lectures-heading" className="artdom-card rounded-3xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0F2942]/10 pb-5">
          <div>
            <h2 id="lectures-heading" className="text-2xl font-extrabold text-[#0F2942]">
              {h.lecturesHeadingPrefix} {localizedCourse.title}
            </h2>
            <p className="mt-1 text-sm text-[#46607A]">{h.lecturesSubheading}</p>
          </div>
          <p className="text-sm font-bold text-[#007A65] tabular-nums">
            {h.overallMastery} {profile.masteredIds.length} {h.ofWord} {totalQuestions}{' '}
            {h.questionWord}
          </p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {localizedCourse.lectures.map((lecture) => {
            const stats = lectureMastery[lecture.id] ?? { mastered: 0, total: 0, percent: 0 };
            return (
              <button
                key={lecture.id}
                type="button"
                onClick={() => launchMode('study', lecture.id)}
                className="group flex flex-col justify-between rounded-2xl border border-[#0F2942]/10 bg-white/85 p-5 text-start transition-all hover:border-[#00A884] hover:bg-white hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D8C]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-[#142D8C]">
                      {lecture.shortLabel} · {lecture.slideCount} {h.slidesWord}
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
                className={`flex items-start gap-3 rounded-2xl border p-4 transition-colors ${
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
  );
}
