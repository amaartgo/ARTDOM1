import React, { useEffect, useState } from 'react';
import { Pause, Play, Plus } from 'lucide-react';
import type { UniversityToolId } from '../../data/universityToolsData';
import {
  generateFiveLineSummary,
  generateStudyPlan,
} from '../../utils/universityToolsLogic';
import { soundEngine } from '../../utils/sound';
import {
  INPUT_CLS,
  LABEL_CLS,
  STAT_BOX_CLS,
  ToolActionBar,
  useLocalStorageState,
} from './toolkitShared';

interface Props {
  toolId: UniversityToolId;
  isEn: boolean;
}

const MEMORY_WORD_BANK_AR = [
  'الفرضية', 'المتغير', 'الاستبيان', 'العينة', 'التوثيق', 'المنهجية', 'التكامل', 'الوقاية',
  'المعيار', 'المؤشر', 'التحليل', 'الاستنتاج', 'الابتكار', 'الجودة', 'المرونة', 'الكفاءة',
];

const MEMORY_WORD_BANK_EN = [
  'Hypothesis', 'Variable', 'Sample', 'Protocol', 'Synthesis', 'Baseline', 'Criterion', 'Metric',
  'Empirical', 'Paradigm', 'Abstract', 'Validity', 'Rubric', 'Scope', 'Coherence', 'Audit',
];

export function StudyToolsPanel({ toolId, isEn }: Props) {
  // 21. Exam Study Planner
  const [planDays, setPlanDays] = useState(6);
  const [planChapters, setPlanChapters] = useState(10);
  const [planHours, setPlanHours] = useState(3);

  // 22. Pomodoro Timer
  const [pomoMode, setPomoMode] = useState<'25/5' | '50/10'>('25/5');
  const [pomoPhase, setPomoPhase] = useState<'focus' | 'break'>('focus');
  const [pomoRunning, setPomoRunning] = useState(false);
  const [pomoSeconds, setPomoSeconds] = useState(25 * 60);
  const [pomoSessions, setPomoSessions] = useLocalStorageState<number>('artdom_tk_pomo_sessions', 0);

  useEffect(() => {
    if (toolId !== 'pomodoro-timer' || !pomoRunning) return;
    const id = window.setInterval(() => {
      setPomoSeconds((prev) => {
        if (prev <= 1) {
          soundEngine.playBadgeUnlock();
          setPomoRunning(false);
          if (pomoPhase === 'focus') {
            setPomoSessions((s) => s + 1);
            setPomoPhase('break');
            return (pomoMode === '25/5' ? 5 : 10) * 60;
          } else {
            setPomoPhase('focus');
            return (pomoMode === '25/5' ? 25 : 50) * 60;
          }
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [toolId, pomoRunning, pomoPhase, pomoMode, setPomoSessions]);

  // 26. Cornell Notes
  const [cornellNotes, setCornellNotes] = useLocalStorageState<
    Array<{ id: string; topic: string; cues: string; notes: string; summary: string }>
  >('artdom_tk_cornell', []);
  const [cTopic, setCTopic] = useState('المحاضرة الثالثة — إدارة المخاطر');
  const [cCues, setCCues] = useState('ما تعريف الخطر؟\nما خطوات التقييم؟');
  const [cNotes, setCNotes] = useState('الخطر هو احتمال وقوع ضرر عند التعرض لمصدر تهديد. خطوات التقييم تبدأ بالرصد ثم التقدير ثم الضبط.');
  const [cSummary, setCSummary] = useState('الوقاية الاستباقية تبدأ برصد الخطر وتقدير احتماله قبل وقوعه.');

  // 29. Memory Challenge
  const [memLength, setMemLength] = useState(4);
  const [memPhase, setMemPhase] = useState<'ready' | 'show' | 'recall' | 'result'>('ready');
  const [memTarget, setMemTarget] = useState<string[]>([]);
  const [memInput, setMemInput] = useState('');
  const [memScore, setMemScore] = useState<{ correct: number; total: number } | null>(null);
  const [memBest, setMemBest] = useLocalStorageState<number>('artdom_tk_mem_best', 0);

  useEffect(() => {
    if (toolId !== 'memory-challenge' || memPhase !== 'show') return;
    const t = window.setTimeout(() => setMemPhase('recall'), 3800);
    return () => window.clearTimeout(t);
  }, [toolId, memPhase]);

  // 30. 5-Line Summary
  const [fiveLineInput, setFiveLineInput] = useState(
    'تركز المحاضرة على مبادئ التصميم التفاعلي للمنصات التعليمية. المحور الأول يتناول وضوح التسلسل البصري وتقليل التشتت. المحور الثاني يشرح أهمية التغذية الراجعة الفورية للطالب. يُعد قياس الفهم بالاختبارات القصيرة تطبيقاً عملياً مباشراً لهذه المبادئ. وفي الختام، التوازن بين الجمال والبساطة يضاعف فاعلية التعلم.',
  );

  if (toolId === 'exam-study-planner') {
    const plan = generateStudyPlan(planDays, planChapters, planHours);
    const copyText = plan
      .map((d) => `${isEn ? 'Day' : 'اليوم'} ${d.day} (${d.hours}h): ${isEn ? d.focusEn : d.focusAr}`)
      .join('\n');

    return (
      <div className="w-full min-w-0 max-w-full space-y-4">
        <div className="grid w-full min-w-0 grid-cols-1 gap-3 md:grid-cols-3">
          <div className="min-w-0">
            <label className={LABEL_CLS}>{isEn ? 'Days Left' : 'الأيام المتبقية'}</label>
            <input type="number" min={1} max={60} value={planDays} onChange={(e) => setPlanDays(Number(e.target.value))} className={INPUT_CLS} />
          </div>
          <div className="min-w-0">
            <label className={LABEL_CLS}>{isEn ? 'Chapters' : 'عدد الفصول'}</label>
            <input type="number" min={1} max={40} value={planChapters} onChange={(e) => setPlanChapters(Number(e.target.value))} className={INPUT_CLS} />
          </div>
          <div className="min-w-0">
            <label className={LABEL_CLS}>{isEn ? 'Hours / Day' : 'ساعات يومياً'}</label>
            <input type="number" step="0.5" min={0.5} max={16} value={planHours} onChange={(e) => setPlanHours(Number(e.target.value))} className={INPUT_CLS} />
          </div>
        </div>

        <div className="max-h-60 w-full min-w-0 space-y-2 overflow-y-auto pe-1">
          {plan.map((item) => (
            <div
              key={item.day}
              className="flex min-w-0 flex-wrap items-center justify-between gap-2 rounded-xl border border-[#0F2942]/10 bg-white/90 px-3.5 py-2.5 text-xs sm:gap-3"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  className={`shrink-0 rounded-lg px-2 py-1 font-mono font-black text-white ${
                    item.type === 'mock'
                      ? 'bg-[#142D8C]'
                      : item.type === 'review'
                        ? 'bg-[#0EA5E9]'
                        : 'bg-[#00A884]'
                  }`}
                >
                  {isEn ? `D${item.day}` : `يوم ${item.day}`}
                </span>
                <span className="font-bold text-[#0F2942] break-words">{isEn ? item.focusEn : item.focusAr}</span>
              </div>
              <span className="shrink-0 font-mono font-bold text-[#46607A]">{item.hours}h</span>
            </div>
          ))}
        </div>

        <ToolActionBar isEn={isEn} copyText={copyText} />
      </div>
    );
  }

  if (toolId === 'pomodoro-timer') {
    const mins = Math.floor(pomoSeconds / 60);
    const secs = pomoSeconds % 60;
    const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    const switchPreset = (m: '25/5' | '50/10') => {
      setPomoMode(m);
      setPomoRunning(false);
      setPomoPhase('focus');
      setPomoSeconds((m === '25/5' ? 25 : 50) * 60);
    };

    return (
      <div className="w-full min-w-0 max-w-full space-y-4">
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
          <div className="inline-flex max-w-full flex-wrap rounded-xl border border-[#0F2942]/15 bg-white p-1">
            {(['25/5', '50/10'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => switchPreset(m)}
                className={`rounded-lg px-3 py-1.5 text-xs font-extrabold ${
                  pomoMode === m ? 'bg-[#142D8C] text-white' : 'text-[#334E68]'
                }`}
              >
                {m === '25/5' ? (isEn ? 'Classic 25 / 5' : 'كلاسيكي 25 / 5') : isEn ? 'Deep 50 / 10' : 'عميق 50 / 10'}
              </button>
            ))}
          </div>
          <span className="rounded-xl bg-[#00A884]/15 px-3 py-1.5 text-xs font-extrabold text-[#007A65]">
            {isEn ? `Completed Cycles: ${pomoSessions}` : `الجلسات المكتملة: ${pomoSessions}`}
          </span>
        </div>

        <div className="flex w-full min-w-0 max-w-full flex-col items-center justify-center rounded-2xl border border-[#0F2942]/12 bg-white/90 px-3 py-6 text-center">
          <span className="rounded-lg bg-[#142D8C]/10 px-3 py-1 text-xs font-extrabold text-[#142D8C]">
            {pomoPhase === 'focus' ? (isEn ? 'Focus Phase' : 'وقت التركيز') : isEn ? 'Break Phase' : 'وقت الاستراحة'}
          </span>
          <p className="mt-3 font-mono text-4xl font-black text-[#0F2942] tabular-nums sm:text-5xl" dir="ltr">
            {formatted}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setPomoRunning((r) => !r);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#00A884] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#008F72]"
            >
              {pomoRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span>{pomoRunning ? (isEn ? 'Pause' : 'إيقاف مؤقت') : isEn ? 'Start' : 'ابدأ الجلسة'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPomoRunning(false);
                setPomoPhase('focus');
                setPomoSeconds((pomoMode === '25/5' ? 25 : 50) * 60);
              }}
              className="rounded-xl border border-[#0F2942]/15 bg-white px-4 py-2.5 text-xs font-extrabold text-[#334E68]"
            >
              {isEn ? 'Reset' : 'إعادة'}
            </button>
          </div>
        </div>

        <ToolActionBar
          isEn={isEn}
          copyText={`Pomodoro ${pomoMode} — ${formatted} (${pomoSessions} completed)`}
          onClear={() => setPomoSessions(0)}
        />
      </div>
    );
  }

  if (toolId === 'cornell-notes') {
    const formatted = `Topic: ${cTopic}\n\n[Cues]\n${cCues}\n\n[Notes]\n${cNotes}\n\n[Summary]\n${cSummary}`;
    return (
      <div className="w-full min-w-0 max-w-full space-y-3">
        <input value={cTopic} onChange={(e) => setCTopic(e.target.value)} placeholder={isEn ? 'Lecture Topic' : 'عنوان المحاضرة'} className={INPUT_CLS} />
        <div className="grid w-full min-w-0 grid-cols-1 gap-3 md:grid-cols-12">
          <div className="min-w-0 md:col-span-4">
            <label className={LABEL_CLS}>{isEn ? 'Cues / Questions' : 'عمود الأسئلة والمفاتيح'}</label>
            <textarea rows={5} value={cCues} onChange={(e) => setCCues(e.target.value)} className={INPUT_CLS} />
          </div>
          <div className="min-w-0 md:col-span-8">
            <label className={LABEL_CLS}>{isEn ? 'Main Lecture Notes' : 'ملاحظات المحاضرة'}</label>
            <textarea rows={5} value={cNotes} onChange={(e) => setCNotes(e.target.value)} className={INPUT_CLS} />
          </div>
        </div>
        <div className="min-w-0">
          <label className={LABEL_CLS}>{isEn ? 'Bottom Summary' : 'الملخص السفلي'}</label>
          <textarea rows={2} value={cSummary} onChange={(e) => setCSummary(e.target.value)} className={INPUT_CLS} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              if (!cTopic.trim()) return;
              setCornellNotes((prev) => [
                { id: `cn_${Date.now()}`, topic: cTopic.trim(), cues: cCues, notes: cNotes, summary: cSummary },
                ...prev.slice(0, 9),
              ]);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#142D8C] px-4 py-2 text-xs font-extrabold text-white"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{isEn ? `Save Note (${cornellNotes.length})` : `حفظ الملاحظة (${cornellNotes.length})`}</span>
          </button>
          {cornellNotes.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {cornellNotes.slice(0, 3).map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => {
                    setCTopic(n.topic);
                    setCCues(n.cues);
                    setCNotes(n.notes);
                    setCSummary(n.summary);
                  }}
                  className="rounded-lg bg-[#00A884]/12 px-2.5 py-1 text-[11px] font-bold text-[#007A65]"
                >
                  {n.topic.slice(0, 22)}
                </button>
              ))}
            </div>
          )}
        </div>

        <ToolActionBar
          isEn={isEn}
          copyText={formatted}
          onClear={() => {
            setCTopic('');
            setCCues('');
            setCNotes('');
            setCSummary('');
          }}
        />
      </div>
    );
  }

  if (toolId === 'memory-challenge') {
    const startRound = () => {
      const pool = [...(isEn ? MEMORY_WORD_BANK_EN : MEMORY_WORD_BANK_AR)].sort(() => Math.random() - 0.5);
      setMemTarget(pool.slice(0, memLength));
      setMemInput('');
      setMemScore(null);
      setMemPhase('show');
    };

    const gradeRound = () => {
      const userTokens = memInput
        .split(/[\s,،]+/)
        .map((w) => w.trim().toLowerCase())
        .filter(Boolean);
      const userSet = new Set(userTokens);
      const hits = memTarget.filter((w) => userSet.has(w.toLowerCase())).length;
      setMemScore({ correct: hits, total: memTarget.length });
      if (hits === memTarget.length && memTarget.length > memBest) {
        setMemBest(memTarget.length);
      }
      setMemPhase('result');
    };

    return (
      <div className="w-full min-w-0 max-w-full space-y-4">
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <label className="text-xs font-extrabold text-[#46607A]">{isEn ? 'Words:' : 'عدد الكلمات:'}</label>
            {[3, 4, 5, 6].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setMemLength(n)}
                className={`rounded-lg px-2.5 py-1 text-xs font-extrabold ${
                  memLength === n ? 'bg-[#142D8C] text-white' : 'bg-[#0F2942]/8 text-[#334E68]'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
          <span className="rounded-xl bg-[#00A884]/14 px-3 py-1 text-xs font-extrabold text-[#007A65]">
            {isEn ? `Best Perfect Recall: ${memBest}` : `أفضل رقم محفوظ: ${memBest}`}
          </span>
        </div>

        <div className="w-full min-w-0 max-w-full rounded-2xl border border-[#0F2942]/12 bg-white/90 p-4 text-center sm:p-5">
          {memPhase === 'ready' && (
            <button
              type="button"
              onClick={startRound}
              className="rounded-xl bg-[#00A884] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#008F72]"
            >
              {isEn ? 'Start 4-Second Memorize Drill' : 'ابدأ تحدي التذكر (4 ثوانٍ)'}
            </button>
          )}
          {memPhase === 'show' && (
            <div>
              <p className="text-xs font-bold text-[#007A65]">{isEn ? 'Memorize these words now!' : 'احفظ هذه الكلمات سريعاً!'}</p>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {memTarget.map((w) => (
                  <span key={w} className="rounded-xl bg-[#142D8C] px-3.5 py-2 text-sm font-black text-white">
                    {w}
                  </span>
                ))}
              </div>
            </div>
          )}
          {memPhase === 'recall' && (
            <div className="space-y-3">
              <p className="text-xs font-bold text-[#142D8C]">
                {isEn ? 'Type the words you remember (space or comma separated):' : 'اكتب الكلمات التي تتذكرها (بمسافة أو فاصلة):'}
              </p>
              <input value={memInput} onChange={(e) => setMemInput(e.target.value)} className={INPUT_CLS} />
              <button
                type="button"
                onClick={gradeRound}
                className="rounded-xl bg-[#142D8C] px-5 py-2 text-xs font-extrabold text-white"
              >
                {isEn ? 'Check Recall' : 'تحقق من الذاكرة'}
              </button>
            </div>
          )}
          {memPhase === 'result' && memScore && (
            <div className="space-y-2">
              <p className="text-lg font-black text-[#007A65]">
                {memScore.correct} / {memScore.total}
              </p>
              <p className="text-xs font-semibold text-[#46607A] break-words">
                {isEn ? 'Targets:' : 'الكلمات الأصلية:'} {memTarget.join(' • ')}
              </p>
              <button
                type="button"
                onClick={startRound}
                className="rounded-xl bg-[#142D8C] px-4 py-2 text-xs font-extrabold text-white"
              >
                {isEn ? 'Try Again' : 'تحدٍ جديد'}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // 30. five-line-summary
  const fiveLines = generateFiveLineSummary(fiveLineInput);
  const copyFive = fiveLines.map((l, i) => `${i + 1}. ${l}`).join('\n');

  return (
    <div className="w-full min-w-0 max-w-full space-y-4">
      <div className="min-w-0">
        <label className={LABEL_CLS}>{isEn ? 'Lecture Transcript / Notes' : 'نص المحاضرة الكامل'}</label>
        <textarea rows={4} value={fiveLineInput} onChange={(e) => setFiveLineInput(e.target.value)} className={INPUT_CLS} />
      </div>

      <div className={STAT_BOX_CLS}>
        <p className="text-xs font-extrabold text-[#142D8C]">{isEn ? '5-Line Summary' : 'ملخص المحاضرة في 5 أسطر'}</p>
        <ol className="mt-2 space-y-1.5 text-xs font-semibold text-[#0F2942] break-words">
          {fiveLines.map((line, i) => (
            <li key={i}>
              <span className="font-mono font-black text-[#007A65]">{i + 1}.</span> {line}
            </li>
          ))}
        </ol>
      </div>

      <ToolActionBar isEn={isEn} copyText={copyFive} onClear={() => setFiveLineInput('')} />
    </div>
  );
}
