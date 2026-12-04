import React from 'react';
import { Award, Crown, Shield, Sparkles, Trophy, X } from 'lucide-react';
import { loadShadowMasters, type ShadowMasterEntry } from '../game/shadowSystem';

interface ShadowMastersModalProps {
  onClose: () => void;
  lang?: string;
}

export function ShadowMastersModal({ onClose }: ShadowMastersModalProps) {
  const masters = loadShadowMasters();

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="shadow-masters-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-fade-in"
    >
      <div className="relative w-full max-w-xl overflow-hidden rounded-3xl border-2 border-[#8E7CC3] bg-gradient-to-br from-[#1F1B2C] via-[#2A2438] to-[#14121C] p-6 text-white shadow-2xl sm:p-8">
        <div className="absolute -top-12 -left-12 h-36 w-36 rounded-full bg-[#8E7CC3]/20 blur-3xl pointer-events-none" />

        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#8E7CC3] to-[#674EA7] text-white shadow-md">
              <Crown className="h-6 w-6 text-[#F4D27A]" aria-hidden="true" />
            </div>
            <div>
              <span className="text-[11px] font-extrabold tracking-wider text-[#D9D2EE] uppercase">
                لوحة إنجاز النخبة الدائمة
              </span>
              <h2 id="shadow-masters-title" className="text-xl font-black text-white sm:text-2xl">
                أسياد الظل (Shadow Masters)
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
            aria-label="إغلاق"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-[#D9D2EE] sm:text-sm">
          نخبة الطلاب الأوائل الذين بلغوا قمة رصيد الظل وأتموا اختبارات الفهم العميق بدرجات استثنائية (لوحة إنجاز دائمة للنخبة).
        </p>

        <div className="mt-5 space-y-3">
          {masters.slice(0, 5).map((master, idx) => {
            const isTop = idx === 0;
            return (
              <div
                key={master.id}
                className={`flex items-center justify-between rounded-2xl border p-4 transition-all ${
                  isTop
                    ? 'border-[#C99B2E] bg-gradient-to-r from-[#C99B2E]/20 via-[#8E7CC3]/15 to-transparent'
                    : 'border-white/10 bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-mono text-base font-black ${
                      isTop ? 'bg-[#C99B2E] text-black shadow-md' : 'bg-white/10 text-[#D9D2EE]'
                    }`}
                  >
                    #{idx + 1}
                  </div>
                  <div>
                    <p className="text-base font-bold text-white">{master.name}</p>
                    <p className="text-xs font-medium text-[#D9D2EE]">{master.tierTitle}</p>
                  </div>
                </div>

                <div className="text-end" dir="ltr">
                  <span className="font-mono text-base font-black text-[#F4D27A]">
                    {master.shadowPoints.toLocaleString('en-US')}
                  </span>
                  <span className="ml-1 text-xs text-[#D9D2EE]">نقاط ظل</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
          <span className="text-xs text-[#D9D2EE]">بدون تصفير أو عدادات تنازلية</span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-2xl bg-gradient-to-r from-[#8E7CC3] to-[#674EA7] px-6 py-2.5 text-sm font-extrabold text-white shadow-md transition-transform hover:scale-105"
          >
            إغلاق اللوحة
          </button>
        </div>
      </div>
    </div>
  );
}
