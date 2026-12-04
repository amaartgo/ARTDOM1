import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_KNOWLEDGE_FACTS,
  KNOWLEDGE_FACTS_BY_SUBJECT,
  KNOWLEDGE_SUBJECTS,
  TOTAL_KNOWLEDGE_FACTS,
  countSubjectProgress,
  filterKnowledgeFacts,
  paginateKnowledgeFacts,
  pickNextRandomFact,
  toggleKnowledgeId,
} from './registry';

test('General Knowledge Bank contains exactly 5 required subjects with 200 curated facts each (1,000 total)', () => {
  assert.equal(KNOWLEDGE_SUBJECTS.length, 5);
  assert.deepEqual(
    KNOWLEDGE_SUBJECTS.map((s) => s.titleAr),
    [
      'الصحة والسلامة المهنية',
      'الأخلاقيات المهنية',
      'مقدمة في إدارة الأعمال',
      'مقدمة في نظم المعلومات الحاسوبية',
      'اللغة الانكليزية',
    ],
  );
  assert.equal(TOTAL_KNOWLEDGE_FACTS, 1000);
  assert.equal(ALL_KNOWLEDGE_FACTS.length, 1000);

  for (const subject of KNOWLEDGE_SUBJECTS) {
    const list = KNOWLEDGE_FACTS_BY_SUBJECT[subject.id];
    assert.equal(list.length, 200, `${subject.id} must have exactly 200 facts`);
    assert.equal(subject.categories.length, 5, `${subject.id} must have 5 categories`);

    // Each of the 5 categories should have 40 balanced items
    for (let c = 0; c < 5; c += 1) {
      const catCount = list.filter((item) => item.categoryIndex === c).length;
      assert.equal(catCount, 40, `${subject.id} category ${c} must have 40 items`);
    }
  }
});

test('All 1,000 facts have unique IDs, unique AR/EN titles, and complete non-empty bilingual facts & examples', () => {
  const idSet = new Set<string>();
  const arTitleSet = new Set<string>();
  const enTitleSet = new Set<string>();

  for (const item of ALL_KNOWLEDGE_FACTS) {
    assert.ok(!idSet.has(item.id), `Duplicate id: ${item.id}`);
    idSet.add(item.id);

    assert.ok(!arTitleSet.has(item.titleAr), `Duplicate Arabic title: ${item.titleAr}`);
    arTitleSet.add(item.titleAr);

    assert.ok(!enTitleSet.has(item.titleEn), `Duplicate English title: ${item.titleEn}`);
    enTitleSet.add(item.titleEn);

    assert.ok(item.factAr.trim().length >= 20, `Short factAr in ${item.id}`);
    assert.ok(item.factEn.trim().length >= 20, `Short factEn in ${item.id}`);
    assert.ok(item.exampleAr.trim().length >= 15, `Short exampleAr in ${item.id}`);
    assert.ok(item.exampleEn.trim().length >= 15, `Short exampleEn in ${item.id}`);
  }

  assert.equal(idSet.size, 1000);
  assert.equal(arTitleSet.size, 1000);
  assert.equal(enTitleSet.size, 1000);
});

test('filterKnowledgeFacts supports Arabic normalization, English search, #number lookup, category, status, and global search', () => {
  // Arabic search with hamza normalization
  const toyotaHits = filterKnowledgeFacts({
    subjectId: 'mgt',
    query: 'تويوتا',
  });
  assert.ok(toyotaHits.length >= 2, 'Expected multiple Toyota hits in Business Management');

  // English search
  const sqlHits = filterKnowledgeFacts({
    subjectId: 'cis',
    query: 'SQL',
  });
  assert.ok(sqlHits.length >= 2, 'Expected SQL hits in CIS');

  // Exact number search
  const numHit = filterKnowledgeFacts({
    subjectId: 'english',
    query: '#142',
  });
  assert.equal(numHit.length, 1);
  assert.equal(numHit[0].number, 142);

  // Category filter
  const cat2 = filterKnowledgeFacts({
    subjectId: 'ethics',
    categoryIndex: 2,
  });
  assert.equal(cat2.length, 40);
  assert.ok(cat2.every((item) => item.categoryIndex === 2));

  // Saved & unread status filters
  const saved = filterKnowledgeFacts({
    subjectId: 'ohs',
    status: 'saved',
    bookmarkedIds: ['kb-ohs-001', 'kb-ohs-050'],
  });
  assert.equal(saved.length, 2);

  const unread = filterKnowledgeFacts({
    subjectId: 'ohs',
    status: 'unread',
    readIds: ['kb-ohs-001', 'kb-ohs-002', 'kb-ohs-003'],
  });
  assert.equal(unread.length, 197);

  // Global search across all 1,000 items
  const globalHits = filterKnowledgeFacts({
    subjectId: 'ohs',
    searchAllSubjects: true,
    query: 'NASA',
  });
  const matchedSubjects = new Set(globalHits.map((f) => f.subjectId));
  assert.ok(matchedSubjects.size >= 2, 'Global search for NASA should span multiple subjects');
});

test('pagination, random discovery, progress counts, and id toggling work deterministically', () => {
  const ohsList = KNOWLEDGE_FACTS_BY_SUBJECT.ohs;
  const page1 = paginateKnowledgeFacts(ohsList, 1, 20);
  assert.equal(page1.totalPages, 10);
  assert.equal(page1.items.length, 20);
  assert.equal(page1.startIndex, 0);
  assert.equal(page1.endIndex, 20);

  const clamped = paginateKnowledgeFacts(ohsList, 999, 20);
  assert.equal(clamped.safePage, 10);
  assert.equal(clamped.items[19].number, 200);

  const picked = pickNextRandomFact(ohsList, ohsList[0].id, () => 0);
  assert.ok(picked !== null);
  assert.notEqual(picked.id, ohsList[0].id);

  assert.equal(
    countSubjectProgress('cis', ['kb-cis-001', 'kb-cis-099', 'kb-mgt-005']),
    2,
  );

  const added = toggleKnowledgeId([], 'kb-english-001');
  assert.deepEqual(added, ['kb-english-001']);
  const removed = toggleKnowledgeId(added, 'kb-english-001');
  assert.deepEqual(removed, []);
});
