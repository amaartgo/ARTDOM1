import React, { useEffect, useState } from 'react';
import { Droplets, Eye, Trash2 } from 'lucide-react';
import type { UniversityToolId } from '../../data/universityToolsData';
import { soundEngine } from '../../utils/sound';
import {
  INPUT_CLS,
  STAT_BOX_CLS,
  ToolActionBar,
  useLocalStorageState,
} from './toolkitShared';

interface Props {
  toolId: UniversityToolId;
  isEn: boolean;
}

export function OrgToolsPanel({ toolId, isEn }: Props) {
  // 32. Eisenhower Matrix
  type QuadId = 'do' | 'schedule' | 'delegate' | 'eliminate';
  const [matrixTasks, setMatrixTasks] = useLocalStorageState<
    Array<{ id: string; title: string; quad: QuadId; done: boolean }>
  >('artdom_tk_eisenhower', [
    { id: 'em1', title: 'تسليم تقرير المختبر غداً', quad: 'do', done: false },
    { id: 'em2', title: 'بدء التحضير للاختبار النصفي', quad: 'schedule', done: false },
  ]);
  const [emTitle, setEmTitle] = useState('');
  const [emQuad, setEmQuad] = useState<QuadId>('do');

  // 33. Deadline Tracker
  const [deadlines, setDeadlines] = useLocalStorageState<
    Array<{ id: string; course: string; title: string; due: string; done: boolean }>
  >('artdom_tk_deadlines', [
    {
      id: 'dl1',
      course: 'السلامة المهنية',
      title: 'تقرير تحليل المخاطر',
      due: new Date(Date.now() + 4 * 86400000).toISOString().slice(0, 10),
      done: false,
    },
  ]);
  const [dlCourse, setDlCourse] = useState('');
  const [dlTitle, setDlTitle] = useState('');
  const [dlDue, setDlDue] = useState(new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10));

  // 37. Hydration & Eye Care
  const [waterCups, setWaterCups] = useLocalStorageState<number>('artdom_tk_water_cups', 3);
  const [eyeSeconds, setEyeSeconds] = useState(20 * 60);
  const [eyeRunning, setEyeRunning] = useState(false);

  useEffect(() => {
    if (toolId !== 'hydration-eye-care' || !eyeRunning) return;
    const id = window.setInterval(() => {
      setEyeSeconds((prev) => {
        if (prev <= 1) {
          soundEngine.playBadgeUnlock();
          setEyeRunning(false);
          return 20 * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [toolId, eyeRunning]);

  if (toolId === 'eisenhower-matrix') {
    const quads: Array<{ id: QuadId; ar: string; en: string; cls: string }> = [
      { id: 'do', ar: 'عاجل ومهم (افعل الآن)', en: 'Urgent & Important (Do)', cls: 'border-rose-300 bg-rose-50/70' },
      { id: 'schedule', ar: 'مهم وغير عاجل (جدول)', en: 'Important & Not Urgent (Plan)', cls: 'border-[#00A884]/40 bg-[#00A884]/8' },
      { id: 'delegate', ar: 'عاجل وغير مهم (فوّض)', en: 'Urgent & Not Important (Delegate)', cls: 'border-amber-300 bg-amber-50/70' },
      { id: 'eliminate', ar: 'غير عاجل وغير مهم (قلّل)', en: 'Neither (Drop/Later)', cls: 'border-[#0F2942]/15 bg-white/80' },
    ];
    const copyMatrix = matrixTasks.map((t) => `[${t.quad}] ${t.title} ${t.done ? '✓' : ''}`).join('\n');

    return (
      <div className="w-full min-w-0 max-w-full space-y-4">
        <div className="grid w-full min-w-0 grid-cols-1 gap-2 md:grid-cols-12">
          <input value={emTitle} onChange={(e) => setEmTitle(e.target.value)} placeholder={isEn ? 'Task title...' : 'أضف مهمة جامعية...'} className={`${INPUT_CLS} md:col-span-6`} />
          <select value={emQuad} onChange={(e) => setEmQuad(e.target.value as QuadId)} className={`${INPUT_CLS} md:col-span-4`}>
            {quads.map((q) => (
              <option key={q.id} value={q.id}>
                {isEn ? q.en : q.ar}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => {
              if (!emTitle.trim()) return;
              setMatrixTasks((prev) => [...prev, { id: `em_${Date.now()}`, title: emTitle.trim(), quad: emQuad, done: false }]);
              setEmTitle('');
            }}
            className="w-full rounded-xl bg-[#142D8C] px-3 py-2 text-xs font-extrabold text-white md:col-span-2"
          >
            {isEn ? 'Add' : 'إضافة'}
          </button>
        </div>

        <div className="grid w-full min-w-0 grid-cols-1 gap-3 md:grid-cols-2">
          {quads.map((q) => {
            const list = matrixTasks.filter((t) => t.quad === q.id);
            return (
              <div key={q.id} className={`w-full min-w-0 max-w-full rounded-2xl border p-3.5 ${q.cls}`}>
                <p className="text-xs font-black text-[#0F2942]">{isEn ? q.en : q.ar}</p>
                <div className="mt-2 space-y-1.5">
                  {list.map((t) => (
                    <div key={t.id} className="flex min-w-0 items-center justify-between gap-2 rounded-lg bg-white/85 px-2.5 py-1.5 text-xs">
                      <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 font-bold text-[#0F2942]">
                        <input
                          type="checkbox"
                          checked={t.done}
                          onChange={() =>
                            setMatrixTasks((prev) => prev.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))
                          }
                          className="h-3.5 w-3.5 shrink-0 accent-[#00A884]"
                        />
                        <span className={`break-words ${t.done ? 'line-through opacity-60' : ''}`}>{t.title}</span>
                      </label>
                      <button type="button" onClick={() => setMatrixTasks((prev) => prev.filter((x) => x.id !== t.id))} className="shrink-0 text-rose-600" aria-label="delete matrix task">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <ToolActionBar isEn={isEn} copyText={copyMatrix} />
      </div>
    );
  }

  if (toolId === 'deadline-tracker') {
    const sorted = [...deadlines].sort((a, b) => a.due.localeCompare(b.due));
    const copyDl = sorted.map((d) => `${d.due} | ${d.course}: ${d.title}`).join('\n');

    return (
      <div className="w-full min-w-0 max-w-full space-y-4">
        <div className="grid w-full min-w-0 grid-cols-1 gap-2 md:grid-cols-12">
          <input value={dlCourse} onChange={(e) => setDlCourse(e.target.value)} placeholder={isEn ? 'Course' : 'المادة'} className={`${INPUT_CLS} md:col-span-3`} />
          <input value={dlTitle} onChange={(e) => setDlTitle(e.target.value)} placeholder={isEn ? 'Assignment / Project' : 'الواجب أو المشروع'} className={`${INPUT_CLS} md:col-span-4`} />
          <input type="date" value={dlDue} onChange={(e) => setDlDue(e.target.value)} className={`${INPUT_CLS} md:col-span-3`} />
          <button
            type="button"
            onClick={() => {
              if (!dlTitle.trim()) return;
              setDeadlines((prev) => [...prev, { id: `dl_${Date.now()}`, course: dlCourse.trim() || 'عام', title: dlTitle.trim(), due: dlDue, done: false }]);
              setDlTitle('');
            }}
            className="w-full rounded-xl bg-[#142D8C] px-3 py-2 text-xs font-extrabold text-white md:col-span-2"
          >
            {isEn ? 'Track' : 'أضف'}
          </button>
        </div>

        <div className="w-full min-w-0 space-y-2">
          {sorted.map((item) => {
            const diffDays = Math.ceil((new Date(item.due).getTime() - Date.now()) / 86400000);
            return (
              <div key={item.id} className="flex min-w-0 flex-wrap items-center justify-between gap-2 rounded-xl border border-[#0F2942]/10 bg-white/90 px-3.5 py-2.5 text-xs">
                <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 font-bold text-[#0F2942]">
                  <input
                    type="checkbox"
                    checked={item.done}
                    onChange={() => setDeadlines((prev) => prev.map((x) => (x.id === item.id ? { ...x, done: !x.done } : x)))}
                    className="h-4 w-4 shrink-0 accent-[#00A884]"
                  />
                  <span className={`break-words ${item.done ? 'line-through opacity-60' : ''}`}>
                    [{item.course}] {item.title}
                  </span>
                </label>
                <div className="flex shrink-0 items-center gap-2">
                  <span className={`rounded-lg px-2 py-0.5 font-mono font-extrabold ${diffDays <= 1 ? 'bg-rose-100 text-rose-700' : 'bg-[#00A884]/15 text-[#007A65]'}`}>
                    {diffDays < 0 ? (isEn ? 'Overdue' : 'متأخر') : isEn ? `${diffDays}d left` : `متبقي ${diffDays} يوم`}
                  </span>
                  <button type="button" onClick={() => setDeadlines((prev) => prev.filter((x) => x.id !== item.id))} className="text-rose-600" aria-label="delete deadline">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <ToolActionBar isEn={isEn} copyText={copyDl} />
      </div>
    );
  }

  // 37. hydration-eye-care
  const mins = Math.floor(eyeSeconds / 60);
  const secs = eyeSeconds % 60;
  const eyeFormatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  const goal = 8;

  return (
    <div className="grid w-full min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
      <div className={STAT_BOX_CLS}>
        <div className="flex items-center gap-2">
          <Droplets className="h-5 w-5 shrink-0 text-[#0EA5E9]" />
          <p className="text-sm font-black text-[#0F2942]">{isEn ? 'Daily Hydration' : 'متابعة شرب الماء'}</p>
        </div>
        <p className="mt-3 font-mono text-2xl font-black text-[#142D8C] sm:text-3xl">
          {waterCups} / {goal} <span className="text-xs font-bold text-[#46607A]">{isEn ? 'cups' : 'أكواب'}</span>
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => setWaterCups((c) => Math.max(0, c - 1))} className="rounded-xl border border-[#0F2942]/15 bg-white px-4 py-1.5 text-sm font-black text-[#0F2942]">
            -
          </button>
          <button type="button" onClick={() => { soundEngine.playClick(); setWaterCups((c) => c + 1); }} className="rounded-xl bg-[#0EA5E9] px-4 py-1.5 text-sm font-black text-white">
            +1 {isEn ? 'Cup' : 'كوب'}
          </button>
        </div>
      </div>

      <div className={STAT_BOX_CLS}>
        <div className="flex items-center gap-2">
          <Eye className="h-5 w-5 shrink-0 text-[#00A884]" />
          <p className="text-sm font-black text-[#0F2942]">{isEn ? '20-20-20 Eye Rest Rule' : 'قاعدة 20-20-20 لراحة العين'}</p>
        </div>
        <p className="mt-3 font-mono text-2xl font-black text-[#007A65] sm:text-3xl" dir="ltr">
          {eyeFormatted}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setEyeRunning((r) => !r)}
            className="rounded-xl bg-[#00A884] px-4 py-1.5 text-xs font-extrabold text-white"
          >
            {eyeRunning ? (isEn ? 'Pause' : 'إيقاف') : isEn ? 'Start 20m Alert' : 'تشغيل تنبيه 20 دقيقة'}
          </button>
          <button
            type="button"
            onClick={() => {
              setEyeRunning(false);
              setEyeSeconds(20 * 60);
            }}
            className="rounded-xl border border-[#0F2942]/15 bg-white px-3 py-1.5 text-xs font-bold text-[#46607A]"
          >
            {isEn ? 'Reset' : 'إعادة'}
          </button>
        </div>
      </div>
    </div>
  );
}
