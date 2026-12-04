import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  Calculator,
  CalendarCheck,
  FileText,
  Presentation,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  TOOL_CATEGORIES,
  UNIVERSITY_TOOLS,
  type ToolCategoryId,
  type UniversityToolId,
} from '../data/universityToolsData';
import type { Language } from '../i18n/translations';
import { soundEngine } from '../utils/sound';
import { CalcToolsPanel } from './toolkit/CalcToolsPanel';
import { OrgToolsPanel } from './toolkit/OrgToolsPanel';
import { ResearchToolsPanel } from './toolkit/ResearchToolsPanel';
import { SkillsToolsPanel } from './toolkit/SkillsToolsPanel';
import { StudyToolsPanel } from './toolkit/StudyToolsPanel';

interface UniversityToolkitHubProps {
  lang: Language;
}

function CategoryIcon({
  category,
  className,
}: {
  category: ToolCategoryId;
  className?: string;
}) {
  switch (category) {
    case 'calc':
      return <Calculator className={className} aria-hidden="true" />;
    case 'research':
      return <FileText className={className} aria-hidden="true" />;
    case 'study':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'org':
      return <CalendarCheck className={className} aria-hidden="true" />;
    case 'skills':
      return <Presentation className={className} aria-hidden="true" />;
    default:
      return <Briefcase className={className} aria-hidden="true" />;
  }
}

export function UniversityToolkitHub({ lang }: UniversityToolkitHubProps) {
  const isEn = lang === 'en';
  const [selectedCategory, setSelectedCategory] = useState<ToolCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeToolId, setActiveToolId] = useState<UniversityToolId>('gpa-calc');

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return UNIVERSITY_TOOLS.filter((tool) => {
      const matchCat = selectedCategory === 'all' || tool.category === selectedCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        tool.titleAr.toLowerCase().includes(q) ||
        tool.titleEn.toLowerCase().includes(q) ||
        tool.descAr.toLowerCase().includes(q) ||
        tool.descEn.toLowerCase().includes(q) ||
        tool.keywords.toLowerCase().includes(q) ||
        String(tool.number) === q
      );
    });
  }, [selectedCategory, searchQuery]);

  const activeTool = useMemo(
    () => UNIVERSITY_TOOLS.find((t) => t.id === activeToolId) ?? UNIVERSITY_TOOLS[0],
    [activeToolId],
  );

  const activeIndexInFiltered = filteredTools.findIndex((t) => t.id === activeTool.id);

  const handleSelectTool = (id: UniversityToolId) => {
    soundEngine.playClick();
    setActiveToolId(id);
  };

  const handleStepTool = (delta: number) => {
    const list = filteredTools.length > 0 ? filteredTools : UNIVERSITY_TOOLS;
    const cur = list.findIndex((t) => t.id === activeTool.id);
    const nextIdx = cur < 0 ? 0 : (cur + delta + list.length) % list.length;
    handleSelectTool(list[nextIdx].id);
  };

  const activeCategoryMeta = TOOL_CATEGORIES.find((c) => c.id === activeTool.category);
  const PrevArrow = isEn ? ArrowLeft : ArrowRight;
  const NextArrow = isEn ? ArrowRight : ArrowLeft;

  return (
    <article
      aria-labelledby="university-toolkit-heading"
      data-testid="university-toolkit-hub-card"
      className="artdom-card w-full min-w-0 max-w-full space-y-5 rounded-3xl p-4 sm:p-7"
    >
      {/* Header */}
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 sm:gap-4">
        <div className="flex min-w-0 items-start gap-3 sm:gap-4">
          <div className="artdom-cobalt-emblem flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm sm:h-12 sm:w-12">
            <Briefcase className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-extrabold text-[#007A65]">
              {isEn ? 'ARTDOM Creators Platform — Student Suite' : 'منصة المبدعين ARTDOM — الحقيبة الجامعية المختارة'}
            </p>
            <h3
              id="university-toolkit-heading"
              className="mt-0.5 text-base font-black text-[#0F2942] break-words sm:text-xl"
            >
              {isEn ? 'University Toolkit Hub (16 Selected Tools)' : 'حقيبة الأدوات الجامعية (16 أداة مختارة)'}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#334E68] sm:text-sm">
              {isEn
                ? '16 fast, lightweight local browser tools for GPA, study planning, Cornell notes, deadlines, and presentation skills.'
                : '16 أداة تفاعلية خفيفة وفورية تعمل محلياً لحساب المعدل، خطط المذاكرة، ملاحظات كورنيل، تنظيم الأولويات، ومهارات الإلقاء.'}
            </p>
          </div>
        </div>

        <div className="inline-flex max-w-full items-center gap-2 rounded-2xl border border-[#00A884]/35 bg-[#00A884]/10 px-3.5 py-2 text-xs font-black text-[#007A65]">
          <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{isEn ? `${filteredTools.length} / 16 Tools Ready` : `${filteredTools.length} / 16 أداة مختارة`}</span>
        </div>
      </div>

      {/* Instant Search + Category Filters */}
      <div className="w-full min-w-0 max-w-full space-y-3 rounded-2xl border border-[#0F2942]/10 bg-white/85 p-3 sm:p-4">
        <div className="relative w-full min-w-0 max-w-full">
          <Search
            className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#46607A]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label={isEn ? 'Search 16 university tools' : 'ابحث في حقيبة الأدوات الجامعية (16 أداة)'}
            placeholder={
              isEn
                ? 'Search any tool by name, number, or keyword (GPA, Pomodoro, Cornell)...'
                : 'ابحث فوراً بالاسم أو الرقم أو الكلمة المفتاحية (معدل، بومودورو، كورنيل، ميزانية)...'
            }
            className="w-full min-w-0 max-w-full rounded-xl border border-[#0F2942]/15 bg-white py-2.5 ps-10 pe-9 text-xs font-bold text-[#0F2942] placeholder:text-[#627D98] focus:border-[#00A884] focus:outline-none focus:ring-2 focus:ring-[#00A884]/20 sm:text-sm"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label={isEn ? 'Clear search' : 'مسح البحث'}
              className="absolute top-1/2 end-2.5 -translate-y-1/2 rounded-lg p-1 text-[#46607A] hover:bg-[#0F2942]/10"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex w-full min-w-0 max-w-full flex-wrap gap-1.5" role="tablist" aria-label={isEn ? 'Tool Categories' : 'تصنيفات الأدوات'}>
          {TOOL_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedCategory(cat.id);
                }}
                className={`inline-flex max-w-full items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold transition-all ${
                  isSelected
                    ? 'bg-[#142D8C] text-white shadow-xs'
                    : 'bg-[#0F2942]/6 text-[#334E68] hover:bg-[#00A884]/15 hover:text-[#007A65]'
                }`}
              >
                <CategoryIcon category={cat.id} className="h-3.5 w-3.5 shrink-0" />
                <span>{isEn ? cat.labelEn : cat.labelAr}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Grid: Quick Tool Selector + Active Workspace */}
      <div className="grid w-full min-w-0 max-w-full grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left/Start: Quick-Pick List (5 cols on desktop) */}
        <div className="w-full min-w-0 max-w-full lg:col-span-5">
          <div className="w-full min-w-0 max-w-full rounded-2xl border border-[#0F2942]/12 bg-white/85 p-3">
            <div className="mb-2 flex items-center justify-between px-1 text-[11px] font-extrabold text-[#46607A]">
              <span>{isEn ? 'Quick Tool Picker' : 'القائمة السريعة لاختيار الأداة'}</span>
              <span className="font-mono text-[#007A65]">{filteredTools.length}</span>
            </div>

            {filteredTools.length === 0 ? (
              <div className="rounded-xl bg-[#0F2942]/5 p-5 text-center text-xs font-bold text-[#46607A]">
                {isEn ? 'No matching tools found. Try another keyword.' : 'لا توجد أداة مطابقة للبحث. جرّب كلمة أخرى.'}
              </div>
            ) : (
              <div className="grid max-h-[360px] w-full min-w-0 grid-cols-1 gap-1.5 overflow-y-auto pe-1 sm:max-h-[420px] md:grid-cols-2 lg:grid-cols-1">
                {filteredTools.map((tool) => {
                  const isActive = tool.id === activeTool.id;
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      data-testid={`toolkit-item-${tool.id}`}
                      onClick={() => handleSelectTool(tool.id)}
                      className={`flex w-full min-w-0 max-w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-start transition-all ${
                        isActive
                          ? 'border-[#142D8C] bg-[#142D8C] text-white shadow-xs'
                          : 'border-[#0F2942]/10 bg-white/90 text-[#0F2942] hover:border-[#00A884] hover:bg-[#00A884]/6'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg font-mono text-[11px] font-black ${
                            isActive
                              ? 'bg-white/20 text-white'
                              : 'bg-[#142D8C]/10 text-[#142D8C]'
                          }`}
                        >
                          {tool.number}
                        </span>
                        <span className="truncate text-xs font-extrabold">
                          {isEn ? tool.titleEn : tool.titleAr}
                        </span>
                      </div>
                      <CategoryIcon
                        category={tool.category}
                        className={`h-3.5 w-3.5 shrink-0 ${
                          isActive ? 'text-[#6CEAD6]' : 'text-[#007A65]'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right/End: Active Tool Interactive Workspace (7 cols on desktop) */}
        <div className="w-full min-w-0 max-w-full lg:col-span-7">
          <div
            data-testid="toolkit-active-workspace"
            className="flex h-full w-full min-w-0 max-w-full flex-col justify-between rounded-2xl border-2 border-[#142D8C]/20 bg-gradient-to-br from-[#142D8C]/5 via-white to-[#00A884]/6 p-3.5 sm:p-5"
          >
            <div className="w-full min-w-0 space-y-4">
              {/* Workspace Top Bar */}
              <div className="flex min-w-0 flex-wrap items-start justify-between gap-3 border-b border-[#0F2942]/10 pb-3.5">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-[#142D8C] px-2 py-0.5 font-mono text-[11px] font-black text-white">
                      #{activeTool.number}
                    </span>
                    {activeCategoryMeta && (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-[#00A884]/15 px-2.5 py-0.5 text-[11px] font-extrabold text-[#007A65]">
                        <CategoryIcon category={activeTool.category} className="h-3 w-3 shrink-0" />
                        <span>{isEn ? activeCategoryMeta.labelEn : activeCategoryMeta.labelAr}</span>
                      </span>
                    )}
                  </div>
                  <h4 className="mt-1.5 text-base font-black text-[#0F2942] break-words sm:text-lg">
                    {isEn ? activeTool.titleEn : activeTool.titleAr}
                  </h4>
                  <p className="mt-0.5 text-xs font-medium text-[#46607A] break-words">
                    {isEn ? activeTool.descEn : activeTool.descAr}
                  </p>
                </div>

                {/* Prev / Next quick stepper */}
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleStepTool(-1)}
                    aria-label={isEn ? 'Previous Tool' : 'الأداة السابقة'}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#0F2942]/15 bg-white text-[#142D8C] hover:border-[#00A884]"
                  >
                    <PrevArrow className="h-4 w-4" />
                  </button>
                  <span className="font-mono text-[11px] font-bold text-[#46607A] tabular-nums" dir="ltr">
                    {activeIndexInFiltered >= 0 ? activeIndexInFiltered + 1 : 1}/
                    {filteredTools.length || 16}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleStepTool(1)}
                    aria-label={isEn ? 'Next Tool' : 'الأداة التالية'}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#0F2942]/15 bg-white text-[#142D8C] hover:border-[#00A884]"
                  >
                    <NextArrow className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Dynamic Interactive Tool Body */}
              <div className="w-full min-w-0 max-w-full">
                {activeTool.category === 'calc' && (
                  <CalcToolsPanel toolId={activeTool.id} isEn={isEn} />
                )}
                {activeTool.category === 'research' && (
                  <ResearchToolsPanel toolId={activeTool.id} isEn={isEn} />
                )}
                {activeTool.category === 'study' && (
                  <StudyToolsPanel toolId={activeTool.id} isEn={isEn} />
                )}
                {activeTool.category === 'org' && (
                  <OrgToolsPanel toolId={activeTool.id} isEn={isEn} />
                )}
                {activeTool.category === 'skills' && (
                  <SkillsToolsPanel toolId={activeTool.id} isEn={isEn} />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
