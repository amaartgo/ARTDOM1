import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  Copy,
  Download,
  Printer,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  buildAppreciationShareText,
  getCertificateCopy,
  getProfessorCourseTitle,
  getProfessorName,
  HONORED_PROFESSORS,
  type CertificateRecipientSelection,
  type HonoredProfessor,
} from '../data/appreciation';
import { UI_COPY, type Language } from '../i18n/translations';
import { soundEngine } from '../utils/sound';
import { ArtdomSignature, drawArtdomSignatureOnCanvas } from './ArtdomSignature';

type CertificateEdition = 'pearl' | 'royal';

interface SparkleBurstItem {
  id: number;
  leftPercent: number;
  topPercent: number;
  color: string;
  size: number;
}

interface AppreciationCertificateViewProps {
  lang: Language;
  initialSelection?: CertificateRecipientSelection;
  onExitHome: () => void;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
}

async function renderCertificateToPngDataUrl(
  selection: CertificateRecipientSelection,
  edition: CertificateEdition,
  lang: Language,
): Promise<string> {
  const width = 1600;
  const height = 1130;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');

  const isRoyal = edition === 'royal';
  const isEn = lang === 'en';
  const copy = getCertificateCopy(lang);
  const headingFont = isEn ? '"Cairo", "Inter", sans-serif' : '"Cairo", sans-serif';
  const bodyFont = isEn
    ? '"IBM Plex Sans Arabic", "Inter", sans-serif'
    : '"IBM Plex Sans Arabic", "Cairo", sans-serif';

  // Background gradient
  const bg = ctx.createLinearGradient(0, 0, width, height);
  if (isRoyal) {
    bg.addColorStop(0, '#0B1B54');
    bg.addColorStop(0.52, '#142D8C');
    bg.addColorStop(1, '#0B3A5E');
  } else {
    bg.addColorStop(0, '#FFFFFF');
    bg.addColorStop(0.55, '#F6FBFE');
    bg.addColorStop(1, '#EEF9F6');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle ambient glow circles
  const glow1 = ctx.createRadialGradient(220, 180, 20, 220, 180, 480);
  glow1.addColorStop(0, isRoyal ? 'rgba(0, 194, 168, 0.22)' : 'rgba(0, 168, 132, 0.08)');
  glow1.addColorStop(1, 'rgba(0, 168, 132, 0)');
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, width, height);

  const glow2 = ctx.createRadialGradient(width - 220, height - 180, 20, width - 220, height - 180, 500);
  glow2.addColorStop(0, isRoyal ? 'rgba(244, 210, 122, 0.16)' : 'rgba(31, 168, 224, 0.09)');
  glow2.addColorStop(1, 'rgba(31, 168, 224, 0)');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, width, height);

  // Outer gilded border & inner ornamental border
  ctx.strokeStyle = isRoyal ? '#F4D27A' : '#C99B2E';
  ctx.lineWidth = 6;
  drawRoundedRect(ctx, 44, 44, width - 88, height - 88, 34);
  ctx.stroke();

  ctx.strokeStyle = isRoyal ? 'rgba(108, 234, 214, 0.55)' : 'rgba(0, 168, 132, 0.45)';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, 64, 64, width - 128, height - 128, 24);
  ctx.stroke();

  // Optional logo badge at top
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.crossOrigin = 'anonymous';
      el.onload = () => resolve(el);
      el.onerror = reject;
      el.src = '/assets/aistudio/artdom_logo_f7e2ef1d.png';
    });
    const badgeW = 210;
    const badgeH = 66;
    const badgeX = (width - badgeW) / 2;
    const badgeY = 92;
    ctx.fillStyle = '#FFFFFF';
    drawRoundedRect(ctx, badgeX, badgeY, badgeW, badgeH, 16);
    ctx.fill();
    const scale = Math.min((badgeW - 36) / img.width, (badgeH - 22) / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    ctx.drawImage(img, badgeX + (badgeW - dw) / 2, badgeY + (badgeH - dh) / 2, dw, dh);
  } catch {
    // Fallback to clean text mark if image cannot load
    ctx.fillStyle = isRoyal ? '#F4D27A' : '#142D8C';
    ctx.font = '900 34px "Cairo", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ARTDOM', width / 2, 136);
  }

  ctx.direction = isEn ? 'ltr' : 'rtl';
  ctx.textAlign = 'center';

  // Main certificate title
  ctx.fillStyle = isRoyal ? '#F4D27A' : '#142D8C';
  ctx.font = `900 ${isEn ? 58 : 66}px ${headingFont}`;
  ctx.fillText(copy.title, width / 2, 266);

  // Decorative gold rule
  const ruleGrad = ctx.createLinearGradient(width / 2 - 240, 0, width / 2 + 240, 0);
  ruleGrad.addColorStop(0, 'rgba(201, 155, 46, 0)');
  ruleGrad.addColorStop(0.5, isRoyal ? '#F4D27A' : '#C99B2E');
  ruleGrad.addColorStop(1, 'rgba(201, 155, 46, 0)');
  ctx.fillStyle = ruleGrad;
  ctx.fillRect(width / 2 - 240, 294, 480, 4);

  // Lead line
  ctx.fillStyle = isRoyal ? '#D7E8F5' : '#3B5570';
  ctx.font = `600 ${isEn ? 23 : 26}px ${bodyFont}`;
  ctx.fillText(selection === 'all' ? copy.leadAllCanvas : copy.leadSingleCanvas, width / 2, 366);

  // Recipients area
  if (selection === 'all') {
    const cardW = 610;
    const cardH = 122;
    const gapX = 36;
    const gapY = 26;
    const startX = (width - (cardW * 2 + gapX)) / 2;
    const startY = 412;

    HONORED_PROFESSORS.forEach((prof, idx) => {
      const row = Math.floor(idx / 2);
      // RTL visual ordering puts first card on right column; LTR puts first card on left column
      const col = isEn ? idx % 2 : idx % 2 === 0 ? 1 : 0;
      const x = startX + col * (cardW + gapX);
      const y = startY + row * (cardH + gapY);

      ctx.fillStyle = isRoyal ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.94)';
      drawRoundedRect(ctx, x, y, cardW, cardH, 20);
      ctx.fill();

      ctx.strokeStyle = isRoyal ? 'rgba(244, 210, 122, 0.36)' : 'rgba(20, 45, 140, 0.16)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Accent pill bar at top center of plaque
      ctx.fillStyle = prof.accentColor;
      drawRoundedRect(ctx, x + cardW / 2 - 42, y + 14, 84, 5, 3);
      ctx.fill();

      ctx.fillStyle = isRoyal ? '#FFFFFF' : '#0F2942';
      ctx.font = `900 ${isEn ? 32 : 36}px ${headingFont}`;
      ctx.fillText(getProfessorName(prof, lang), x + cardW / 2, y + 66);

      ctx.fillStyle = isRoyal ? '#6CEAD6' : '#007A65';
      ctx.font = `700 ${isEn ? 18 : 20}px ${bodyFont}`;
      ctx.fillText(getProfessorCourseTitle(prof, lang), x + cardW / 2, y + 102);
    });
  } else {
    const prof = HONORED_PROFESSORS.find((p) => p.id === selection) ?? HONORED_PROFESSORS[0];
    const boxW = 920;
    const boxH = 216;
    const boxX = (width - boxW) / 2;
    const boxY = 430;

    ctx.fillStyle = isRoyal ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.95)';
    drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 28);
    ctx.fill();
    ctx.strokeStyle = isRoyal ? 'rgba(244, 210, 122, 0.45)' : 'rgba(201, 155, 46, 0.4)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = isRoyal ? '#FFFFFF' : '#0F2942';
    ctx.font = `900 ${isEn ? 54 : 62}px ${headingFont}`;
    ctx.fillText(getProfessorName(prof, lang), width / 2, boxY + 108);

    ctx.fillStyle = isRoyal ? '#6CEAD6' : '#007A65';
    ctx.font = `700 ${isEn ? 24 : 26}px ${bodyFont}`;
    ctx.fillText(getProfessorCourseTitle(prof, lang), width / 2, boxY + 166);
  }

  // Exact citation
  ctx.fillStyle = isRoyal ? '#F0F7FB' : '#1E3A5F';
  ctx.font = `700 ${isEn ? 25 : 28}px ${bodyFont}`;
  const citationLines = wrapCanvasText(
    ctx,
    `${copy.openQuote}${copy.citation}${copy.closeQuote}`,
    1120,
  );
  citationLines.forEach((line, idx) => {
    ctx.fillText(line, width / 2, 748 + idx * 44);
  });

  // Bottom seal + signature block
  const footerY = 928;

  // Center official gold seal
  ctx.beginPath();
  ctx.arc(width / 2, footerY + 26, 60, 0, Math.PI * 2);
  ctx.fillStyle = isRoyal ? 'rgba(244, 210, 122, 0.16)' : 'rgba(201, 155, 46, 0.12)';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = isRoyal ? '#F4D27A' : '#C99B2E';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(width / 2, footerY + 26, 48, 0, Math.PI * 2);
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = isRoyal ? '#F4D27A' : '#142D8C';
  ctx.font = `900 20px ${headingFont}`;
  ctx.fillText('ARTDOM', width / 2, footerY + 22);
  ctx.fillStyle = isRoyal ? '#6CEAD6' : '#007A65';
  ctx.font = `700 ${isEn ? 11 : 14}px ${bodyFont}`;
  ctx.fillText(copy.sealCanvasSubtitle, width / 2, footerY + 46);

  // Start column: Official Signature strictly under ARTDOM Management
  const sigX = isEn ? 310 : width - 310;
  ctx.fillStyle = isRoyal ? '#6CEAD6' : '#007A65';
  ctx.font = `700 18px ${bodyFont}`;
  ctx.fillText(copy.signedApproved, sigX, footerY - 36);

  drawArtdomSignatureOnCanvas(ctx, sigX, footerY - 26, 250, isRoyal ? '#F4D27A' : '#1127A8');

  ctx.fillStyle = isRoyal ? '#F4D27A' : '#142D8C';
  ctx.font = `900 ${isEn ? 24 : 28}px ${headingFont}`;
  ctx.fillText(copy.signerTitle, sigX, footerY + 86);

  // End column: Platform attribution
  const endX = isEn ? width - 310 : 310;
  ctx.fillStyle = isRoyal ? '#6CEAD6' : '#007A65';
  ctx.font = `700 18px ${bodyFont}`;
  ctx.fillText(copy.officialTribute, endX, footerY - 8);

  ctx.fillStyle = isRoyal ? '#FFFFFF' : '#0F2942';
  ctx.font = `800 ${isEn ? 24 : 26}px ${headingFont}`;
  ctx.fillText(copy.platformName, endX, footerY + 34);

  return canvas.toDataURL('image/png');
}

export function AppreciationCertificateView({
  lang,
  initialSelection = 'all',
  onExitHome,
}: AppreciationCertificateViewProps) {
  const [selection, setSelection] = useState<CertificateRecipientSelection>(initialSelection);
  const [edition, setEdition] = useState<CertificateEdition>('pearl');
  const [sparkles, setSparkles] = useState<SparkleBurstItem[]>([]);
  const [downloading, setDownloading] = useState(false);
  const [copied, setCopied] = useState(false);

  const t = UI_COPY[lang];
  const c = t.certificate;
  const certCopy = getCertificateCopy(lang);
  const BackArrow = lang === 'en' ? ArrowLeft : ArrowRight;

  useEffect(() => {
    setSelection(initialSelection);
  }, [initialSelection]);

  const activeProfessor: HonoredProfessor | null =
    selection === 'all' ? null : (HONORED_PROFESSORS.find((p) => p.id === selection) ?? null);

  const triggerCelebration = useCallback(() => {
    soundEngine.playBadgeUnlock();
    const palette = ['#F4D27A', '#00C2A8', '#1FA8E0', '#6C7BFF', '#D4A638'];
    const baseId = Date.now();
    const burst: SparkleBurstItem[] = Array.from({ length: 18 }, (_, i) => ({
      id: baseId + i,
      leftPercent: 8 + ((i * 19) % 84),
      topPercent: 25 + ((i * 23) % 58),
      color: palette[i % palette.length],
      size: 14 + (i % 3) * 6,
    }));
    setSparkles(burst);
    window.setTimeout(() => {
      setSparkles((prev) => prev.filter((item) => item.id < baseId));
    }, 1900);
  }, []);

  const handleDownloadPng = async () => {
    if (downloading) return;
    soundEngine.playClick();
    setDownloading(true);
    try {
      const dataUrl = await renderCertificateToPngDataUrl(selection, edition, lang);
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download =
        selection === 'all'
          ? `ARTDOM-Appreciation-Certificate-${lang}-${edition}.png`
          : `ARTDOM-Appreciation-${selection}-${lang}-${edition}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      // Ignore canvas download restriction in headless environments
    } finally {
      setDownloading(false);
    }
  };

  const handlePrint = () => {
    soundEngine.playClick();
    window.print();
  };

  const handleCopyText = async () => {
    soundEngine.playClick();
    const shareText = buildAppreciationShareText(selection, lang);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareText);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const isRoyal = edition === 'royal';

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
      {/* Top Control Card (hidden during printing) */}
      <section className="no-print artdom-card rounded-3xl p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 rounded-xl border border-[#C99B2E]/45 bg-[#C99B2E]/12 px-3 py-1 text-xs font-extrabold text-[#8F650E]">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{c.badge}</span>
            </div>
            <h1 className="text-2xl font-black text-[#0F2942] sm:text-3xl">{c.title}</h1>
            <p className="max-w-2xl text-sm font-medium text-[#46607A]">{c.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onExitHome();
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-[#0F2942]/15 bg-white px-4 py-2.5 text-sm font-bold text-[#0F2942] transition-colors hover:bg-[#0F2942]/5"
          >
            <BackArrow className="h-4 w-4" aria-hidden="true" />
            <span>{t.backHome}</span>
          </button>
        </div>

        {/* Recipient selector */}
        <div className="mt-5 border-t border-[#0F2942]/10 pt-5">
          <p className="mb-2.5 text-xs font-extrabold text-[#46607A]">{c.recipientLabel}</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              data-testid="cert-select-all"
              onClick={() => {
                soundEngine.playClick();
                setSelection('all');
              }}
              aria-pressed={selection === 'all'}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-extrabold transition-colors sm:text-sm ${
                selection === 'all'
                  ? 'border-[#142D8C] bg-[#142D8C] text-white shadow-xs'
                  : 'border-[#0F2942]/14 bg-white text-[#0F2942] hover:border-[#00A884] hover:text-[#007A65]'
              }`}
            >
              <Users className="h-4 w-4" aria-hidden="true" />
              <span>{c.allFourLabel}</span>
            </button>

            {HONORED_PROFESSORS.map((prof) => {
              const active = selection === prof.id;
              return (
                <button
                  key={prof.id}
                  type="button"
                  data-testid={`cert-select-${prof.id}`}
                  onClick={() => {
                    soundEngine.playClick();
                    setSelection(prof.id);
                  }}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-extrabold transition-colors sm:text-sm ${
                    active
                      ? 'border-[#142D8C] bg-[#142D8C] text-white shadow-xs'
                      : 'border-[#0F2942]/14 bg-white text-[#0F2942] hover:border-[#00A884] hover:text-[#007A65]'
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: prof.accentColor }}
                    aria-hidden="true"
                  />
                  <span>{getProfessorName(prof, lang)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Frame Style & Interactive Actions */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#0F2942]/10 pt-4">
          <div
            role="group"
            aria-label={c.editionGroupAria}
            className="inline-flex rounded-xl border border-[#0F2942]/14 bg-white p-1"
          >
            <button
              type="button"
              data-testid="cert-edition-pearl"
              onClick={() => {
                soundEngine.playClick();
                setEdition('pearl');
              }}
              aria-pressed={!isRoyal}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-extrabold transition-colors ${
                !isRoyal
                  ? 'bg-[#142D8C] text-white shadow-xs'
                  : 'text-[#334E68] hover:bg-[#0F2942]/5'
              }`}
            >
              {c.editionPearl}
            </button>
            <button
              type="button"
              data-testid="cert-edition-royal"
              onClick={() => {
                soundEngine.playClick();
                setEdition('royal');
              }}
              aria-pressed={isRoyal}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-extrabold transition-colors ${
                isRoyal
                  ? 'bg-[#142D8C] text-[#F4D27A] shadow-xs'
                  : 'text-[#334E68] hover:bg-[#0F2942]/5'
              }`}
            >
              {c.editionRoyal}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="cert-celebrate-btn"
              onClick={triggerCelebration}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-l from-[#C99B2E] to-[#E9BE52] px-4 py-2 text-xs font-black text-[#0B1B54] shadow-xs transition-transform hover:scale-[1.02]"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>{c.celebrateBtn}</span>
            </button>

            <button
              type="button"
              data-testid="cert-download-btn"
              onClick={handleDownloadPng}
              disabled={downloading}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#142D8C] px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#0F2370] disabled:opacity-60"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{downloading ? c.downloadingBtn : c.downloadBtn}</span>
            </button>

            <button
              type="button"
              data-testid="cert-print-btn"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#0F2942]/15 bg-white px-3.5 py-2 text-xs font-bold text-[#0F2942] transition-colors hover:bg-[#0F2942]/5"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>{c.printBtn}</span>
            </button>

            <button
              type="button"
              data-testid="cert-copy-btn"
              onClick={handleCopyText}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#00A884]/40 bg-[#00A884]/10 px-3.5 py-2 text-xs font-extrabold text-[#007A65] transition-colors hover:bg-[#00A884]/18"
            >
              {copied ? (
                <Check className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{copied ? c.copiedBtn : c.copyBtn}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Ceremonial Bilingual Appreciation Certificate Stage */}
      <article
        dir={lang === 'en' ? 'ltr' : 'rtl'}
        lang={lang}
        data-testid="appreciation-certificate-stage"
        aria-label={certCopy.ariaLabel}
        className={`artdom-cert-print-stage relative overflow-hidden rounded-[2rem] p-5 shadow-2xl sm:p-10 lg:p-12 ${
          isRoyal ? 'artdom-cert-royal' : 'artdom-cert-pearl'
        }`}
      >
        {/* Outer & Inner Ornamental Gilded Frames */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-3 rounded-[1.5rem] border-2 sm:inset-5 ${
            isRoyal ? 'border-[#F4D27A]/65' : 'border-[#C99B2E]/65'
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-5 rounded-[1.15rem] border sm:inset-7 ${
            isRoyal ? 'border-[#6CEAD6]/35' : 'border-[#00A884]/30'
          }`}
        />

        {/* Animated Celebration Sparkles */}
        {sparkles.length > 0 && (
          <div aria-hidden="true" className="no-print pointer-events-none absolute inset-0 z-20 overflow-hidden">
            {sparkles.map((sp) => (
              <span
                key={sp.id}
                className="artdom-cert-sparkle absolute"
                style={{
                  left: `${sp.leftPercent}%`,
                  top: `${sp.topPercent}%`,
                  color: sp.color,
                }}
              >
                <Sparkles style={{ width: sp.size, height: sp.size }} />
              </span>
            ))}
          </div>
        )}

        {/* Inner Certificate Content */}
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-3 py-6 text-center sm:px-6 sm:py-8">
          {/* Official ARTDOM Crest */}
          <div className="flex flex-col items-center">
            <span className="artdom-logo-badge inline-flex items-center rounded-2xl border border-[#0F2942]/10 bg-white px-5 py-2.5 shadow-sm">
              <img
                src="/assets/aistudio/artdom_logo_f7e2ef1d.png"
                alt={certCopy.logoAlt}
                className="h-8 w-auto object-contain sm:h-9"
              />
            </span>
          </div>

          {/* Certificate Title */}
          <h2 className="cert-ink-cobalt mt-5 text-3xl font-black tracking-tight sm:text-5xl">
            {certCopy.title}
          </h2>

          {/* Ornamental Gold-Emerald Divider */}
          <div aria-hidden="true" className="mt-4 flex w-full max-w-sm items-center justify-center gap-3">
            <span
              className={`h-px flex-1 ${
                isRoyal
                  ? 'bg-gradient-to-l from-[#F4D27A] to-transparent'
                  : 'bg-gradient-to-l from-[#C99B2E] to-transparent'
              }`}
            />
            <Award className={`h-5 w-5 ${isRoyal ? 'text-[#F4D27A]' : 'text-[#C99B2E]'}`} />
            <span
              className={`h-px flex-1 ${
                isRoyal
                  ? 'bg-gradient-to-r from-[#F4D27A] to-transparent'
                  : 'bg-gradient-to-r from-[#C99B2E] to-transparent'
              }`}
            />
          </div>

          <p className="cert-ink-muted mt-5 text-sm font-semibold sm:text-lg">
            {activeProfessor ? certCopy.leadSingle : certCopy.leadAll}
          </p>

          {/* Honored Professors Showcase */}
          {activeProfessor ? (
            <div className="cert-plaque mt-6 w-full max-w-2xl rounded-3xl border px-6 py-8 shadow-sm">
              <span
                className="mx-auto block h-1.5 w-16 rounded-full"
                style={{ backgroundColor: activeProfessor.accentColor }}
                aria-hidden="true"
              />
              <h3 className="cert-ink-primary mt-4 text-3xl font-black sm:text-5xl">
                {getProfessorName(activeProfessor, lang)}
              </h3>
              <p className="cert-ink-emerald mt-2.5 text-sm font-extrabold sm:text-base">
                {getProfessorCourseTitle(activeProfessor, lang)}
              </p>
            </div>
          ) : (
            <div className="mt-6 grid w-full gap-3.5 sm:grid-cols-2">
              {HONORED_PROFESSORS.map((prof) => (
                <button
                  key={prof.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setSelection(prof.id);
                  }}
                  className="cert-plaque group flex flex-col items-center rounded-2xl border px-5 py-4 text-center shadow-xs transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <span
                    className="h-1.5 w-12 rounded-full"
                    style={{ backgroundColor: prof.accentColor }}
                    aria-hidden="true"
                  />
                  <span className="cert-ink-primary mt-3 text-xl font-black sm:text-2xl">
                    {getProfessorName(prof, lang)}
                  </span>
                  <span className="cert-ink-emerald mt-1 text-xs font-bold sm:text-sm">
                    {getProfessorCourseTitle(prof, lang)}
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Exact Citation */}
          <blockquote className="cert-ink-primary mt-7 max-w-3xl text-base font-bold leading-relaxed sm:text-xl">
            {certCopy.openQuote}
            {certCopy.citation}
            {certCopy.closeQuote}
          </blockquote>

          {/* Ceremonial Footer: Issuance, Official Gilded Seal, and Management Signature */}
          <div className="mt-9 grid w-full items-center gap-6 border-t border-current/12 pt-7 sm:grid-cols-3">
            {/* Start: Official Handwritten Signature strictly under ARTDOM Management */}
            <div className="flex flex-col items-center">
              <span className="cert-ink-emerald text-xs font-extrabold">
                {certCopy.signedApproved}
              </span>
              <ArtdomSignature
                ariaLabel={certCopy.signatureAriaLabel}
                className={`mt-1 h-16 w-48 sm:h-20 sm:w-56 ${
                  isRoyal ? 'text-[#F4D27A]' : 'text-[#1127A8]'
                }`}
              />
              <span className="cert-ink-cobalt -mt-1 text-lg font-black sm:text-xl">
                {certCopy.signerTitle}
              </span>
            </div>

            {/* Center: Official Gilded ARTDOM Seal */}
            <div className="flex justify-center">
              <div
                className={`flex h-24 w-24 flex-col items-center justify-center rounded-full border-2 shadow-inner ${
                  isRoyal
                    ? 'border-[#F4D27A] bg-[#F4D27A]/14 text-[#F4D27A]'
                    : 'border-[#C99B2E] bg-[#C99B2E]/10 text-[#142D8C]'
                }`}
              >
                <Award className="h-6 w-6" aria-hidden="true" />
                <span className="mt-0.5 font-mono text-xs font-black tracking-wider">ARTDOM</span>
                <span className="cert-ink-emerald text-[10px] font-extrabold">
                  {certCopy.sealSubtitle}
                </span>
              </div>
            </div>

            {/* End: Platform Credit */}
            <div className="flex flex-col items-center space-y-1">
              <span className="cert-ink-emerald text-xs font-extrabold">
                {certCopy.officialTribute}
              </span>
              <span className="cert-ink-primary text-base font-black sm:text-lg">
                {certCopy.platformName}
              </span>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
