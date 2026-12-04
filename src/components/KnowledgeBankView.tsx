import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Cpu,
  Globe,
  Languages,
  Library,
  Scale,
  Search,
  ShieldCheck,
  Shuffle,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ALL_KNOWLEDGE_FACTS,
  KNOWLEDGE_SUBJECTS,
  TOTAL_KNOWLEDGE_FACTS,
  countSubjectProgress,
  filterKnowledgeFacts,
  getKnowledgeSubjectMeta,
  getSubjectKnowledgeFacts,
  loadKnowledgeProgress,
  paginateKnowledgeFacts,
  pickNextRandomFact,
  saveKnowledgeProgress,
  toggleKnowledgeId,
  type KnowledgeBankProgress,
  type KnowledgeStatusFilter,
} from '../data/knowledgeBank/registry';
import type { KnowledgeFact, KnowledgeSubjectId } from '../data/knowledgeBank/types';
import { UI_COPY, type Language } from '../i18n/translations';
import { soundEngine } from '../utils/sound';

const PAGE_SIZE = 20;

interface KnowledgeBankViewProps {
  lang: Language;
  initialSubject?: KnowledgeSubjectId;
  onExitHome: () => void;
}

function SubjectIcon({
  subjectId,
  className,
}: {
  subjectId: KnowledgeSubjectId;
  className?: string;
}) {
  switch (subjectId) {
    case 'ohs':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'ethics':
      return <Scale className={className} aria-hidden="true" />;
    case 'mgt':
      return <Briefcase className={className} aria-hidden="true" />;
    case 'cis':
      return <Cpu className={className} aria-hidden="true" />;
    case 'english':
      return <Languages className={className} aria-hidden="true" />;
  }
}

export function KnowledgeBankView({
  lang,
  initialSubject = 'ohs',
  onExitHome,
}: KnowledgeBankViewProps) {
  const [activeSubject, setActiveSubject] = useState<KnowledgeSubjectId>(initialSubject);
  const [categoryIndex, setCategoryIndex] = useState<number | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<KnowledgeStatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchAllSubjects, setSearchAllSubjects] = useState(false);
  const [page, setPage] = useState(1);
  const [progress, setProgress] = useState<KnowledgeBankProgress>(() => loadKnowledgeProgress());
  const [spotlightId, setSpotlightId] = useState<string>(
    () => getSubjectKnowledgeFacts(initialSubject)[0]?.id ?? ALL_KNOWLEDGE_FACTS[0].id,
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const t = UI_COPY[lang];
  const kb = t.knowledge;
  const BackArrow = lang === 'en' ? ArrowLeft : ArrowRight;
  const PrevIcon = lang === 'en' ? ChevronLeft : ChevronRight;
  const NextIcon = lang === 'en' ? ChevronRight : ChevronLeft;

  useEffect(() => {
    setActiveSubject(initialSubject);
    setCategoryIndex('all');
    setStatusFilter('all');
    setPage(1);
    const first = getSubjectKnowledgeFacts(initialSubject)[0];
    if (first) setSpotlightId(first.id);
  }, [initialSubject]);

  useEffect(() => {
    saveKnowledgeProgress(progress);
  }, [progress]);

  const activeSubjectMeta = useMemo(
    () => getKnowledgeSubjectMeta(activeSubject),
    [activeSubject],
  );

  const subjectFacts = useMemo(
    () => getSubjectKnowledgeFacts(activeSubject),
    [activeSubject],
  );

  const readSet = useMemo(() => new Set(progress.readIds), [progress.readIds]);
  const bookmarkedSet = useMemo(() => new Set(progress.bookmarkedIds), [progress.bookmarkedIds]);

  const spotlightFact: KnowledgeFact = useMemo(() => {
    const found = subjectFacts.find((f) => f.id === spotlightId);
    return found ?? subjectFacts[0];
  }, [subjectFacts, spotlightId]);

  const filteredFacts = useMemo(
    () =>
      filterKnowledgeFacts({
        subjectId: activeSubject,
        searchAllSubjects,
        categoryIndex,
        status: statusFilter,
        query: searchQuery,
        readIds: progress.readIds,
        bookmarkedIds: progress.bookmarkedIds,
      }),
    [
      activeSubject,
      searchAllSubjects,
      categoryIndex,
      statusFilter,
      searchQuery,
      progress.readIds,
      progress.bookmarkedIds,
    ],
  );

  const paginated = useMemo(
    () => paginateKnowledgeFacts(filteredFacts, page, PAGE_SIZE),
    [filteredFacts, page],
  );

  const activeSubjectReadCount = useMemo(
    () => countSubjectProgress(activeSubject, progress.readIds),
    [activeSubject, progress.readIds],
  );

  const activeSubjectSavedCount = useMemo(
    () => countSubjectProgress(activeSubject, progress.bookmarkedIds),
    [activeSubject, progress.bookmarkedIds],
  );

  const handleSwitchSubject = (nextId: KnowledgeSubjectId) => {
    soundEngine.playClick();
    setActiveSubject(nextId);
    setCategoryIndex('all');
    setStatusFilter('all');
    setSearchAllSubjects(false);
    setPage(1);
    const nextPool = getSubjectKnowledgeFacts(nextId);
    const picked = pickNextRandomFact(nextPool);
    if (picked) setSpotlightId(picked.id);
  };

  const handleToggleRead = (factId: string) => {
    soundEngine.playClick();
    setProgress((prev) => ({
      ...prev,
      readIds: toggleKnowledgeId(prev.readIds, factId),
    }));
  };

  const handleToggleBookmark = (factId: string) => {
    soundEngine.playClick();
    setProgress((prev) => ({
      ...prev,
      bookmarkedIds: toggleKnowledgeId(prev.bookmarkedIds, factId),
    }));
  };

  const handleShuffleSpotlight = () => {
    soundEngine.playClick();
    const picked = pickNextRandomFact(subjectFacts, spotlightFact.id);
    if (picked) setSpotlightId(picked.id);
  };

  const handleCopyFact = async (fact: KnowledgeFact) => {
    soundEngine.playClick();
    const title = lang === 'en' ? fact.titleEn : fact.titleAr;
    const body = lang === 'en' ? fact.factEn : fact.factAr;
    const example = lang === 'en' ? fact.exampleEn : fact.exampleAr;
    const subjectMeta = getKnowledgeSubjectMeta(fact.subjectId);
    const subjectName = lang === 'en' ? subjectMeta.titleEn : subjectMeta.titleAr;
    const text = `${subjectName} (#${fact.number}) — ${title}\n${body}\n${kb.exampleLabel}: ${example}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
    setCopiedId(fact.id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === fact.id ? null : current));
    }, 1800);
  };

  const handlePageChange = (nextPage: number) => {
    soundEngine.playClick();
    setPage(nextPage);
    const listAnchor = document.getElementById('kb-facts-list-top');
    if (listAnchor) {
      listAnchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const getPageNumbers = (current: number, total: number): number[] => {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
    const pages = new Set<number>([1, total, current, current - 1, current + 1]);
    if (current <= 3) {
      pages.add(2);
      pages.add(3);
      pages.add(4);
    }
    if (current >= total - 2) {
      pages.add(total - 1);
      pages.add(total - 2);
      pages.add(total - 3);
    }
    return Array.from(pages)
      .filter((n) => n >= 1 && n <= total)
      .sort((a, b) => a - b);
  };

  const pageNumbers = getPageNumbers(paginated.safePage, paginated.totalPages);
  const showingGlobalSearch = searchAllSubjects && searchQuery.trim().length > 0;

  return (
    <div
      className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 sm:py-9"
      data-testid="knowledge-bank-view"
    >
      {/* Top Header & Global Overview */}
      <section className="artdom-card rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#007A65]">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onExitHome();
                }}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#0F2942]/12 bg-white px-3 py-1.5 text-xs font-bold text-[#0F2942] transition-colors hover:bg-[#0F2942]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D8C]"
              >
                <BackArrow className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.backHome}</span>
              </button>
              <span>{kb.kicker}</span>
            </div>

            <h1 className="text-2xl font-black leading-tight text-[#0F2942] sm:text-3xl lg:text-4xl">
              {kb.title}
            </h1>
            <p className="text-sm leading-relaxed text-[#334E68] sm:text-base">{kb.subtitle}</p>
          </div>

          {/* Crisp Tabular Progress Metrics */}
          <dl className="grid shrink-0 grid-cols-3 gap-3 rounded-2xl border border-[#0F2942]/10 bg-white/85 px-4 py-3.5 text-center sm:min-w-[290px]">
            <div>
              <dt className="text-[11px] font-semibold text-[#46607A]">{kb.statTotalLabel}</dt>
              <dd
                className="mt-0.5 font-mono text-lg font-black text-[#142D8C] tabular-nums sm:text-xl"
                dir="ltr"
                data-testid="kb-total-count"
              >
                {TOTAL_KNOWLEDGE_FACTS.toLocaleString('en-US')}
              </dd>
            </div>
            <div className="border-x border-[#0F2942]/10 px-2">
              <dt className="text-[11px] font-semibold text-[#46607A]">{kb.statReadLabel}</dt>
              <dd
                className="mt-0.5 font-mono text-lg font-black text-[#007A65] tabular-nums sm:text-xl"
                dir="ltr"
                data-testid="kb-read-count"
              >
                {progress.readIds.length}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold text-[#46607A]">{kb.statSavedLabel}</dt>
              <dd
                className="mt-0.5 font-mono text-lg font-black text-[#0F2942] tabular-nums sm:text-xl"
                dir="ltr"
                data-testid="kb-saved-count"
              >
                {progress.bookmarkedIds.length}
              </dd>
            </div>
          </dl>
        </div>

        {/* 5 Subjects Selector Grid */}
        <div
          role="tablist"
          aria-label={kb.subjectsAria}
          className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
        >
          {KNOWLEDGE_SUBJECTS.map((subject) => {
            const isSelected = subject.id === activeSubject;
            const subjectCount = getSubjectKnowledgeFacts(subject.id).length;
            const subjectRead = countSubjectProgress(subject.id, progress.readIds);
            return (
              <button
                key={subject.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                data-testid={`kb-subject-tab-${subject.id}`}
                onClick={() => handleSwitchSubject(subject.id)}
                className={`group flex flex-col justify-between rounded-2xl border-2 p-4 text-start transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D8C] ${
                  isSelected
                    ? 'border-[#142D8C] bg-[#142D8C] text-white shadow-md'
                    : 'border-[#0F2942]/12 bg-white/90 text-[#0F2942] hover:border-[#00A884] hover:bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
                        isSelected
                          ? 'bg-white/15 text-[#6CEAD6]'
                          : 'bg-[#0F2942]/6 text-[#142D8C] group-hover:bg-[#00A884]/14 group-hover:text-[#007A65]'
                      }`}
                    >
                      <SubjectIcon subjectId={subject.id} className="h-5 w-5" />
                    </span>
                    <span
                      className={`font-mono text-xs font-bold tabular-nums ${
                        isSelected ? 'text-[#8CEEE0]' : 'text-[#46607A]'
                      }`}
                      dir="ltr"
                    >
                      {subjectCount}
                    </span>
                  </div>
                  <h2
                    className={`mt-3 text-sm font-black leading-snug sm:text-[15px] ${
                      isSelected ? 'text-white' : 'text-[#0F2942]'
                    }`}
                  >
                    {lang === 'en' ? subject.titleEn : subject.titleAr}
                  </h2>
                </div>

                <div className="mt-3 flex items-center justify-between border-t pt-2 text-[11px] font-semibold tabular-nums border-current/15">
                  <span className={isSelected ? 'text-white/85' : 'text-[#46607A]'}>
                    {kb.factsPerSubjectLabel}
                  </span>
                  <span className={isSelected ? 'text-[#6CEAD6]' : 'text-[#007A65]'} dir="ltr">
                    {subjectRead}/{subjectCount}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Spotlight Discovery Card — Random Curated Fact Explorer */}
      {spotlightFact && (
        <section
          aria-labelledby="kb-spotlight-heading"
          data-testid="kb-spotlight-card"
          className="artdom-card rounded-3xl p-6 sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0F2942]/10 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#142D8C] text-white">
                <Sparkles className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <div>
                <h2
                  id="kb-spotlight-heading"
                  className="text-sm font-black text-[#0F2942] sm:text-base"
                >
                  {kb.spotlightTitle}
                </h2>
                <p className="text-xs font-semibold text-[#46607A] tabular-nums">
                  {lang === 'en' ? activeSubjectMeta.titleEn : activeSubjectMeta.titleAr} · #
                  {String(spotlightFact.number).padStart(3, '0')} ·{' '}
                  {lang === 'en' ? spotlightFact.categoryEn : spotlightFact.categoryAr}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleShuffleSpotlight}
                data-testid="kb-shuffle-btn"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#00A884] px-3.5 py-2 text-xs font-extrabold text-white transition-colors hover:bg-[#008F72] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A884]"
              >
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{kb.shuffleFactBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => handleToggleRead(spotlightFact.id)}
                aria-pressed={readSet.has(spotlightFact.id)}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border px-3 py-2 text-xs font-bold transition-colors ${
                  readSet.has(spotlightFact.id)
                    ? 'border-[#00A884] bg-[#00A884]/12 text-[#007A65]'
                    : 'border-[#0F2942]/15 bg-white text-[#334E68] hover:bg-[#0F2942]/5'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{readSet.has(spotlightFact.id) ? kb.markedReadLabel : kb.markReadBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => handleToggleBookmark(spotlightFact.id)}
                aria-pressed={bookmarkedSet.has(spotlightFact.id)}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border px-3 py-2 text-xs font-bold transition-colors ${
                  bookmarkedSet.has(spotlightFact.id)
                    ? 'border-[#142D8C] bg-[#142D8C]/10 text-[#142D8C]'
                    : 'border-[#0F2942]/15 bg-white text-[#334E68] hover:bg-[#0F2942]/5'
                }`}
              >
                {bookmarkedSet.has(spotlightFact.id) ? (
                  <BookmarkCheck className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{bookmarkedSet.has(spotlightFact.id) ? kb.savedBtn : kb.saveBtn}</span>
              </button>
            </div>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-7">
              <h3 className="text-lg font-black leading-snug text-[#0F2942] sm:text-xl">
                {lang === 'en' ? spotlightFact.titleEn : spotlightFact.titleAr}
              </h3>
              <p className="text-sm leading-relaxed text-[#1E3A5F] sm:text-base">
                {lang === 'en' ? spotlightFact.factEn : spotlightFact.factAr}
              </p>
            </div>
            <div className="rounded-2xl border border-[#00A884]/25 bg-white/85 p-4 lg:col-span-5">
              <p className="text-xs font-extrabold text-[#007A65]">{kb.exampleLabel}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#334E68]">
                {lang === 'en' ? spotlightFact.exampleEn : spotlightFact.exampleAr}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Search, Category Filter & Status Toolbar */}
      <section
        id="kb-facts-list-top"
        aria-label={kb.filtersAria}
        className="artdom-card space-y-4 rounded-3xl p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-black text-[#0F2942] sm:text-xl">
              {showingGlobalSearch
                ? kb.globalSearchHeading
                : lang === 'en'
                  ? activeSubjectMeta.titleEn
                  : activeSubjectMeta.titleAr}
            </h2>
            <p className="mt-0.5 text-xs font-medium text-[#46607A] sm:text-sm">
              {showingGlobalSearch
                ? kb.globalSearchSubheading
                : lang === 'en'
                  ? activeSubjectMeta.subtitleEn
                  : activeSubjectMeta.subtitleAr}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#46607A] tabular-nums">
            <span>
              {kb.showingResultsPrefix}{' '}
              <strong className="text-[#142D8C]" data-testid="kb-filtered-count">
                {filteredFacts.length}
              </strong>{' '}
              {kb.ofWord}{' '}
              {showingGlobalSearch ? TOTAL_KNOWLEDGE_FACTS : subjectFacts.length}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {kb.subjectReadPrefix}: {activeSubjectReadCount}/{subjectFacts.length}
            </span>
          </div>
        </div>

        {/* Search Input + Global Scope + Status Filters */}
        <div className="grid gap-3 lg:grid-cols-12">
          <div className="relative lg:col-span-6">
            <label htmlFor="kb-search-input" className="sr-only">
              {kb.searchLabel}
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#46607A]"
              aria-hidden="true"
            />
            <input
              id="kb-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1);
              }}
              placeholder={kb.searchPlaceholder}
              className="h-11 w-full rounded-xl border border-[#0F2942]/15 bg-white ps-10 pe-10 text-sm font-medium text-[#0F2942] placeholder:text-[#627D98] focus:border-[#142D8C] focus:outline-none focus:ring-2 focus:ring-[#142D8C]/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setPage(1);
                }}
                aria-label={kb.clearSearchAria}
                className="absolute top-1/2 end-2.5 -translate-y-1/2 rounded-lg p-1 text-[#46607A] hover:bg-[#0F2942]/8 hover:text-[#0F2942]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:col-span-6 lg:justify-end">
            {/* Search All 1,000 Toggle */}
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setSearchAllSubjects((prev) => !prev);
                setPage(1);
              }}
              aria-pressed={searchAllSubjects}
              data-testid="kb-search-all-toggle"
              className={`inline-flex h-11 items-center gap-1.5 whitespace-nowrap rounded-xl border px-3.5 text-xs font-extrabold transition-colors ${
                searchAllSubjects
                  ? 'border-[#142D8C] bg-[#142D8C] text-white'
                  : 'border-[#0F2942]/15 bg-white text-[#334E68] hover:border-[#142D8C]/40 hover:text-[#0F2942]'
              }`}
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{kb.searchAllToggle}</span>
            </button>

            {/* Status Segmented Control */}
            <div
              role="group"
              aria-label={kb.statusFilterAria}
              className="inline-flex h-11 items-center gap-1 rounded-xl border border-[#0F2942]/12 bg-white p-1"
            >
              {(
                [
                  { id: 'all', label: kb.filterAll },
                  { id: 'saved', label: `${kb.filterSaved} (${activeSubjectSavedCount})` },
                  { id: 'unread', label: kb.filterUnread },
                ] as const
              ).map((item) => {
                const active = statusFilter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setStatusFilter(item.id);
                      setPage(1);
                    }}
                    aria-pressed={active}
                    className={`h-9 whitespace-nowrap rounded-lg px-3 text-xs font-bold transition-colors ${
                      active
                        ? 'bg-[#00A884] text-white shadow-xs'
                        : 'text-[#334E68] hover:bg-[#0F2942]/5 hover:text-[#0F2942]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 5 Thematic Sub-Categories Filter Bar */}
        {!showingGlobalSearch && (
          <div
            role="group"
            aria-label={kb.categoriesAria}
            className="flex flex-wrap items-center gap-2 border-t border-[#0F2942]/10 pt-4"
          >
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setCategoryIndex('all');
                setPage(1);
              }}
              aria-pressed={categoryIndex === 'all'}
              className={`whitespace-nowrap rounded-xl border px-3 py-2 text-xs font-extrabold transition-colors ${
                categoryIndex === 'all'
                  ? 'border-[#142D8C] bg-[#142D8C] text-white'
                  : 'border-[#0F2942]/12 bg-white text-[#334E68] hover:border-[#00A884] hover:text-[#0F2942]'
              }`}
            >
              {kb.allCategoriesBtn} ({subjectFacts.length})
            </button>

            {activeSubjectMeta.categories.map((cat, idx) => {
              const isActiveCat = categoryIndex === idx;
              return (
                <button
                  key={cat.en}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setCategoryIndex(idx);
                    setPage(1);
                  }}
                  aria-pressed={isActiveCat}
                  data-testid={`kb-cat-btn-${idx}`}
                  className={`whitespace-nowrap rounded-xl border px-3 py-2 text-xs font-bold transition-colors ${
                    isActiveCat
                      ? 'border-[#00A884] bg-[#00A884] text-white'
                      : 'border-[#0F2942]/12 bg-white text-[#334E68] hover:border-[#00A884] hover:text-[#0F2942]'
                  }`}
                >
                  {lang === 'en' ? cat.en : cat.ar} (40)
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Facts Editorial Grid */}
      {paginated.items.length === 0 ? (
        <section className="artdom-card rounded-3xl p-10 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#142D8C]/10 text-[#142D8C]">
            <Library className="h-7 w-7" aria-hidden="true" />
          </div>
          <h3 className="mt-4 text-lg font-black text-[#0F2942]">{kb.emptyTitle}</h3>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-[#46607A]">{kb.emptyDesc}</p>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setSearchQuery('');
              setCategoryIndex('all');
              setStatusFilter('all');
              setSearchAllSubjects(false);
              setPage(1);
            }}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#142D8C] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0F2370]"
          >
            <span>{kb.resetFiltersBtn}</span>
          </button>
        </section>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2" data-testid="kb-facts-grid">
            {paginated.items.map((fact) => {
              const isRead = readSet.has(fact.id);
              const isSaved = bookmarkedSet.has(fact.id);
              const isCopied = copiedId === fact.id;
              const factSubjectMeta = getKnowledgeSubjectMeta(fact.subjectId);

              return (
                <article
                  key={fact.id}
                  data-testid={`kb-fact-card-${fact.id}`}
                  className={`artdom-card flex flex-col justify-between rounded-2xl p-5 transition-colors sm:p-6 ${
                    isRead ? 'ring-1 ring-[#00A884]/35' : ''
                  }`}
                >
                  <div>
                    {/* Unboxed Clean Editorial Metadata Line */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#46607A]">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className="font-mono font-black text-[#142D8C] tabular-nums"
                          dir="ltr"
                        >
                          #{String(fact.number).padStart(3, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        {showingGlobalSearch && (
                          <>
                            <span className="font-extrabold text-[#007A65]">
                              {lang === 'en' ? factSubjectMeta.titleEn : factSubjectMeta.titleAr}
                            </span>
                            <span aria-hidden="true">·</span>
                          </>
                        )}
                        <span>{lang === 'en' ? fact.categoryEn : fact.categoryAr}</span>
                      </div>

                      {isRead && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#007A65]">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{kb.markedReadLabel}</span>
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="mt-2.5 text-base font-black leading-snug text-[#0F2942] sm:text-lg">
                      {lang === 'en' ? fact.titleEn : fact.titleAr}
                    </h3>

                    {/* Core General Knowledge Fact */}
                    <p className="mt-2 text-sm leading-relaxed text-[#1E3A5F]">
                      {lang === 'en' ? fact.factEn : fact.factAr}
                    </p>

                    {/* Famous Global Example */}
                    <div className="mt-3.5 rounded-xl border border-[#0F2942]/10 bg-white/85 p-3.5">
                      <p className="text-[11px] font-extrabold text-[#007A65]">{kb.exampleLabel}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#334E68] sm:text-[13px]">
                        {lang === 'en' ? fact.exampleEn : fact.exampleAr}
                      </p>
                    </div>
                  </div>

                  {/* Action Bar */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#0F2942]/10 pt-3">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleToggleRead(fact.id)}
                        aria-pressed={isRead}
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors ${
                          isRead
                            ? 'bg-[#00A884]/14 text-[#007A65]'
                            : 'text-[#46607A] hover:bg-[#0F2942]/6 hover:text-[#0F2942]'
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{isRead ? kb.markedReadLabel : kb.markReadBtn}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleToggleBookmark(fact.id)}
                        aria-pressed={isSaved}
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors ${
                          isSaved
                            ? 'bg-[#142D8C]/12 text-[#142D8C]'
                            : 'text-[#46607A] hover:bg-[#0F2942]/6 hover:text-[#0F2942]'
                        }`}
                      >
                        {isSaved ? (
                          <BookmarkCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>{isSaved ? kb.savedBtn : kb.saveBtn}</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => void handleCopyFact(fact)}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-bold text-[#46607A] transition-colors hover:bg-[#0F2942]/6 hover:text-[#0F2942]"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#00A884]" aria-hidden="true" />
                          <span className="text-[#007A65]">{kb.copiedLabel}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{kb.copyBtn}</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Pagination Footer */}
          {paginated.totalPages > 1 && (
            <nav
              aria-label={kb.paginationAria}
              className="artdom-card flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3.5 sm:px-6"
            >
              <p className="text-xs font-bold text-[#46607A] tabular-nums">
                {kb.pageRangePrefix} {paginated.startIndex + 1}–{paginated.endIndex} {kb.ofWord}{' '}
                {filteredFacts.length}
              </p>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  disabled={paginated.safePage <= 1}
                  onClick={() => handlePageChange(paginated.safePage - 1)}
                  className="inline-flex h-9 items-center gap-1 whitespace-nowrap rounded-xl border border-[#0F2942]/12 bg-white px-3 text-xs font-bold text-[#0F2942] transition-colors hover:bg-[#0F2942]/5 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <PrevIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{kb.prevPageBtn}</span>
                </button>

                {pageNumbers.map((num, idx) => {
                  const prevNum = pageNumbers[idx - 1];
                  const showEllipsis = prevNum !== undefined && num - prevNum > 1;
                  return (
                    <React.Fragment key={num}>
                      {showEllipsis && (
                        <span className="px-1 text-xs font-bold text-[#46607A]" aria-hidden="true">
                          …
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => handlePageChange(num)}
                        aria-current={num === paginated.safePage ? 'page' : undefined}
                        className={`h-9 min-w-[36px] rounded-xl px-2.5 font-mono text-xs font-extrabold tabular-nums transition-colors ${
                          num === paginated.safePage
                            ? 'bg-[#142D8C] text-white shadow-xs'
                            : 'border border-[#0F2942]/12 bg-white text-[#334E68] hover:border-[#00A884] hover:text-[#0F2942]'
                        }`}
                      >
                        {num}
                      </button>
                    </React.Fragment>
                  );
                })}

                <button
                  type="button"
                  disabled={paginated.safePage >= paginated.totalPages}
                  onClick={() => handlePageChange(paginated.safePage + 1)}
                  className="inline-flex h-9 items-center gap-1 whitespace-nowrap rounded-xl border border-[#0F2942]/12 bg-white px-3 text-xs font-bold text-[#0F2942] transition-colors hover:bg-[#0F2942]/5 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <span>{kb.nextPageBtn}</span>
                  <NextIcon className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </nav>
          )}
        </>
      )}
    </div>
  );
}
