import React, { useMemo, useState } from 'react';
import { AlignLeft, Check, Copy, FileText, RotateCcw } from 'lucide-react';
import type { Language } from '../i18n/translations';
import { soundEngine } from '../utils/sound';

interface ResearchWordCounterProps {
  lang: Language;
}

export function ResearchWordCounter({ lang }: ResearchWordCounterProps) {
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  const isEn = lang === 'en';

  const stats = useMemo(() => {
    const trimmed = text.trim();
    if (!trimmed) {
      return { words: 0, chars: 0, paragraphs: 0, seconds: 0 };
    }

    // Words: split by whitespace and filter out empty strings
    const wordsArray = trimmed.split(/\s+/).filter(Boolean);
    const words = wordsArray.length;

    // Chars: total characters including spaces
    const chars = text.length;

    // Paragraphs: count non-empty lines / blocks
    const paragraphs = text
      .split(/\r?\n/)
      .map((p) => p.trim())
      .filter((p) => p.length > 0).length;

    // Reading time: average 200 words per minute
    // Total seconds = (words / 200) * 60 = words * 0.3
    const seconds = Math.ceil(words * 0.3);

    return { words, chars, paragraphs, seconds };
  }, [text]);

  const formatReadingTime = (totalSeconds: number): string => {
    if (totalSeconds <= 0) {
      return isEn ? '0 sec' : '٠ ث';
    }
    if (totalSeconds < 60) {
      return isEn ? `${totalSeconds} sec` : `${totalSeconds} ث`;
    }
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    if (secs === 0) {
      return isEn ? `${mins} min` : `${mins} د`;
    }
    return isEn ? `${mins}m ${secs}s` : `${mins} د ${secs} ث`;
  };

  const handleCopy = async () => {
    if (!text.trim()) return;
    soundEngine.playClick();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard permission restricted
    }
  };

  const handleClear = () => {
    soundEngine.playClick();
    setText('');
    setCopied(false);
  };

  return (
    <article
      aria-labelledby="research-word-counter-title"
      data-testid="research-word-counter-card"
      className="artdom-card w-full min-w-0 max-w-full space-y-5 rounded-3xl p-4 sm:p-7"
    >
      {/* Header */}
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 sm:gap-4">
        <div className="flex min-w-0 items-start gap-3 sm:gap-4">
          <div className="artdom-cobalt-emblem flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white sm:h-12 sm:w-12">
            <FileText className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-extrabold text-[#007A65]">
              {isEn ? 'ARTDOM Research Tool' : 'أداة بحثية متطورة'}
            </p>
            <h3
              id="research-word-counter-title"
              className="mt-0.5 text-base font-black text-[#0F2942] break-words sm:text-xl"
            >
              {isEn ? 'Research Word Counter & Reading Time' : 'عداد الكلمات ووقت القراءة للأبحاث'}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#334E68] sm:text-sm">
              {isEn
                ? 'Calculate word count, characters, paragraphs, and estimated reading time instantly as you type or paste.'
                : 'احسب عدد الكلمات، الحروف، الفقرات، ووقت القراءة المقدر فوراً أثناء الكتابة أو اللصق.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={!text.trim()}
            onClick={handleCopy}
            data-testid="research-copy-btn"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#0F2942]/15 bg-white px-3.5 py-2 text-xs font-extrabold text-[#142D8C] transition-colors hover:border-[#0EA5E9] hover:bg-[#0EA5E9]/10 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <span className="text-emerald-700">{isEn ? 'Copied!' : 'تم النسخ!'}</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-[#0EA5E9]" aria-hidden="true" />
                <span>{isEn ? 'Copy Text' : 'نسخ النص'}</span>
              </>
            )}
          </button>
          <button
            type="button"
            disabled={!text.trim()}
            onClick={handleClear}
            data-testid="research-clear-btn"
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/20 bg-white px-3.5 py-2 text-xs font-extrabold text-rose-600 transition-colors hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{isEn ? 'Clear' : 'مسح'}</span>
          </button>
        </div>
      </div>

      {/* Textarea Input */}
      <div className="w-full min-w-0 max-w-full">
        <label htmlFor="research-text-input" className="sr-only">
          {isEn ? 'Research text input' : 'مربع نص البحث'}
        </label>
        <textarea
          id="research-text-input"
          data-testid="research-textarea"
          rows={6}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={
            isEn
              ? 'Type or paste your research text here to calculate words and reading time instantly...'
              : 'اكتب نص البحث أو الصقه هنا لحساب الكلمات ووقت القراءة فوراً...'
          }
          className="w-full min-w-0 max-w-full rounded-2xl border border-[#0F2942]/15 bg-white/90 p-3.5 text-sm font-medium text-[#0F2942] placeholder:text-[#627D98] focus:border-[#0EA5E9] focus:outline-none focus:ring-2 focus:ring-[#EC4899]/25 sm:p-4"
        />
      </div>

      {/* 4 Equal Statistic Cards */}
      <div className="grid w-full min-w-0 grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
        {/* Card 1: Words */}
        <div
          data-testid="stat-card-words"
          className="flex w-full min-w-0 max-w-full flex-col justify-between rounded-2xl border border-[#00A884]/25 bg-white/90 p-3.5 shadow-xs sm:p-4"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#46607A]">{isEn ? 'Words' : 'كلمة'}</span>
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#00A884]/14 text-[#007A65]">
              <AlignLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-2.5 font-mono text-lg font-black text-[#0F2942] tabular-nums sm:mt-3 sm:text-xl" dir="ltr">
            {stats.words.toLocaleString('en-US')}
          </p>
        </div>

        {/* Card 2: Characters */}
        <div
          data-testid="stat-card-chars"
          className="flex w-full min-w-0 max-w-full flex-col justify-between rounded-2xl border border-[#0EA5E9]/25 bg-white/90 p-3.5 shadow-xs sm:p-4"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#46607A]">{isEn ? 'Characters' : 'حرف'}</span>
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#0EA5E9]/14 text-[#0284C7]">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-2.5 font-mono text-lg font-black text-[#0F2942] tabular-nums sm:mt-3 sm:text-xl" dir="ltr">
            {stats.chars.toLocaleString('en-US')}
          </p>
        </div>

        {/* Card 3: Paragraphs */}
        <div
          data-testid="stat-card-paragraphs"
          className="flex w-full min-w-0 max-w-full flex-col justify-between rounded-2xl border border-[#EC4899]/25 bg-white/90 p-3.5 shadow-xs sm:p-4"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#46607A]">{isEn ? 'Paragraphs' : 'فقرة'}</span>
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#EC4899]/14 text-[#BE185D]">
              <AlignLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-2.5 font-mono text-lg font-black text-[#0F2942] tabular-nums sm:mt-3 sm:text-xl" dir="ltr">
            {stats.paragraphs.toLocaleString('en-US')}
          </p>
        </div>

        {/* Card 4: Reading Time */}
        <div
          data-testid="stat-card-reading-time"
          className="flex w-full min-w-0 max-w-full flex-col justify-between rounded-2xl border border-[#142D8C]/25 bg-white/90 p-3.5 shadow-xs sm:p-4"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#46607A]">{isEn ? 'Reading Time' : 'وقت القراءة'}</span>
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#142D8C]/12 text-[#142D8C]">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-2.5 font-mono text-base font-black text-[#142D8C] tabular-nums sm:mt-3 sm:text-lg" dir="ltr">
            {formatReadingTime(stats.seconds)}
          </p>
        </div>
      </div>
    </article>
  );
}
