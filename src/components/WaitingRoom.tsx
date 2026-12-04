import React, { useEffect, useState, useRef, useCallback } from 'react';
import { Clock, Sparkles, Volume2, VolumeX, X, Play, CheckCircle2, Wind, Music, ChevronRight, ChevronLeft } from 'lucide-react';
import { type Language } from '../i18n/translations';
import { soundEngine } from '../utils/sound';
import {
  getNextWaitingItem,
  getNextUnseenSound,
  type WaitingItem,
  type NaturalSoundProfile,
} from '../data/waitingRoomData';

interface WaitingRoomProps {
  lang: Language;
  onComplete: () => void;
  onClose: () => void;
  enabledBeforeSessions: boolean;
  onToggleEnabled: () => void;
  activeCourseId?: string;
}

export function WaitingRoom({
  lang,
  onComplete,
  onClose,
  enabledBeforeSessions,
  onToggleEnabled,
  activeCourseId,
}: WaitingRoomProps) {
  const [phase, setPhase] = useState<1 | 2 | 3>(1);
  const [timeLeft, setTimeLeft] = useState<number>(25); // Phase 1: 25s
  const [isPaused, setIsPaused] = useState<boolean>(false);

  // Current item and progress from the 1000-item bank with strict non-repeating queue
  const [currentItem, setCurrentItem] = useState<WaitingItem | null>(null);
  const [itemProgress, setItemProgress] = useState<{ completedCount: number; totalCount: number }>({ completedCount: 1, totalCount: 1000 });

  // Sound selection (50 sounds with strict non-repeating queue)
  const [activeSound, setActiveSound] = useState<NaturalSoundProfile | null>(null);
  const [soundProgress, setSoundProgress] = useState<{ completedCount: number; totalCount: number }>({ completedCount: 1, totalCount: 50 });

  const cleanWaitingText = (text: string): string => {
    if (!text) return '';
    return text
      .replace(/#\d+/g, '')
      .replace(/رقم\s*#?\d+/g, '')
      .replace(/\(رقم[^)]*\)/g, '')
      .replace(/\[رقم[^\]]*\]/g, '')
      .replace(/عنصر الاحترافي/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  };

  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const noiseNodeRef = useRef<AudioBufferSourceNode | null>(null);

  // Load next unique item on mount or phase change
  useEffect(() => {
    const res = getNextWaitingItem(activeCourseId);
    setCurrentItem(res.item);
    setItemProgress({ completedCount: res.completedCount, totalCount: res.totalCount });
  }, [activeCourseId, phase]);

  // Load next unique sound on mount or when sound changes
  useEffect(() => {
    const sRes = getNextUnseenSound();
    setActiveSound(sRes.sound);
    setSoundProgress({ completedCount: sRes.completedCount, totalCount: sRes.totalCount });
  }, []);

  // Web Audio API ambient sound generator for the 50 natural sounds
  useEffect(() => {
    if (phase === 3 && soundEngine.isEnabled() && activeSound) {
      try {
        const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioContextClass();
        audioCtxRef.current = ctx;

        const bufferSize = ctx.sampleRate * 3;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);

        let b0 = 0, b1 = 0, b2 = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          if (activeSound.noiseType === 'pink') {
            b0 = 0.99886 * b0 + white * 0.0555179;
            b1 = 0.99332 * b1 + white * 0.0750759;
            b2 = 0.96900 * b2 + white * 0.1538520;
            data[i] = (b0 + b1 + b2 + white * 0.2) * 0.05;
          } else if (activeSound.noiseType === 'brown') {
            b0 = (b0 + (0.02 * white)) / 1.02;
            data[i] = b0 * 0.15;
          } else {
            data[i] = white * 0.04;
          }
        }

        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = activeSound.filterType;
        filter.frequency.setValueAtTime(activeSound.filterFreq, ctx.currentTime);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(activeSound.gainVal, ctx.currentTime);

        source.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        source.start();
        noiseNodeRef.current = source;
        gainNodeRef.current = gain;
      } catch {
        // Audio restricted
      }
    }

    return () => {
      if (audioCtxRef.current) {
        try {
          audioCtxRef.current.close();
        } catch {
          // ignore
        }
        audioCtxRef.current = null;
      }
    };
  }, [phase, activeSound]);

  // Timer logic across 3 phases
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev > 1) {
          return prev - 1;
        }
        if (phase === 1) {
          setPhase(2);
          return 25; // Phase 2: Reflective question (25s)
        } else if (phase === 2) {
          setPhase(3);
          return 20; // Phase 3: Breathing & Focus with 50 natural sounds (20s)
        } else {
          return 0;
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [phase, isPaused]);

  useEffect(() => {
    if (phase === 3 && timeLeft === 0) {
      const t = setTimeout(() => {
        onComplete();
      }, 0);
      return () => clearTimeout(t);
    }
  }, [phase, timeLeft, onComplete]);

  const totalSeconds = phase === 1 ? 25 : phase === 2 ? 25 : 20;
  const progressPercent = Math.min(100, Math.max(0, ((totalSeconds - timeLeft) / totalSeconds) * 100));

  const handleNextSound = useCallback(() => {
    soundEngine.playClick();
    const sRes = getNextUnseenSound();
    setActiveSound(sRes.sound);
    setSoundProgress({ completedCount: sRes.completedCount, totalCount: sRes.totalCount });
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="غرفة الانتظار الذهنية"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2942]/96 p-4 backdrop-blur-xl animate-fade-in"
    >
      <div className="relative w-full max-w-2xl rounded-3xl border border-white/20 bg-gradient-to-b from-[#142D8C]/90 to-[#0F2942]/95 p-6 sm:p-8 text-white shadow-2xl">


        {/* Top Header controls */}
        <div className="flex items-center justify-between border-b border-white/15 pb-4 pt-2">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#00A884] text-white shadow-md">
              <Clock className="h-6 w-6 animate-pulse" aria-hidden="true" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#00A884]/20 px-2.5 py-0.5 text-xs font-bold text-[#6CEAD6]">
                  {lang === 'ar' ? 'منصة المبدعين ARTDOM' : 'ARTDOM Creators'}
                </span>
                <span className="text-xs text-white/70">
                  {lang === 'ar' ? `المرحلة ${phase} من 3` : `Phase ${phase} of 3`}
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-white">
                {lang === 'ar' ? 'غرفة الانتظار الذهنية' : 'Mental Waiting Room'}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Toggle enabled before sessions */}
            <button
              type="button"
              onClick={onToggleEnabled}
              className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-all ${
                enabledBeforeSessions
                  ? 'border-emerald-400/55 bg-emerald-500/20 text-emerald-300'
                  : 'border-white/20 bg-white/5 text-white/60 hover:text-white'
              }`}
              title={lang === 'ar' ? 'تفعيل أو إيقاف غرفة الانتظار قبل الجلسات' : 'Toggle waiting room before sessions'}
            >
              <span className={`h-2.5 w-2.5 rounded-full ${enabledBeforeSessions ? 'bg-emerald-400 animate-pulse' : 'bg-white/40'}`} />
              <span>{lang === 'ar' ? 'قبل الجلسات' : 'Before Sessions'}</span>
              <span className="font-mono text-[11px] font-extrabold">
                {enabledBeforeSessions ? (lang === 'ar' ? 'مفعّلة' : 'ON') : (lang === 'ar' ? 'متوقفة' : 'OFF')}
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/20 bg-white/10 p-2 text-white/80 hover:bg-white/20 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              aria-label={lang === 'ar' ? 'إغلاق وتخطي' : 'Close and Skip'}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Content Area according to phase with Category Badge */}
        <div className="my-8 text-center sm:my-10">
          {phase === 1 && (
            <div className="space-y-4 animate-fade-in">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C99B2E]/20 px-3.5 py-1 text-xs font-bold text-[#F4D27A] shadow-sm transition-all duration-300">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                {currentItem ? currentItem.categoryLabel : (lang === 'ar' ? 'جملة الأستاذ الملهمة' : "Professor's Inspiring Quote")}
              </span>
              <blockquote className="mx-auto max-w-xl text-lg sm:text-xl font-extrabold leading-relaxed text-white">
                {currentItem
                  ? `"${cleanWaitingText(currentItem.text)}"`
                  : (lang === 'ar'
                      ? '"العلم زاد، والتركيز الهادئ هو مفتاح الفهم العميق. استعد لاستيعاب كل فكرة بكل ثقة وجدارة."'
                      : '"Knowledge is provision, and calm focus is the key to deep understanding."')}
              </blockquote>
            </div>
          )}

          {phase === 2 && (
            <div className="space-y-4 animate-fade-in">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00A884]/20 px-3.5 py-1 text-xs font-bold text-[#6CEAD6] shadow-sm transition-all duration-300">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                {currentItem ? currentItem.categoryLabel : (lang === 'ar' ? 'سؤال تأملي سريع' : 'Quick Reflective Question')}
              </span>
              <h3 className="mx-auto max-w-xl text-lg sm:text-xl font-bold leading-relaxed text-white">
                {currentItem
                  ? cleanWaitingText(currentItem.text)
                  : (lang === 'ar'
                      ? 'ما هي غايتك الكبرى من جلسة المذاكرة اليوم، وكيف ستستثمر كل دقيقة فيها؟'
                      : 'What is your ultimate goal for today’s study session?')}
              </h3>
            </div>
          )}

          {phase === 3 && (
            <div className="space-y-4 animate-fade-in">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-400/20 px-3.5 py-1 text-xs font-bold text-sky-300 shadow-sm transition-all duration-300">
                <Wind className="h-4 w-4 animate-spin" aria-hidden="true" />
                {lang === 'ar' ? 'جلسة تنفس وتركيز (50 صوت طبيعي متغيّر بدون تكرار)' : 'Breathing & Focus (50 Non-Repeating Ambient Sounds)'}
              </span>

              {/* Sound switcher widget */}
              <div className="mx-auto flex max-w-md items-center justify-between rounded-2xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <Music className="h-4 w-4 text-[#6CEAD6] animate-pulse" />
                  <span className="font-bold text-white">
                    {activeSound ? activeSound.nameAr : 'طبيعة هادئة'} <span className="text-[10px] text-emerald-300 font-mono">({soundProgress.completedCount}/50)</span>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleNextSound}
                  className="rounded-lg bg-[#00A884] px-3 py-1.5 text-xs font-black text-white hover:bg-[#009173] transition-transform hover:scale-105 shadow"
                  title={lang === 'ar' ? 'تغيير الصوت الطبيعي يدوياً' : 'Change Natural Sound'}
                >
                  {lang === 'ar' ? 'تغيير الصوت 🎵' : 'Change Sound'}
                </button>
              </div>

              <div className="mx-auto flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full border-4 border-sky-400/50 bg-sky-500/10 shadow-inner animate-pulse">
                <span className="text-2xl sm:text-3xl font-black font-mono text-sky-200">
                  {timeLeft}s
                </span>
              </div>
              <p className="text-sm sm:text-base font-medium text-white/90">
                {lang === 'ar'
                  ? 'خذ نفساً عميقاً... استنشق ببطء... وازفر بهدوء مع أصوات الطبيعة النقية والمتجددة.'
                  : 'Take a deep breath... inhale slowly... and exhale peacefully with pure nature sounds.'}
              </p>
            </div>
          )}

          {/* Countdown & Progress bar */}
          <div className="mx-auto mt-8 max-w-md">
            <div className="mb-2 flex items-center justify-between text-xs font-bold text-white/80">
              <span>{lang === 'ar' ? 'التقدم في الجلسة التمهيدية' : 'Intro Session Progress'}</span>
              <span className="font-mono text-emerald-300">{timeLeft} {lang === 'ar' ? 'ثانية' : 'sec'}</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-white/15 p-0.5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#00A884] to-[#6CEAD6] transition-all duration-1000"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Last 5 seconds prompt: Ready? Let's start */}
          {timeLeft <= 5 && (
            <div className="mt-4 animate-bounce text-sm sm:text-base font-extrabold text-[#F4D27A]">
              {lang === 'ar' ? 'جاهز؟ يلا نبدأ!' : "Ready? Let's start!"}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              className="rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-bold text-white hover:bg-white/20"
            >
              {isPaused ? (lang === 'ar' ? 'استئناف التمهيد' : 'Resume') : (lang === 'ar' ? 'إيقاف مؤقت' : 'Pause')}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-extrabold text-white hover:bg-white/20"
            >
              {lang === 'ar' ? 'تخطي ودخول الجلسة' : 'Skip & Enter'}
            </button>
            <button
              type="button"
              onClick={onComplete}
              className="inline-flex items-center gap-2 rounded-xl bg-[#00A884] px-5 py-2 text-xs sm:text-sm font-black text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#009173]"
            >
              <Play className="h-4 w-4 shrink-0 fill-current" aria-hidden="true" />
              <span>{lang === 'ar' ? 'جاهز؟ يلا نبدأ' : "Ready? Let's Start"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
