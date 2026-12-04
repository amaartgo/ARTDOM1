import React, { useEffect, useState } from 'react';
import type { Language } from '../i18n/translations';

const INTRO_SESSION_KEY = 'artdom_intro_played';
const RESTORE_BG_DELAY_MS = 2750;
const TOTAL_DURATION_MS = 4850;

interface SAMotionIntroProps {
  lang?: Language;
}

function restorePlatformBackground(): void {
  if (typeof document === 'undefined') return;
  document.documentElement.style.removeProperty('background-color');
  document.body.style.removeProperty('background-color');
  const bootStyle = document.getElementById('artdom-boot-blackout');
  if (bootStyle) {
    bootStyle.remove();
  }
}

export const SAMotionIntro: React.FC<SAMotionIntroProps> = ({ lang = 'ar' }) => {
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.sessionStorage.getItem(INTRO_SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!isVisible) {
      restorePlatformBackground();
      return;
    }

    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage restriction
    }

    const restoreTimerId = window.setTimeout(() => {
      restorePlatformBackground();
    }, RESTORE_BG_DELAY_MS);

    const endTimerId = window.setTimeout(() => {
      restorePlatformBackground();
      setIsVisible(false);
    }, TOTAL_DURATION_MS);

    return () => {
      window.clearTimeout(restoreTimerId);
      window.clearTimeout(endTimerId);
      restorePlatformBackground();
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      aria-label={lang === 'en' ? 'ARTDOM Creators Platform' : 'منصة المبدعين ARTDOM'}
      aria-hidden="true"
      className="sa-boot-backdrop fixed inset-0 z-[9999] flex select-none items-center justify-center bg-[#000000]"
    >
      <style>{`
        /* Smooth Gradual Rise & Fade Bell-Curve — 4.8s (Pure #000000 & #FFFFFF)
         * 0.0s – 2.5s (0% – 52.08%): Gradual emergence from opacity 0 with cubic-bezier(0.25, 0.1, 0.25, 1) and soft white rim glow ramp
         * 2.5s – 2.8s (52.08% – 58.33%): Brief comfortable peak hold (0 0 12px 0.55 / 0 0 28px 0.22)
         * 2.8s – 4.8s (58.33% – 100.00%): Smooth Luminous Dissolve of silhouette and #000000 backdrop in parallel to reveal ARTDOM Creators Platform
         */
        @keyframes saBootBackdrop {
          0% {
            opacity: 1;
          }
          58.33% {
            opacity: 1;
            animation-timing-function: cubic-bezier(0.25, 0.1, 0.25, 1);
          }
          100% {
            opacity: 0;
          }
        }

        @keyframes saBootOledGlow {
          0% {
            opacity: 0;
            transform: scale(0.985);
            filter: brightness(0.8) drop-shadow(0 0 6px rgba(255, 255, 255, 0.05)) drop-shadow(0 0 14px rgba(255, 255, 255, 0.05));
            animation-timing-function: cubic-bezier(0.25, 0.1, 0.25, 1);
          }
          52.08% {
            opacity: 1;
            transform: scale(1.01);
            filter: brightness(1.08) drop-shadow(0 0 12px rgba(255, 255, 255, 0.55)) drop-shadow(0 0 28px rgba(255, 255, 255, 0.22));
            animation-timing-function: cubic-bezier(0.25, 0.1, 0.25, 1);
          }
          58.33% {
            opacity: 1;
            transform: scale(1.01);
            filter: brightness(1.08) drop-shadow(0 0 12px rgba(255, 255, 255, 0.55)) drop-shadow(0 0 28px rgba(255, 255, 255, 0.22));
            animation-timing-function: cubic-bezier(0.25, 0.1, 0.25, 1);
          }
          100% {
            opacity: 0;
            transform: scale(0.992);
            filter: brightness(0.8) drop-shadow(0 0 4px rgba(255, 255, 255, 0)) drop-shadow(0 0 10px rgba(255, 255, 255, 0));
          }
        }

        .sa-boot-backdrop {
          animation: saBootBackdrop 4.8s linear forwards;
          will-change: opacity;
          pointer-events: none;
        }

        .sa-boot-silhouette {
          animation: saBootOledGlow 4.8s linear forwards;
          will-change: opacity, transform, filter;
        }

        @media (prefers-reduced-motion: reduce) {
          .sa-boot-backdrop {
            animation: saBootBackdrop 0.6s cubic-bezier(0.25, 0.1, 0.25, 1) forwards;
          }
          .sa-boot-silhouette {
            animation: none;
            opacity: 1;
            transform: none;
            filter: drop-shadow(0 0 12px rgba(255, 255, 255, 0.55)) drop-shadow(0 0 28px rgba(255, 255, 255, 0.22));
          }
        }
      `}</style>

      <svg
        viewBox="0 0 240 240"
        className="sa-boot-silhouette h-36 w-36 overflow-visible sm:h-44 sm:w-44"
        aria-hidden="true"
      >
        {/* Solid pure white (#FFFFFF) SA mascot outer silhouette — no internal details or text */}
        <g fill="#FFFFFF">
          {/* Antenna */}
          <rect x="115" y="34" width="10" height="5" rx="2.5" />
          <rect x="118.2" y="21" width="3.6" height="15" rx="1.8" />
          <circle cx="120" cy="17" r="7.5" />

          {/* Ear Cups & Head */}
          <rect x="65" y="59" width="9" height="22" rx="4.5" />
          <rect x="166" y="59" width="9" height="22" rx="4.5" />
          <rect x="72" y="37" width="96" height="68" rx="33" />

          {/* Neck */}
          <rect x="108" y="99" width="24" height="11" rx="4" />

          {/* Torso */}
          <path d="M84 114 C84 106 156 106 156 114 C162 128 160 156 146 168 C134 174 106 174 94 168 C80 156 78 128 84 114 Z" />

          {/* Left Arm */}
          <circle cx="82" cy="128" r="8.5" />
          <rect
            x="69"
            y="128"
            width="9"
            height="17"
            rx="4.5"
            transform="rotate(24 73 128)"
          />
          <rect
            x="60"
            y="142"
            width="15"
            height="22"
            rx="7.5"
            transform="rotate(14 67 142)"
          />
          <circle cx="62" cy="166" r="6.8" />
          <path
            d="M57 170 Q56 177 60 179 M62 171 Q62 178 65 179 M67 169 Q68 175 69 177"
            stroke="#FFFFFF"
            strokeWidth="3.4"
            strokeLinecap="round"
            fill="none"
          />

          {/* Right Arm (Raised Wave Silhouette) */}
          <circle cx="158" cy="128" r="8.5" />
          <rect
            x="160"
            y="122"
            width="18"
            height="9"
            rx="4.5"
            transform="rotate(-24 160 126)"
          />
          <rect
            x="173"
            y="87"
            width="16"
            height="28"
            rx="8"
            transform="rotate(18 180 112)"
          />
          <ellipse cx="192" cy="80" rx="8.5" ry="7.8" />
          <path
            d="M184 82 L179 76 M187 74 L185 66 M192 72 L192 63 M197 73 L199 65 M200 77 L204 71"
            stroke="#FFFFFF"
            strokeWidth="3.6"
            strokeLinecap="round"
            fill="none"
          />

          {/* Legs & Boots */}
          <rect x="94" y="166" width="11" height="17" rx="4" />
          <path d="M87 180 C87 175 111 175 111 180 L114 202 C114 208 84 208 84 202 Z" />
          <ellipse cx="98" cy="204" rx="16" ry="7.5" />
          <ellipse cx="98" cy="209.5" rx="16.5" ry="3.2" />
          <circle cx="86" cy="197" r="3" />

          <rect x="135" y="166" width="11" height="17" rx="4" />
          <path d="M129 180 C129 175 153 175 153 180 L156 202 C156 208 126 208 126 202 Z" />
          <ellipse cx="142" cy="204" rx="16" ry="7.5" />
          <ellipse cx="142" cy="209.5" rx="16.5" ry="3.2" />
          <circle cx="154" cy="197" r="3" />
        </g>
      </svg>
    </div>
  );
};
