import React, { useState } from 'react';
import type { UniversityToolId } from '../../data/universityToolsData';
import { cleanPunctuation } from '../../utils/universityToolsLogic';
import {
  INPUT_CLS,
  LABEL_CLS,
  STAT_BOX_CLS,
  ToolActionBar,
} from './toolkitShared';

interface Props {
  toolId: UniversityToolId;
  isEn: boolean;
}

export function ResearchToolsPanel({ toolId, isEn }: Props) {
  // 16. Intro & Conclusion Generator
  const [icMode, setIcMode] = useState<'research' | 'presentation' | 'report'>('research');
  const [icLang, setIcLang] = useState<'ar' | 'en'>('ar');
  const [icTopic, setIcTopic] = useState('تطبيق معايير الجودة الشاملة في المشروعات الحديثة');

  // 20. Punctuation Cleaner
  const [cleanInput, setCleanInput] = useState(
    'يُعد البحث العلمي ركيزة أساسية  ،  ولذلك يجب تدقيق النصوص بعناية .كما ينبغي توحيد علامات الترقيم !',
  );
  const [normalizeAlef, setNormalizeAlef] = useState(false);

  if (toolId === 'intro-conclusion-gen') {
    const topic = icTopic.trim() || (icLang === 'en' ? 'this topic' : 'هذا الموضوع');
    const intro =
      icLang === 'en'
        ? icMode === 'presentation'
          ? `Good morning everyone. Today we examine "${topic}", a critical driver of modern performance. Over the next few minutes, we will clarify the core challenge, review key evidence, and propose actionable next steps.`
          : `In recent years, "${topic}" has attracted growing attention due to its direct impact on quality and outcomes. This paper explores the underlying principles, evaluates practical applications, and addresses the main research questions.`
        : icMode === 'presentation'
          ? `السلام عليكم ورحمة الله وبركاته. في عرضنا اليوم نناقش موضوع «${topic}»، والذي يمثل محوراً أساسياً في التطوير العملي. سنستعرض معكم خلال الدقائق القادمة أبرز التحديات، والنتائج الرئيسة، والتوصيات القابلة للتطبيق.`
          : `شهدت السنوات الأخيرة اهتماماً متزايداً بموضوع «${topic}» لما له من أثر مباشر في رفع الكفاءة وتحسين المخرجات. تهدف هذه الدراسة إلى تحليل الإطار النظري والتطبيقي للموضوع، والإجابة عن التساؤلات الرئيسة وفق منهجية علمية واضحة.`;

    const conclusion =
      icLang === 'en'
        ? `In conclusion, our analysis of "${topic}" confirms that structured planning and continuous evaluation yield measurable improvements. Thank you for your attention—we welcome any questions.`
        : `وختاماً، تؤكد هذه الخلاصة حول «${topic}» أن التخطيط المنهجي والتقييم المستمر يصنعان فارقاً ملموساً في النتائج النهائية. نأمل أن تسهم هذه المخرجات في فتح آفاق تطبيقية أوسع، وشكراً لحسن استماعكم.`;

    const combined = `${icLang === 'en' ? 'Introduction:' : 'المقدمة:'}\n${intro}\n\n${icLang === 'en' ? 'Conclusion:' : 'الخاتمة:'}\n${conclusion}`;

    return (
      <div className="w-full min-w-0 max-w-full space-y-4">
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
          <div className="inline-flex max-w-full flex-wrap rounded-xl border border-[#0F2942]/15 bg-white p-1">
            {(
              [
                ['research', isEn ? 'Research' : 'بحث علمي'],
                ['presentation', isEn ? 'Presentation' : 'عرض تقديمي'],
                ['report', isEn ? 'Project Report' : 'تقرير مشروع'],
              ] as const
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                onClick={() => setIcMode(m)}
                className={`rounded-lg px-3 py-1.5 text-xs font-extrabold ${
                  icMode === m ? 'bg-[#142D8C] text-white' : 'text-[#334E68]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="inline-flex max-w-full flex-wrap rounded-xl border border-[#0F2942]/15 bg-white p-1">
            {(['ar', 'en'] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setIcLang(l)}
                className={`rounded-lg px-3 py-1.5 text-xs font-extrabold ${
                  icLang === l ? 'bg-[#00A884] text-white' : 'text-[#334E68]'
                }`}
              >
                {l === 'ar' ? 'العربية' : 'English'}
              </button>
            ))}
          </div>
        </div>

        <div className="min-w-0">
          <label className={LABEL_CLS}>{isEn ? 'Topic / Subject' : 'عنوان الموضوع أو الفكرة'}</label>
          <input value={icTopic} onChange={(e) => setIcTopic(e.target.value)} className={INPUT_CLS} />
        </div>

        <div className="grid w-full min-w-0 grid-cols-1 gap-3 md:grid-cols-2">
          <div className={STAT_BOX_CLS} dir={icLang === 'en' ? 'ltr' : 'rtl'}>
            <p className="text-xs font-extrabold text-[#142D8C]">{icLang === 'en' ? 'Introduction' : 'المقدمة المقترحة'}</p>
            <p className="mt-2 text-xs leading-relaxed text-[#0F2942] break-words">{intro}</p>
          </div>
          <div className={STAT_BOX_CLS} dir={icLang === 'en' ? 'ltr' : 'rtl'}>
            <p className="text-xs font-extrabold text-[#007A65]">{icLang === 'en' ? 'Conclusion' : 'الخاتمة المقترحة'}</p>
            <p className="mt-2 text-xs leading-relaxed text-[#0F2942] break-words">{conclusion}</p>
          </div>
        </div>

        <ToolActionBar isEn={isEn} copyText={combined} onClear={() => setIcTopic('')} />
      </div>
    );
  }

  // 20. punctuation-cleaner
  const cleanedRes = cleanPunctuation(cleanInput, {
    collapseSpaces: true,
    fixPunctuationSpacing: true,
    normalizeAlef,
  });

  return (
    <div className="w-full min-w-0 max-w-full space-y-4">
      <div className="min-w-0">
        <label className={LABEL_CLS}>
          {isEn ? 'Raw PDF / Research Text to Clean' : 'النص المراد تنقيحه (أو المنسوخ من PDF)'}
        </label>
        <textarea rows={4} value={cleanInput} onChange={(e) => setCleanInput(e.target.value)} className={INPUT_CLS} />
      </div>

      <label className="inline-flex max-w-full cursor-pointer items-center gap-2 text-xs font-extrabold text-[#0F2942]">
        <input
          type="checkbox"
          checked={normalizeAlef}
          onChange={(e) => setNormalizeAlef(e.target.checked)}
          className="h-4 w-4 shrink-0 accent-[#00A884]"
        />
        <span>{isEn ? 'Normalize Arabic Alef (أ/إ/آ -> ا)' : 'توحيد الهمزات (أ / إ / آ ← ا)'}</span>
      </label>

      <div className={STAT_BOX_CLS}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-extrabold text-[#007A65]">{isEn ? 'Cleaned Output' : 'النص المنقّح'}</p>
          <span className="text-[11px] font-bold text-[#46607A]">
            {isEn ? `Rules triggered: ${cleanedRes.changesCount}` : `تحسينات مطبقة: ${cleanedRes.changesCount}`}
          </span>
        </div>
        <p className="mt-2 whitespace-pre-wrap text-sm font-semibold text-[#0F2942] break-words">
          {cleanedRes.cleaned}
        </p>
      </div>

      <ToolActionBar isEn={isEn} copyText={cleanedRes.cleaned} onClear={() => setCleanInput('')} />
    </div>
  );
}
