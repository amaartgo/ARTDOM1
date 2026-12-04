export type GpaScale = 4 | 5;

export interface GpaCourseInput {
  id: string;
  name: string;
  credits: number;
  grade: string;
}

const GRADE_POINTS_5: Record<string, number> = {
  'A+': 5.0,
  A: 4.75,
  'B+': 4.5,
  B: 4.0,
  'C+': 3.5,
  C: 3.0,
  'D+': 2.5,
  D: 2.0,
  F: 1.0,
};

const GRADE_POINTS_4: Record<string, number> = {
  'A+': 4.0,
  A: 3.75,
  'B+': 3.5,
  B: 3.0,
  'C+': 2.5,
  C: 2.0,
  'D+': 1.5,
  D: 1.0,
  F: 0.0,
};

export const GPA_GRADE_OPTIONS = ['A+', 'A', 'B+', 'B', 'C+', 'C', 'D+', 'D', 'F'] as const;

export function getGradePoint(grade: string, scale: GpaScale): number {
  const map = scale === 5 ? GRADE_POINTS_5 : GRADE_POINTS_4;
  return map[grade] ?? 0;
}

export interface GpaResult {
  semesterGpa: number;
  cumulativeGpa: number;
  semesterCredits: number;
  totalCredits: number;
  standingAr: string;
  standingEn: string;
}

export function calculateGpa(
  courses: GpaCourseInput[],
  scale: GpaScale,
  prevGpa = 0,
  prevCredits = 0,
): GpaResult {
  let semCredits = 0;
  let semPoints = 0;

  for (const c of courses) {
    const cr = Math.max(0, Number.isFinite(c.credits) ? c.credits : 0);
    if (cr > 0) {
      semCredits += cr;
      semPoints += cr * getGradePoint(c.grade, scale);
    }
  }

  const semesterGpa = semCredits > 0 ? Number((semPoints / semCredits).toFixed(2)) : 0;
  const validPrevCredits = Math.max(0, Number.isFinite(prevCredits) ? prevCredits : 0);
  const clampedPrevGpa = Math.min(scale, Math.max(0, Number.isFinite(prevGpa) ? prevGpa : 0));

  const totalCredits = semCredits + validPrevCredits;
  const totalPoints = semPoints + clampedPrevGpa * validPrevCredits;
  const cumulativeGpa = totalCredits > 0 ? Number((totalPoints / totalCredits).toFixed(2)) : 0;

  const refGpa = totalCredits > 0 ? cumulativeGpa : semesterGpa;
  const ratio = refGpa / scale;

  let standingAr = 'مقبول';
  let standingEn = 'Pass';
  if (ratio >= 0.95) {
    standingAr = 'ممتاز مع مرتبة الشرف الأولى';
    standingEn = 'First-Class Honors';
  } else if (ratio >= 0.9) {
    standingAr = 'ممتاز';
    standingEn = 'Excellent';
  } else if (ratio >= 0.8) {
    standingAr = 'جيد جداً مرتفع';
    standingEn = 'Very Good (High)';
  } else if (ratio >= 0.7) {
    standingAr = 'جيد جداً';
    standingEn = 'Very Good';
  } else if (ratio >= 0.6) {
    standingAr = 'جيد';
    standingEn = 'Good';
  } else if (ratio < 0.4) {
    standingAr = 'يحتاج رفع المعدل';
    standingEn = 'Academic Warning Risk';
  }

  return {
    semesterGpa,
    cumulativeGpa,
    semesterCredits: semCredits,
    totalCredits,
    standingAr,
    standingEn,
  };
}

export type UnitCategory = 'length' | 'mass' | 'temp' | 'data' | 'pressure' | 'energy' | 'speed';

const LINEAR_FACTORS: Record<Exclude<UnitCategory, 'temp'>, Record<string, number>> = {
  length: { m: 1, km: 1000, cm: 0.01, mm: 0.001, in: 0.0254, ft: 0.3048 },
  mass: { kg: 1, g: 0.001, mg: 0.000001, lb: 0.45359237 },
  data: { B: 1, KB: 1024, MB: 1048576, GB: 1073741824, TB: 1099511627776 },
  pressure: { Pa: 1, kPa: 1000, bar: 100000, psi: 6894.757, atm: 101325 },
  energy: { J: 1, kJ: 1000, cal: 4.184, kcal: 4184, kWh: 3600000 },
  speed: { 'm/s': 1, 'km/h': 1 / 3.6, mph: 0.44704 },
};

export function convertScientificUnit(
  category: UnitCategory,
  value: number,
  fromUnit: string,
  toUnit: string,
): number {
  if (!Number.isFinite(value)) return 0;
  if (fromUnit === toUnit) return value;

  if (category === 'temp') {
    let celsius = value;
    if (fromUnit === 'F') celsius = ((value - 32) * 5) / 9;
    else if (fromUnit === 'K') celsius = value - 273.15;

    if (toUnit === 'C') return Number(celsius.toFixed(4));
    if (toUnit === 'F') return Number(((celsius * 9) / 5 + 32).toFixed(4));
    return Number((celsius + 273.15).toFixed(4));
  }

  const factors = LINEAR_FACTORS[category];
  const fromF = factors[fromUnit] ?? 1;
  const toF = factors[toUnit] ?? 1;
  return Number(((value * fromF) / toF).toFixed(6));
}

export function cleanPunctuation(
  text: string,
  options: { collapseSpaces: boolean; fixPunctuationSpacing: boolean; normalizeAlef: boolean } = {
    collapseSpaces: true,
    fixPunctuationSpacing: true,
    normalizeAlef: false,
  },
): { cleaned: string; changesCount: number } {
  let out = text;
  let changesCount = 0;

  if (options.collapseSpaces) {
    const before = out;
    out = out.replace(/[ \t]{2,}/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
    if (out !== before) changesCount++;
  }

  if (options.fixPunctuationSpacing) {
    const before = out;
    out = out.replace(/\s+([،؛.,!?:؟])/g, '$1');
    out = out.replace(/([،؛.,!?:؟])([^\s\d"'»)\]}.,!?؟])/g, '$1 $2');
    if (out !== before) changesCount++;
  }

  if (options.normalizeAlef) {
    const before = out;
    out = out.replace(/[أإآ]/g, 'ا');
    if (out !== before) changesCount++;
  }

  return { cleaned: out, changesCount };
}

function extractSummarySentences(text: string, maxBullets = 5): string[] {
  const rawSentences = text
    .split(/[\n.!؟?؛]+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 12);

  if (rawSentences.length === 0) return [];

  const scored = rawSentences.map((sentence, idx) => {
    let score = 0;
    if (idx === 0) score += 2;
    if (sentence.includes(':') || sentence.includes('هو') || sentence.includes('يعرف') || sentence.includes('is defined')) {
      score += 3;
    }
    if (/\d+/.test(sentence)) score += 1.5;
    if (sentence.length >= 25 && sentence.length <= 160) score += 2;
    return { sentence, score, idx };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, maxBullets)
    .sort((a, b) => a.idx - b.idx)
    .map((item) => item.sentence);
}

export function generateFiveLineSummary(text: string): string[] {
  const bullets = extractSummarySentences(text, 5);
  if (bullets.length === 0) return [];
  if (bullets.length === 5) return bullets;
  const labels = [
    'الفكرة المحورية:',
    'النقطة الأساسية:',
    'المفهوم الأهم:',
    'التطبيق العملي:',
    'الخلاصة:',
  ];
  return bullets.map((b, i) => `${labels[i] ?? ''} ${b}`.trim());
}

export interface StudyPlanDay {
  day: number;
  focusAr: string;
  focusEn: string;
  hours: number;
  type: 'study' | 'review' | 'mock';
}

export function generateStudyPlan(
  daysRemaining: number,
  totalChapters: number,
  hoursPerDay: number,
): StudyPlanDay[] {
  const days = Math.max(1, Math.min(60, Math.round(daysRemaining)));
  const chapters = Math.max(1, Math.min(40, Math.round(totalChapters)));
  const hrs = Math.max(0.5, Math.min(16, hoursPerDay));

  if (days === 1) {
    return [
      {
        day: 1,
        focusAr: `مراجعة مركزة لـ ${chapters} فصول + حل أسئلة سابقة`,
        focusEn: `Intensive review of ${chapters} chapters + past paper drill`,
        hours: hrs,
        type: 'mock',
      },
    ];
  }

  const reserveMockDays = days >= 4 ? 1 : 0;
  const reserveReviewDays = days >= 6 ? 1 : 0;
  const studyDays = Math.max(1, days - reserveMockDays - reserveReviewDays);

  const plan: StudyPlanDay[] = [];
  let chapterCursor = 1;

  for (let d = 1; d <= studyDays; d++) {
    const remainingChapters = chapters - chapterCursor + 1;
    const remainingStudyDays = studyDays - d + 1;
    const take = Math.max(0, Math.ceil(remainingChapters / remainingStudyDays));

    if (take === 0) {
      plan.push({
        day: d,
        focusAr: 'تثبيت المفاهيم الصعبة وحل تمارين إضافية',
        focusEn: 'Consolidate challenging concepts & solve practice sets',
        hours: hrs,
        type: 'review',
      });
    } else {
      const start = chapterCursor;
      const end = Math.min(chapters, chapterCursor + take - 1);
      chapterCursor = end + 1;
      plan.push({
        day: d,
        focusAr:
          start === end
            ? `دراسة الفصل ${start} بتركيز + تلخيص أهم نقاطه`
            : `دراسة الفصول (${start} إلى ${end}) + بطاقات مراجعة`,
        focusEn:
          start === end
            ? `Study Chapter ${start} + summarize key points`
            : `Study Chapters ${start}–${end} + quick flashcards`,
        hours: hrs,
        type: 'study',
      });
    }
  }

  if (reserveReviewDays > 0) {
    plan.push({
      day: plan.length + 1,
      focusAr: 'مراجعة شاملة لجميع الملخصات والتعريفات',
      focusEn: 'Comprehensive review of all summaries & definitions',
      hours: hrs,
      type: 'review',
    });
  }

  if (reserveMockDays > 0) {
    plan.push({
      day: plan.length + 1,
      focusAr: 'اختبار تجريبي كامل + مراجعة الأخطاء ونوم مبكر',
      focusEn: 'Full mock exam + error review & early rest',
      hours: hrs,
      type: 'mock',
    });
  }

  return plan;
}
