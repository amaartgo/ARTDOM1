import React, { useEffect, useState, useRef } from 'react';
import {
  Volume2,
  Play,
  Pause,
  RotateCcw,
  FastForward,
  FileText,
  Download,
  Sparkles,
  X,
  Mic,
} from 'lucide-react';
import { generateDynamicVoiceScript } from '../utils/lectureVoiceEngine';
import { soundEngine } from '../utils/sound';
import type { Language } from '../i18n/translations';

interface LectureVoiceProps {
  courseTitle: string;
  correctCount: number;
  totalCount: number;
  elapsedSec: number;
  questions: Array<{
    id: string;
    question: string;
    lectureId?: string | number;
    slideRef?: string;
    correctIndex: number;
  }>;
  answers: Record<string, number>;
  lang: Language;
  onClose?: () => void;
}

export function LectureVoice({
  courseTitle,
  correctCount,
  totalCount,
  elapsedSec,
  questions,
  answers,
  lang: _lang,
  onClose,
}: LectureVoiceProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackRate, setPlaybackRate] = useState<1 | 1.25>(1);
  const [showTranscript, setShowTranscript] = useState(false);
  const [progressSec, setProgressSec] = useState(0);
  const totalDuration = 32;

  const summaryData = useRef(
    generateDynamicVoiceScript({
      courseTitle,
      correctCount,
      totalCount,
      elapsedSec,
      questions,
      answers,
    }),
  ).current;

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const utter = new SpeechSynthesisUtterance(summaryData.transcript);
      utter.lang = 'ar-SA';
      utter.rate = playbackRate;
      utter.onend = () => {
        setIsPlaying(false);
        setProgressSec(0);
      };
      utter.onerror = () => {
        setIsPlaying(false);
      };
      utteranceRef.current = utter;
    }
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [summaryData.transcript, playbackRate]);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setProgressSec((prev) => {
        if (prev >= totalDuration) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 1000 / playbackRate);
    return () => window.clearInterval(interval);
  }, [isPlaying, playbackRate, totalDuration]);

  const togglePlay = () => {
    soundEngine.playClick();
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setIsPlaying(!isPlaying);
      return;
    }

    if (isPlaying) {
      window.speechSynthesis.pause();
      setIsPlaying(false);
    } else {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(summaryData.transcript);
      utter.lang = 'ar-SA';
      utter.rate = playbackRate;
      utter.onend = () => {
        setIsPlaying(false);
        setProgressSec(0);
      };
      window.speechSynthesis.speak(utter);
      setIsPlaying(true);
    }
  };

  const handleReplay = () => {
    soundEngine.playClick();
    setProgressSec(0);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(summaryData.transcript);
      utter.lang = 'ar-SA';
      utter.rate = playbackRate;
      utter.onend = () => {
        setIsPlaying(false);
        setProgressSec(0);
      };
      window.speechSynthesis.speak(utter);
      setIsPlaying(true);
    } else {
      setIsPlaying(true);
    }
  };

  const toggleSpeed = () => {
    soundEngine.playClick();
    const nextRate = playbackRate === 1 ? 1.25 : 1;
    setPlaybackRate(nextRate);
    if (isPlaying && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(summaryData.transcript);
      utter.lang = 'ar-SA';
      utter.rate = nextRate;
      window.speechSynthesis.speak(utter);
    }
  };

  const handleDownloadToDevice = () => {
    soundEngine.playClick();
    const blob = new Blob(
      [
        `=== ARTDOM Creators Voice Summary ===\nالعنوان: ${summaryData.title}\nالدورة: ${courseTitle}\nالتاريخ: ${new Date().toLocaleString()}\n\nالنص التوجيهي:\n${summaryData.transcript}\n\nالمحور الأقوى: ${summaryData.strongAxis}\nالمحور المطلوب للمراجعة: ${summaryData.weakAxis}\n`,
      ],
      { type: 'text/plain;charset=utf-8' },
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ARTDOM_Session_Voice_Summary_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const progressPercent = Math.min(100, Math.round((progressSec / totalDuration) * 100));

  return (
    <div className="artdom-card relative overflow-hidden rounded-3xl border-2 border-[#00A884]/30 bg-gradient-to-br from-white via-[#00A884]/5 to-[#1FA8E0]/10 p-6 sm:p-8 shadow-xl">
      {/* Header Branding */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0F2942]/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#00A884] to-[#1FA8E0] text-white shadow-md">
            <Volume2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <span className="inline-block rounded-full bg-[#00A884]/15 px-2.5 py-0.5 text-[11px] font-extrabold text-[#007A65]">
              منصة المبدعين ARTDOM — صوت المحاضرة
            </span>
            <h3 className="text-lg font-black text-[#0F2942] sm:text-xl">الملخص الصوتي الذكي للجلسة</h3>
          </div>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-[#46607A] hover:bg-[#0F2942]/10"
            aria-label="إغلاق"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Insights */}
      <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
        <div className="rounded-2xl bg-white/80 p-3.5 border border-[#00A884]/20 shadow-xs">
          <p className="text-xs font-bold text-[#46607A]">المحور الأقوى في أدائك</p>
          <p className="mt-1 text-sm font-extrabold text-[#007A65]">{summaryData.strongAxis}</p>
        </div>
        <div className="rounded-2xl bg-white/80 p-3.5 border border-amber-300/40 shadow-xs">
          <p className="text-xs font-bold text-[#46607A]">مفهوم للمراجعة والتثبيت</p>
          <p className="mt-1 text-sm font-extrabold text-amber-800">{summaryData.weakAxis}</p>
        </div>
      </div>

      {/* Waveform / Progress */}
      <div className="mt-6">
        <div className="flex items-center justify-between text-xs font-bold text-[#46607A] mb-2 font-mono">
          <span>0:{String(progressSec).padStart(2, '0')}</span>
          <div className="flex items-center gap-1.5 text-[#007A65]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>تحليل ذكي مؤقت للجلسة الحالية</span>
          </div>
          <span>0:{totalDuration}</span>
        </div>
        <div className="h-3 w-full overflow-hidden rounded-full bg-[#0F2942]/10 p-0.5">
          <div
            className="h-full rounded-full bg-gradient-to-l from-[#00A884] to-[#1FA8E0] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <div className="mt-3 flex items-center justify-center gap-1 h-6">
          {Array.from({ length: 28 }).map((_, i) => {
            const active = isPlaying && (i % 7 <= (progressSec % 6));
            return (
              <div
                key={`wave-${i}`}
                className={`w-1 rounded-full transition-all duration-200 ${
                  active ? 'bg-[#00A884] h-5' : 'bg-[#0F2942]/20 h-2'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={togglePlay}
          className="inline-flex items-center gap-2 rounded-2xl bg-[#00A884] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#008F72] shadow-lg transition-transform hover:scale-105"
        >
          {isPlaying ? (
            <>
              <Pause className="h-5 w-5" />
              <span>إيقاف مؤقت</span>
            </>
          ) : (
            <>
              <Play className="h-5 w-5" />
              <span>اسمع ملخصك الصوتي</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleReplay}
          className="inline-flex items-center gap-1.5 rounded-2xl border-2 border-[#00A884]/40 bg-white px-4 py-3.5 text-sm font-bold text-[#007A65] hover:bg-[#00A884]/10"
          title="إعادة التشغيل"
        >
          <RotateCcw className="h-4 w-4" />
          <span>إعادة</span>
        </button>

        <button
          type="button"
          onClick={toggleSpeed}
          className="inline-flex items-center gap-1 rounded-2xl border border-[#0F2942]/20 bg-white px-4 py-3.5 text-sm font-bold text-[#0F2942] hover:bg-[#0F2942]/5 font-mono"
          title="سرعة التشغيل"
        >
          <FastForward className="h-4 w-4 text-[#142D8C]" />
          <span>{playbackRate}x</span>
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setShowTranscript(!showTranscript);
          }}
          className={`inline-flex items-center gap-1.5 rounded-2xl px-4 py-3.5 text-sm font-bold transition-colors ${
            showTranscript
              ? 'bg-[#142D8C] text-white'
              : 'border border-[#0F2942]/20 bg-white text-[#0F2942] hover:bg-[#0F2942]/5'
          }`}
        >
          <FileText className="h-4 w-4" />
          <span>عرض نص التوجيه</span>
        </button>
      </div>

      {showTranscript && (
        <div className="mt-5 rounded-2xl border border-[#142D8C]/20 bg-white/95 p-5 shadow-inner">
          <p className="text-xs font-extrabold text-[#142D8C] mb-2">النص التوجيهي الصوتي:</p>
          <p className="text-sm leading-relaxed text-[#0F2942]">{summaryData.transcript}</p>
        </div>
      )}

      {/* قسم «تسجيلاتي» الخاص بهذه الجلسة وزر التنزيل الفوري */}
      <div className="mt-6 rounded-2xl border border-[#00A884]/30 bg-white/90 p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#00A884]/15 text-[#007A65]">
              <Mic className="h-5 w-5" />
            </span>
            <div>
              <h4 className="text-sm font-black text-[#0F2942]">قسم تسجيلاتي (الجلسة الحالية)</h4>
              <p className="text-xs text-[#46607A]">تنزيل مباشر إلى جهازك (بدون تخزين على المنصة)</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleDownloadToDevice}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#142D8C] px-5 py-3 text-sm font-bold text-white hover:bg-[#0F2370] shadow-md transition-all hover:scale-105"
          >
            <Download className="h-4 w-4" />
            <span>تنزيل التسجيل على جهازي</span>
          </button>
        </div>
      </div>
    </div>
  );
}
