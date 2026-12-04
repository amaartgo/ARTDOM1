import {
  hydrateKnowledgeFacts,
  type KnowledgeFact,
  type KnowledgeSubjectId,
  type KnowledgeSubjectMeta,
} from './types';
import { OHS_BANK_CATEGORIES, OHS_BANK_TUPLES } from './ohsBank';
import { ETHICS_BANK_CATEGORIES, ETHICS_BANK_TUPLES } from './ethicsBank';
import { MGT_BANK_CATEGORIES, MGT_BANK_TUPLES } from './mgtBank';
import { CIS_BANK_CATEGORIES, CIS_BANK_TUPLES } from './cisBank';
import { ENGLISH_BANK_CATEGORIES, ENGLISH_BANK_TUPLES } from './englishBank';

export const KNOWLEDGE_PROGRESS_STORAGE_KEY = 'artdom_knowledge_bank_progress_v1';

export interface KnowledgeBankProgress {
  readIds: string[];
  bookmarkedIds: string[];
}

export const KNOWLEDGE_SUBJECTS: readonly KnowledgeSubjectMeta[] = [
  {
    id: 'ohs',
    code: 'OHS',
    titleAr: 'الصحة والسلامة المهنية',
    titleEn: 'Occupational Health & Safety',
    subtitleAr: 'كوارث عالمية غيّرت معايير السلامة، هندسة الوقاية، الإرغونوميكس، والحماية من الحرائق',
    subtitleEn: 'Global safety milestones, hazard engineering, ergonomics, fire science, and world standards',
    accentColor: '#00A884',
    categories: OHS_BANK_CATEGORIES,
  },
  {
    id: 'ethics',
    code: 'ETH',
    titleAr: 'الأخلاقيات المهنية',
    titleEn: 'Professional Ethics',
    subtitleAr: 'أشهر القضايا الأخلاقية العالمية، الفلسفة الأخلاقية، الحوكمة، أخلاقيات التقنية والطب، والاستدامة',
    subtitleEn: 'Landmark global ethics cases, classical frameworks, governance, tech & medical ethics, and CSR',
    accentColor: '#142D8C',
    categories: ETHICS_BANK_CATEGORIES,
  },
  {
    id: 'mgt',
    code: 'MGT',
    titleAr: 'مقدمة في إدارة الأعمال',
    titleEn: 'Introduction to Business Management',
    subtitleAr: 'مدارس الفكر الإداري، الاستراتيجية، التسويق العالمي، القيادة والموارد البشرية، والعمليات والابتكار',
    subtitleEn: 'Management pioneers, competitive strategy, iconic brands, leadership culture, and lean operations',
    accentColor: '#0F7FB3',
    categories: MGT_BANK_CATEGORIES,
  },
  {
    id: 'cis',
    code: 'CIS',
    titleAr: 'مقدمة في نظم المعلومات الحاسوبية',
    titleEn: 'Introduction to Computer Information Systems',
    subtitleAr: 'تاريخ الحوسبة والإنترنت، الشبكات والعتاد، قواعد البيانات، الأمن السيبراني، السحابة والذكاء الاصطناعي',
    subtitleEn: 'Computing history, networks & OS, databases, cybersecurity landmarks, cloud, and modern AI',
    accentColor: '#4F46E5',
    categories: CIS_BANK_CATEGORIES,
  },
  {
    id: 'english',
    code: 'ENG',
    titleAr: 'اللغة الانكليزية',
    titleEn: 'English Language',
    subtitleAr: 'تاريخ اللغة وأصول الكلمات، أسرار القواعد، التعابير والأمثال العالمية، روائع الأدب، والإنجليزية المهنية',
    subtitleEn: 'Etymology & history, grammar mastery, global idioms & proverbs, literature landmarks, and pro skills',
    accentColor: '#B45309',
    categories: ENGLISH_BANK_CATEGORIES,
  },
] as const;

export const KNOWLEDGE_FACTS_BY_SUBJECT: Record<KnowledgeSubjectId, readonly KnowledgeFact[]> = {
  ohs: hydrateKnowledgeFacts('ohs', OHS_BANK_CATEGORIES, OHS_BANK_TUPLES),
  ethics: hydrateKnowledgeFacts('ethics', ETHICS_BANK_CATEGORIES, ETHICS_BANK_TUPLES),
  mgt: hydrateKnowledgeFacts('mgt', MGT_BANK_CATEGORIES, MGT_BANK_TUPLES),
  cis: hydrateKnowledgeFacts('cis', CIS_BANK_CATEGORIES, CIS_BANK_TUPLES),
  english: hydrateKnowledgeFacts('english', ENGLISH_BANK_CATEGORIES, ENGLISH_BANK_TUPLES),
};

export const ALL_KNOWLEDGE_FACTS: readonly KnowledgeFact[] = [
  ...KNOWLEDGE_FACTS_BY_SUBJECT.ohs,
  ...KNOWLEDGE_FACTS_BY_SUBJECT.ethics,
  ...KNOWLEDGE_FACTS_BY_SUBJECT.mgt,
  ...KNOWLEDGE_FACTS_BY_SUBJECT.cis,
  ...KNOWLEDGE_FACTS_BY_SUBJECT.english,
];

export const TOTAL_KNOWLEDGE_FACTS = ALL_KNOWLEDGE_FACTS.length;

export function isKnowledgeSubjectId(value: string | null | undefined): value is KnowledgeSubjectId {
  return (
    value === 'ohs' ||
    value === 'ethics' ||
    value === 'mgt' ||
    value === 'cis' ||
    value === 'english'
  );
}

export function getKnowledgeSubjectMeta(subjectId: KnowledgeSubjectId): KnowledgeSubjectMeta {
  return KNOWLEDGE_SUBJECTS.find((s) => s.id === subjectId) ?? KNOWLEDGE_SUBJECTS[0];
}

export function getSubjectKnowledgeFacts(subjectId: KnowledgeSubjectId): readonly KnowledgeFact[] {
  return KNOWLEDGE_FACTS_BY_SUBJECT[subjectId] ?? KNOWLEDGE_FACTS_BY_SUBJECT.ohs;
}

export type KnowledgeStatusFilter = 'all' | 'saved' | 'unread';

export interface KnowledgeFilterOptions {
  subjectId: KnowledgeSubjectId;
  searchAllSubjects?: boolean;
  categoryIndex?: number | 'all';
  status?: KnowledgeStatusFilter;
  query?: string;
  readIds?: readonly string[];
  bookmarkedIds?: readonly string[];
}

function normalizeSearchText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[\u064B-\u0652]/g, '')
    .trim();
}

export function filterKnowledgeFacts(options: KnowledgeFilterOptions): KnowledgeFact[] {
  const {
    subjectId,
    searchAllSubjects = false,
    categoryIndex = 'all',
    status = 'all',
    query = '',
    readIds = [],
    bookmarkedIds = [],
  } = options;

  const trimmedQuery = query.trim();
  const normalizedQuery = normalizeSearchText(trimmedQuery);
  const pool =
    searchAllSubjects && normalizedQuery.length > 0
      ? ALL_KNOWLEDGE_FACTS
      : getSubjectKnowledgeFacts(subjectId);

  const readSet = new Set(readIds);
  const bookmarkedSet = new Set(bookmarkedIds);

  return pool.filter((item) => {
    if (!searchAllSubjects && categoryIndex !== 'all' && item.categoryIndex !== categoryIndex) {
      return false;
    }
    if (status === 'saved' && !bookmarkedSet.has(item.id)) {
      return false;
    }
    if (status === 'unread' && readSet.has(item.id)) {
      return false;
    }
    if (normalizedQuery.length > 0) {
      const numericMatch =
        normalizedQuery.replace(/^#/, '') === String(item.number) ||
        normalizedQuery.replace(/^#/, '') === String(item.number).padStart(3, '0');
      if (numericMatch) return true;

      const haystack = normalizeSearchText(
        `${item.titleAr} ${item.titleEn} ${item.factAr} ${item.factEn} ${item.exampleAr} ${item.exampleEn} ${item.categoryAr} ${item.categoryEn}`,
      );
      return haystack.includes(normalizedQuery);
    }
    return true;
  });
}

export function paginateKnowledgeFacts(
  items: readonly KnowledgeFact[],
  page: number,
  pageSize: number,
): {
  items: KnowledgeFact[];
  safePage: number;
  totalPages: number;
  startIndex: number;
  endIndex: number;
} {
  const safeSize = Math.max(1, pageSize);
  const totalPages = Math.max(1, Math.ceil(items.length / safeSize));
  const safePage = Math.min(Math.max(1, Math.floor(page)), totalPages);
  const startIndex = (safePage - 1) * safeSize;
  const sliced = items.slice(startIndex, startIndex + safeSize);
  return {
    items: sliced,
    safePage,
    totalPages,
    startIndex,
    endIndex: startIndex + sliced.length,
  };
}

export function pickNextRandomFact(
  pool: readonly KnowledgeFact[],
  currentId?: string,
  rng: () => number = Math.random,
): KnowledgeFact | null {
  if (pool.length === 0) return null;
  if (pool.length === 1) return pool[0];
  const candidates = currentId ? pool.filter((f) => f.id !== currentId) : pool;
  const list = candidates.length > 0 ? candidates : pool;
  const idx = Math.floor(rng() * list.length) % list.length;
  return list[idx];
}

export function countSubjectProgress(
  subjectId: KnowledgeSubjectId,
  ids: readonly string[],
): number {
  const prefix = `kb-${subjectId}-`;
  let count = 0;
  for (const id of ids) {
    if (id.startsWith(prefix)) count += 1;
  }
  return count;
}

export function createInitialKnowledgeProgress(): KnowledgeBankProgress {
  return { readIds: [], bookmarkedIds: [] };
}

export function loadKnowledgeProgress(): KnowledgeBankProgress {
  if (typeof window === 'undefined') return createInitialKnowledgeProgress();
  try {
    const raw = window.localStorage.getItem(KNOWLEDGE_PROGRESS_STORAGE_KEY);
    if (!raw) return createInitialKnowledgeProgress();
    const parsed = JSON.parse(raw) as Partial<KnowledgeBankProgress>;
    return {
      readIds: Array.isArray(parsed.readIds)
        ? parsed.readIds.filter((x): x is string => typeof x === 'string')
        : [],
      bookmarkedIds: Array.isArray(parsed.bookmarkedIds)
        ? parsed.bookmarkedIds.filter((x): x is string => typeof x === 'string')
        : [],
    };
  } catch {
    return createInitialKnowledgeProgress();
  }
}

export function saveKnowledgeProgress(progress: KnowledgeBankProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(KNOWLEDGE_PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private mode restrictions
  }
}

export function toggleKnowledgeId(list: readonly string[], id: string): string[] {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
}
