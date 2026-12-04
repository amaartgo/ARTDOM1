import React, { useEffect, useState } from 'react';
import {
  Award,
  Clock,
  Crown,
  Download,
  Printer,
  Sparkles,
  Trophy,
  UserPlus,
  X,
} from 'lucide-react';
import { UI_COPY, type Language } from '../i18n/translations';
import { soundEngine } from '../utils/sound';
import { ArtdomSignature, drawArtdomSignatureOnCanvas } from './ArtdomSignature';

export interface LeaderboardEntry {
  id: string;
  name: string;
  xp: number;
  rank: number;
  date: string;
}

const LEADERBOARD_STORAGE_KEY = 'artdom_top5_leaders_v1';
const CYCLE_START_STORAGE_KEY = 'artdom_leaderboard_cycle_start_v1';
const CYCLE_DURATION_MS = 72 * 60 * 60 * 1000; // 72 hours (3 days)

function loadLeaderboardEntries(): LeaderboardEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const startRaw = window.localStorage.getItem(CYCLE_START_STORAGE_KEY);
    const now = Date.now();
    let startTime = startRaw ? Number(startRaw) : NaN;

    if (Number.isNaN(startTime) || now - startTime >= CYCLE_DURATION_MS) {
      startTime = now;
      window.localStorage.setItem(CYCLE_START_STORAGE_KEY, startTime.toString());
      window.localStorage.setItem(LEADERBOARD_STORAGE_KEY, JSON.stringify([]));
      return [];
    }

    const saved = window.localStorage.getItem(LEADERBOARD_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as LeaderboardEntry[];
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch {
    // Ignore storage restrictions
  }
  return [];
}

function saveLeaderboardEntries(entries: LeaderboardEntry[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LEADERBOARD_STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage restrictions
  }
}

function getCycleRemainingTime(lang: Language): string {
  if (typeof window === 'undefined') return '72:00:00';
  try {
    const startRaw = window.localStorage.getItem(CYCLE_START_STORAGE_KEY);
    const now = Date.now();
    const startTime = startRaw ? Number(startRaw) : now;
    if (!startRaw) {
      window.localStorage.setItem(CYCLE_START_STORAGE_KEY, startTime.toString());
    }
    const elapsed = now - startTime;
    const remaining = Math.max(0, CYCLE_DURATION_MS - elapsed);

    const hours = Math.floor(remaining / (1000 * 60 * 60));
    const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((remaining % (1000 * 60)) / 1000);

    const pad = (n: number) => n.toString().padStart(2, '0');
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  } catch {
    return '72:00:00';
  }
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

async function renderLeaderboardCertificateToPngDataUrl(
  entry: LeaderboardEntry,
  lang: Language,
): Promise<string> {
  const width = 1600;
  const height = 1130;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');

  const isEn = lang === 'en';
  const headingFont = '"Cairo", sans-serif';
  const bodyFont = '"IBM Plex Sans Arabic", "Cairo", sans-serif';

  // Light & Elegant Pearl Background (White / Soft Ivory)
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#FFFFFF');
  bg.addColorStop(0.55, '#F6FBFE');
  bg.addColorStop(1, '#EEF9F6');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Outer & inner gold/emerald borders
  ctx.strokeStyle = '#C99B2E';
  ctx.lineWidth = 6;
  drawRoundedRect(ctx, 44, 44, width - 88, height - 88, 34);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(0, 168, 132, 0.45)';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, 64, 64, width - 128, height - 128, 24);
  ctx.stroke();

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
    ctx.fillStyle = '#142D8C';
    ctx.font = '900 34px "Cairo", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ARTDOM', width / 2, 136);
  }

  ctx.direction = isEn ? 'ltr' : 'rtl';
  ctx.textAlign = 'center';

  // Title
  ctx.fillStyle = '#142D8C';
  ctx.font = `900 ${isEn ? 52 : 62}px ${headingFont}`;
  ctx.fillText(
    isEn ? 'Certificate of Top Honor & Excellence' : 'شهادة شكر وتقدير رسمية - لوحة الشرف',
    width / 2,
    260,
  );

  // Gold divider
  const ruleGrad = ctx.createLinearGradient(width / 2 - 240, 0, width / 2 + 240, 0);
  ruleGrad.addColorStop(0, 'rgba(201, 155, 46, 0)');
  ruleGrad.addColorStop(0.5, '#C99B2E');
  ruleGrad.addColorStop(1, 'rgba(201, 155, 46, 0)');
  ctx.fillStyle = ruleGrad;
  ctx.fillRect(width / 2 - 240, 292, 480, 4);

  // Subtitle lead
  ctx.fillStyle = '#3B5570';
  ctx.font = `600 24px ${bodyFont}`;
  ctx.fillText(
    isEn
      ? 'This official certificate is proudly presented by ARTDOM Creators Platform to the distinguished champion:'
      : 'تمنح منصة المبدعين ARTDOM هذه الشهادة الرسمية بكل فخر واعتزاز إلى بطل لوحة الشرف المتميز:',
    width / 2,
    360,
  );

  // Student Plaque Box (Light & Elegant)
  const boxW = 960;
  const boxH = 220;
  const boxX = (width - boxW) / 2;
  const boxY = 410;

  ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
  drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 28);
  ctx.fill();
  ctx.strokeStyle = 'rgba(201, 155, 46, 0.45)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Rank Badge Tag
  ctx.fillStyle = '#007A65';
  ctx.font = `900 22px ${headingFont}`;
  ctx.fillText(
    isEn ? `RANK #${entry.rank} — TOP LEADER` : `المركز رقم ${entry.rank} — ضمن أبطال قمة التصدر`,
    width / 2,
    boxY + 54,
  );

  // Student Name
  ctx.fillStyle = '#0F2942';
  ctx.font = `900 56px ${headingFont}`;
  ctx.fillText(entry.name, width / 2, boxY + 130);

  // XP Points
  ctx.fillStyle = '#007A65';
  ctx.font = `800 26px ${bodyFont}`;
  ctx.fillText(
    isEn
      ? `Achieved Score: ${entry.xp.toLocaleString('en-US')} XP`
      : `رصيد النقاط المحقق: ${entry.xp.toLocaleString('en-US')} نقطة XP`,
    width / 2,
    boxY + 182,
  );

  // Citation text
  ctx.fillStyle = '#1E3A5F';
  ctx.font = `700 26px ${bodyFont}`;
  const citationText = isEn
    ? 'For outstanding academic excellence, exceptional dedication, and securing a top position in the ARTDOM Creators Platform leaderboard cycle.'
    : 'تثميناً لتفوقه العلمي البارز واجتهاده الاستثنائي وتواجده المرموق في صدارة لوحة الشرف لدورة منصة المبدعين ARTDOM.';
  ctx.fillText(citationText, width / 2, 710);

  const footerY = 900;

  // Gold Seal
  ctx.beginPath();
  ctx.arc(width / 2, footerY + 26, 56, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(201, 155, 46, 0.12)';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#C99B2E';
  ctx.stroke();

  ctx.fillStyle = '#142D8C';
  ctx.font = `900 18px ${headingFont}`;
  ctx.fillText('ARTDOM', width / 2, footerY + 20);
  ctx.fillStyle = '#007A65';
  ctx.font = `700 12px ${bodyFont}`;
  ctx.fillText(isEn ? 'OFFICIAL SEAL' : 'معتمد رسمياً', width / 2, footerY + 42);

  // Signature
  const sigX = isEn ? 310 : width - 310;
  ctx.fillStyle = '#007A65';
  ctx.font = `700 18px ${bodyFont}`;
  ctx.fillText(isEn ? 'Approved & Signed' : 'إدارة منصة المبدعين', sigX, footerY - 26);
  drawArtdomSignatureOnCanvas(ctx, sigX, footerY - 16, 240, '#1127A8');
  ctx.fillStyle = '#142D8C';
  ctx.font = `900 24px ${headingFont}`;
  ctx.fillText(isEn ? 'ARTDOM Creators' : 'منصة المبدعين ARTDOM', sigX, footerY + 84);

  // Platform credit
  const endX = isEn ? width - 310 : 310;
  ctx.fillStyle = '#007A65';
  ctx.font = `700 18px ${bodyFont}`;
  ctx.fillText(isEn ? 'Platform Cycle' : 'تاريخ ودورة الإصدار', endX, footerY - 6);
  ctx.fillStyle = '#0F2942';
  ctx.font = `800 24px ${headingFont}`;
  ctx.fillText(entry.date || new Date().toLocaleDateString(), endX, footerY + 34);

  return canvas.toDataURL('image/png');
}

interface TopLeaderboardViewProps {
  lang: Language;
  currentStudentXp?: number;
  onOpenExam?: () => void;
}

export function TopLeaderboardView({
  lang,
  currentStudentXp = 0,
  onOpenExam,
}: TopLeaderboardViewProps) {
  const [entries, setEntries] = useState<LeaderboardEntry[]>(() => loadLeaderboardEntries());
  const [timeLeft, setTimeLeft] = useState<string>(() => getCycleRemainingTime(lang));
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [studentNameInput, setStudentNameInput] = useState('');
  const [studentXpInput, setStudentXpInput] = useState<number>(
    currentStudentXp > 0 ? currentStudentXp : 150,
  );
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [selectedCertEntry, setSelectedCertEntry] = useState<LeaderboardEntry | null>(null);
  const [downloading, setDownloading] = useState(false);

  const isEn = lang === 'en';

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(getCycleRemainingTime(lang));
      setEntries(loadLeaderboardEntries());
    }, 1000);
    return () => window.clearInterval(interval);
  }, [lang]);

  const handleOpenSubmit = () => {
    soundEngine.playClick();
    setStudentXpInput(currentStudentXp > 0 ? currentStudentXp : 200);
    setSubmitError(null);
    setShowSubmitModal(true);
  };

  const handleAddScoreSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = studentNameInput.trim();
    if (!trimmed) {
      setSubmitError(isEn ? 'Please enter student name.' : 'الرجاء إدخال اسم الطالب.');
      return;
    }
    const xpVal = Number(studentXpInput);
    if (Number.isNaN(xpVal) || xpVal < 0) {
      setSubmitError(isEn ? 'Please enter valid XP score.' : 'الرجاء إدخال نقاط XP صحيحة.');
      return;
    }

    const current = [...entries];
    if (current.length >= 5) {
      const minXp = current[current.length - 1].xp;
      if (xpVal <= minXp) {
        setSubmitError(
          isEn
            ? `Score must exceed current 5th place (${minXp} XP) to enter Top 5.`
            : `النقاط المدخلة (${xpVal}) يجب أن تتجاوز نقاط صاحب المركز الخامس (${minXp} XP) للدخول في لوحة الشرف.`,
        );
        return;
      }
    }

    const newEntry: LeaderboardEntry = {
      id: `lead_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      name: trimmed,
      xp: xpVal,
      rank: 1,
      date: new Date().toLocaleDateString(isEn ? 'en-US' : 'ar-SA'),
    };

    current.push(newEntry);
    current.sort((a, b) => b.xp - a.xp);
    const top5 = current.slice(0, 5).map((item, idx) => ({
      ...item,
      rank: idx + 1,
    }));

    setEntries(top5);
    saveLeaderboardEntries(top5);
    soundEngine.playVictory();
    setShowSubmitModal(false);
    setStudentNameInput('');
  };

  const handleOpenCertificate = (entry: LeaderboardEntry) => {
    soundEngine.playBadgeUnlock();
    setSelectedCertEntry(entry);
  };

  const handleDownloadCertPng = async () => {
    if (!selectedCertEntry || downloading) return;
    soundEngine.playClick();
    setDownloading(true);
    try {
      const dataUrl = await renderLeaderboardCertificateToPngDataUrl(selectedCertEntry, lang);
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `ARTDOM-TopLeader-Certificate-${selectedCertEntry.name.replace(/\s+/g, '_')}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      // Ignore canvas download error
    } finally {
      setDownloading(false);
    }
  };

  const handlePrintCert = () => {
    soundEngine.playClick();
    window.print();
  };

  return (
    <section
      aria-labelledby="leaderboard-section-heading"
      className="artdom-card relative my-10 overflow-hidden rounded-3xl p-6 sm:p-10 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0F2942]/12 pb-6">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#F4D27A]/50 bg-[#F4D27A]/16 px-3.5 py-1 text-xs font-extrabold text-[#8F650E]">
              <Trophy className="h-4 w-4 text-[#C99B2E]" aria-hidden="true" />
              <span>{isEn ? 'Top 5 Elite Leaderboard' : 'لوحة شرف المتصدرين - قمة التميز'}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#00A884]/30 bg-[#00A884]/10 px-3 py-1 text-xs font-bold text-[#007A65]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isEn ? 'Cycle Reset In:' : 'متبقي على تصفير الدورة:'}</span>
              <span className="font-mono font-extrabold tabular-nums" dir="ltr">
                {timeLeft}
              </span>
            </span>
          </div>
          <h2
            id="leaderboard-section-heading"
            className="text-2xl font-black text-[#0F2942] sm:text-3xl"
          >
            {isEn ? 'Top 5 Academic Leaderboard' : 'لوحة شرف أفضل 5 متصدرين'}
          </h2>
          <p className="text-sm font-medium text-[#46607A]">
            {isEn
              ? 'Ranked automatically by highest XP achieved in active 72-hour cycle. Each leader earns an official certificate of appreciation from ARTDOM Creators Platform.'
              : 'ترتيب تنازلي لأفضل 5 طلاب حسب أعلى نقاط XP خلال دورة الـ 72 ساعة في منصة المبدعين ARTDOM.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            data-testid="open-submit-score-btn"
            onClick={handleOpenSubmit}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#142D8C] px-5 py-3 text-sm font-extrabold text-white shadow-md transition-transform hover:scale-102 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D8C]"
          >
            <UserPlus className="h-4 w-4" aria-hidden="true" />
            <span>{isEn ? 'Submit Score to Leaderboard' : 'سجل اسمك في لوحة الشرف'}</span>
          </button>
          {onOpenExam && (
            <button
              type="button"
              onClick={onOpenExam}
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#00A884] bg-white px-4 py-3 text-sm font-bold text-[#007A65] transition-colors hover:bg-[#00A884]/10"
            >
              <span>{isEn ? 'Take Exam for XP' : 'ابدأ الاختبار لاكتساب XP'}</span>
            </button>
          )}
        </div>
      </div>

      <div className="mt-6">
        {entries.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#0F2942]/20 bg-white/70 py-12 px-4 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F4D27A]/20 text-[#C99B2E]">
              <Trophy className="h-7 w-7" aria-hidden="true" />
            </div>
            <p className="mt-4 text-lg font-black text-[#0F2942]">
              {isEn
                ? 'Top 5 positions are waiting for this cycle champions...'
                : 'المراكز الخمسة بانتظار أبطال هذه الدورة.. ابدأ الاختبار وتصدر القائمة!'}
            </p>
            <p className="mt-1 max-w-md text-xs font-medium text-[#46607A]">
              {isEn
                ? 'Complete exams or submit your score to claim your place in the ARTDOM Creators Platform Hall of Fame.'
                : 'أكمل اختبارات منصة المبدعين ARTDOM وسجل نقاطك لتثبت اسمك في قمة شرف الأبطال.'}
            </p>
            {onOpenExam && (
              <button
                type="button"
                onClick={onOpenExam}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#00A884] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#008F72]"
              >
                <span>{isEn ? 'Start First Exam' : 'ابدأ الاختبار الأول الآن'}</span>
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {entries.map((item) => {
              const isFirst = item.rank === 1;
              return (
                <div
                  key={item.id}
                  className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-4 sm:p-5 transition-all ${
                    isFirst
                      ? 'border-[#F4D27A] bg-gradient-to-r from-[#F4D27A]/14 via-white to-[#00A884]/10 shadow-md'
                      : 'border-[#0F2942]/10 bg-white/90 hover:border-[#00A884]/40 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-mono text-base font-black ${
                        isFirst
                          ? 'bg-[#142D8C] text-[#F4D27A] shadow-sm'
                          : item.rank === 2
                          ? 'bg-[#007A65] text-white'
                          : item.rank === 3
                          ? 'bg-[#1FA8E0] text-white'
                          : 'bg-[#0F2942]/10 text-[#0F2942]'
                      }`}
                    >
                      {isFirst ? (
                        <Crown className="h-5 w-5 text-[#F4D27A]" aria-hidden="true" />
                      ) : (
                        `#${item.rank}`
                      )}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-base font-black text-[#0F2942] sm:text-lg">{item.name}</p>
                        {isFirst && (
                          <span className="inline-flex items-center gap-1 rounded-lg bg-[#F4D27A] px-2 py-0.5 text-[11px] font-extrabold text-[#0B1B54]">
                            <Sparkles className="h-3 w-3" aria-hidden="true" />
                            <span>{isEn ? 'Current Champion' : 'بطل الدورة الحالي'}</span>
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 font-mono text-xs font-semibold text-[#46607A]">
                        {isEn ? 'Recorded on:' : 'تاريخ التسجيل:'} {item.date}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-end">
                      <p
                        className="font-mono text-lg font-black text-[#007A65] tabular-nums sm:text-xl"
                        dir="ltr"
                      >
                        {item.xp.toLocaleString('en-US')} XP
                      </p>
                      <p className="text-[11px] font-bold text-[#46607A]">
                        {isEn ? `Rank #${item.rank} in Top 5` : `المركز ${item.rank} من 5`}
                      </p>
                    </div>

                    <button
                      type="button"
                      data-testid={`view-cert-btn-${item.rank}`}
                      onClick={() => handleOpenCertificate(item)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#C99B2E]/50 bg-gradient-to-l from-[#C99B2E]/15 to-[#F4D27A]/25 px-4 py-2.5 text-xs font-extrabold text-[#0B1B54] shadow-xs transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99B2E]"
                    >
                      <Award className="h-4 w-4 text-[#C99B2E]" aria-hidden="true" />
                      <span>{isEn ? 'View Certificate' : 'عرض الشهادة'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {showSubmitModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-[#0F2942]/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#142D8C] text-white">
                  <Trophy className="h-5 w-5 text-[#F4D27A]" aria-hidden="true" />
                </div>
                <h3 id="submit-modal-title" className="text-lg font-black text-[#0F2942]">
                  {isEn ? 'Submit to Top 5 Leaderboard' : 'التسجيل في لوحة شرف المتصدرين'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                className="rounded-xl p-1.5 text-[#46607A] hover:bg-[#0F2942]/10 hover:text-[#0F2942]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleAddScoreSubmit} className="mt-5 space-y-4">
              {submitError && (
                <div
                  role="alert"
                  className="rounded-2xl border border-red-200 bg-red-50 p-3 text-xs font-bold text-red-800"
                >
                  {submitError}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#0F2942]">
                  {isEn ? 'Student Full Name' : 'اسم الطالب الثلاثي أو اللقب'}
                </label>
                <input
                  type="text"
                  required
                  value={studentNameInput}
                  onChange={(e) => setStudentNameInput(e.target.value)}
                  placeholder={isEn ? 'e.g. Smart Assistant SA' : 'مثال: المساعد الذكي سا'}
                  className="mt-1.5 w-full rounded-xl border border-[#0F2942]/20 px-4 py-2.5 text-sm font-bold text-[#0F2942] focus:border-[#142D8C] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0F2942]">
                  {isEn ? 'XP Score' : 'مجموع نقاط الـ XP المحققة'}
                </label>
                <input
                  type="number"
                  required
                  min={1}
                  value={studentXpInput}
                  onChange={(e) => setStudentXpInput(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-[#0F2942]/20 px-4 py-2.5 font-mono text-sm font-bold text-[#007A65] focus:border-[#142D8C] focus:outline-none"
                />
                <p className="mt-1 text-[11px] font-medium text-[#46607A]">
                  {isEn
                    ? 'Score must surpass the 5th place threshold to enter the elite list.'
                    : 'يجب أن تنافس نقاطك المراكز الخمسة الأولى في اللوحة الحالية.'}
                </p>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(false)}
                  className="rounded-xl px-4 py-2 text-xs font-bold text-[#46607A] hover:bg-[#0F2942]/10"
                >
                  {isEn ? 'Cancel' : 'إلغاء'}
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#142D8C] px-5 py-2.5 text-xs font-black text-white shadow-sm hover:bg-[#0F2370]"
                >
                  {isEn ? 'Verify & Enter Leaderboard' : 'تحقق ودخول لوحة الشرف'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedCertEntry && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-6 overflow-y-auto"
        >
          <div className="relative w-full max-w-4xl rounded-3xl bg-white p-6 text-[#0F2942] shadow-2xl sm:p-8 my-auto border border-[#C99B2E]/40">
            <div className="no-print flex items-center justify-between border-b border-[#0F2942]/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C99B2E] text-white">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 id="cert-modal-title" className="text-lg font-black text-[#0F2942]">
                    {isEn ? 'Official Leaderboard Appreciation Certificate' : 'شهادة شكر وتقدير رسمية - لوحة المتصدرين'}
                  </h3>
                  <p className="text-xs text-[#007A65]">
                    {selectedCertEntry.name} · {selectedCertEntry.xp.toLocaleString('en-US')} XP · {isEn ? `Rank #${selectedCertEntry.rank}` : `المركز ${selectedCertEntry.rank}`}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  data-testid="cert-modal-download"
                  onClick={handleDownloadCertPng}
                  disabled={downloading}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#142D8C] px-3.5 py-2 text-xs font-black text-white shadow-sm hover:bg-[#0F2370] disabled:opacity-60"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{downloading ? (isEn ? 'Saving...' : 'جاري الحفظ...') : (isEn ? 'حفظ الشهادة' : 'حفظ الشهادة')}</span>
                </button>

                <button
                  type="button"
                  data-testid="cert-modal-print"
                  onClick={handlePrintCert}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#0F2942]/20 bg-white px-3.5 py-2 text-xs font-bold text-[#0F2942] hover:bg-[#0F2942]/5"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>{isEn ? 'Print Certificate' : 'طباعة الشهادة'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedCertEntry(null)}
                  className="rounded-xl p-1.5 text-[#46607A] hover:bg-[#0F2942]/10 hover:text-[#0F2942]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Light & Elegant Printable Certificate Stage (White / Soft Ivory background) */}
            <div
              dir={lang === 'en' ? 'ltr' : 'rtl'}
              lang={lang}
              className="artdom-cert-print-stage relative mt-6 overflow-hidden rounded-[2rem] border-4 border-[#C99B2E] bg-gradient-to-br from-white via-[#F6FBFE] to-[#EEF9F6] p-6 text-center text-[#0F2942] shadow-2xl sm:p-10"
            >
              <div aria-hidden="true" className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-[#00A884]/40" />

              <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
                <span className="artdom-logo-badge inline-flex items-center rounded-2xl border border-[#0F2942]/10 bg-white px-5 py-2 shadow-sm">
                  <img src="/assets/aistudio/artdom_logo_f7e2ef1d.png" alt="ARTDOM" className="h-8 w-auto object-contain" />
                </span>

                <h2 className="mt-5 text-3xl font-black text-[#142D8C] sm:text-4xl">
                  {isEn ? 'Certificate of Top Honor & Excellence' : 'شهادة شكر وتقدير رسمية'}
                </h2>

                <div aria-hidden="true" className="my-3 flex w-full max-w-xs items-center justify-center gap-3">
                  <span className="h-px flex-1 bg-gradient-to-l from-[#C99B2E] to-transparent" />
                  <Award className="h-5 w-5 text-[#C99B2E]" />
                  <span className="h-px flex-1 bg-gradient-to-r from-[#C99B2E] to-transparent" />
                </div>

                <p className="text-sm font-semibold text-[#46607A] sm:text-base">
                  {isEn
                    ? 'Proudly presented by ARTDOM Creators Platform to the distinguished champion:'
                    : 'تمنح منصة المبدعين ARTDOM هذه الشهادة الرسمية بكل فخر واعتزاز إلى بطل لوحة الشرف المتميز:'}
                </p>

                <div className="mt-5 w-full rounded-2xl border-2 border-[#C99B2E]/50 bg-white px-6 py-6 shadow-sm">
                  <span className="inline-block rounded-xl bg-[#00A884] px-3 py-1 text-xs font-black text-white">
                    {isEn ? `RANK #${selectedCertEntry.rank} IN LEADERBOARD` : `المركز رقم ${selectedCertEntry.rank} في لوحة شرف أرتدوم`}
                  </span>
                  <h3 className="mt-3 text-3xl font-black text-[#0F2942] sm:text-5xl">{selectedCertEntry.name}</h3>
                  <p className="mt-2 font-mono text-lg font-bold text-[#007A65]">
                    {isEn ? `Total Score: ${selectedCertEntry.xp.toLocaleString('en-US')} XP` : `رصيد النقاط: ${selectedCertEntry.xp.toLocaleString('en-US')} نقطة XP`}
                  </p>
                </div>

                <blockquote className="mt-6 text-sm font-bold leading-relaxed text-[#334E68] sm:text-lg">
                  {isEn
                    ? '"For outstanding academic excellence, exceptional dedication, and securing a top position in the ARTDOM Creators Platform leaderboard cycle."'
                    : '"تثميناً لتفوقه العلمي البارز واجتهاده الاستثنائي وتواجده المرموق في صدارة لوحة الشرف لدورة منصة المبدعين ARTDOM."'}
                </blockquote>

                <div className="mt-8 grid w-full items-center gap-6 border-t border-[#0F2942]/15 pt-6 sm:grid-cols-3">
                  <div className="flex flex-col items-center">
                    <span className="text-xs font-extrabold text-[#007A65]">{isEn ? 'Approved & Signed' : 'إدارة منصة المبدعين'}</span>
                    <ArtdomSignature className="mt-1 h-14 w-44 text-[#1127A8]" />
                    <span className="text-base font-black text-[#142D8C]">{isEn ? 'ARTDOM Creators' : 'منصة المبدعين ARTDOM'}</span>
                  </div>

                  <div className="flex justify-center">
                    <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border-2 border-[#C99B2E] bg-[#C99B2E]/12 text-[#142D8C]">
                      <Award className="h-5 w-5 text-[#C99B2E]" aria-hidden="true" />
                      <span className="font-mono text-[10px] font-black">ARTDOM</span>
                    </div>
                  </div>

                  <div className="flex flex-col items-center space-y-1">
                    <span className="text-xs font-extrabold text-[#007A65]">{isEn ? 'Issuance Date' : 'تاريخ الإصدار والدورة'}</span>
                    <span className="text-sm font-black text-[#0F2942]">{selectedCertEntry.date}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
