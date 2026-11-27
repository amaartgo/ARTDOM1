import React from 'react';
import { AlertTriangle, Ban, CheckCircle2, ShieldAlert } from 'lucide-react';
import { UI_COPY, type Language } from '../i18n/translations';

interface HighlightedTextProps {
  text: string;
  highlight?: string;
}

export function HighlightedText({ text, highlight }: HighlightedTextProps) {
  if (!highlight) return <>{text}</>;
  const idx = text.indexOf(highlight);
  if (idx === -1) return <>{text}</>;

  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + highlight.length);
  const after = text.slice(idx + highlight.length);

  return (
    <>
      {before}
      <mark className="artdom-highlight font-bold">{match}</mark>
      {after}
    </>
  );
}

interface SafetySignVisualProps {
  color: 'yellow' | 'red' | 'green' | 'blue';
  lang?: Language;
}

const SIGN_STYLES: Record<
  'yellow' | 'red' | 'green' | 'blue',
  { bg: string; border: string; iconColor: string; shape: string }
> = {
  yellow: {
    bg: 'bg-[#FACC15]',
    border: 'border-[#854D0E]',
    iconColor: 'text-[#1E293B]',
    shape: 'rounded-2xl',
  },
  red: {
    bg: 'bg-[#DC2626]',
    border: 'border-[#991B1B]',
    iconColor: 'text-white',
    shape: 'rounded-full',
  },
  green: {
    bg: 'bg-[#16A34A]',
    border: 'border-[#166534]',
    iconColor: 'text-white',
    shape: 'rounded-2xl',
  },
  blue: {
    bg: 'bg-[#1D4ED8]',
    border: 'border-[#1E3A8A]',
    iconColor: 'text-white',
    shape: 'rounded-full',
  },
};

export function SafetySignVisual({ color, lang = 'ar' }: SafetySignVisualProps) {
  const style = SIGN_STYLES[color];
  const copy = UI_COPY[lang].signPreview;
  const label = copy[color];
  return (
    <div
      className="mb-5 inline-flex items-center gap-3.5 rounded-2xl bg-white/80 px-4 py-2.5 border border-[#0F2942]/10"
      aria-label={label}
    >
      <span
        className={`flex h-11 w-11 items-center justify-center border-2 shadow-sm ${style.bg} ${style.border} ${style.shape} ${style.iconColor}`}
        aria-hidden="true"
      >
        {color === 'yellow' && <AlertTriangle className="h-5 w-5" />}
        {color === 'red' && <Ban className="h-5 w-5" />}
        {color === 'green' && <CheckCircle2 className="h-5 w-5" />}
        {color === 'blue' && <ShieldAlert className="h-5 w-5" />}
      </span>
      <div className="text-start">
        <p className="text-xs font-semibold text-[#46607A]">{copy.heading}</p>
        <p className="text-sm font-bold text-[#0F2942]">{label}</p>
      </div>
    </div>
  );
}
