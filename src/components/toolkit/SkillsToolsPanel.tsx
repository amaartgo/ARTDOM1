import React, { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import {
  BOOSTER_SCENARIOS,
  type UniversityToolId,
} from '../../data/universityToolsData';
import {
  INPUT_CLS,
  ToolActionBar,
} from './toolkitShared';

interface Props {
  toolId: UniversityToolId;
  isEn: boolean;
}

export function SkillsToolsPanel({ toolId, isEn }: Props) {
  // 43. Speech Pacer
  const [speechText, setSpeechText] = useState(
    'السلام عليكم جميعاً. في عرضنا اليوم نستعرض خطة تحسين الأداء خطوة بخطوة، مع التركيز على النتائج القابلة للقياس والتطبيق العملي.',
  );
  const [speechWpm, setSpeechWpm] = useState(125);
  const [pacerRunning, setPacerRunning] = useState(false);
  const [pacerIdx, setPacerIdx] = useState(0);

  const speechWords = useMemo(
    () => speechText.trim().split(/\s+/).filter(Boolean),
    [speechText],
  );

  useEffect(() => {
    if (toolId !== 'speech-pacer' || !pacerRunning || speechWords.length === 0) return;
    const msPerWord = Math.max(180, Math.round(60000 / Math.max(60, speechWpm)));
    const id = window.setInterval(() => {
      setPacerIdx((prev) => {
        if (prev + 1 >= speechWords.length) {
          setPacerRunning(false);
          return 0;
        }
        return prev + 1;
      });
    }, msPerWord);
    return () => window.clearInterval(id);
  }, [toolId, pacerRunning, speechWpm, speechWords.length]);

  // 50. Academic Booster
  const [boosterId, setBoosterId] = useState(BOOSTER_SCENARIOS[0].id);
  const [boosterChecks, setBoosterChecks] = useState<Record<number, boolean>>({});

  if (toolId === 'speech-pacer') {
    const estSeconds = Math.ceil((speechWords.length / Math.max(60, speechWpm)) * 60);
    const pacedScript = speechWords
      .map((w, i) => (i > 0 && i % 14 === 0 ? `[تنفّس ⏸] ${w}` : w))
      .join(' ');

    return (
      <div className="w-full min-w-0 max-w-full space-y-4">
        <textarea rows={3} value={speechText} onChange={(e) => { setSpeechText(e.target.value); setPacerIdx(0); }} className={INPUT_CLS} />

        <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 max-w-full flex-wrap items-center gap-2">
            {[
              [105, isEn ? 'Calm (105 WPM)' : 'هادئ (105)'],
              [130, isEn ? 'Steady (130 WPM)' : 'متزن (130)'],
              [160, isEn ? 'Brisk (160 WPM)' : 'سريع (160)'],
            ].map(([wpm, label]) => (
              <button
                key={wpm}
                type="button"
                onClick={() => setSpeechWpm(Number(wpm))}
                className={`rounded-xl px-3 py-1.5 text-xs font-extrabold ${
                  speechWpm === wpm ? 'bg-[#142D8C] text-white' : 'bg-[#0F2942]/8 text-[#334E68]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <span className="font-mono text-xs font-black text-[#007A65]">
            {speechWords.length} {isEn ? 'words' : 'كلمة'} • ~{estSeconds}s
          </span>
        </div>

        <div className="w-full min-w-0 max-w-full rounded-2xl border-2 border-[#00A884]/35 bg-white/95 p-4 text-center">
          <p className="text-xs font-bold text-[#46607A]">{isEn ? 'Live Teleprompter Cue' : 'شاشة التلقين المتزن'}</p>
          <p className="my-2 text-xl font-black text-[#142D8C] break-words sm:text-2xl">
            {speechWords[pacerIdx] ?? '—'}
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <button type="button" onClick={() => setPacerRunning((r) => !r)} className="inline-flex items-center gap-1.5 rounded-xl bg-[#00A884] px-4 py-2 text-xs font-extrabold text-white">
              {pacerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{pacerRunning ? (isEn ? 'Pause' : 'إيقاف') : isEn ? 'Start Pacer' : 'ابدأ التدريب'}</span>
            </button>
            <button type="button" onClick={() => { setPacerRunning(false); setPacerIdx(0); }} className="rounded-xl border border-[#0F2942]/15 bg-white px-3 py-2 text-xs font-bold text-[#334E68]" aria-label="reset pacer">
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <ToolActionBar isEn={isEn} copyText={pacedScript} onClear={() => setSpeechText('')} />
      </div>
    );
  }

  // 50. academic-booster
  const scenario = BOOSTER_SCENARIOS.find((s) => s.id === boosterId) ?? BOOSTER_SCENARIOS[0];
  const steps = isEn ? scenario.stepsEn : scenario.stepsAr;
  const copyBoost = `${isEn ? scenario.affirmationEn : scenario.affirmationAr}\n${steps.map((s) => `• ${s}`).join('\n')}`;

  return (
    <div className="w-full min-w-0 max-w-full space-y-4">
      <div className="flex w-full min-w-0 max-w-full flex-wrap gap-1.5">
        {BOOSTER_SCENARIOS.map((sc) => (
          <button
            key={sc.id}
            type="button"
            onClick={() => { setBoosterId(sc.id); setBoosterChecks({}); }}
            className={`rounded-xl px-3 py-1.5 text-xs font-extrabold ${
              boosterId === sc.id ? 'bg-[#142D8C] text-white' : 'bg-[#0F2942]/8 text-[#334E68]'
            }`}
          >
            {isEn ? sc.labelEn : sc.labelAr}
          </button>
        ))}
      </div>

      <div className="w-full min-w-0 max-w-full rounded-2xl border border-[#00A884]/35 bg-gradient-to-br from-[#142D8C]/8 to-[#00A884]/10 p-4">
        <p className="text-sm font-black text-[#0F2942] break-words">
          «{isEn ? scenario.affirmationEn : scenario.affirmationAr}»
        </p>
      </div>

      <div className="w-full min-w-0 space-y-2">
        {steps.map((step, i) => (
          <label key={i} className="flex w-full min-w-0 max-w-full cursor-pointer items-center gap-2.5 rounded-xl border border-[#0F2942]/10 bg-white/90 px-3.5 py-2.5 text-xs font-bold text-[#0F2942]">
            <input
              type="checkbox"
              checked={!!boosterChecks[i]}
              onChange={() => setBoosterChecks((prev) => ({ ...prev, [i]: !prev[i] }))}
              className="h-4 w-4 shrink-0 accent-[#00A884]"
            />
            <span className={`break-words ${boosterChecks[i] ? 'line-through opacity-60' : ''}`}>{step}</span>
          </label>
        ))}
      </div>

      <ToolActionBar isEn={isEn} copyText={copyBoost} />
    </div>
  );
}
