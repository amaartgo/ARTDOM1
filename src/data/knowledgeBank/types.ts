export type KnowledgeSubjectId = 'ohs' | 'ethics' | 'mgt' | 'cis' | 'english';

export interface KnowledgeCategoryDef {
  ar: string;
  en: string;
}

export interface KnowledgeSubjectMeta {
  id: KnowledgeSubjectId;
  code: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  accentColor: string;
  categories: readonly KnowledgeCategoryDef[];
}

export interface KnowledgeFact {
  id: string;
  number: number;
  subjectId: KnowledgeSubjectId;
  categoryIndex: number;
  categoryAr: string;
  categoryEn: string;
  titleAr: string;
  titleEn: string;
  factAr: string;
  factEn: string;
  exampleAr: string;
  exampleEn: string;
}

/**
 * Compact authoring tuple for 200 curated entries per subject:
 * [categoryIndex, titleAr, titleEn, factAr, exampleAr, factEn, exampleEn]
 */
export type RawKnowledgeTuple = readonly [
  categoryIndex: number,
  titleAr: string,
  titleEn: string,
  factAr: string,
  exampleAr: string,
  factEn: string,
  exampleEn: string,
];

export function hydrateKnowledgeFacts(
  subjectId: KnowledgeSubjectId,
  categories: readonly KnowledgeCategoryDef[],
  tuples: readonly RawKnowledgeTuple[],
): KnowledgeFact[] {
  return tuples.map((tuple, idx) => {
    const [categoryIndex, titleAr, titleEn, factAr, exampleAr, factEn, exampleEn] = tuple;
    const cat = categories[categoryIndex] ?? categories[0];
    const num = idx + 1;
    return {
      id: `kb-${subjectId}-${String(num).padStart(3, '0')}`,
      number: num,
      subjectId,
      categoryIndex,
      categoryAr: cat.ar,
      categoryEn: cat.en,
      titleAr,
      titleEn,
      factAr,
      factEn,
      exampleAr,
      exampleEn,
    };
  });
}
