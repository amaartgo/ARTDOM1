import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Award, Eye, X } from 'lucide-react';
import {
  HONORED_PROFESSORS,
  type CertificateRecipientSelection,
} from './data/appreciation';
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
import { formatVisitCount, INITIAL_VISIT_BASE, registerPlatformVisit, sendOnlineHeartbeat, VISIT_LOCAL_COUNT_KEY, OLD_VISIT_LOCAL_COUNT_KEY } from './utils/visits';
import { TopBar, type ThemeMode } from './components/TopBar';
import { HomeHub } from './components/HomeHub';
import { DeepStudyView, type StudyFilter } from './components/DeepStudyView';
import { TimedReviewView } from './components/TimedReviewView';
import { ProactiveExamView } from './components/ProactiveExamView';
import { BrainGamesView } from './components/BrainGamesView';
import { AppreciationCertificateView } from './components/AppreciationCertificateView';
import { KnowledgeBankView } from './components/KnowledgeBankView';
import { SchedulesView } from './components/SchedulesView';
import { SAAssistant } from './components/SAAssistant';
import { SAMotionIntro } from './components/SAMotionIntro';
import { WaitingRoom } from './components/WaitingRoom';
import { DrawingTablet } from './components/DrawingTablet';
import { getNextUnshownTip } from './data/saTipsData';
import { isKnowledgeSubjectId } from './data/knowledgeBank/registry';
import type { KnowledgeSubjectId } from './data/knowledgeBank/types';
import type { ScheduleTabId } from './data/schedules/schedulesData';

const THEME_STORAGE_KEY = 'artdom_theme_mode_v1';
const COURSE_STORAGE_KEY = 'artdom_active_course_v1';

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

function loadInitialCourseId(queryCourseId?: string): string {
  if (queryCourseId) {
    return getCourseById(queryCourseId).id;
  }
  if (typeof window !== 'undefined') {
    try {
      const saved = window.localStorage.getItem(COURSE_STORAGE_KEY);
      if (saved) return getCourseById(saved).id;
    } catch {
      // Ignore storage restriction
    }
  }
  return COURSE_CATALOG[0].id;
}

function parseUrlParams(): {
  autostartMode: GameMode | null;
  seed?: number;
  courseId?: string;
  recipient?: CertificateRecipientSelection;
  knowledgeSubject?: KnowledgeSubjectId;
  scheduleTab?: ScheduleTabId;
} {
  if (typeof window === 'undefined') return { autostartMode: null };
  const params = new URLSearchParams(window.location.search);
  const auto = params.get('autostart');
  const seedRaw = params.get('seed');
  const courseId = params.get('course') ?? undefined;
  const recipientRaw = params.get('recipient');
  const subjectRaw = params.get('subject');
  const tabRaw = params.get('tab');
  const scheduleTab: ScheduleTabId | undefined =
    tabRaw === 'exams' || tabRaw === 'lectures' ? tabRaw : undefined;
  const knowledgeSubject = isKnowledgeSubjectId(subjectRaw) ? subjectRaw : undefined;
  const matchedRecipient = recipientRaw
    ? HONORED_PROFESSORS.find((p) => p.id === recipientRaw)?.id
    : undefined;
  const recipient: CertificateRecipientSelection | undefined =
    matchedRecipient ?? (recipientRaw === 'all' ? 'all' : undefined);
  const seed = seedRaw && !Number.isNaN(Number(seedRaw)) ? Number(seedRaw) : undefined;

  if (auto === 'study' || auto === '1') return { autostartMode: 'study', seed, courseId };
  if (auto === 'timed' || auto === 'blitz') return { autostartMode: 'timed', seed, courseId };
  if (auto === 'exam') return { autostartMode: 'exam', seed, courseId };
  if (auto === 'games') return { autostartMode: 'games', seed, courseId };
  if (auto === 'knowledge') return { autostartMode: 'knowledge', seed, courseId, knowledgeSubject };
  if (auto === 'schedules') return { autostartMode: 'schedules', seed, courseId, scheduleTab };
  if (auto === 'certificate') return { autostartMode: 'certificate', seed, courseId, recipient };
  return { autostartMode: null, seed, courseId, recipient, knowledgeSubject, scheduleTab };
}

export default function App() {
  const initialQuery = parseUrlParams();
  const [activeCourseId, setActiveCourseId] = useState<string>(() =>
    loadInitialCourseId(initialQuery.courseId),
  );
  const activeCourse = getCourseById(activeCourseId);

  const [activeMode, setActiveMode] = useState<GameMode>(initialQuery.autostartMode ?? 'home');
  const [studyFilter, setStudyFilter] = useState<StudyFilter>('all');
  const [certificateSelection, setCertificateSelection] = useState<CertificateRecipientSelection>(
    initialQuery.recipient ?? 'all',
  );
  const [knowledgeSubject, setKnowledgeSubject] = useState<KnowledgeSubjectId>(
    initialQuery.knowledgeSubject ?? 'ohs',
  );
  const [profile, setProfile] = useState<LearnerProfile>(() => loadLearnerProfile(activeCourse.id));
  const [newlyUnlockedBadge, setNewlyUnlockedBadge] = useState<string | null>(null);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => soundEngine.isEnabled());
  const [theme, setTheme] = useState<ThemeMode>(() => loadInitialTheme());
  const [lang, setLang] = useState<Language>(() => loadInitialLanguage());
  const [visitCount, setVisitCount] = useState<number | null>(null);
  const [onlineCount, setOnlineCount] = useState<number | null>(null);
  const [showWaitingRoom, setShowWaitingRoom] = useState<boolean>(false);
  const [showDrawingTablet, setShowDrawingTablet] = useState<boolean>(false);
  const [enabledBeforeSessions, setEnabledBeforeSessions] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    try {
      const saved = window.localStorage.getItem('artdom_waiting_room_enabled_v1');
      return saved !== null ? saved === 'true' : true;
    } catch {
      return true;
    }
  });
  const [pendingMode, setPendingMode] = useState<{ mode: GameMode; lectureId?: LectureId } | null>(null);
  const [saTip, setSaTip] = useState<string | null>(null);
  const tipTimeoutRef = useRef<number | null>(null);

  const triggerSaTip = useCallback((tipText: string) => {
    if (tipTimeoutRef.current) {
      window.clearTimeout(tipTimeoutRef.current);
    }
    setSaTip(tipText);
    tipTimeoutRef.current = window.setTimeout(() => {
      setSaTip(null);
    }, 3500);
  }, []);

  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest('button, a, [role="button"], [role="tab"], [data-course-id], .game-card, .course-card');
      if (!interactive && target.tagName !== 'BUTTON' && target.tagName !== 'A') return;

      const text = (interactive?.textContent || target.textContent || '').toLowerCase();
      const aria = (interactive?.getAttribute('aria-label') || '').toLowerCase();
      const testId = (interactive?.getAttribute('data-testid') || '').toLowerCase();
      const isEn = lang === 'en';

      const categoryKey = activeMode === 'games' || text.includes('لعبة') || text.includes('استراحة') || testId.includes('game')
        ? 'games'
        : showWaitingRoom || text.includes('غرفة') || text.includes('انتظار') || testId.includes('waiting')
        ? 'waiting'
        : text.includes('ظل') || text.includes('shadow') || testId.includes('shadow')
        ? 'shadow'
        : text.includes('مرآة') || text.includes('تسجيلات') || text.includes('صوت') || testId.includes('mirror') || testId.includes('voice')
        ? 'waiting'
        : text.includes('بنك') || text.includes('معلومات') || text.includes('صدارة') || text.includes('شرف') || testId.includes('knowledge') || testId.includes('leaderboard')
        ? 'general'
        : text.includes('مقرر') || text.includes('محاضرة') || interactive?.hasAttribute('data-course-id') || testId.includes('course')
        ? 'study'
        : 'general';

      const randomTip = getNextUnshownTip(categoryKey, lang);
      triggerSaTip(randomTip);
    };

    document.addEventListener('click', handleDocumentClick, { passive: true });
    return () => {
      document.removeEventListener('click', handleDocumentClick);
      if (tipTimeoutRef.current) window.clearTimeout(tipTimeoutRef.current);
    };
  }, [activeMode, showWaitingRoom, lang, triggerSaTip]);

  const handleToggleEnabledBeforeSessions = useCallback(() => {
    soundEngine.playClick();
    setEnabledBeforeSessions((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem('artdom_waiting_room_enabled_v1', String(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const handleCompleteWaitingRoom = useCallback(() => {
    setShowWaitingRoom(false);
    if (pendingMode) {
      const { mode, lectureId } = pendingMode;
      setPendingMode(null);
      if (mode === 'study') {
        setStudyFilter(lectureId ?? 'all');
      }
      if (mode === 'certificate') {
        setCertificateSelection('all');
      }
      setActiveMode(mode);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pendingMode]);

  const handleCloseWaitingRoom = useCallback(() => {
    setShowWaitingRoom(false);
    if (pendingMode) {
      const { mode, lectureId } = pendingMode;
      setPendingMode(null);
      if (mode === 'study') {
        setStudyFilter(lectureId ?? 'all');
      }
      if (mode === 'certificate') {
        setCertificateSelection('all');
      }
      setActiveMode(mode);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pendingMode]);

  const t = UI_COPY[lang];

  const visitRegisteredRef = useRef(false);

  useEffect(() => {
    if (visitRegisteredRef.current) return;
    visitRegisteredRef.current = true;

    let cancelled = false;
    void registerPlatformVisit().then((count) => {
      if (!cancelled) {
        setVisitCount(count);
      }
    });

    const handleStorage = (e: StorageEvent) => {
      if (e.key === VISIT_LOCAL_COUNT_KEY || e.key === OLD_VISIT_LOCAL_COUNT_KEY || e.key === 'artdom_visit_local_count_v4') {
        if (e.newValue) {
          const parsed = Number.parseInt(e.newValue, 10);
          if (Number.isFinite(parsed) && parsed >= INITIAL_VISIT_BASE) {
            setVisitCount(parsed);
          }
        }
      }
    };

    window.addEventListener('storage', handleStorage);

    return () => {
      cancelled = true;
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const pulse = () => {
      void sendOnlineHeartbeat().then((count) => {
        if (!cancelled) {
          setOnlineCount(count);
        }
      });
    };
    pulse();
    const interval = setInterval(pulse, 30000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    saveLearnerProfile(profile, activeCourse.id);
  }, [profile, activeCourse.id]);

  useEffect(() => {
    try {
      window.localStorage.setItem(COURSE_STORAGE_KEY, activeCourse.id);
    } catch {
      // Ignore storage restriction
    }
  }, [activeCourse.id]);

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
    if ((mode === 'study' || mode === 'timed' || mode === 'exam') && enabledBeforeSessions) {
      setPendingMode({ mode, lectureId });
      setShowWaitingRoom(true);
      return;
    }
    if (mode === 'study') {
      setStudyFilter(lectureId ?? 'all');
    }
    if (mode === 'certificate') {
      setCertificateSelection('all');
    }
    setActiveMode(mode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [enabledBeforeSessions]);

  const handleOpenCertificate = useCallback((selection: CertificateRecipientSelection = 'all') => {
    setCertificateSelection(selection);
    setActiveMode('certificate');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenKnowledgeBank = useCallback((subjectId: KnowledgeSubjectId = 'ohs') => {
    setKnowledgeSubject(subjectId);
    setActiveMode('knowledge');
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
    <div className="flex min-h-screen w-full max-w-[100vw] flex-col overflow-x-hidden">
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
          className="no-print mx-auto mt-4 flex w-[calc(100%-1.5rem)] max-w-2xl items-center justify-between gap-3 rounded-2xl border border-white/70 bg-[#142D8C] px-4 py-3 text-white shadow-lg"
        >
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#00A884] text-white">
              <Award className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#6CEAD6]">{t.newBadgeToast}</p>
              <p className="text-sm font-extrabold break-words">
                {localizedUnlockedBadge.title} — {localizedUnlockedBadge.description}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setNewlyUnlockedBadge(null)}
            aria-label={t.closeBadgeAria}
            className="shrink-0 rounded-lg p-1.5 text-white/80 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <main className="w-full min-w-0 max-w-full flex-1">
        {activeMode === 'home' && (
          <HomeHub
            course={activeCourse}
            courses={COURSE_CATALOG}
            onSelectCourse={handleSelectCourse}
            profile={profile}
            onStartMode={handleStartMode}
            onOpenCertificate={handleOpenCertificate}
            onOpenKnowledgeBank={handleOpenKnowledgeBank}
            onOpenWaitingRoom={() => {
              soundEngine.playClick();
              setShowWaitingRoom(true);
            }}
            onOpenDrawingTablet={() => setShowDrawingTablet(true)}
            onResetProfile={handleResetProfile}
            lang={lang}
            visitCount={visitCount}
            onlineCount={onlineCount}
            enabledBeforeSessions={enabledBeforeSessions}
            onToggleEnabledBeforeSessions={handleToggleEnabledBeforeSessions}
          />
        )}

        {activeMode === 'study' && (
          <DeepStudyView
            key={activeCourse.id}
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
            key={activeCourse.id}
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
            key={activeCourse.id}
            course={activeCourse}
            seenIds={profile.seenExamIds}
            examHistory={profile.examHistory}
            autoStart={initialQuery.autostartMode === 'exam'}
            seed={initialQuery.seed}
            onRecordSeenIds={handleRecordSeenExam}
            onFinishExam={handleFinishExam}
            onStudyLecture={(lectureId) => handleStartMode('study', lectureId)}
            onExitHome={() => handleStartMode('home')}
            lang={lang}
          />
        )}

        {activeMode === 'games' && (
          <BrainGamesView
            lang={lang}
            onExitHome={() => handleStartMode('home')}
            onBackToStudy={() => handleStartMode('study')}
          />
        )}

        {activeMode === 'knowledge' && (
          <KnowledgeBankView
            lang={lang}
            initialSubject={knowledgeSubject}
            onExitHome={() => handleStartMode('home')}
          />
        )}

        {activeMode === 'schedules' && (
          <SchedulesView
            lang={lang}
            initialTab={initialQuery.scheduleTab ?? 'lectures'}
            onExitHome={() => handleStartMode('home')}
          />
        )}

        {activeMode === 'certificate' && (
          <AppreciationCertificateView
            lang={lang}
            initialSelection={certificateSelection}
            onExitHome={() => handleStartMode('home')}
          />
        )}
      </main>

      <footer className="mt-10 w-full min-w-0 border-t border-white/25 bg-[#0F2942]/20 py-5 backdrop-blur-xs">
        <div className="mx-auto flex w-full min-w-0 max-w-6xl flex-wrap items-center justify-between gap-4 px-3 text-xs font-medium text-white/95 sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="artdom-logo-badge rounded-lg bg-white/95 px-2.5 py-1">
              <img
                src="/assets/aistudio/artdom_logo_f7e2ef1d.png"
                alt="ARTDOM"
                className="h-4 w-auto object-contain"
              />
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            {visitCount !== null && (
              <div className="flex flex-wrap items-center gap-2">
                <span
                  aria-label={`${t.visitsAria}: ${formatVisitCount(visitCount)}`}
                  title={`${t.visitsLabel}: ${formatVisitCount(visitCount)}`}
                  data-testid="footer-visits-counter"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/12 px-2.5 py-1 text-xs font-bold text-white"
                >
                  <Eye className="h-3.5 w-3.5 text-[#6CEAD6]" aria-hidden="true" />
                  <span>{t.visitsLabel}:</span>
                  <span className="font-mono font-extrabold tabular-nums" dir="ltr">
                    {formatVisitCount(visitCount)}
                  </span>
                </span>
                {onlineCount !== null && (
                  <span
                    aria-label={`${t.onlineNowAria}: ${onlineCount}`}
                    title={`${t.onlineNowLabel}: ${onlineCount}`}
                    data-testid="footer-online-counter"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/40 bg-white/12 px-2.5 py-1 text-xs font-bold text-white"
                  >
                    <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"></span>
                    </span>
                    <span>{t.onlineNowLabel}:</span>
                    <span className="font-mono font-extrabold text-emerald-300 tabular-nums" dir="ltr">
                      {onlineCount}
                    </span>
                  </span>
                )}
              </div>
            )}
            <a
              href="https://chat.whatsapp.com/BQSGwMmyi5AIWBIVYY0j8S"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.whatsappGroupAria}
              title={t.whatsappGroupTitle}
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-3 py-1.5 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#1EBE5D] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
            >
              <svg
                viewBox="0 0 32 32"
                fill="currentColor"
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              >
                <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 29l6.78-1.78a12.74 12.74 0 0 0 6.12 1.56h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.64-3.75-9.05A12.72 12.72 0 0 0 16.004 3.2Zm0 23.42h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-4.02 1.05 1.07-3.92-.25-.4a10.56 10.56 0 0 1-1.62-5.64c0-5.85 4.76-10.61 10.62-10.61 2.83 0 5.5 1.1 7.5 3.11a10.55 10.55 0 0 1 3.11 7.5c0 5.85-4.76 10.62-10.6 10.62Zm5.82-7.95c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.34-.49-2.56-1.58-.95-.84-1.59-1.88-1.77-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.66s1.14 3.08 1.3 3.29c.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.89-.77 2.15-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37Z" />
              </svg>
              <span>{t.whatsappCommunityBtn}</span>
            </a>
            <span className="font-bold">{t.footerTeam}</span>
          </div>
        </div>
      </footer>

      {/* Floating SA Smart Educational Assistant & Contextual Tooltip */}
      <SAAssistant lang={lang} contextualTip={saTip} activeMode={activeMode} showWaitingRoom={showWaitingRoom} />

      {showWaitingRoom && (
        <WaitingRoom
          lang={lang}
          onComplete={handleCompleteWaitingRoom}
          onClose={handleCloseWaitingRoom}
          enabledBeforeSessions={enabledBeforeSessions}
          onToggleEnabled={handleToggleEnabledBeforeSessions}
          activeCourseId={activeCourseId}
        />
      )}

      {showDrawingTablet && (
        <DrawingTablet
          lang={lang}
          onClose={() => setShowDrawingTablet(false)}
        />
      )}


      <SAMotionIntro lang={lang} />
    </div>
  );
}
