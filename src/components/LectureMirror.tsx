import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  XCircle,
  Download,
  Award,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Layers,
  Check,
  BarChart3,
  Lightbulb,
} from 'lucide-react';
import type { CourseQuestion } from '../data/courses/types';
import type { Language } from '../i18n/translations';
import { soundEngine } from '../utils/sound';

interface LectureMirrorProps {
  questions: CourseQuestion[];
  answers: Record<string, number>;
  lectureTitle?: string;
  lang: Language;
  onClose: () => void;
  onRetake: () => void;
}

export function LectureMirror({
  questions,
  answers,
  lectureTitle = 'المحاضرة الحالية',
  lang,
  onClose,
  onRetake,
}: LectureMirrorProps) {
  const [reviewAnswers, setReviewAnswers] = useState<Record<string, number>>({});
  const [downloading, setDownloading] = useState(false);

  const BackArrow = lang === 'en' ? ArrowLeft : ArrowRight;

  // Group questions by sub-axis (topic)
  const topicStats: Record<string, { total: number; correct: number }> = {};
  questions.forEach((q) => {
    const topicName = q.topic || 'المحور الأساسي للمحاضرة';
    if (!topicStats[topicName]) {
      topicStats[topicName] = { total: 0, correct: 0 };
    }
    topicStats[topicName].total += 1;
    const userAns = answers[q.id];
    if (userAns !== undefined && userAns === q.correctIndex) {
      topicStats[topicName].correct += 1;
    }
  });

  const topicsList = Object.entries(topicStats).map(([topic, stat]) => ({
    topic,
    total: stat.total,
    correct: stat.correct,
    percent: stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0,
  }));

  // Sort by mastery percent descending
  topicsList.sort((a, b) => b.percent - a.percent);

  const highestTopic = topicsList[0] ? topicsList[0].topic : 'المحور الرئيسي';
  const lowestTopic = topicsList[topicsList.length - 1]
    ? topicsList[topicsList.length - 1].topic
    : highestTopic;

  // Smart Diagnostic Insight
  const diagnosticInsight =
    topicsList.length > 1 && topicsList[0].percent !== topicsList[topicsList.length - 1].percent
      ? `أداء قوي في ${highestTopic}، ويحتاج تركيزاً أكبر على ${lowestTopic}.`
      : `أداء متميز ومتوازن في كافة محاور ${lectureTitle}، واصل هذا المستوى الرفيع.`;

  // Up to 3 wrong questions for immediate review
  const wrongQuestions = questions
    .filter((q) => {
      const userAns = answers[q.id];
      return userAns === undefined || userAns !== q.correctIndex;
    })
    .slice(0, 3);

  // Handle download shareable visual card
  const handleDownloadCard = () => {
    soundEngine.playClick();
    setDownloading(true);

    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1000;
      canvas.height = 1200;
      const ctx = canvas.getContext('2d');

      if (!ctx) {
        setDownloading(false);
        return;
      }

      // Background gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 1000, 1200);
      bgGrad.addColorStop(0, '#0F2942');
      bgGrad.addColorStop(0.5, '#142D8C');
      bgGrad.addColorStop(1, '#0B1F33');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 1000, 1200);

      // Header Banner
      ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.roundRect(60, 60, 880, 160, 24);
      ctx.fill();

      ctx.fillStyle = '#00A884';
      ctx.font = 'bold 22px system-ui, sans-serif';
      ctx.direction = 'rtl';
      ctx.fillText('منصة المبدعين ARTDOM', 100, 115);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 36px system-ui, sans-serif';
      ctx.fillText(`مرآة المحاضرة: ${lectureTitle}`, 100, 170);

      // Card Body
      ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
      ctx.roundRect(60, 250, 880, 820, 24);
      ctx.fill();

      // Diagnostic Insight section
      ctx.fillStyle = '#142D8C';
      ctx.font = 'bold 24px system-ui, sans-serif';
      ctx.fillText('الرؤية التشخيصية الذكية:', 100, 315);

      ctx.fillStyle = '#0F2942';
      ctx.font = '20px system-ui, sans-serif';
      ctx.fillText(diagnosticInsight, 100, 360);

      // Sub-axes chart section
      ctx.fillStyle = '#142D8C';
      ctx.font = 'bold 24px system-ui, sans-serif';
      ctx.fillText('مستويات الإتقان حسب المحاور الفرعية:', 100, 440);

      let startY = 490;
      topicsList.forEach((item) => {
        ctx.fillStyle = '#0F2942';
        ctx.font = 'bold 18px system-ui, sans-serif';
        ctx.fillText(item.topic, 100, startY);

        ctx.fillStyle = '#46607A';
        ctx.font = '16px system-ui, sans-serif';
        ctx.fillText(`${item.percent}%`, 850, startY);

        // Bar background
        ctx.fillStyle = '#E2E8F0';
        ctx.roundRect(100, startY + 15, 780, 14, 7);
        ctx.fill();

        // Bar fill
        ctx.fillStyle = item.percent >= 75 ? '#00A884' : item.percent >= 50 ? '#F59E0B' : '#EF4444';
        ctx.roundRect(100, startY + 15, (780 * item.percent) / 100, 14, 7);
        ctx.fill();

        startY += 85;
      });

      // Footer brand
      ctx.fillStyle = '#46607A';
      ctx.font = '16px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('تم إصدار هذه البطاقة التشخيصية حصرياً عبر منصة المبدعين ARTDOM', 500, 1015);

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `Lecture_Mirror_${Date.now()}.png`;
      link.click();
    } catch (err) {
      console.error(err);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2942]/80 p-4 backdrop-blur-md animate-fadeIn">
      <div className="artdom-card max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl p-6 sm:p-9 shadow-2xl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0F2942]/10 pb-5">
          <div className="flex items-center gap-3.5">
            <div className="artdom-cobalt-emblem flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-md">
              <Sparkles className="h-7 w-7 animate-pulse" aria-hidden="true" />
            </div>
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#007A65]">
                منصة المبدعين ARTDOM
              </span>
              <h1 className="text-2xl font-black text-[#0F2942] sm:text-3xl">مرآة المحاضرة</h1>
              <p className="text-xs font-bold text-[#46607A]">
                التقرير التشخيصي البصري الذكي لشامِل أداء جلسة ({lectureTitle})
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            className="inline-flex items-center gap-2 rounded-2xl border border-[#0F2942]/15 bg-white px-5 py-2.5 text-sm font-bold text-[#0F2942] hover:bg-[#0F2942]/5 transition-colors"
          >
            <BackArrow className="h-4 w-4" aria-hidden="true" />
            <span>العودة للرئيسية</span>
          </button>
        </div>

        <div className="mt-8 space-y-8">
          {/* First Element: Visual Strength & Weakness Chart */}
          <section aria-labelledby="chart-heading" className="rounded-2xl border border-[#0F2942]/10 bg-white/90 p-6 shadow-xs">
            <div className="flex items-center gap-2.5">
              <BarChart3 className="h-5 w-5 text-[#142D8C]" aria-hidden="true" />
              <h2 id="chart-heading" className="text-lg font-extrabold text-[#0F2942]">
                أولاً – الرسم البياني لإتقان المحاور الفرعية
              </h2>
            </div>
            <p className="mt-1 text-xs text-[#46607A]">
              تحليل دقيق نسبياً لمستويات القوة ومناطق الاحتياج للمراجعة داخل هذه المحاضرة:
            </p>

            <div className="mt-6 space-y-4">
              {topicsList.map((item) => {
                const isStrong = item.percent >= 75;
                const barColor = isStrong ? 'bg-[#00A884]' : item.percent >= 50 ? 'bg-amber-500' : 'bg-red-500';
                const badgeText = isStrong ? 'منطقة قوة' : item.percent >= 50 ? 'متوسط' : 'تحتاج مراجعة';
                const badgeClass = isStrong
                  ? 'bg-[#00A884]/12 text-[#007A65]'
                  : item.percent >= 50
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-red-100 text-red-700';

                return (
                  <div key={item.topic} className="rounded-xl border border-[#0F2942]/8 bg-white p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-extrabold text-[#0F2942]">{item.topic}</span>
                      <div className="flex items-center gap-3">
                        <span className={`rounded-lg px-2.5 py-0.5 text-xs font-bold ${badgeClass}`}>
                          {badgeText}
                        </span>
                        <span className="font-mono text-sm font-black text-[#142D8C] tabular-nums">
                          {item.percent}%
                        </span>
                      </div>
                    </div>
                    <div className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-[#0F2942]/10">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${barColor}`}
                        style={{ width: `${item.percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Second Element: Smart Diagnostic Insight */}
          <section aria-labelledby="insight-heading" className="rounded-2xl border-2 border-[#142D8C]/25 bg-gradient-to-l from-[#142D8C]/10 to-[#00A884]/10 p-6 shadow-xs">
            <div className="flex items-center gap-2.5">
              <Lightbulb className="h-6 w-6 text-[#142D8C]" aria-hidden="true" />
              <h2 id="insight-heading" className="text-lg font-extrabold text-[#0F2942]">
                ثانياً – الجملة التشخيصية الذكية
              </h2>
            </div>
            <p className="mt-3 text-base font-bold leading-relaxed text-[#0F2942] sm:text-lg">
              "{diagnosticInsight}"
            </p>
          </section>

          {/* Third Element: Immediate Error Review (3 questions max) */}
          <section aria-labelledby="review-heading" className="rounded-2xl border border-[#0F2942]/10 bg-white/90 p-6 shadow-xs">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-5 w-5 text-[#007A65]" aria-hidden="true" />
              <h2 id="review-heading" className="text-lg font-extrabold text-[#0F2942]">
                ثالثاً – مراجعة الأخطاء الفورية (تصحيح المفاهيم)
              </h2>
            </div>
            <p className="mt-1 text-xs text-[#46607A]">
              استخراج ذكي لأسئلة الأخطاء للتدريب الفوري وتثبيت المعلومة داخل نفس الشاشة:
            </p>

            <div className="mt-5 space-y-4">
              {wrongQuestions.length === 0 ? (
                <div className="rounded-2xl border border-[#00A884]/30 bg-[#00A884]/10 p-6 text-center">
                  <Award className="mx-auto h-10 w-10 text-[#007A65]" aria-hidden="true" />
                  <p className="mt-3 text-base font-extrabold text-[#007A65]">
                    أداء مثالي مبهر! إتقان كامل للمحاضرة بنسبة 100% دون أي أخطاء تذكر. واصل هذا التميز المنقطع النظير في منصة المبدعين ARTDOM.
                  </p>
                </div>
              ) : (
                wrongQuestions.map((q, qIdx) => {
                  const selectedOption = reviewAnswers[q.id];
                  const isAnswered = selectedOption !== undefined;
                  const isCorrect = selectedOption === q.correctIndex;

                  return (
                    <article key={q.id} className="rounded-2xl border border-[#0F2942]/12 bg-white p-5 shadow-xs">
                      <div className="flex items-center justify-between text-xs font-bold text-[#46607A]">
                        <span>سؤال مراجعة مركّز #{qIdx + 1} ({q.slideRef})</span>
                        <span className="text-[#142D8C]">{q.topic}</span>
                      </div>
                      <h3 className="mt-2 text-base font-extrabold text-[#0F2942]">{q.question}</h3>

                      <div className="mt-4 grid gap-2">
                        {q.options.map((opt, optIdx) => {
                          const chosen = selectedOption === optIdx;
                          const correct = optIdx === q.correctIndex;

                          let btnStyle = 'border-[#0F2942]/12 bg-white text-[#0F2942] hover:bg-[#0F2942]/5';
                          if (isAnswered) {
                            if (correct) {
                              btnStyle = 'border-[#00A884] bg-[#00A884]/15 text-[#007A65] font-extrabold';
                            } else if (chosen && !correct) {
                              btnStyle = 'border-red-500 bg-red-50 text-red-700 font-extrabold';
                            } else {
                              btnStyle = 'border-[#0F2942]/10 bg-white/50 text-[#46607A] opacity-70';
                            }
                          }

                          return (
                            <button
                              key={`${q.id}-rev-${optIdx}`}
                              type="button"
                              disabled={isAnswered}
                              onClick={() => {
                                soundEngine.playClick();
                                setReviewAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                              }}
                              className={`flex w-full items-center justify-between rounded-xl border p-3 text-start text-xs font-semibold sm:text-sm transition-all ${btnStyle}`}
                            >
                              <span>{opt}</span>
                              {isAnswered && correct && <Check className="h-4 w-4 text-[#007A65]" />}
                              {isAnswered && chosen && !correct && <XCircle className="h-4 w-4 text-red-600" />}
                            </button>
                          );
                        })}
                      </div>

                      {isAnswered && (
                        <div className={`mt-3.5 rounded-xl p-3.5 text-xs ${isCorrect ? 'bg-[#00A884]/10 text-[#007A65]' : 'bg-amber-50 text-amber-900'}`}>
                          <p className="font-extrabold">{isCorrect ? 'إجابة صحيحة! أحسنت التصحيح.' : 'توضيح المفاهيم:'}</p>
                          <p className="mt-1 leading-relaxed">{q.explanation}</p>
                        </div>
                      )}
                    </article>
                  );
                })
              )}
            </div>
          </section>

          {/* Fourth Element: Shareable Visual Card Button */}
          <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#0F2942]/15 bg-[#0F2942]/5 p-6">
            <div>
              <h2 className="text-base font-extrabold text-[#0F2942]">
                رابعاً – البطاقة المرئية التشخيصية القابلة للحفظ والمشاركة
              </h2>
              <p className="text-xs text-[#46607A]">
                احفظ ملخص مرآة المحاضرة كبطاقة مرئية مصممة خصيصاً بهوية منصة المبدعين ARTDOM لمشاركتها مع زملائك.
              </p>
            </div>

            <button
              type="button"
              onClick={handleDownloadCard}
              disabled={downloading}
              className="inline-flex items-center gap-2.5 rounded-2xl bg-[#00A884] px-6 py-3.5 text-sm font-black text-white shadow-md hover:bg-[#008F72] transition-colors disabled:opacity-50"
            >
              <Download className="h-5 w-5" aria-hidden="true" />
              <span>{downloading ? 'جاري تجهيز البطاقة...' : 'حفظ ومشاركة مرآة المحاضرة'}</span>
            </button>
          </section>

          {/* Bottom Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#0F2942]/10 pt-6">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onRetake();
              }}
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#142D8C] bg-white px-5 py-3 text-sm font-bold text-[#142D8C] hover:bg-[#142D8C]/10 transition-colors"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>إعادة جلسة الأسئلة</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onClose();
              }}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#142D8C] px-7 py-3 text-sm font-extrabold text-white hover:bg-[#0F2370] transition-colors"
            >
              <span>إنهاء ومتابعة المذاكرة</span>
              <BackArrow className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
