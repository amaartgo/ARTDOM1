import React, { useState } from 'react';
import { Award, Menu, Moon, Sun, Volume2, VolumeX, X } from 'lucide-react';
import type { GameMode } from '../game/engine';
import { UI_COPY, type Language } from '../i18n/translations';
import { soundEngine } from '../utils/sound';

export type ThemeMode = 'light' | 'dark';

interface TopBarProps {
  activeMode: GameMode;
  onNavigate: (mode: GameMode) => void;
  xp: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  lang: Language;
  onSetLang: (lang: Language) => void;
}

export function TopBar({
  activeMode,
  onNavigate,
  xp,
  soundEnabled,
  onToggleSound,
  theme,
  onToggleTheme,
  lang,
  onSetLang,
}: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isDark = theme === 'dark';
  const t = UI_COPY[lang];

  const navItems: { mode: GameMode; label: string; isHonor?: boolean }[] = [
    { mode: 'home', label: t.nav.home },
    { mode: 'schedules', label: t.nav.schedules },
    { mode: 'study', label: t.nav.study },
    { mode: 'timed', label: t.nav.timed },
    { mode: 'exam', label: t.nav.exam },
    { mode: 'knowledge', label: t.nav.knowledge },
    { mode: 'games', label: t.nav.games },
    { mode: 'certificate', label: t.nav.certificate, isHonor: true },
  ];

  const handleSelect = (mode: GameMode) => {
    soundEngine.playClick();
    setMobileMenuOpen(false);
    onNavigate(mode);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-white/92 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between gap-2.5 sm:gap-3.5 px-3 sm:px-5 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {/* Zone 1: Brand mark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="flex shrink-0 items-center gap-2.5 rounded-xl py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D8C]"
          aria-label={t.brandAria}
        >
          <img
            src="/assets/aistudio/artdom_logo_f7e2ef1d.png"
            alt={t.brandLogoAlt}
            className="h-7 w-auto object-contain sm:h-8 shrink-0"
          />
          <span className="hidden h-5 w-px bg-[#0F2942]/15 2xl:inline-block shrink-0" aria-hidden="true" />
          <span className="hidden text-xs font-bold text-[#0F2942] 2xl:inline shrink-0">
            {t.brandSubtitle}
          </span>
        </button>

        {/* Zone 2: Desktop Navigation */}
        <nav aria-label={t.navAria} className="hidden min-w-0 items-center gap-1.5 xl:flex shrink-0">
          {navItems.map((item) => {
            const isActive = activeMode === item.mode;
            if (item.isHonor) {
              return (
                <button
                  key={item.mode}
                  type="button"
                  data-testid="nav-certificate-btn"
                  onClick={() => handleSelect(item.mode)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border px-2.5 py-1.5 text-[12.5px] font-extrabold transition-all ${
                    isActive
                      ? 'border-[#C99B2E] bg-[#142D8C] text-[#F4D27A] shadow-xs'
                      : 'border-[#C99B2E]/55 bg-[#C99B2E]/10 text-[#8F650E] hover:border-[#C99B2E] hover:bg-[#C99B2E]/18'
                  }`}
                >
                  <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            }
            return (
              <button
                key={item.mode}
                type="button"
                data-testid={item.mode === 'schedules' ? 'nav-schedules-btn' : undefined}
                onClick={() => handleSelect(item.mode)}
                aria-current={isActive ? 'page' : undefined}
                className={`shrink-0 whitespace-nowrap rounded-xl px-2.5 py-1.5 text-[12.5px] font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#00A884]/12 text-[#007A65]'
                    : 'text-[#334E68] hover:bg-[#0F2942]/5 hover:text-[#0F2942]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher (AR / EN) + Day/Night + Sound + XP + Primary CTA + Mobile menu */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <span
            dir="ltr"
            className="hidden shrink-0 whitespace-nowrap font-mono text-xs font-bold text-[#46607A] tabular-nums xl:inline"
          >
            {xp.toLocaleString('en-US')} XP
          </span>

          {/* Dedicated Two-Button Language Switcher: EN & عربي */}
          <div
            role="group"
            aria-label={t.langGroupAria}
            dir="ltr"
            className="inline-flex h-9 sm:h-10 shrink-0 items-center gap-0.5 rounded-xl border border-[#0F2942]/12 bg-white p-0.5"
          >
            <button
              type="button"
              onClick={() => onSetLang('ar')}
              aria-pressed={lang === 'ar'}
              aria-label={t.switchToArabicAria}
              className={`h-8 shrink-0 rounded-lg px-2 text-xs font-extrabold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#142D8C] ${
                lang === 'ar'
                  ? 'bg-[#142D8C] text-white shadow-xs'
                  : 'text-[#334E68] hover:bg-[#0F2942]/5 hover:text-[#0F2942]'
              }`}
            >
              عربي
            </button>
            <button
              type="button"
              onClick={() => onSetLang('en')}
              aria-pressed={lang === 'en'}
              aria-label={t.switchToEnglishAria}
              className={`h-8 shrink-0 rounded-lg px-2 font-mono text-xs font-extrabold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#142D8C] ${
                lang === 'en'
                  ? 'bg-[#142D8C] text-white shadow-xs'
                  : 'text-[#334E68] hover:bg-[#0F2942]/5 hover:text-[#0F2942]'
              }`}
            >
              EN
            </button>
          </div>

          {/* Day / Night Reading Mode Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={isDark}
            aria-label={isDark ? t.switchToLight : t.switchToDark}
            title={isDark ? t.lightLabel : t.darkLabel}
            className={`inline-flex h-9 sm:h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl border px-2.5 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D8C] ${
              isDark
                ? 'border-[#00A884]/40 bg-[#00A884]/12 text-[#007A65] hover:bg-[#00A884]/20'
                : 'border-[#0F2942]/12 bg-white text-[#334E68] hover:bg-[#0F2942]/5 hover:text-[#0F2942]'
            }`}
          >
            {isDark ? (
              <>
                <Sun className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="hidden whitespace-nowrap 2xl:inline">{t.lightLabel}</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="hidden whitespace-nowrap 2xl:inline">{t.darkLabel}</span>
              </>
            )}
          </button>

          {/* Sound Toggle */}
          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? t.muteSound : t.unmuteSound}
            title={soundEnabled ? t.soundOnTitle : t.soundOffTitle}
            className={`inline-flex h-9 sm:h-10 w-9 sm:w-10 shrink-0 items-center justify-center rounded-xl border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D8C] ${
              soundEnabled
                ? 'border-[#00A884]/35 bg-[#00A884]/10 text-[#007A65] hover:bg-[#00A884]/18'
                : 'border-[#0F2942]/12 bg-white text-[#627D98] hover:bg-[#0F2942]/5 hover:text-[#0F2942]'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleSelect(activeMode === 'exam' ? 'home' : 'exam')}
            className="hidden h-9 sm:h-10 shrink-0 items-center whitespace-nowrap rounded-xl bg-[#142D8C] px-3 text-xs font-extrabold text-white shadow-sm transition-colors hover:bg-[#0F2370] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D8C] md:inline-flex"
          >
            {activeMode === 'exam' ? t.backHome : t.startExamCta}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 sm:h-10 w-9 sm:w-10 shrink-0 items-center justify-center rounded-xl border border-[#0F2942]/12 text-[#0F2942] xl:hidden"
            aria-label={mobileMenuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5 shrink-0" /> : <Menu className="h-5 w-5 shrink-0" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label={t.mobileNavAria}
          className="border-t border-[#0F2942]/10 bg-white px-4 py-3 xl:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeMode === item.mode;
              return (
                <button
                  key={item.mode}
                  type="button"
                  onClick={() => handleSelect(item.mode)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-start text-sm font-bold ${
                    item.isHonor
                      ? isActive
                        ? 'border border-[#C99B2E] bg-[#142D8C] text-[#F4D27A]'
                        : 'border border-[#C99B2E]/45 bg-[#C99B2E]/10 text-[#8F650E]'
                      : isActive
                        ? 'bg-[#00A884]/12 text-[#007A65]'
                        : 'text-[#0F2942] hover:bg-[#0F2942]/5'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    {item.isHonor && <Award className="h-4 w-4 shrink-0" aria-hidden="true" />}
                    <span>{item.label}</span>
                  </span>
                  {isActive && (
                    <span className={`text-xs ${item.isHonor ? 'text-[#F4D27A]' : 'text-[#008F72]'}`}>
                      {t.activeBadge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
