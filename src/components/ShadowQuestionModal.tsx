import React, { useState } from 'react';
import { Award, CheckCircle2, Shield, Sparkles, X, XCircle } from 'lucide-react';
import { soundEngine } from '../utils/sound';
import type { ShadowQuestionData } from '../game/shadowSystem';

interface ShadowQuestionModalProps {
  shadowData: ShadowQuestionData;
  onClose: (correct: boolean) => void;
  lang?: string;
}

export function ShadowQuestionModal({ shadowData, onClose }: ShadowQuestionModalProps) {
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleSelect = (idx: number) => {
    if (answered) return;
    setSelectedOpt(idx);
    setAnswered(true);
    const correct = idx === shadowData.correctIndex;
    setIsCorrect(correct);

    if (correct) {
      soundEngine.playCorrect();
    } else {
      soundEngine.playWrong();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="shadow-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-fade-in"
    >
      <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border-2 border-[#8E7CC3] bg-gradient-to-br from-[#1F1B2C] via-[#2A2438] to-[#14121C] p-6 text-white shadow-2xl sm:p-8">
        {/* Decorative corner glow */}
        <div className="absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#8E7CC3]/20 blur-3xl pointer-events-none" />

        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#8E7CC3] to-[#674EA7] text-white shadow-md">
              <Shield className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <span className="text-[11px] font-extrabold tracking-wider text-[#D9D2EE] uppercase">
                اختبار الفهم العميق الاستثنائي
              </span>
              <h2 id="shadow-modal-title" className="text-xl font-black text-white sm:text-2xl">
                {shadowData.title}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onClose(isCorrect && answered)}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
            aria-label="إغلاق"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-5">
          <div className="rounded-2xl border border-[#8E7CC3]/40 bg-white/5 p-4 sm:p-5">
            <p className="text-base font-semibold leading-relaxed text-[#F3F0FF] sm:text-lg">
              {shadowData.scenario}
            </p>
          </div>

          <div className="grid gap-3">
            {shadowData.options.map((opt, idx) => {
              const isSelected = selectedOpt === idx;
              const isThisCorrect = idx === shadowData.correctIndex;

              let btnStyle = 'border-white/15 bg-white/5 text-white/90 hover:bg-white/10 hover:border-[#8E7CC3]/50';
              if (answered) {
                if (isThisCorrect) {
                  btnStyle = 'border-emerald-500 bg-emerald-500/20 text-emerald-200 font-bold';
                } else if (isSelected) {
                  btnStyle = 'border-rose-500 bg-rose-500/20 text-rose-200 font-bold';
                } else {
                  btnStyle = 'border-white/10 bg-white/5 text-white/40 opacity-60';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={answered}
                  onClick={() => handleSelect(idx)}
                  className={`flex items-start gap-3.5 rounded-2xl border p-4 text-start transition-all ${btnStyle}`}
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-white/10 font-mono text-xs font-bold text-[#D9D2EE]">
                    {idx + 1}
                  </span>
                  <span className="text-sm font-medium leading-relaxed sm:text-base">{opt}</span>
                </button>
              );
            })}
          </div>

          {answered && (
            <div
              className={`rounded-2xl border p-4 sm:p-5 animate-fade-in ${
                isCorrect
                  ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-100'
                  : 'border-rose-500/40 bg-rose-500/15 text-rose-100'
              }`}
            >
              <div className="flex items-center gap-2 font-black text-base">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
                    <span>إجابة صحيحة مبهرة! لقد حصلت على +5 نقاط ظل مستقلة.</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-5 w-5 text-rose-400 shrink-0" />
                    <span>محاولة موفقة ولكن الإجابة غير دقيقة. حاول في الأسئلة القادمة!</span>
                  </>
                )}
              </div>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed opacity-90">
                {shadowData.explanation}
              </p>
            </div>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
          <div className="flex items-center gap-2 text-xs text-[#D9D2EE]">
            <Sparkles className="h-4 w-4 text-[#C99B2E]" />
            <span>لا تؤثر على نسبة الإتقان أو نقاط الـ XP العادية</span>
          </div>

          <button
            type="button"
            onClick={() => onClose(isCorrect && answered)}
            className="rounded-2xl bg-gradient-to-r from-[#8E7CC3] to-[#674EA7] px-6 py-3 text-sm font-extrabold text-white shadow-lg transition-transform hover:scale-105"
          >
            {answered ? 'إغلاق المتابعة' : 'تخطي السؤال'}
          </button>
        </div>
      </div>
    </div>
  );
}
