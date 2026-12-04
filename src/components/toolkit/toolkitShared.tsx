import React, { useEffect, useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { soundEngine } from '../../utils/sound';

export function useLocalStorageState<T>(key: string, defaultValue: T) {
  const [state, setState] = useState<T>(() => {
    if (typeof window === 'undefined') return defaultValue;
    try {
      const saved = window.localStorage.getItem(key);
      if (saved !== null) {
        return JSON.parse(saved) as T;
      }
    } catch {
      // ignore storage error
    }
    return defaultValue;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // ignore storage error
    }
  }, [key, state]);

  return [state, setState] as const;
}

export const INPUT_CLS =
  'w-full min-w-0 max-w-full rounded-xl border border-[#0F2942]/15 bg-white/90 px-3 py-2 text-sm font-semibold text-[#0F2942] placeholder:text-[#627D98] focus:border-[#00A884] focus:outline-none focus:ring-2 focus:ring-[#00A884]/20';

export const LABEL_CLS = 'block text-xs font-extrabold text-[#46607A] mb-1';

export const STAT_BOX_CLS =
  'w-full min-w-0 max-w-full rounded-2xl border border-[#0F2942]/12 bg-white/90 p-3.5 shadow-xs';

interface ToolActionBarProps {
  isEn: boolean;
  copyText: string;
  onClear?: () => void;
  clearDisabled?: boolean;
}

export function ToolActionBar({
  isEn,
  copyText,
  onClear,
  clearDisabled = false,
}: ToolActionBarProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!copyText.trim()) return;
    soundEngine.playClick();
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard restriction
    }
  };

  return (
    <div className="flex w-full min-w-0 max-w-full flex-wrap items-center justify-end gap-2 border-t border-[#0F2942]/10 pt-3">
      <button
        type="button"
        disabled={!copyText.trim()}
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 rounded-xl border border-[#0F2942]/15 bg-white px-3.5 py-2 text-xs font-extrabold text-[#142D8C] transition-colors hover:border-[#00A884] hover:bg-[#00A884]/10 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
            <span className="text-emerald-700">{isEn ? 'Copied!' : 'تم النسخ!'}</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5 text-[#0EA5E9]" aria-hidden="true" />
            <span>{isEn ? 'Copy Result' : 'نسخ النتيجة'}</span>
          </>
        )}
      </button>
      {onClear && (
        <button
          type="button"
          disabled={clearDisabled}
          onClick={() => {
            soundEngine.playClick();
            onClear();
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/20 bg-white px-3.5 py-2 text-xs font-extrabold text-rose-600 transition-colors hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{isEn ? 'Clear Fields' : 'مسح الحقول'}</span>
        </button>
      )}
    </div>
  );
}
