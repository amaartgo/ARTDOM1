import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Award, X } from 'lucide-react';
import { localizeCourse } from './data/courses/localize';
import { COURSE_CATALOG, getCourseById } from './data/courses/registry';
import type { CourseQuestion, LectureId } from './data/courses/types';
import {
  ACHIEVEMENTS,
  applyExamResultToProfile,
  createInitialProfile,
  evaluateUnlockedBadges,
  loadLearnerProfile,
  recordQuestionOutcome,
  recordSeenIds,
  saveLearnerProfile,
  toggleBookmark,
  type ExamDiagnosticReport,
  type GameMode,
  type LearnerProfile,
} from './game/engine';
import {
  LANG_STORAGE_KEY,
  loadInitialLanguage,
  UI_COPY,
  type Language,
} from './i18n/translations';
import { soundEngine } from './utils/sound';
import { TopBar, type ThemeMode } from './components/TopBar';
import { HomeHub } from './components/HomeHub';
import { DeepStudyView, type StudyFilter } from './components/DeepStudyView';
import { TimedReviewView } from './components/TimedReviewView';
import { ProactiveExamView } from './components/ProactiveExamView';

const THEME_STORAGE_KEY = 'artdom_theme_mode_v1';

function loadInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage restriction
  }
  return 'light';
}

function parseUrlParams(): { autostartMode: GameMode | null; seed?: number; courseId?: string } {
  if (typeof window === 'undefined') return { autostartMode: null };
  const params = new URLSearchParams(window.location.search);
  const auto = params.get('autostart');
  const seedRaw = params.get('seed');
  const courseId = params.get('course') ?? undefined;
  const seed = seedRaw && !Number.isNaN(Number(seedRaw)) ? Number(seedRaw) : undefined;

  if (auto === 'study' || auto === '1') return { autostartMode: 'study', seed, courseId };
  if (auto === 'timed' || auto === 'blitz') return { autostartMode: 'timed', seed, courseId };
  if (auto === 'exam') return { autostartMode: 'exam', seed, courseId };
  return { autostartMode: null, seed, courseId };
}

export default function App() {
  const initialQuery = parseUrlParams();
  const [activeCourseId, setActiveCourseId] = useState<string>(
    () => getCourseById(initialQuery.courseId).id,
  );
  const activeCourse = getCourseById(activeCourseId);

  const [activeMode, setActiveMode] = useState<GameMode>(initialQuery.autostartMode ?? 'home');
  const [studyFilter, setStudyFilter] = useState<StudyFilter>('all');
  const [profile, setProfile] = useState<LearnerProfile>(() => loadLearnerProfile(activeCourse.id));
  const [newlyUnlockedBadge, setNewlyUnlockedBadge] = useState<string | null>(null);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => soundEngine.isEnabled());
  const [theme, setTheme] = useState<ThemeMode>(() => loadInitialTheme());
  const [lang, setLang] = useState<Language>(() => loadInitialLanguage());

  const localizedCourse = useMemo(
    () => localizeCourse(activeCourse, lang),
    [activeCourse, lang],
  );
  const t = UI_COPY[lang];

  useEffect(() => {
    saveLearnerProfile(profile, activeCourse.id);
  }, [profile, activeCourse.id]);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', theme);
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage restriction
    }
  }, [theme]);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
      document.title = UI_COPY[lang].pageTitle;
    }
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage restriction
    }
  }, [lang]);

  const handleSetLang = useCallback((nextLang: Language) => {
    setLang((prev) => {
      if (prev !== nextLang) {
        soundEngine.playClick();
      }
      return nextLang;
    });
  }, []);

  const handleToggleTheme = useCallback(() => {
    soundEngine.playClick();
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleSelectCourse = useCallback((nextCourseId: string) => {
    const nextCourse = getCourseById(nextCourseId);
    setActiveCourseId(nextCourse.id);
    setProfile(loadLearnerProfile(nextCourse.id));
    setStudyFilter('all');
    setNewlyUnlockedBadge(null);
  }, []);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      return next;
    });
  }, []);

  const notifyIfNewBadges = useCallback((prevBadges: string[], nextBadges: string[]) => {
    const prevSet = new Set(prevBadges);
    const unlocked = nextBadges.find((id) => !prevSet.has(id));
    if (unlocked) {
      soundEngine.playBadgeUnlock();
      setNewlyUnlockedBadge(unlocked);
    }
  }, []);

  const handleRecordAnswer = useCallback(
    (questionId: string, correct: boolean, xpDelta: number, streak: number) => {
      setProfile((prev) => {
        const next = recordQuestionOutcome(prev, questionId, correct, xpDelta, streak, activeCourse);
        notifyIfNewBadges(prev.unlockedBadges, next.unlockedBadges);
        return next;
      });
    },
    [activeCourse, notifyIfNewBadges],
  );

  const handleToggleBookmark = useCallback((questionId: string) => {
    setProfile((prev) => toggleBookmark(prev, questionId));
  }, []);

  const handleRecordSeenTimed = useCallback(
    (ids: string[]) => {
      setProfile((prev) => recordSeenIds(prev, 'timed', ids, activeCourse.questions.length));
    },
    [activeCourse.questions.length],
  );

  const handleRecordSeenExam = useCallback(
    (ids: string[]) => {
      setProfile((prev) => recordSeenIds(prev, 'exam', ids, activeCourse.questions.length));
    },
    [activeCourse.questions.length],
  );

  const handleCompleteTimedRound = useCallback(
    (roundXp: number) => {
      setProfile((prev) => {
        const updated: LearnerProfile = {
          ...prev,
          timedRoundsCompleted: prev.timedRoundsCompleted + 1,
          bestTimedScore: Math.max(prev.bestTimedScore, roundXp),
        };
        const badges = evaluateUnlockedBadges(updated, activeCourse);
        notifyIfNewBadges(prev.unlockedBadges, badges);
        return { ...updated, unlockedBadges: badges };
      });
    },
    [activeCourse, notifyIfNewBadges],
  );

  const handleFinishExam = useCallback(
    (
      questions: CourseQuestion[],
      answers: Record<string, number>,
      durationSec: number,
    ): ExamDiagnosticReport => {
      let computedReport!: ExamDiagnosticReport;
      setProfile((prev) => {
        const result = applyExamResultToProfile(prev, questions, answers, durationSec, activeCourse);
        computedReport = result.report;
        notifyIfNewBadges(prev.unlockedBadges, result.profile.unlockedBadges);
        return result.profile;
      });
      return (
        computedReport ??
        applyExamResultToProfile(profile, questions, answers, durationSec, activeCourse).report
      );
    },
    [activeCourse, notifyIfNewBadges, profile],
  );

  const handleStartMode = useCallback((mode: GameMode, lectureId?: LectureId) => {
    if (mode === 'study') {
      setStudyFilter(lectureId ?? 'all');
    }
    setActiveMode(mode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleResetProfile = useCallback(() => {
    const fresh = createInitialProfile();
    setProfile(fresh);
    setNewlyUnlockedBadge(null);
  }, []);

  const unlockedDef = newlyUnlockedBadge
    ? ACHIEVEMENTS.find((a) => a.id === newlyUnlockedBadge)
    : null;
  const localizedUnlockedBadge = unlockedDef
    ? (t.achievements[unlockedDef.id as keyof typeof t.achievements] ?? unlockedDef)
    : null;

  return (
    <div className="flex min-h-screen flex-col">
      <TopBar
        activeMode={activeMode}
        onNavigate={(mode) => handleStartMode(mode)}
        xp={profile.xp}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        lang={lang}
        onSetLang={handleSetLang}
      />

      {/* Achievement Unlock Notification Banner */}
      {localizedUnlockedBadge && (
        <div
          role="status"
          aria-live="polite"
          className="mx-auto mt-4 flex w-full max-w-2xl items-center justify-between gap-3 rounded-2xl border border-white/70 bg-[#142D8C] px-4 py-3 text-white shadow-lg"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#00A884] text-white">
              <Award className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#6CEAD6]">{t.newBadgeToast}</p>
              <p className="text-sm font-extrabold">
                {localizedUnlockedBadge.title} — {localizedUnlockedBadge.description}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setNewlyUnlockedBadge(null)}
            aria-label={t.closeBadgeAria}
            className="rounded-lg p-1.5 text-white/80 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <main className="flex-1">
        {activeMode === 'home' && (
          <HomeHub
            course={activeCourse}
            courses={COURSE_CATALOG}
            onSelectCourse={handleSelectCourse}
            profile={profile}
            onStartMode={handleStartMode}
            onResetProfile={handleResetProfile}
            lang={lang}
          />
        )}

        {activeMode === 'study' && (
          <DeepStudyView
            course={activeCourse}
            profile={profile}
            initialFilter={studyFilter}
            onRecordAnswer={handleRecordAnswer}
            onToggleBookmark={handleToggleBookmark}
            onExitHome={() => handleStartMode('home')}
            onStartExam={() => handleStartMode('exam')}
            lang={lang}
          />
        )}

        {activeMode === 'timed' && (
          <TimedReviewView
            course={activeCourse}
            seenIds={profile.seenTimedIds}
            autoStart={initialQuery.autostartMode === 'timed'}
            seed={initialQuery.seed}
            onRecordAnswer={handleRecordAnswer}
            onRecordSeenIds={handleRecordSeenTimed}
            onCompleteRound={handleCompleteTimedRound}
            onExitHome={() => handleStartMode('home')}
            onSwitchToWeakStudy={() => {
              setStudyFilter('weak');
              setActiveMode('study');
            }}
            lang={lang}
          />
        )}

        {activeMode === 'exam' && (
          <ProactiveExamView
            course={activeCourse}
            seenIds={profile.seenExamIds}
            autoStart={initialQuery.autostartMode === 'exam'}
            seed={initialQuery.seed}
            onRecordSeenIds={handleRecordSeenExam}
            onFinishExam={handleFinishExam}
            onStudyLecture={(lectureId) => handleStartMode('study', lectureId)}
            onExitHome={() => handleStartMode('home')}
            lang={lang}
          />
        )}
      </main>

      <footer className="mt-10 border-t border-white/25 bg-[#0F2942]/20 py-5 backdrop-blur-xs">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 text-xs font-medium text-white/95 sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="artdom-logo-badge rounded-lg bg-white/95 px-2.5 py-1">
              <img
                src="/assets/aistudio/artdom_logo_f7e2ef1d.png"
                alt="ARTDOM"
                className="h-4 w-auto object-contain"
              />
            </span>
            <span>
              {localizedCourse.institution} - {localizedCourse.title} - {localizedCourse.instructor}
            </span>
          </div>
          <span className="font-bold">{t.footerTeam}</span>
        </div>
      </footer>
    </div>
  );
}
