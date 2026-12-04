import { COURSE_CATALOG } from '../data/courses/registry';
import { localizeQuestion } from '../data/courses/localize';
import type { CourseModule, CourseQuestion } from '../data/courses/types';
import {
  ALL_KNOWLEDGE_FACTS,
  KNOWLEDGE_FACTS_BY_SUBJECT,
  getKnowledgeSubjectMeta,
} from '../data/knowledgeBank/registry';
import type { KnowledgeFact, KnowledgeSubjectId } from '../data/knowledgeBank/types';
import {
  EXAM_SCHEDULE,
  LECTURE_SCHEDULE,
  sortAndAnnotateExams,
  sortLecturesByDay,
  type ScheduleSubjectId,
} from '../data/schedules/schedulesData';
import type { Language } from '../i18n/translations';

export type SAIntent =
  | 'greeting'
  | 'thanks'
  | 'reveal_answer'
  | 'example'
  | 'hint'
  | 'schedule'
  | 'search';

export interface LocalSAMatchQuestion {
  course: CourseModule;
  question: CourseQuestion;
  displayLetter: string | null;
}

export interface LocalSAReplyInput {
  prompt: string;
  screenContext: string;
  lang: Language;
  referenceNow?: Date;
}

const AR_STOPWORDS = new Set([
  'في',
  'من',
  'علي',
  'الي',
  'عن',
  'مع',
  'هذا',
  'هذه',
  'ذلك',
  'تلك',
  'التي',
  'الذي',
  'التى',
  'الذى',
  'هو',
  'هي',
  'هم',
  'ان',
  'او',
  'و',
  'لا',
  'ما',
  'ماذا',
  'كيف',
  'هل',
  'لي',
  'لك',
  'لنا',
  'به',
  'بها',
  'فيها',
  'منها',
  'السؤال',
  'تلميح',
  'تلميحا',
  'اعطني',
  'اريد',
  'ممكن',
  'اشرح',
  'بسط',
  'فهمني',
  'ساعدني',
  'مثال',
  'عملي',
  'قصير',
  'الاجابه',
  'الجواب',
  'الحل',
  'معني',
  'تعريف',
  'شرح',
  'مختصر',
  'للسبب',
  'بنفسي',
  'افهم',
  'يساعدني',
  'الفكره',
]);

const EN_STOPWORDS = new Set([
  'the',
  'is',
  'are',
  'was',
  'were',
  'a',
  'an',
  'of',
  'to',
  'in',
  'on',
  'for',
  'with',
  'and',
  'or',
  'what',
  'how',
  'why',
  'when',
  'where',
  'who',
  'this',
  'that',
  'these',
  'those',
  'me',
  'my',
  'you',
  'can',
  'please',
  'give',
  'show',
  'tell',
  'hint',
  'answer',
  'explain',
  'example',
  'simple',
  'simplify',
  'question',
  'about',
  'help',
]);

const ARABIC_DIGITS_MAP: Record<string, string> = {
  '٠': '0',
  '١': '1',
  '٢': '2',
  '٣': '3',
  '٤': '4',
  '٥': '5',
  '٦': '6',
  '٧': '7',
  '٨': '8',
  '٩': '9',
};

export function normalizeSAText(input: string): string {
  return input
    .replace(/[٠-٩]/g, (d) => ARABIC_DIGITS_MAP[d] ?? d)
    .toLowerCase()
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractKeywords(text: string): string[] {
  const norm = normalizeSAText(text);
  if (!norm) return [];
  const rawTokens = norm.split(' ');
  const out: string[] = [];
  const seen = new Set<string>();
  for (const tok of rawTokens) {
    if (tok.length < 2) continue;
    if (AR_STOPWORDS.has(tok) || EN_STOPWORDS.has(tok)) continue;
    if (!seen.has(tok)) {
      seen.add(tok);
      out.push(tok);
    }
  }
  return out;
}

export function detectSAIntent(prompt: string): SAIntent {
  const norm = normalizeSAText(prompt);

  if (
    /اعطني الاجابه|اعطيني الاجابه|الاجابه الصحيحه|ما هي الاجابه|ما الاجابه|كشف الاجابه|اظهر الاجابه|اريد الاجابه|اريد الحل|عطني الحل|الجواب الصحيح|show answer|give me the answer|reveal answer|correct answer|what is the answer/.test(
      norm,
    )
  ) {
    return 'reveal_answer';
  }

  if (
    /^(مرحبا|اهلا|هلا|السلام عليكم|صباح الخير|مساء الخير|hi|hello|hey|good morning|good evening)(\s|$)/.test(
      norm,
    ) &&
    norm.split(' ').length <= 5
  ) {
    return 'greeting';
  }

  if (
    /^(شكرا|شكراً|يعطيك العافيه|تسلم|ممتاز|مشكور|thanks|thank you|thx)(\s|$)/.test(norm) &&
    norm.split(' ').length <= 5
  ) {
    return 'thanks';
  }

  if (
    /جدول|موعد|مواعيد|متي محاضره|متى محاضرة|متي اختبار|متى اختبار|الاختبار القادم|جدول المحاضرات|جدول الاختبارات|امتحان|امتحانات|اختبارات|المحاضرات الاسبوعيه|schedule|timetable|next exam|exam date|lecture time|when is the exam|when is the lecture/.test(
      norm,
    )
  ) {
    return 'schedule';
  }

  if (
    /مثال|بسط|شرح ابسط|طريقة ابسط|طريقه ابسط|فهمني|وضح لي|اشرح لي|example|simplify|practical|explain simply|simpler/.test(
      norm,
    )
  ) {
    return 'example';
  }

  if (
    /تلميح|تلميحا|ساعدني|مساعده|ارشاد|دليل|hint|clue|help me|nudge/.test(norm) &&
    extractKeywords(prompt).length <= 2
  ) {
    return 'hint';
  }

  return 'search';
}

function mapCourseToKnowledgeSubject(courseId: string): KnowledgeSubjectId {
  if (courseId.startsWith('ohs')) return 'ohs';
  if (courseId.startsWith('ethics')) return 'ethics';
  if (courseId.startsWith('mgt')) return 'mgt';
  if (courseId.startsWith('cis')) return 'cis';
  return 'english';
}

function detectDisplayedOptionLetter(
  screenContext: string,
  correctOptionText: string,
  lang: Language,
): string | null {
  if (!screenContext.trim() || !correctOptionText.trim()) return null;
  const targetNorm = normalizeSAText(correctOptionText);
  if (!targetNorm) return null;

  const lines = screenContext
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  const letters = lang === 'en' ? ['A', 'B', 'C', 'D'] : ['أ', 'ب', 'ج', 'د'];
  for (let i = 0; i < lines.length; i += 1) {
    const lineNorm = normalizeSAText(lines[i]);
    if (lineNorm.length < 4) continue;
    const isMatch =
      lineNorm.includes(targetNorm) ||
      (lineNorm.length >= 12 && targetNorm.includes(lineNorm));
    if (isMatch) {
      // Check if this line starts with an option letter
      for (const letter of letters) {
        const letterNorm = normalizeSAText(letter);
        if (lineNorm.startsWith(`${letterNorm} `)) {
          return letter;
        }
      }
      // Or check the immediately preceding single-letter line (common with button DOM innerText)
      if (i > 0) {
        const prev = lines[i - 1].trim();
        if (letters.includes(prev)) {
          return prev;
        }
      }
    }
  }
  return null;
}

export function findActiveQuestionOnScreen(
  screenContext: string,
  lang: Language,
): LocalSAMatchQuestion | null {
  const normScreen = normalizeSAText(screenContext);
  if (normScreen.length < 15) return null;

  let bestMatch: {
    course: CourseModule;
    question: CourseQuestion;
    score: number;
  } | null = null;

  for (const course of COURSE_CATALOG) {
    for (const rawQ of course.questions) {
      const arNorm = normalizeSAText(rawQ.question);
      const enQ = localizeQuestion(rawQ, 'en');
      const enNorm = normalizeSAText(enQ.question);

      if (arNorm.length >= 12 && normScreen.includes(arNorm)) {
        const localized = localizeQuestion(rawQ, lang);
        const correctOpt = localized.options[localized.correctIndex] ?? '';
        return {
          course,
          question: localized,
          displayLetter: detectDisplayedOptionLetter(screenContext, correctOpt, lang),
        };
      }
      if (enNorm.length >= 12 && normScreen.includes(enNorm)) {
        const localized = localizeQuestion(rawQ, lang);
        const correctOpt = localized.options[localized.correctIndex] ?? '';
        return {
          course,
          question: localized,
          displayLetter: detectDisplayedOptionLetter(screenContext, correctOpt, lang),
        };
      }

      // Fuzzy token overlap fallback in case screen text wraps or truncates slightly
      const candidateText = lang === 'en' ? enNorm : arNorm;
      const tokens = candidateText.split(' ').filter((t) => t.length >= 3);
      if (tokens.length >= 4) {
        let hits = 0;
        for (const t of tokens) {
          if (normScreen.includes(t)) hits += 1;
        }
        const ratio = hits / tokens.length;
        if (ratio >= 0.78 && (!bestMatch || ratio > bestMatch.score)) {
          bestMatch = {
            course,
            question: localizeQuestion(rawQ, lang),
            score: ratio,
          };
        }
      }
    }
  }

  if (!bestMatch) return null;
  const correctOpt = bestMatch.question.options[bestMatch.question.correctIndex] ?? '';
  return {
    course: bestMatch.course,
    question: bestMatch.question,
    displayLetter: detectDisplayedOptionLetter(screenContext, correctOpt, lang),
  };
}

function findBestKnowledgeFact(
  query: string,
  preferredSubject?: KnowledgeSubjectId,
): { fact: KnowledgeFact; score: number } | null {
  const keywords = extractKeywords(query);
  if (keywords.length === 0) return null;

  const pool = preferredSubject
    ? KNOWLEDGE_FACTS_BY_SUBJECT[preferredSubject]
    : ALL_KNOWLEDGE_FACTS;

  const fullNorm = normalizeSAText(query);

  const findBestInPool = (
    items: readonly KnowledgeFact[],
  ): { fact: KnowledgeFact; score: number } | null => {
    let bestInPool: { fact: KnowledgeFact; score: number } | null = null;
    for (const fact of items) {
      const titleNorm = normalizeSAText(`${fact.titleAr} ${fact.titleEn}`);
      const bodyNorm = normalizeSAText(
        `${fact.factAr} ${fact.factEn} ${fact.exampleAr} ${fact.exampleEn} ${fact.categoryAr} ${fact.categoryEn}`,
      );
      let score = 0;
      if (fullNorm.length >= 4 && titleNorm.includes(fullNorm)) {
        score += 12;
      }
      for (const kw of keywords) {
        if (titleNorm.includes(kw)) score += 4;
        else if (bodyNorm.includes(kw)) score += 2;
      }
      if (score > 0 && (!bestInPool || score > bestInPool.score)) {
        bestInPool = { fact, score };
      }
    }
    return bestInPool;
  };

  const primaryBest = findBestInPool(pool);
  if (primaryBest && (primaryBest.score >= 4 || !preferredSubject)) {
    return primaryBest;
  }
  if (preferredSubject) {
    const globalBest = findBestInPool(ALL_KNOWLEDGE_FACTS);
    if (globalBest && (!primaryBest || globalBest.score > primaryBest.score)) {
      return globalBest;
    }
  }
  return primaryBest;
}

function findBestCourseQuestionByQuery(
  query: string,
  lang: Language,
): { course: CourseModule; question: CourseQuestion; score: number } | null {
  const keywords = extractKeywords(query);
  if (keywords.length === 0) return null;

  let best: { course: CourseModule; question: CourseQuestion; score: number } | null = null;
  for (const course of COURSE_CATALOG) {
    for (const rawQ of course.questions) {
      const localized = localizeQuestion(rawQ, lang);
      const haystack = normalizeSAText(
        `${rawQ.question} ${rawQ.topic} ${rawQ.englishTerm ?? ''} ${rawQ.explanation} ${rawQ.hint} ${localized.question} ${localized.topic} ${localized.explanation}`,
      );
      let score = 0;
      for (const kw of keywords) {
        if (haystack.includes(kw)) score += 3;
      }
      if (score > 0 && (!best || score > best.score)) {
        best = { course, question: localized, score };
      }
    }
  }
  return best;
}

function detectScheduleSubject(prompt: string): ScheduleSubjectId | null {
  const norm = normalizeSAText(prompt);
  if (/سلامه|صحه|ohs|safety|health/.test(norm)) return 'ohs';
  if (/اخلاق|اخلاقيات|ethics/.test(norm)) return 'ethics';
  if (/نظم|معلومات|حاسوب|cis|information system/.test(norm)) return 'cis';
  if (/اداره|اعمال|mgt|management|business/.test(norm)) return 'mgt';
  if (/انجليز|انكليز|english|eng/.test(norm)) return 'english';
  return null;
}

function buildScheduleReply(prompt: string, lang: Language, now: Date): string {
  const norm = normalizeSAText(prompt);
  const subjectId = detectScheduleSubject(prompt);
  const wantsExamsOnly = /اختبار|امتحان|نصفي|exam|midterm/.test(norm) && !/محاضر|lecture/.test(norm);
  const wantsLecturesOnly = /محاضر|lecture/.test(norm) && !/اختبار|امتحان|exam/.test(norm);

  const sortedLectures = sortLecturesByDay(LECTURE_SCHEDULE);
  const annotatedExams = sortAndAnnotateExams(EXAM_SCHEDULE, now);

  if (subjectId) {
    const lec = sortedLectures.find((l) => l.subjectId === subjectId);
    const exam = annotatedExams.find((e) => e.subjectId === subjectId);
    if (lang === 'en') {
      const parts: string[] = [];
      if (lec && !wantsExamsOnly) {
        parts.push(
          `${lec.subjectEn} lecture is every ${lec.dayEn} (${lec.timeRangeEn}) with ${lec.lecturerEn}.`,
        );
      }
      if (exam && !wantsLecturesOnly) {
        parts.push(
          `The ${exam.examTypeEn} is on ${exam.dayEn}, ${exam.displayDate} at ${exam.startTimeEn} (${exam.durationEn}).`,
        );
      }
      return parts.join(' ');
    }

    const parts: string[] = [];
    if (lec && !wantsExamsOnly) {
      parts.push(
        `محاضرة ${lec.subjectAr} تكون يوم ${lec.dayAr} (${lec.timeRangeAr}) مع ${lec.lecturerAr}.`,
      );
    }
    if (exam && !wantsLecturesOnly) {
      parts.push(
        `وموعد ${exam.examTypeAr} يوم ${exam.dayAr} بتاريخ ${exam.displayDate} الساعة ${exam.startTimeAr} (المدة: ${exam.durationAr}).`,
      );
    }
    return parts.join(' ');
  }

  if (wantsExamsOnly) {
    const nextExam = annotatedExams.find((e) => e.isNextUpcoming) ?? annotatedExams[0];
    if (lang === 'en') {
      return `Your next scheduled exam is ${nextExam.subjectEn} (${nextExam.examTypeEn}) on ${nextExam.dayEn}, ${nextExam.displayDate} at ${nextExam.startTimeEn} (${nextExam.durationEn}). You can view all 5 midterm exam dates in the Schedules tab.`;
    }
    return `الاختبار الأقرب في جدولك هو ${nextExam.subjectAr} (${nextExam.examTypeAr}) يوم ${nextExam.dayAr} بتاريخ ${nextExam.displayDate} الساعة ${nextExam.startTimeAr} (المدة: ${nextExam.durationAr}). يمكنك استعراض جميع الاختبارات الخمسة مرتبة زمنياً من قسم الجداول الدراسية.`;
  }

  if (wantsLecturesOnly) {
    if (lang === 'en') {
      const summary = sortedLectures
        .map((l) => `${l.dayEn}: ${l.subjectEn} (${l.timeRangeEn})`)
        .join(' · ');
      return `Here are your Fall 2026 weekly lectures: ${summary}.`;
    }
    const summary = sortedLectures
      .map((l) => `${l.dayAr}: ${l.subjectAr} (${l.timeRangeAr})`)
      .join(' · ');
    return `إليك مواعيد المحاضرات الأسبوعية للفصل الأول 2026: ${summary}.`;
  }

  const nextExam = annotatedExams.find((e) => e.isNextUpcoming) ?? annotatedExams[0];
  if (lang === 'en') {
    return `You have 5 weekly lectures (Saturday to Thursday) and your next exam is ${nextExam.subjectEn} on ${nextExam.dayEn}, ${nextExam.displayDate} at ${nextExam.startTimeEn}. Ask me about any specific subject to get its exact lecture and exam slot!`;
  }
  return `لديك 5 محاضرات أسبوعية من السبت إلى الخميس، وأقرب اختبار هو ${nextExam.subjectAr} يوم ${nextExam.dayAr} بتاريخ ${nextExam.displayDate} الساعة ${nextExam.startTimeAr}. اكتب اسم أي مادة لأعطيك موعد محاضرتها واختبارها فوراً!`;
}

function buildHintReplyForQuestion(match: LocalSAMatchQuestion, lang: Language): string {
  const { question } = match;
  const slideNote = question.slideRef.trim();

  if (lang === 'en') {
    const refPart = slideNote ? `According to ${slideNote}, focus on ` : 'Focus closely on ';
    const termPart = question.englishTerm ? `the concept of "${question.englishTerm}"` : `the core idea of "${question.topic}"`;
    return `Great question! ${refPart}${termPart}. Hint: ${question.hint} Compare the choices with this cue — you're very close!`;
  }

  const refPart = slideNote ? `بالرجوع إلى ${slideNote}، ` : '';
  return `سؤال رائع! ${refPart}ركّز على فكرة "${question.topic}". تلميح يساعدك: ${question.hint} قارن هذا التلميح بالخيارات وستصل للإجابة بنفسك بكل ثقة!`;
}

function buildExampleReplyForQuestion(match: LocalSAMatchQuestion, lang: Language): string {
  const { course, question } = match;
  const subjectId = mapCourseToKnowledgeSubject(course.id);
  const query = `${question.topic} ${question.englishTerm ?? ''} ${question.hint}`;
  const related = findBestKnowledgeFact(query, subjectId);
  const slideNote = question.slideRef.trim();

  if (lang === 'en') {
    const refText = slideNote ? `In ${slideNote}, ` : '';
    if (related && related.score >= 4) {
      return `${refText}think of "${question.topic}" through a practical case: ${related.fact.exampleEn} Keep this cue in mind: ${question.hint}`;
    }
    return `${refText}let's simplify "${question.topic}": ${question.hint} Eliminate any option that narrows or contradicts this core principle, and test which choice matches real workplace practice.`;
  }

  const refText = slideNote ? `في ${slideNote}، ` : '';
  if (related && related.score >= 4) {
    return `${refText}لتبسيط فكرة "${question.topic}" بمثال عملي: ${related.fact.exampleAr} وتذكّر هذا المفتاح: ${question.hint}`;
  }
  return `${refText}لتبسيط فكرة "${question.topic}" بسهولة: ${question.hint} استبعد الخيارات التي تحصر المفهوم في جانب واحد أو تخالف الواقع العملي، وستتضح لك الإجابة فوراً!`;
}

function buildAnswerReplyForQuestion(match: LocalSAMatchQuestion, lang: Language): string {
  const { question, displayLetter } = match;
  const correctText = question.options[question.correctIndex] ?? '';
  const slideNote = question.slideRef.trim();

  if (lang === 'en') {
    const label = displayLetter ? `${displayLetter} (${correctText})` : `"${correctText}"`;
    const refText = slideNote ? ` (${slideNote})` : '';
    return `The correct answer is **${label}**. ${question.explanation}${refText} Keep going — you're building strong mastery!`;
  }

  const label = displayLetter ? `${displayLetter} (${correctText})` : `"${correctText}"`;
  const refText = slideNote ? ` — المرجع: ${slideNote}.` : '.';
  return `الإجابة الصحيحة هي **${label}**. السبب: ${question.explanation}${refText} أحسنت، واصل التقدّم!`;
}

function findActiveKnowledgeFactOnScreen(screenContext: string): KnowledgeFact | null {
  const normScreen = normalizeSAText(screenContext);
  if (normScreen.length < 20) return null;
  for (const fact of ALL_KNOWLEDGE_FACTS) {
    const arTitle = normalizeSAText(fact.titleAr);
    const enTitle = normalizeSAText(fact.titleEn);
    if (
      (arTitle.length >= 8 && normScreen.includes(arTitle)) ||
      (enTitle.length >= 8 && normScreen.includes(enTitle))
    ) {
      return fact;
    }
  }
  return null;
}

export function generateLocalSAReply(input: LocalSAReplyInput): string {
  const { prompt, screenContext, lang, referenceNow = new Date() } = input;
  const intent = detectSAIntent(prompt);
  const activeQuestion = findActiveQuestionOnScreen(screenContext, lang);

  if (intent === 'greeting') {
    if (lang === 'en') {
      return activeQuestion
        ? `Hello! I'm SA. I can see your active question on "${activeQuestion.question.topic}" — ask for a hint, a practical example, or type "Show answer" whenever you're ready!`
        : `Hello! I'm SA, your ARTDOM smart study tutor. Ask me for hints on any quiz question, search the Knowledge Bank, or ask about your lecture & exam schedules!`;
    }
    return activeQuestion
      ? `أهلاً بك يا بطل! أنا SA. أرى سؤالك الحالي حول "${activeQuestion.question.topic}" — اطلب تلميحاً أو مثالاً عملياً، أو اكتب "أعطني الإجابة" متى أردت!`
      : `أهلاً بك في ARTDOM! أنا SA، مساعدك التعليمي الذكي. يمكنك سؤالي عن أي سؤال دراسي أو مفهوم من بنك المعلومات أو مواعيد المحاضرات والاختبارات!`;
  }

  if (intent === 'thanks') {
    return lang === 'en'
      ? `You're very welcome! Keep up the awesome study momentum — I'm always here to help.`
      : `العفو يا بطل! استمر في هذا التقدّم الرائع، وأنا معك دائماً في أي وقت.`;
  }

  // Schedule queries work from any page
  if (intent === 'schedule') {
    return buildScheduleReply(prompt, lang, referenceNow);
  }

  // Active quiz question on screen takes top priority for hint / example / reveal_answer
  if (activeQuestion) {
    if (intent === 'reveal_answer') {
      return buildAnswerReplyForQuestion(activeQuestion, lang);
    }
    if (intent === 'example') {
      return buildExampleReplyForQuestion(activeQuestion, lang);
    }
    if (intent === 'hint') {
      return buildHintReplyForQuestion(activeQuestion, lang);
    }

    // Check if the user's free-text prompt is asking specifically about another topic or about the current question
    const promptKeywords = extractKeywords(prompt);
    const activeHaystack = normalizeSAText(
      `${activeQuestion.question.question} ${activeQuestion.question.topic} ${activeQuestion.question.englishTerm ?? ''}`,
    );
    const matchesCurrent =
      promptKeywords.length === 0 ||
      promptKeywords.some((kw) => activeHaystack.includes(kw));

    if (matchesCurrent) {
      return buildHintReplyForQuestion(activeQuestion, lang);
    }
  }

  // Active Knowledge Bank fact on screen when asking for hint/example/explanation
  if (intent === 'hint' || intent === 'example') {
    const activeFact = findActiveKnowledgeFactOnScreen(screenContext);
    if (activeFact) {
      if (lang === 'en') {
        return `Here's a quick breakdown of **${activeFact.titleEn}**: ${activeFact.factEn} Practical example: ${activeFact.exampleEn}`;
      }
      return `إليك خلاصة مبسّطة حول **${activeFact.titleAr}**: ${activeFact.factAr} مثال عملي: ${activeFact.exampleAr}`;
    }
  }

  // Free-text curriculum & Knowledge Bank search (275 course questions + 1,000 facts)
  const kbMatch = findBestKnowledgeFact(prompt);
  const courseMatch = findBestCourseQuestionByQuery(prompt, lang);

  if (courseMatch && (!kbMatch || courseMatch.score >= kbMatch.score + 2) && courseMatch.score >= 3) {
    const q = courseMatch.question;
    const correctText = q.options[q.correctIndex] ?? '';
    if (lang === 'en') {
      return `From **${courseMatch.course.englishTitle}** (${q.slideRef}): ${q.explanation} Key answer focus: "${correctText}".`;
    }
    return `من مادة **${courseMatch.course.title}** (${q.slideRef}): ${q.explanation} والنقطة الجوهرية هي: "${correctText}".`;
  }

  if (kbMatch && kbMatch.score >= 3) {
    const subj = getKnowledgeSubjectMeta(kbMatch.fact.subjectId);
    if (lang === 'en') {
      return `From the **${subj.titleEn}** Knowledge Bank — **${kbMatch.fact.titleEn}**: ${kbMatch.fact.factEn} Example: ${kbMatch.fact.exampleEn}`;
    }
    return `من بنك المعلومات (**${subj.titleAr}**) — **${kbMatch.fact.titleAr}**: ${kbMatch.fact.factAr} مثال عملي: ${kbMatch.fact.exampleAr}`;
  }

  // Helpful fallback when no specific screen question or keyword matched
  if (lang === 'en') {
    return `Open any question in Deep Study, Speed Review, or Full Exam and click "Give me a hint" for instant slide-referenced guidance — or type any topic (like OSHA, SWOT, CIS, ethics, or exam dates) to search ARTDOM!`;
  }
  return `افتح أي سؤال في المذاكرة العميقة أو المراجعة السريعة واضغط "أعطني تلميحاً" للحصول على تلميح فوري برقم الشريحة، أو اكتب اسم أي مفهوم دراسي (مثل عناصر الإنتاج، SWOT، أخلاقيات المهنة، أو موعد اختبار) للبحث في منهج ARTDOM!`;
}
