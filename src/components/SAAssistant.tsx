import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, GripHorizontal, Loader2, RotateCcw, Send, Sparkles, X } from 'lucide-react';
import type { Language } from '../i18n/translations';
import {
  normalizeScreenContext,
  type SAAssistantResponse,
  type SAMessage,
} from '../utils/saAssistant';
import { generateLocalSAReply } from '../utils/saLocalEngine';
import { soundEngine } from '../utils/sound';
import {
  clampWidgetPosition,
  computeChatPopoverPlacement,
  computeCursorLookAngles,
  computeDefaultWidgetPosition,
  isDragExceeded,
  type CursorLookAngles,
  type WidgetPoint,
} from '../utils/saWidgetDrag';
import {
  SARobot3D,
  type SAInteractivePoseTrigger,
  type SAKnockSyncState,
  type SARobotMood,
} from './SARobot3D';
import type { SAExtendedPoseId } from '../utils/saRobotAnimation';

interface SAAssistantProps {
  lang: Language;
  contextualTip?: string | null;
  activeMode?: string;
  showWaitingRoom?: boolean;
  showShadowMasters?: boolean;
  showLectureMirror?: boolean;
  showLectureVoice?: boolean;
}

import { getNextUnshownTip } from '../data/saTipsData';

function getTipForSection(sectionKey: string, lang: Language): string {
  switch (sectionKey) {
    case 'waiting-room':
      return getNextUnshownTip('waiting', lang);
    case 'shadow-masters':
    case 'shadow':
      return getNextUnshownTip('shadow', lang);
    case 'games':
      return getNextUnshownTip('games', lang);
    case 'knowledge':
    case 'schedules':
    case 'lecture-voice':
    case 'lecture-mirror':
    case 'certificate':
      return getNextUnshownTip('waiting', lang);
    case 'study':
    case 'home':
    default:
      return getNextUnshownTip('study', lang);
  }
}

type SAMode = 'local' | 'ai';

const WELCOME_MESSAGE: Record<Language, string> = {
  ar: 'أهلاً بك في ARTDOM! أنا SA، كيف أساعدك في فهم هذا السؤال؟',
  en: 'Welcome to ARTDOM! I am SA — how can I help you understand this question?',
};

const QUICK_PROMPTS: Record<Language, readonly { label: string; prompt: string }[]> = {
  ar: [
    { label: 'أعطني تلميحاً', prompt: 'أعطني تلميحاً يساعدني أفهم هذا السؤال بنفسي' },
    { label: 'بسّط بمثال', prompt: 'بسّط لي الفكرة بمثال عملي قصير' },
    { label: 'أعطني الإجابة', prompt: 'أعطني الإجابة مع شرح مختصر للسبب' },
  ],
  en: [
    { label: 'Give me a hint', prompt: 'Give me a short hint to figure out this question myself' },
    { label: 'Practical example', prompt: 'Explain this idea simply with a practical example' },
    { label: 'Show answer', prompt: 'أعطني الإجابة — please give me the answer with a brief explanation' },
  ],
};

function renderFormattedMessageText(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  if (parts.length === 1) return text;
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-extrabold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function getCurrentScreenContext(): string {
  if (typeof document === 'undefined') return '';
  const mainContent = document.querySelector('main') || document.body;
  return normalizeScreenContext(mainContent?.innerText || '');
}

const SA_AVATAR_SRC = '/assets/sa-mascot.png';
const WIDGET_STORAGE_KEY = 'artdom_sa_widget_pos_v1';
const SA_KNOCK_SESSION_KEY = 'artdom_sa_knock_count';
const SA_KNOCK_MAX_PER_SESSION = 2;
const WIDGET_SIZE = { width: 122, height: 138 };
const ROBOT_CANVAS_SIZE = 110;
const DEFAULT_PANEL_HEIGHT = 445;

function readSessionKnockCount(): number {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = window.sessionStorage.getItem(SA_KNOCK_SESSION_KEY);
    if (raw === null) {
      window.sessionStorage.setItem(SA_KNOCK_SESSION_KEY, '0');
      return 0;
    }
    const parsed = Number.parseInt(raw, 10);
    if (!Number.isFinite(parsed) || parsed < 0) {
      window.sessionStorage.setItem(SA_KNOCK_SESSION_KEY, '0');
      return 0;
    }
    return parsed;
  } catch {
    return 0;
  }
}

function writeSessionKnockCount(count: number): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(SA_KNOCK_SESSION_KEY, String(count));
  } catch {
    // Ignore storage quota/access errors
  }
}

const MOOD_BUBBLES: Record<Exclude<SARobotMood, 'idle'>, Record<Language, readonly string[]>> = {
  curious: {
    ar: [
      'سؤال جديد! تحب تلميح؟',
      'ركّز بالمفتاح.. أنا هنا لو تحتاجني!',
      'تقدر تحلّه! اضغطني للتلميح',
    ],
    en: [
      'New question! Want a hint?',
      'Spot the key clue — tap me anytime!',
      'You got this! Need a hint?',
    ],
  },
  celebrate: {
    ar: [
      'يا بطل! إجابة صحيحة!',
      'ممتاز! ذكاء رهيب!',
      'برافو عليك! واصل الإبداع!',
    ],
    en: [
      'Awesome! Spot on!',
      'Brilliant answer!',
      'Nailed it! Keep going!',
    ],
  },
  streak: {
    ar: [
      'سلسلة نارية! ما أحد يوقفك!',
      'متألّق! استمر بهالحماس!',
    ],
    en: [
      'Unstoppable streak!',
      'On fire! Keep rolling!',
    ],
  },
  encourage: {
    ar: [
      'لا بأس! اضغطني أشرحه لك ببساطة',
      'قريب جداً! خلّنا نفهمها سوا',
      'ولا يهمك! اضغطني للتلميح',
    ],
    en: [
      'No worries! Tap me for a simple hint',
      'So close! Let’s unpack it together',
      'Keep going! Tap me to review',
    ],
  },
  oops: {
    ar: ['انتهى الوقت! خلّنا نراجعها سوا'],
    en: ['Time’s up! Let’s review it together'],
  },
  victory: {
    ar: ['إنجاز رائع! فخور فيك يا بطل!'],
    en: ['Amazing achievement! So proud!'],
  },
};

function pickMoodLine(mood: Exclude<SARobotMood, 'idle'>, lang: Language, seed: number): string {
  const list = MOOD_BUBBLES[mood][lang];
  return list[Math.abs(seed) % list.length];
}

function getViewportSize() {
  if (typeof window === 'undefined') {
    return { width: 1280, height: 800 };
  }
  return { width: window.innerWidth, height: window.innerHeight };
}

function loadInitialWidgetPosition(isRtl: boolean): WidgetPoint {
  const viewport = getViewportSize();
  if (typeof window !== 'undefined') {
    try {
      const saved = window.localStorage.getItem(WIDGET_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<WidgetPoint>;
        if (typeof parsed.x === 'number' && typeof parsed.y === 'number') {
          return clampWidgetPosition({ x: parsed.x, y: parsed.y }, WIDGET_SIZE, viewport);
        }
      }
    } catch {
      // Fall back to default corner position
    }
  }
  return computeDefaultWidgetPosition(viewport, WIDGET_SIZE, isRtl, 16);
}

export function SAAssistant({
  lang,
  contextualTip,
  activeMode,
  showWaitingRoom,
  showShadowMasters,
  showLectureMirror,
  showLectureVoice,
}: SAAssistantProps) {
  const isEn = lang === 'en';
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<SAMode>('local');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [mood, setMood] = useState<SARobotMood>('idle');
  const [moodBubble, setMoodBubble] = useState<string | null>(null);
  const [contextualTipText, setContextualTipText] = useState<string | null>(null);

  const getSectionKey = useCallback(() => {
    if (showWaitingRoom) return 'waiting-room';
    if (showShadowMasters) return 'shadow-masters';
    if (showLectureMirror) return 'lecture-mirror';
    if (showLectureVoice) return 'lecture-voice';
    return activeMode ?? 'home';
  }, [showWaitingRoom, showShadowMasters, showLectureMirror, showLectureVoice, activeMode]);

  const sectionKey = getSectionKey();

  useEffect(() => {
    if (contextualTip) {
      setContextualTipText(contextualTip);
      const timer = window.setTimeout(() => {
        setContextualTipText(null);
      }, 3500);
      return () => window.clearTimeout(timer);
    } else {
      setContextualTipText(null);
    }
  }, [contextualTip]);
  const [burstKey, setBurstKey] = useState(0);
  const [celebrateTrigger, setCelebrateTrigger] = useState(0);
  const [encourageTrigger, setEncourageTrigger] = useState(0);
  const [knockTrigger, setKnockTrigger] = useState(0);
  const [interactiveTrigger, setInteractiveTrigger] = useState<SAInteractivePoseTrigger | null>(null);
  const [isKnocking, setIsKnocking] = useState(false);
  const [sessionKnockCount, setSessionKnockCount] = useState<number>(() =>
    readSessionKnockCount(),
  );
  const sessionKnockCountRef = useRef(sessionKnockCount);
  sessionKnockCountRef.current = sessionKnockCount;
  const [rippleWaves, setRippleWaves] = useState<{ id: number; x: number; y: number }[]>([]);
  const [viewport, setViewport] = useState(getViewportSize);
  const [widgetPos, setWidgetPos] = useState<WidgetPoint>(() => loadInitialWidgetPosition(!isEn));
  const [isDragging, setIsDragging] = useState(false);
  const [dragTilt, setDragTilt] = useState({ x: 0, y: 0 });
  const [lookAngles, setLookAngles] = useState<CursorLookAngles>({
    headYaw: 0,
    headPitch: 0,
    bodyYaw: 0,
  });
  const [messages, setMessages] = useState<SAMessage[]>(() => [
    { role: 'sa', text: WELCOME_MESSAGE[lang] },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const speakTimerRef = useRef<number | null>(null);
  const moodTimerRef = useRef<number | null>(null);
  const reactionSeqRef = useRef(0);
  const lastQuestionTextRef = useRef('');
  const langRef = useRef(lang);
  langRef.current = lang;
  const sectionKeyRef = useRef(sectionKey);
  sectionKeyRef.current = sectionKey;
  const isKnockingRef = useRef(isKnocking);
  isKnockingRef.current = isKnocking;
  const isOpenRef = useRef(isOpen);
  isOpenRef.current = isOpen;
  const isDraggingRef = useRef(isDragging);
  isDraggingRef.current = isDragging;
  const moodRef = useRef(mood);
  moodRef.current = mood;
  const interactiveSeqRef = useRef(0);
  const lastScrollTriggerMsRef = useRef(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const knockIntervalRef = useRef<number | null>(null);
  const knockTimeoutsRef = useRef<number[]>([]);
  const rippleTimeoutsRef = useRef<number[]>([]);
  const knockRafRef = useRef<number | null>(null);
  const knockAckCountRef = useRef(0);
  const knockAckPendingRef = useRef(false);
  const stopKnockModeRef = useRef<(() => void) | null>(null);
  const knockSyncRef = useRef<SAKnockSyncState>({
    cycleStartPerfMs: 0,
    getHandTipScreenPos: null,
  });

  const widgetPosRef = useRef(widgetPos);
  widgetPosRef.current = widgetPos;
  const hasCustomPosRef = useRef<boolean>(false);
  const initializedCustomFlagRef = useRef(false);
  if (!initializedCustomFlagRef.current) {
    initializedCustomFlagRef.current = true;
    try {
      hasCustomPosRef.current = Boolean(
        typeof window !== 'undefined' && window.localStorage.getItem(WIDGET_STORAGE_KEY),
      );
    } catch {
      hasCustomPosRef.current = false;
    }
  }

  const dragSessionRef = useRef<{
    pointerId: number;
    startPointer: WidgetPoint;
    startWidget: WidgetPoint;
    lastPointer: WidgetPoint;
    moved: boolean;
  } | null>(null);
  const suppressNextClickRef = useRef(false);

  const triggerSpeakingPulse = useCallback((durationMs = 2400) => {
    setSpeaking(true);
    if (speakTimerRef.current) {
      window.clearTimeout(speakTimerRef.current);
    }
    speakTimerRef.current = window.setTimeout(() => {
      setSpeaking(false);
    }, durationMs);
  }, []);

  const triggerCharacterMood = useCallback(
    (
      nextMood: Exclude<SARobotMood, 'idle'>,
      durationMs = 3400,
      customBubble?: string,
    ) => {
      if (isKnockingRef.current) {
        stopKnockModeRef.current?.();
      }
      reactionSeqRef.current += 1;
      const seq = reactionSeqRef.current;
      setMood('idle');
      if (moodTimerRef.current) {
        window.clearTimeout(moodTimerRef.current);
      }
      window.requestAnimationFrame(() => {
        setMood(nextMood);
        setMoodBubble(customBubble ?? pickMoodLine(nextMood, langRef.current, seq));
        if (nextMood === 'celebrate' || nextMood === 'streak' || nextMood === 'victory') {
          setBurstKey(seq);
          setCelebrateTrigger((n) => n + 1);
        } else if (nextMood === 'encourage' || nextMood === 'oops') {
          setEncourageTrigger((n) => n + 1);
        }
        moodTimerRef.current = window.setTimeout(() => {
          setMood('idle');
          setMoodBubble(null);
        }, durationMs);
      });
    },
    [],
  );

  // Keep draggable widget safely inside viewport on resize
  useEffect(() => {
    const onResize = () => {
      const nextViewport = getViewportSize();
      setViewport(nextViewport);
      setWidgetPos((prev) =>
        hasCustomPosRef.current
          ? clampWidgetPosition(prev, WIDGET_SIZE, nextViewport)
          : computeDefaultWidgetPosition(nextViewport, WIDGET_SIZE, langRef.current !== 'en', 16),
      );
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Subtle interactive cursor tracking so the 3D robot looks toward the user's pointer
  useEffect(() => {
    let rafId = 0;
    let pendingPointer: WidgetPoint | null = null;

    const onPointerMove = (e: PointerEvent) => {
      if (dragSessionRef.current) return;
      pendingPointer = { x: e.clientX, y: e.clientY };
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          if (!pendingPointer) return;
          const pos = widgetPosRef.current;
          const center = {
            x: pos.x + WIDGET_SIZE.width / 2,
            y: pos.y + WIDGET_SIZE.height / 2,
          };
          setLookAngles(computeCursorLookAngles(pendingPointer, center));
        });
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const triggerInteractivePose = useCallback(
    (poseId: SAExtendedPoseId, durationSec?: number) => {
      if (isKnockingRef.current) {
        stopKnockModeRef.current?.();
      }
      interactiveSeqRef.current += 1;
      setInteractiveTrigger({
        poseId,
        seq: interactiveSeqRef.current,
        durationSec,
      });
    },
    [],
  );

  // Subtle fast-scroll attentive turn (#159) during calm idle
  useEffect(() => {
    let lastScrollY = typeof window !== 'undefined' ? window.scrollY : 0;
    let lastSampleMs = performance.now();

    const onFastScroll = () => {
      const now = performance.now();
      const curY = window.scrollY;
      const dy = Math.abs(curY - lastScrollY);
      const dtMs = Math.max(16, now - lastSampleMs);
      lastScrollY = curY;
      lastSampleMs = now;

      if (
        isOpenRef.current ||
        isKnockingRef.current ||
        isDraggingRef.current ||
        moodRef.current !== 'idle'
      ) {
        return;
      }

      const velocityPxPerSec = (dy / dtMs) * 1000;
      if ((dy >= 110 || velocityPxPerSec >= 1350) && now - lastScrollTriggerMsRef.current >= 4500) {
        lastScrollTriggerMsRef.current = now;
        triggerInteractivePose('pixar_159_fast_scroll_quick_turn', 2.2);
      }
    };

    window.addEventListener('scroll', onFastScroll, { passive: true });
    return () => window.removeEventListener('scroll', onFastScroll);
  }, [triggerInteractivePose]);

  // Listen to live quiz/game feedback events from soundEngine (works even when muted)
  useEffect(() => {
    const onReaction = (ev: Event) => {
      const detail = (ev as CustomEvent<{ mood?: Exclude<SARobotMood, 'idle'> }>).detail;
      if (!detail?.mood) return;
      const dur =
        detail.mood === 'encourage' || detail.mood === 'oops'
          ? 4400
          : detail.mood === 'celebrate' || detail.mood === 'streak' || detail.mood === 'victory'
            ? 3600
            : 3400;
      triggerCharacterMood(detail.mood, dur);
    };
    window.addEventListener('artdom:sa-reaction', onReaction);
    return () => {
      window.removeEventListener('artdom:sa-reaction', onReaction);
      if (speakTimerRef.current) window.clearTimeout(speakTimerRef.current);
      if (moodTimerRef.current) window.clearTimeout(moodTimerRef.current);
    };
  }, [triggerCharacterMood]);

  // Observe active quiz question changes in <main> so SA perks up curiously on each new question
  useEffect(() => {
    if (typeof MutationObserver === 'undefined') return;
    const mainEl = document.querySelector('main');
    if (!mainEl) return;

    let debounceId: number | null = null;
    const inspectQuestionHeading = () => {
      const heading = mainEl.querySelector('h2');
      const text = heading?.textContent?.trim() ?? '';
      const hasOptionsGroup = Boolean(
        mainEl.querySelector(
          '[role="group"][aria-label*="خيارات"], [role="group"][aria-label*="Answer"]',
        ),
      );
      if (hasOptionsGroup && text.length > 20 && text !== lastQuestionTextRef.current) {
        const isFirstSeen = lastQuestionTextRef.current === '';
        lastQuestionTextRef.current = text;
        if (!isFirstSeen) {
          triggerCharacterMood('curious', 3000);
        }
      }
    };

    inspectQuestionHeading();
    const observer = new MutationObserver(() => {
      if (debounceId) window.clearTimeout(debounceId);
      debounceId = window.setTimeout(inspectQuestionHeading, 180);
    });
    observer.observe(mainEl, { childList: true, subtree: true, characterData: true });

    return () => {
      observer.disconnect();
      if (debounceId) window.clearTimeout(debounceId);
    };
  }, [triggerCharacterMood]);

  // Unlocked Web Audio API Context (immediately resumes on any user click/gesture)
  const unlockAudioContext = useCallback((): AudioContext | null => {
    if (typeof window === 'undefined') return null;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current.state === 'suspended') {
        void audioCtxRef.current.resume().catch(() => {});
      }
      return audioCtxRef.current;
    } catch {
      return null;
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleGestureUnlock = () => {
      if (!audioCtxRef.current || audioCtxRef.current.state !== 'running') {
        unlockAudioContext();
      }
    };
    window.addEventListener('pointerdown', handleGestureUnlock, { passive: true, capture: true });
    window.addEventListener('click', handleGestureUnlock, { passive: true, capture: true });
    window.addEventListener('touchstart', handleGestureUnlock, { passive: true, capture: true });
    window.addEventListener('keydown', handleGestureUnlock, { passive: true, capture: true });
    return () => {
      window.removeEventListener('pointerdown', handleGestureUnlock, { capture: true });
      window.removeEventListener('click', handleGestureUnlock, { capture: true });
      window.removeEventListener('touchstart', handleGestureUnlock, { capture: true });
      window.removeEventListener('keydown', handleGestureUnlock, { capture: true });
    };
  }, [unlockAudioContext]);

  const playGlassKnockSound = useCallback(
    (tapIndex: number) => {
      if (!soundEngine.isEnabled()) return;
      const ctx = unlockAudioContext();
      if (!ctx) return;

      const triggerCrispGlassTap = (audioCtx: AudioContext) => {
        try {
          const now = audioCtx.currentTime;
          const tapBoost = tapIndex % 2 === 0 ? 1.08 : 1.0;

          // Layer 1: Crisp Contact Transient (12ms white noise burst through 3200Hz Bandpass)
          const transientDuration = 0.012;
          const bufferSize = Math.max(1, Math.floor(audioCtx.sampleRate * transientDuration));
          const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
          const channelData = noiseBuffer.getChannelData(0);
          for (let i = 0; i < bufferSize; i++) {
            channelData[i] = Math.random() * 2 - 1;
          }

          const noiseSource = audioCtx.createBufferSource();
          noiseSource.buffer = noiseBuffer;

          const bandpassFilter = audioCtx.createBiquadFilter();
          bandpassFilter.type = 'bandpass';
          bandpassFilter.frequency.setValueAtTime(3200, now);
          bandpassFilter.Q.setValueAtTime(2.0, now);

          const noiseGain = audioCtx.createGain();
          noiseGain.gain.setValueAtTime(0.0001, now);
          noiseGain.gain.exponentialRampToValueAtTime(0.55 * tapBoost, now + 0.0008);
          noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + transientDuration);

          noiseSource.connect(bandpassFilter);
          bandpassFilter.connect(noiseGain);
          noiseGain.connect(audioCtx.destination);

          // Layer 2: Glass Overtone Resonance (2450Hz & 4100Hz pure sines with 45ms exponential decay)
          const glassOscLow = audioCtx.createOscillator();
          const glassGainLow = audioCtx.createGain();
          glassOscLow.type = 'sine';
          glassOscLow.frequency.setValueAtTime(2450, now);
          glassGainLow.gain.setValueAtTime(0.0001, now);
          glassGainLow.gain.exponentialRampToValueAtTime(0.24 * tapBoost, now + 0.001);
          glassGainLow.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
          glassOscLow.connect(glassGainLow);
          glassGainLow.connect(audioCtx.destination);

          const glassOscHigh = audioCtx.createOscillator();
          const glassGainHigh = audioCtx.createGain();
          glassOscHigh.type = 'sine';
          glassOscHigh.frequency.setValueAtTime(4100, now);
          glassGainHigh.gain.setValueAtTime(0.0001, now);
          glassGainHigh.gain.exponentialRampToValueAtTime(0.14 * tapBoost, now + 0.001);
          glassGainHigh.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
          glassOscHigh.connect(glassGainHigh);
          glassGainHigh.connect(audioCtx.destination);

          noiseSource.start(now);
          glassOscLow.start(now);
          glassOscHigh.start(now);

          noiseSource.stop(now + transientDuration + 0.002);
          glassOscLow.stop(now + 0.05);
          glassOscHigh.stop(now + 0.05);
        } catch {
          // Ignore audio synthesis errors
        }
      };

      if (ctx.state === 'running') {
        triggerCrispGlassTap(ctx);
      } else if (ctx.state === 'suspended') {
        void ctx
          .resume()
          .then(() => {
            if (ctx.state === 'running') {
              triggerCrispGlassTap(ctx);
            }
          })
          .catch(() => {});
      }
    },
    [unlockAudioContext],
  );

  // Persistent Interactive Screen Knock (#151): 35s User Inactivity + 1.5s Tab-Leave Triggers
  const clearKnockTimers = useCallback(() => {
    if (knockRafRef.current !== null) {
      window.cancelAnimationFrame(knockRafRef.current);
      knockRafRef.current = null;
    }
    if (knockIntervalRef.current !== null) {
      window.clearInterval(knockIntervalRef.current);
      knockIntervalRef.current = null;
    }
    if (knockTimeoutsRef.current.length > 0) {
      knockTimeoutsRef.current.forEach((id) => window.clearTimeout(id));
      knockTimeoutsRef.current = [];
    }
    if (rippleTimeoutsRef.current.length > 0) {
      rippleTimeoutsRef.current.forEach((id) => window.clearTimeout(id));
      rippleTimeoutsRef.current = [];
    }
  }, []);

  const spawnHandGlassRipple = useCallback(() => {
    const projectedTip = knockSyncRef.current.getHandTipScreenPos?.();
    let handX = projectedTip?.x ?? widgetPosRef.current.x + WIDGET_SIZE.width * 0.62;
    let handY = projectedTip?.y ?? widgetPosRef.current.y + WIDGET_SIZE.height * 0.48;
    if (!projectedTip) {
      const robotEl =
        document.querySelector('[data-testid="sa-robot-3d-canvas"]') ||
        document.querySelector('[data-testid="sa-floating-widget"]');
      if (robotEl) {
        const rect = robotEl.getBoundingClientRect();
        handX = rect.left + rect.width * 0.62;
        handY = rect.top + rect.height * 0.48;
      }
    }
    const waveId = Date.now() + Math.floor(Math.random() * 10000);
    setRippleWaves((prev) => [...prev, { id: waveId, x: handX, y: handY }]);
    const removeTimer = window.setTimeout(() => {
      setRippleWaves((prev) => prev.filter((w) => w.id !== waveId));
    }, 780);
    rippleTimeoutsRef.current.push(removeTimer);
  }, []);

  const inactivityTimerRef = useRef<number | null>(null);
  const tabLeaveTimerRef = useRef<number | null>(null);
  const tabLeftAtRef = useRef<number | null>(null);

  const clearTabLeaveTimers = useCallback(() => {
    if (tabLeaveTimerRef.current !== null) {
      window.clearTimeout(tabLeaveTimerRef.current);
      tabLeaveTimerRef.current = null;
    }
    tabLeftAtRef.current = null;
  }, []);

  const stopKnockMode = useCallback(() => {
    clearKnockTimers();
    clearTabLeaveTimers();
    knockSyncRef.current.cycleStartPerfMs = 0;
    isKnockingRef.current = false;
    setIsKnocking(false);
    setRippleWaves([]);
  }, [clearKnockTimers, clearTabLeaveTimers]);

  stopKnockModeRef.current = stopKnockMode;

  const hasExhaustedKnockQuota = useCallback((): boolean => {
    const currentCount = Math.max(sessionKnockCountRef.current, readSessionKnockCount());
    if (currentCount >= SA_KNOCK_MAX_PER_SESSION) {
      if (sessionKnockCountRef.current !== currentCount) {
        sessionKnockCountRef.current = currentCount;
        setSessionKnockCount(currentCount);
      }
      return true;
    }
    return false;
  }, []);

  const resetInactivityTimerRef = useRef<() => void>(() => {});

  const triggerKnockCycle = useCallback(() => {
    if (!isKnockingRef.current || isOpenRef.current) return;

    if (knockRafRef.current !== null) {
      window.cancelAnimationFrame(knockRafRef.current);
      knockRafRef.current = null;
    }
    if (knockTimeoutsRef.current.length > 0) {
      knockTimeoutsRef.current.forEach((id) => window.clearTimeout(id));
      knockTimeoutsRef.current = [];
    }

    const KNOCK_BURST_COUNT = 5;
    const SINGLE_KNOCK_MS = 230;
    const IMPACT_OFFSET_MS = 120;

    // 3-Phase Knock Burst (5 knocks x 230ms: 70ms Anticipation -> 50ms Impact -> 110ms Recoil, then auto-stop)
    knockRafRef.current = window.requestAnimationFrame(() => {
      knockRafRef.current = null;
      if (!isKnockingRef.current || isOpenRef.current) return;

      knockSyncRef.current.cycleStartPerfMs = performance.now();
      setKnockTrigger((n) => n + 1);

      for (let k = 0; k < KNOCK_BURST_COUNT; k += 1) {
        const impactAtMs = k * SINGLE_KNOCK_MS + IMPACT_OFFSET_MS;
        const tapNum = k + 1;
        const impactTimer = window.setTimeout(() => {
          if (!isKnockingRef.current || isOpenRef.current) return;
          knockRafRef.current = window.requestAnimationFrame(() => {
            knockRafRef.current = null;
            if (!isKnockingRef.current || isOpenRef.current) return;

            playGlassKnockSound(tapNum);
            spawnHandGlassRipple();
          });
        }, impactAtMs);
        knockTimeoutsRef.current.push(impactTimer);
      }

      // Auto-stop cleanly after all 5 knocks finish recoiling (no repeat)
      const autoStopTimer = window.setTimeout(() => {
        if (!isKnockingRef.current) return;
        stopKnockMode();
        resetInactivityTimerRef.current();
      }, KNOCK_BURST_COUNT * SINGLE_KNOCK_MS + 260);
      knockTimeoutsRef.current.push(autoStopTimer);
    });
  }, [playGlassKnockSound, spawnHandGlassRipple, stopKnockMode]);

  const enterKnockMode = useCallback((): boolean => {
    if (isKnockingRef.current || isOpenRef.current || isDraggingRef.current) return false;
    if (hasExhaustedKnockQuota()) {
      return false;
    }
    const currentCount = Math.max(sessionKnockCountRef.current, readSessionKnockCount());
    const nextCount = currentCount + 1;
    sessionKnockCountRef.current = nextCount;
    writeSessionKnockCount(nextCount);
    setSessionKnockCount(nextCount);

    if (inactivityTimerRef.current !== null) {
      window.clearTimeout(inactivityTimerRef.current);
      inactivityTimerRef.current = null;
    }
    clearTabLeaveTimers();
    clearKnockTimers();
    knockSyncRef.current.cycleStartPerfMs = 0;
    isKnockingRef.current = true;
    setIsKnocking(true);
    setMoodBubble(null);

    const initialBeatTimer = window.setTimeout(() => {
      triggerKnockCycle();
    }, 360);
    knockTimeoutsRef.current.push(initialBeatTimer);
    return true;
  }, [clearKnockTimers, clearTabLeaveTimers, hasExhaustedKnockQuota, triggerKnockCycle]);

  const resetInactivityTimer = useCallback(() => {
    if (inactivityTimerRef.current !== null) {
      window.clearTimeout(inactivityTimerRef.current);
      inactivityTimerRef.current = null;
    }
    if (isKnockingRef.current || isOpenRef.current || hasExhaustedKnockQuota()) return;
    inactivityTimerRef.current = window.setTimeout(() => {
      inactivityTimerRef.current = null;
      enterKnockMode();
    }, 35000);
  }, [enterKnockMode, hasExhaustedKnockQuota]);

  resetInactivityTimerRef.current = resetInactivityTimer;

  const scheduleTabLeaveKnock = useCallback(() => {
    if (isKnockingRef.current || isOpenRef.current || isDraggingRef.current) return;
    if (hasExhaustedKnockQuota()) return;
    if (tabLeftAtRef.current === null) {
      tabLeftAtRef.current = Date.now();
    }
    if (typeof document !== 'undefined' && document.visibilityState === 'hidden') {
      return;
    }
    if (tabLeaveTimerRef.current !== null) return;
    tabLeaveTimerRef.current = window.setTimeout(() => {
      tabLeaveTimerRef.current = null;
      tabLeftAtRef.current = null;
      enterKnockMode();
    }, 1500);
  }, [enterKnockMode, hasExhaustedKnockQuota]);

  const handleTabReturn = useCallback(() => {
    const leftAt = tabLeftAtRef.current;
    clearTabLeaveTimers();
    if (isKnockingRef.current) {
      unlockAudioContext();
      return;
    }
    if (isOpenRef.current || isDraggingRef.current) return;
    if (hasExhaustedKnockQuota()) return;
    if (leftAt !== null && Date.now() - leftAt >= 1500) {
      enterKnockMode();
      return;
    }
    resetInactivityTimer();
  }, [clearTabLeaveTimers, enterKnockMode, hasExhaustedKnockQuota, resetInactivityTimer, unlockAudioContext]);

  useEffect(() => {
    if (isOpen) {
      if (isKnockingRef.current) {
        stopKnockMode();
      }
      if (inactivityTimerRef.current !== null) {
        window.clearTimeout(inactivityTimerRef.current);
        inactivityTimerRef.current = null;
      }
      clearTabLeaveTimers();
    } else {
      resetInactivityTimer();
    }
  }, [isOpen, stopKnockMode, resetInactivityTimer, clearTabLeaveTimers]);

  useEffect(() => {
    const events: (keyof WindowEventMap)[] = [
      'pointerdown',
      'touchstart',
      'mousemove',
      'scroll',
      'keydown',
      'wheel',
    ];
    const listenerOpts: AddEventListenerOptions = { passive: true, capture: true };
    const handleActivity = () => resetInactivityTimer();
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        scheduleTabLeaveKnock();
      } else {
        handleTabReturn();
      }
    };
    const handleWindowBlur = () => {
      scheduleTabLeaveKnock();
    };
    const handleWindowFocus = () => {
      handleTabReturn();
    };

    events.forEach((ev) => window.addEventListener(ev, handleActivity, listenerOpts));
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('focus', handleWindowFocus);
    resetInactivityTimer();

    return () => {
      events.forEach((ev) => window.removeEventListener(ev, handleActivity, listenerOpts));
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleWindowBlur);
      window.removeEventListener('focus', handleWindowFocus);
      if (inactivityTimerRef.current !== null) {
        window.clearTimeout(inactivityTimerRef.current);
        inactivityTimerRef.current = null;
      }
      clearTabLeaveTimers();
      clearKnockTimers();
    };
  }, [
    resetInactivityTimer,
    scheduleTabLeaveKnock,
    handleTabReturn,
    clearTabLeaveTimers,
    clearKnockTimers,
  ]);

  // Keep initial welcome greeting synced if user hasn't started chatting yet
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].role === 'sa') {
        return [{ role: 'sa', text: WELCOME_MESSAGE[lang] }];
      }
      return prev;
    });
  }, [lang]);

  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, isOpen]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  // Pointer-based Drag & Drop handlers (works seamlessly on Desktop Mouse + Mobile Touch)
  const handleLauncherPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (isKnockingRef.current) {
      knockAckPendingRef.current = true;
      stopKnockMode();
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    dragSessionRef.current = {
      pointerId: e.pointerId,
      startPointer: { x: e.clientX, y: e.clientY },
      startWidget: { ...widgetPosRef.current },
      lastPointer: { x: e.clientX, y: e.clientY },
      moved: false,
    };
  };

  const handleLauncherPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const session = dragSessionRef.current;
    if (!session || session.pointerId !== e.pointerId) return;

    const currentPointer = { x: e.clientX, y: e.clientY };
    if (!session.moved && isDragExceeded(session.startPointer, currentPointer)) {
      session.moved = true;
      knockAckPendingRef.current = false;
      if (isKnockingRef.current) {
        stopKnockMode();
      }
      setIsDragging(true);
    }

    if (session.moved) {
      const dx = currentPointer.x - session.startPointer.x;
      const dy = currentPointer.y - session.startPointer.y;
      const vx = currentPointer.x - session.lastPointer.x;
      const vy = currentPointer.y - session.lastPointer.y;
      session.lastPointer = currentPointer;

      const clamped = clampWidgetPosition(
        { x: session.startWidget.x + dx, y: session.startWidget.y + dy },
        WIDGET_SIZE,
        getViewportSize(),
      );
      setWidgetPos(clamped);
      setDragTilt({ x: vx, y: vy });
    }
  };

  const finishDragSession = (e: React.PointerEvent<HTMLButtonElement>) => {
    const session = dragSessionRef.current;
    if (!session || session.pointerId !== e.pointerId) return;
    dragSessionRef.current = null;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (session.moved) {
      hasCustomPosRef.current = true;
      suppressNextClickRef.current = true;
      knockAckPendingRef.current = false;
      setIsDragging(false);
      setDragTilt({ x: 0, y: 0 });
      resetInactivityTimer();
      try {
        window.localStorage.setItem(WIDGET_STORAGE_KEY, JSON.stringify(widgetPosRef.current));
      } catch {
        // Ignore storage quota errors
      }
      window.setTimeout(() => {
        suppressNextClickRef.current = false;
      }, 60);
    } else if (knockAckPendingRef.current) {
      window.setTimeout(() => {
        knockAckPendingRef.current = false;
      }, 120);
    }
  };

  const handleLauncherPointerCancel = (e: React.PointerEvent<HTMLButtonElement>) => {
    knockAckPendingRef.current = false;
    finishDragSession(e);
  };

  const handleToggleOpen = () => {
    if (suppressNextClickRef.current) return;
    if (isKnockingRef.current || knockAckPendingRef.current) {
      knockAckPendingRef.current = false;
      stopKnockMode();
      soundEngine.playClick();
      const ackGreeting = isEn
        ? "Hey! Just making sure you're focused with me 😄"
        : 'أهلاً! كنت أتأكد إنك مركز معي 😄';
      const ackText =
        knockAckCountRef.current % 2 === 0
          ? ackGreeting
          : getTipForSection(sectionKeyRef.current, langRef.current);
      knockAckCountRef.current += 1;
      triggerCharacterMood('celebrate', 3400, ackText);
      resetInactivityTimer();
      return;
    }
    soundEngine.playClick();
    triggerInteractivePose('pixar_154_quick_click_excited_hop', 1.85);
    setMoodBubble(null);
    setIsOpen((prev) => !prev);
  };

  const handleSwitchMode = (nextMode: SAMode) => {
    if (nextMode === mode) return;
    soundEngine.playClick();
    setMode(nextMode);
  };

  const handleResetChat = () => {
    soundEngine.playClick();
    setMessages([{ role: 'sa', text: WELCOME_MESSAGE[lang] }]);
    setInput('');
  };

  const isRevealAnswerPrompt = (promptText: string): boolean => {
    const lower = promptText.toLowerCase();
    return (
      lower.includes('أعطني الإجابة') ||
      lower.includes('اعطني الاجابة') ||
      lower.includes('اعطني الإجابة') ||
      lower.includes('أعطني الاجابة') ||
      lower.includes('ما الإجابة') ||
      lower.includes('ما الاجابة') ||
      lower.includes('show answer') ||
      lower.includes('give me the answer')
    );
  };

  const sendMessage = async (rawPrompt: string) => {
    const userPrompt = rawPrompt.trim();
    if (!userPrompt || loading) return;

    soundEngine.playClick();
    const isAnswerRequest = isRevealAnswerPrompt(userPrompt);
    const historyToSend = messages.slice(-6);
    const nextMessages: SAMessage[] = [...messages, { role: 'user', text: userPrompt }];
    setMessages(nextMessages);
    setInput('');

    const screenContext = getCurrentScreenContext();

    // Default Unlimited Local ARTDOM Tutor (instant response)
    if (mode === 'local') {
      const localReply = generateLocalSAReply({
        prompt: userPrompt,
        screenContext,
        lang,
      });
      if (isAnswerRequest) {
        setCelebrateTrigger((n) => n + 1);
      } else {
        triggerSpeakingPulse(3200);
      }
      setMessages([...nextMessages, { role: 'sa', text: localReply }]);
      return;
    }

    // Optional Cloud Gemini AI mode (explicitly selected by user)
    setLoading(true);
    try {
      const response = await fetch('/api/sa-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          prompt: userPrompt,
          screenContext,
          history: historyToSend,
          lang,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as SAAssistantResponse;

      if (!response.ok || !data.reply) {
        const fallbackErr =
          data.error ||
          (lang === 'en'
            ? 'Could not reach Gemini AI right now. You can switch back to "ARTDOM Tutor" anytime.'
            : 'تعذّر الاتصال بوضع Gemini AI حالياً، يمكنك التبديل إلى "مساعد ARTDOM" في أي وقت.');
        setMessages([...nextMessages, { role: 'sa', text: fallbackErr }]);
        return;
      }

      if (isAnswerRequest) {
        setCelebrateTrigger((n) => n + 1);
      } else {
        triggerSpeakingPulse(3200);
      }
      setMessages([...nextMessages, { role: 'sa', text: data.reply }]);
    } catch {
      setMessages([
        ...nextMessages,
        {
          role: 'sa',
          text:
            lang === 'en'
              ? 'Connection error while contacting Gemini AI. Switch to "ARTDOM Tutor" for instant study help.'
              : 'تعذّر الاتصال بوضع Gemini AI، يمكنك التبديل إلى "مساعد ARTDOM" للحصول على مساعدة فورية.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const panelWidth = Math.min(372, Math.max(280, viewport.width - 24));
  const panelHeight = Math.min(DEFAULT_PANEL_HEIGHT, Math.max(320, viewport.height - 150));

  const popoverPlacement = useMemo(
    () =>
      computeChatPopoverPlacement(
        widgetPos,
        WIDGET_SIZE,
        { width: panelWidth, height: panelHeight },
        viewport,
      ),
    [widgetPos, panelWidth, panelHeight, viewport],
  );

  const isCelebratoryMood = mood === 'celebrate' || mood === 'streak' || mood === 'victory';
  const isEncourageMood = mood === 'encourage' || mood === 'oops';

  const bubbleToneClass = isCelebratoryMood
    ? 'from-[#00A884] to-[#0284C7]'
    : isEncourageMood
      ? 'from-[#DB2777] to-[#EA580C]'
      : 'from-[#DB2777] to-[#0284C7]';

  const dragHintText = isEn ? 'Drag to move' : 'اسحب للتحريك';

  // Viewport Safe Clamping across Mobile / iPad / Desktop (preserving Knock #151 1.35x scale padding)
  const renderedWidgetPos = useMemo(() => {
    if (!isKnocking) {
      return clampWidgetPosition(widgetPos, WIDGET_SIZE, viewport, 12);
    }
    const safePadX = 34;
    const safePadTop = 66;
    const safePadBottom = 44;
    const maxX = Math.max(safePadX, viewport.width - WIDGET_SIZE.width - safePadX);
    const maxY = Math.max(safePadTop, viewport.height - WIDGET_SIZE.height - safePadBottom);
    return {
      x: Math.min(maxX, Math.max(safePadX, widgetPos.x)),
      y: Math.min(maxY, Math.max(safePadTop, widgetPos.y)),
    };
  }, [isKnocking, widgetPos, viewport]);

  return (
    <div dir={isEn ? 'ltr' : 'rtl'} className="no-print">
      {/* Smart-Positioned Chat Window (anchored cleanly relative to draggable SA robot) */}
      {isOpen && (
        <section
          role="dialog"
          aria-label={isEn ? 'SA Smart Educational Assistant' : 'المساعد التعليمي الذكي SA'}
          data-testid="sa-chat-panel"
          style={{
            left: `${popoverPlacement.left}px`,
            top: `${popoverPlacement.top}px`,
            width: `${panelWidth}px`,
            maxHeight: `${panelHeight}px`,
          }}
          className="artdom-card fixed z-50 flex flex-col overflow-hidden rounded-2xl border border-[#EC4899]/25 shadow-2xl"
        >
          {/* Mascot-Matched Header */}
          <div className="sa-mascot-header-gradient flex items-center justify-between gap-2 px-4 py-3 text-white">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 p-0.5 ring-1 ring-white/30">
                <img
                  src={SA_AVATAR_SRC}
                  alt="SA"
                  className="h-10 w-10 object-contain drop-shadow-xs"
                />
              </span>
              <div className="min-w-0">
                <h2 className="truncate text-sm font-black leading-tight text-white">
                  {isEn ? 'SA · Smart Tutor' : 'SA · المساعد التعليمي الذكي'}
                </h2>
                <p className="truncate text-[11px] font-medium text-[#E0F7FF]">
                  {mode === 'local'
                    ? isEn
                      ? 'ARTDOM Smart Study Guide'
                      : 'تلميحات وشرح مبسّط لأسئلة ARTDOM'
                    : isEn
                      ? 'Gemini AI · ARTDOM Tutor'
                      : 'وضع Gemini AI السحابي'}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={handleResetChat}
                aria-label={isEn ? 'Start new chat' : 'محادثة جديدة'}
                title={isEn ? 'New chat' : 'محادثة جديدة'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-white/85 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setIsOpen(false);
                }}
                aria-label={isEn ? 'Close SA assistant' : 'إغلاق المساعد SA'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-white/85 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Mode Toggle Bar */}
          <div
            role="group"
            aria-label={isEn ? 'SA Assistant Mode' : 'وضع تشغيل المساعد SA'}
            className="flex items-center gap-1.5 border-b border-[#0F2942]/10 bg-[#0EA5E9]/[0.06] px-3 py-2"
          >
            <button
              type="button"
              data-testid="sa-mode-local"
              aria-pressed={mode === 'local'}
              onClick={() => handleSwitchMode('local')}
              className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-extrabold transition-colors ${
                mode === 'local'
                  ? 'bg-gradient-to-r from-[#EC4899] to-[#0EA5E9] text-white shadow-xs'
                  : 'border border-[#0F2942]/12 bg-white text-[#142D8C] hover:bg-[#0EA5E9]/10'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{isEn ? 'ARTDOM Tutor' : 'مساعد ARTDOM'}</span>
            </button>
            <button
              type="button"
              data-testid="sa-mode-ai"
              aria-pressed={mode === 'ai'}
              onClick={() => handleSwitchMode('ai')}
              className={`inline-flex items-center justify-center gap-1 rounded-lg px-3 py-1.5 text-[11px] font-extrabold transition-colors ${
                mode === 'ai'
                  ? 'bg-[#142D8C] text-white shadow-xs'
                  : 'border border-[#0F2942]/12 bg-white text-[#142D8C] hover:bg-[#142D8C]/10'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Gemini AI</span>
            </button>
          </div>

          {/* Messages Stream */}
          <div
            ref={scrollRef}
            data-testid="sa-messages-list"
            className="flex min-h-[160px] flex-1 flex-col gap-2.5 overflow-y-auto px-3.5 py-3.5"
          >
            {messages.map((msg, idx) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={`${msg.role}-${idx}`}
                  className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && (
                    <img
                      src={SA_AVATAR_SRC}
                      alt=""
                      aria-hidden="true"
                      className="h-7 w-7 shrink-0 object-contain drop-shadow-xs"
                    />
                  )}
                  <div
                    dir="auto"
                    className={`max-w-[82%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                      isUser
                        ? 'rounded-be-sm bg-gradient-to-br from-[#DB2777] to-[#0284C7] font-semibold text-white shadow-xs'
                        : 'rounded-bs-sm border border-[#0F2942]/12 bg-white/95 font-medium text-[#0F2942]'
                    }`}
                  >
                    {renderFormattedMessageText(msg.text)}
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex items-end justify-start gap-2" role="status" aria-live="polite">
                <img
                  src={SA_AVATAR_SRC}
                  alt=""
                  aria-hidden="true"
                  className="sa-mascot-bounce h-7 w-7 shrink-0 object-contain"
                />
                <div className="inline-flex items-center gap-2 rounded-2xl rounded-bs-sm border border-[#0F2942]/12 bg-white/95 px-3.5 py-2 text-xs font-bold text-[#0284C7]">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#EC4899]" aria-hidden="true" />
                  <span>{isEn ? 'SA is thinking...' : 'SA يجهّز التلميح...'}</span>
                </div>
              </div>
            )}
          </div>

          {/* Quick Action Suggestions */}
          <div className="flex flex-wrap items-center gap-1.5 border-t border-[#0F2942]/10 px-3.5 py-2">
            {QUICK_PROMPTS[lang].map((chip, idx) => (
              <button
                key={chip.label}
                type="button"
                disabled={loading}
                data-testid={`sa-quick-btn-${idx}`}
                onClick={() => void sendMessage(chip.prompt)}
                className="whitespace-nowrap rounded-lg border border-[#0F2942]/15 bg-white px-2.5 py-1 text-[11px] font-bold text-[#142D8C] transition-colors hover:border-[#EC4899] hover:bg-[#EC4899]/10 hover:text-[#BE185D] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Input Composer */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#0F2942]/10 bg-white/90 p-3"
          >
            <label htmlFor="sa-chat-input" className="sr-only">
              {isEn ? 'Ask SA a question' : 'اسأل المساعد SA'}
            </label>
            <input
              ref={inputRef}
              id="sa-chat-input"
              data-testid="sa-chat-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
              maxLength={600}
              placeholder={
                isEn ? 'Ask for a hint or simpler explanation...' : 'اطلب تلميحاً أو شرحاً أبسط...'
              }
              className="h-10 min-w-0 flex-1 rounded-xl border border-[#0F2942]/15 bg-white px-3 text-xs font-medium text-[#0F2942] placeholder:text-[#627D98] focus:border-[#0EA5E9] focus:outline-none focus:ring-2 focus:ring-[#EC4899]/25 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              data-testid="sa-send-btn"
              aria-label={isEn ? 'Send message' : 'إرسال'}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-[#EC4899] to-[#0EA5E9] text-white shadow-xs transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC4899] disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:scale-100"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      {/* Draggable Floating 3D SA Robot Mascot Widget (Mouse + Touch) */}
      <div
        data-testid="sa-floating-widget"
        data-dragging={isDragging ? 'true' : 'false'}
        data-knocking={isKnocking ? 'true' : 'false'}
        style={{
          left: `${renderedWidgetPos.x}px`,
          top: `${renderedWidgetPos.y}px`,
          width: `${WIDGET_SIZE.width}px`,
          transform: isKnocking
            ? 'translate3d(0, 0, 0) scale(1.35)'
            : 'translate3d(0, 0, 0) scale(1)',
          transformOrigin: 'center center',
          willChange: isDragging ? 'left, top' : 'transform, opacity',
          transition: isDragging
            ? 'none'
            : 'left 0.65s cubic-bezier(0.34, 1.56, 0.64, 1), top 0.65s cubic-bezier(0.34, 1.56, 0.64, 1), transform 0.65s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
        className="fixed z-50 flex select-none flex-col items-center"
      >
        <button
          type="button"
          onPointerDown={handleLauncherPointerDown}
          onPointerMove={handleLauncherPointerMove}
          onPointerUp={finishDragSession}
          onPointerCancel={handleLauncherPointerCancel}
          onClick={handleToggleOpen}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          aria-expanded={isOpen}
          aria-label={
            isKnocking
              ? isEn
                ? 'Tap SA assistant'
                : 'اضغط على المساعد SA'
              : isOpen
                ? isEn
                  ? 'Close SA Smart Assistant (drag to move)'
                  : 'إغلاق المساعد الذكي SA (اسحب للتحريك)'
                : isEn
                  ? 'Open SA Smart Educational Assistant (drag to move)'
                  : 'فتح المساعد التعليمي الذكي SA (اسحب للتحريك)'
          }
          title={dragHintText}
          data-testid="sa-launcher-btn"
          data-sa-mood={mood}
          className={`group relative flex touch-none flex-col items-center rounded-2xl bg-transparent p-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EC4899] ${
            isDragging ? 'cursor-grabbing scale-105' : isKnocking ? 'cursor-pointer' : 'cursor-grab'
          }`}
        >
          {/* Gentle Visual Tap Indicator while knocking */}
          {!isOpen && isKnocking && !isDragging && (
            <span
              data-testid="sa-knock-indicator"
              className="sa-bubble-pop relative mb-0.5 inline-flex items-center gap-1.5 rounded-xl bg-[#0F2942]/90 px-2.5 py-1 text-[10px] font-extrabold text-white shadow-lg ring-1 ring-white/45 backdrop-blur-xs"
            >
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#38BDF8] opacity-85" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#EC4899]" />
              </span>
              <span>{isEn ? 'Tap me' : 'اضغط عليّ'}</span>
            </span>
          )}

          {/* Live Reaction / Contextual Tip Speech Bubble */}
          {!isOpen && (!isKnocking || isDragging) && (
            <span
              key={isDragging ? 'dragging-cta' : (contextualTipText ?? moodBubble ?? 'idle-cta')}
              data-testid="sa-reaction-bubble"
              className={`sa-bubble-pop relative mb-0.5 inline-flex max-w-[210px] items-center gap-1.5 rounded-2xl bg-gradient-to-r ${bubbleToneClass} px-3 py-1.5 text-center text-[11px] font-extrabold leading-snug text-white shadow-xl ring-1 ring-white/45 transition-all duration-300 group-hover:-translate-y-0.5`}
            >
              {!contextualTipText && !moodBubble && !isDragging && (
                <GripHorizontal className="h-3 w-3 shrink-0 opacity-80" aria-hidden="true" />
              )}
              <span>
                {isDragging
                  ? isEn
                    ? 'Drop anywhere!'
                    : 'أفلتني هنا!'
                  : (contextualTipText ?? moodBubble ?? (isEn ? 'Ask SA!' : 'اسأل SA!'))}
              </span>
              <span
                aria-hidden="true"
                className="absolute -bottom-1 start-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-[#0284C7]"
              />
            </span>
          )}

          {/* Celebratory Sparkle Burst */}
          {burstKey > 0 && isCelebratoryMood && (
            <span
              key={`burst-${burstKey}`}
              aria-hidden="true"
              className="pointer-events-none absolute -top-1 inset-x-0 flex justify-center"
            >
              <Sparkles
                className="sa-sparkle-burst h-4 w-4 text-[#F472B6]"
                style={{ '--sa-sx': '-26px' } as React.CSSProperties}
              />
              <Sparkles
                className="sa-sparkle-burst h-5 w-5 text-[#FACC15]"
                style={{ '--sa-sx': '0px', animationDelay: '70ms' } as React.CSSProperties}
              />
              <Sparkles
                className="sa-sparkle-burst h-4 w-4 text-[#38BDF8]"
                style={{ '--sa-sx': '26px', animationDelay: '130ms' } as React.CSSProperties}
              />
            </span>
          )}

          {/* Real-Time Interactive 3D Three.js SA Robot */}
          <span
            style={{
              transform: 'translate3d(0, 0, 0)',
              willChange: 'transform, opacity',
            }}
            className={`relative block transition-transform duration-200 ${
              isKnocking ? '' : 'group-hover:scale-105'
            }`}
          >
            <SARobot3D
              mood={mood}
              isOpen={isOpen}
              isLoading={loading}
              isSpeaking={speaking}
              isTyping={input.trim().length > 0}
              isHovered={hovered}
              isDragging={isDragging}
              isKnocking={isKnocking}
              onEnterKnockMode={
                sessionKnockCount >= SA_KNOCK_MAX_PER_SESSION ? undefined : enterKnockMode
              }
              knockSyncRef={knockSyncRef}
              celebrateTrigger={celebrateTrigger}
              encourageTrigger={encourageTrigger}
              knockTrigger={knockTrigger}
              interactiveTrigger={interactiveTrigger}
              dragTilt={dragTilt}
              lookAngles={lookAngles}
              size={ROBOT_CANVAS_SIZE}
            />

            {/* Compact Close Badge when Chat Window is Open */}
            {isOpen && (
              <span
                aria-hidden="true"
                className="absolute top-0 end-0 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-tr from-[#DB2777] to-[#0284C7] text-white shadow-md ring-2 ring-white"
              >
                <X className="h-3.5 w-3.5" />
              </span>
            )}
          </span>
        </button>
      </div>

      {/* Glass Ripple Waves Render */}
      {rippleWaves.map((wave) => (
        <span
          key={wave.id}
          className="glass-ripple-wave"
          style={{
            left: `${wave.x}px`,
            top: `${wave.y}px`,
          }}
        />
      ))}
    </div>
  );
}
