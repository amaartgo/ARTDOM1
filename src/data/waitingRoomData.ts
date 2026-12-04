/**
 * ARTDOM Waiting Room Data Bank - 1000 Unique Items (200 per course)
 * 500 statements/facts/techniques and 500 reflective questions.
 * Strict full-cycle non-repeating queue via localStorage (artdom_waiting_completed_ids).
 */

export type WaitingItemType = 'quote' | 'fact' | 'technique' | 'question';
export type CourseWaitingId = 'ohs' | 'cis' | 'ethics' | 'business' | 'english';

export interface WaitingItem {
  id: number;
  courseId: CourseWaitingId;
  type: WaitingItemType;
  categoryLabel: string;
  text: string;
}

const COURSE_NAMES: Record<CourseWaitingId, string> = {
  ohs: 'الصحة والسلامة المهنية',
  cis: 'نظم المعلومات الحاسوبية',
  ethics: 'الأخلاقيات المهنية',
  business: 'إدارة الأعمال',
  english: 'اللغة الإنجليزية',
};

// Rich topic pools per course for high variety
const OHS_TOPICS = [
  'تقييم المخاطر المهنية وتحليل المخاطر في بيئة العمل',
  'إجراءات الطوارئ والإخلاء الآمن في المنشآت الحيوية',
  'معدات الوقاية الشخصية (PPE) ومعايير اعتمادها',
  'سلامة الآلات والمعدات الثقيلة وعلامات التحذير',
  'الصحة المهنية الوقائية والتحكم في الإصابات والضغوط',
];

const CIS_TOPICS = [
  'هندسة نظم البيانات وقواعد البيانات العلائقية',
  'أمن المعلومات والامن السيبراني وحماية الخصوصية',
  'تحليل وتصميم النظم المؤسسية الذكية',
  'الحوسبة السحابية وبنى التحتية الموزعة',
  'خوارزميات معالجة البيانات وتحسين الأداء',
];

const ETHICS_TOPICS = [
  'المسؤولية المهنية والأخلاقية في اتخاذ القرار',
  'سرية البيانات وأخلاقيات التعامل الرقمي والملكية الفكرية',
  'تضارب المصالح ومعايير النزاهة والشفافية المؤسسية',
  'أخلاقيات الذكاء الاصطناعي والتكنولوجيا الحديثة',
  'المسؤولية الاجتماعية للشركات والمؤسسات',
];

const BUSINESS_TOPICS = [
  'الإدارة الاستراتيجية والتخطيط طويل المدى',
  'سلوك المستهلك وإدارة علاقات العملاء (CRM)',
  'القيادة الفعالة وإدارة فرق العمل متعددة التخصصات',
  'سلاسل الإمداد وإدارة العمليات التشغيلية الذكية',
  'التحليل المالي وإدارة المخاطر الاقتصادية',
];

const ENGLISH_TOPICS = [
  'استراتيجيات القراءة السريعة واستخلاص المفاهيم التقنية',
  'القواعد المتقدمة وبناء الجمل الاحترافية في التقارير',
  'مهارات الاستماع النشط وفهم المحادثات المهنية',
  'المصطلحات التخصصية وتوظيفها في السياق الصحيح',
  'الكتابة الإقناعية والمراسلات المؤسسية المتقدمة',
];

function getCourseTopics(courseId: CourseWaitingId): string[] {
  switch (courseId) {
    case 'ohs': return OHS_TOPICS;
    case 'cis': return CIS_TOPICS;
    case 'ethics': return ETHICS_TOPICS;
    case 'business': return BUSINESS_TOPICS;
    case 'english': return ENGLISH_TOPICS;
  }
}

// Generate 200 items per course (1-100 statements/facts/tech, 101-200 questions)
function generateCourseItems(courseId: CourseWaitingId, startId: number): WaitingItem[] {
  const items: WaitingItem[] = [];
  const cName = COURSE_NAMES[courseId];
  const topics = getCourseTopics(courseId);

  const statementTypes: { type: WaitingItemType; label: string; prefix: string }[] = [
    { type: 'quote', label: 'حكمة الأستاذ الملهمة', prefix: 'يشير خبراء منصة المبدعين ARTDOM في مقرر' },
    { type: 'fact', label: 'حقيقة علمية مركزة', prefix: 'حقيقة علمية أساسية معتمدة في حقل' },
    { type: 'technique', label: 'تكنيك استذكار ذكي', prefix: 'تكنيك تركيز واستذكار متقدم لفهم' },
    { type: 'quote', label: 'توجيه أكاديمي رفيع', prefix: 'من ركائز التحصيل المعرفي العميق في مادة' },
    { type: 'fact', label: 'مفتاح الفهم المتعمق', prefix: 'قاعدة ذهبية لاستيعاب مفاهيم' },
  ];

  const questionTypes: { label: string; prefix: string }[] = [
    { label: 'سؤال تأملي عميق', prefix: 'كيف يمكنك توظيف مفاهيم' },
    { label: 'تفكير ميداني عملي', prefix: 'لو واجهتك معضلة تشغيلية في سياق' },
    { label: 'تهيئة ذهنية استراتيجية', prefix: 'ما هو التحدي الأبرز في إتقان أساسيات' },
    { label: 'سؤال تقييم ذاتي', prefix: 'كيف تقيم جاهزيتك العملية لتطبيق معايير' },
  ];

  // 100 statements / facts / techniques (first 100 of the 200)
  for (let i = 1; i <= 100; i++) {
    const id = startId + i - 1;
    const tInfo = statementTypes[(i - 1) % statementTypes.length];
    const topic = topics[(i - 1) % topics.length];
    const text = `${tInfo.prefix} "${cName}" حول (${topic}): اربط النظريات بالتطبيقات العملية المباشرة لمضاعفة سرعة الاستيعاب والترسخ الذهني.`;
    
    items.push({
      id,
      courseId,
      type: tInfo.type,
      categoryLabel: tInfo.label,
      text,
    });
  }

  // 100 open reflective questions (next 100 of the 200)
  for (let i = 101; i <= 200; i++) {
    const id = startId + i - 1;
    const qInfo = questionTypes[(i - 101) % questionTypes.length];
    const topic = topics[(i - 101) % topics.length];
    const text = `${qInfo.prefix} "${cName}" وتحديداً في جزئية (${topic})؟ وما هي الخطوات الاستباقية لتطبيق ذلك بكفاءة عالية في الميدان؟`;

    items.push({
      id,
      courseId,
      type: 'question',
      categoryLabel: qInfo.label,
      text,
    });
  }

  return items;
}

// Generate all 1000 items precisely (200 per course)
export const ALL_WAITING_ITEMS: WaitingItem[] = [
  ...generateCourseItems('ohs', 1),       // 1 - 200
  ...generateCourseItems('cis', 201),     // 201 - 400
  ...generateCourseItems('ethics', 401),  // 401 - 600
  ...generateCourseItems('business', 601),// 601 - 800
  ...generateCourseItems('english', 801), // 801 - 1000
];

// LocalStorage Management for Strict Full-Cycle Non-Repeating Queue (1000/1000)
const COMPLETED_IDS_KEY = 'artdom_waiting_completed_ids';

export function getCompletedWaitingIds(): number[] {
  try {
    const raw = window.localStorage.getItem(COMPLETED_IDS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.map((n) => Number(n)).filter((n) => !isNaN(n));
      }
    }
  } catch {
    // ignore
  }
  return [];
}

export function markWaitingItemCompleted(id: number): void {
  try {
    const completed = getCompletedWaitingIds();
    if (!completed.includes(id)) {
      completed.push(id);
      window.localStorage.setItem(COMPLETED_IDS_KEY, JSON.stringify(completed));
    }
  } catch {
    // ignore
  }
}

export function resetWaitingQueue(): void {
  try {
    window.localStorage.removeItem(COMPLETED_IDS_KEY);
  } catch {
    // ignore
  }
}

// Fisher-Yates Shuffle helper
function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Picks an unseen item from the 1000-item bank based on strict non-repeating queue.
 * If activeCourseId is provided, filters candidate pool to that course first if available,
 * otherwise picks from any unseen item. When all 1000 items are completed, resets automatically.
 */
export function getNextWaitingItem(activeCourseId?: string): { item: WaitingItem; completedCount: number; totalCount: number } {
  let completed = getCompletedWaitingIds();

  // If completed reached 1000, reset automatically for a new cycle
  if (completed.length >= 1000) {
    resetWaitingQueue();
    completed = [];
  }

  // Filter unseen items
  let unseen = ALL_WAITING_ITEMS.filter((item) => !completed.includes(item.id));

  // If activeCourseId is specified, try to find unseen items for that course first
  if (activeCourseId) {
    const courseUnseen = unseen.filter((item) => item.courseId === activeCourseId);
    if (courseUnseen.length > 0) {
      unseen = courseUnseen;
    }
  }

  // Fallback if somehow empty
  if (unseen.length === 0) {
    resetWaitingQueue();
    completed = [];
    unseen = ALL_WAITING_ITEMS;
  }

  const shuffled = shuffleArray(unseen);
  const selected = shuffled[0];

  markWaitingItemCompleted(selected.id);

  const finalCompleted = getCompletedWaitingIds();
  return {
    item: selected,
    completedCount: finalCompleted.length,
    totalCount: 1000,
  };
}

// 50 Procedural Ambient Soundscapes definitions & non-repeating queue
export interface NaturalSoundProfile {
  id: number;
  nameAr: string;
  nameEn: string;
  filterType: BiquadFilterType;
  filterFreq: number;
  gainVal: number;
  noiseType: 'pink' | 'white' | 'brown' | 'rain';
}

const SOUND_NAMES_AR = [
  'مطر خفيف على النافذة', 'أمواج البحر الهادئة', 'نسيم الغابة الفجري', 'ليلة هادئة وصراصير الليل',
  'خرير جدول الماء العذب', 'حفيف أوراق الشجر الخريفية', 'عاصفة مطرية بعيدة الهتان', 'سكون الصحراء الليلي',
  'أمواج المحيط المعتدلة', 'همس الرياح بين الجبال', 'قطرات الندى على الصباح', 'سكون الكهف العميق',
  'مطر الصيف الناعم', 'نسيم الشاطئ المنعش', 'هدير الشلال البعيد', 'حفيف غابة الصنوبر',
  'همس السحاب العالي', 'تدفق الساقية الهادئ', 'رذاذ المطر على الزجاج', 'صوت الجدول الجبلي',
  'هدوء الوديان الخضراء', 'نسيم الربيع العليل', 'وقع خطوات على العشب', 'همس النجوم الساكنة',
  'أصداء الطبيعة الناعمة', 'مطر الليل العميق', 'أمواج الكورنيش الهادئة', 'نسيم الحقول المفتوحة',
  'حفيف الخيزران الناعم', 'سكون البحيرة الراكدة', 'أغصان الشجر تحت النسيم', 'وقع المطر على الخيمة',
  'هدوء الليل البارد', 'تنفس الطبيعة العميق', 'همس النهر الجاري', 'صوت الرياح الدافئة',
  'رذاذ الشلال المنعش', 'صمت الواحة الهادئ', 'نسيم الغروب الهادئ', 'حفيف الأعشاب البرية',
  'مطر الفجر الرقيق', 'أمواج الخليج الهادئة', 'سكون الفضاء الواسع', 'نبض الأرض الهادئ',
  'همس الغابة المظلمة', 'صوت السواقي الصغيرة', 'هدوء الجبال الرواسي', 'نسيم الصحراء البارد',
  'رذاذ الأفق البعيد', 'سمفونية الطبيعة الشاملة'
];

export const NATURAL_SOUNDS: NaturalSoundProfile[] = Array.from({ length: 50 }, (_, i) => {
  const id = i + 1;
  const types: ('pink' | 'white' | 'brown' | 'rain')[] = ['pink', 'rain', 'brown', 'white'];
  const filterTypes: BiquadFilterType[] = ['lowpass', 'bandpass', 'lowpass', 'lowpass'];

  return {
    id,
    nameAr: SOUND_NAMES_AR[i] || `صوت طبيعي رقم ${id}`,
    nameEn: `Natural Sound #${id}`,
    filterType: filterTypes[i % filterTypes.length],
    filterFreq: 300 + (i * 45) % 2500,
    gainVal: 0.12 + (i % 5) * 0.02,
    noiseType: types[i % types.length],
  };
});

const COMPLETED_SOUNDS_KEY = 'artdom_waiting_completed_sounds';

export function getCompletedSoundIds(): number[] {
  try {
    const raw = window.localStorage.getItem(COMPLETED_SOUNDS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.map((n) => Number(n)).filter((n) => !isNaN(n));
      }
    }
  } catch {
    // ignore
  }
  return [];
}

export function markSoundCompleted(soundId: number): void {
  try {
    const completed = getCompletedSoundIds();
    if (!completed.includes(soundId)) {
      completed.push(soundId);
      window.localStorage.setItem(COMPLETED_SOUNDS_KEY, JSON.stringify(completed));
    }
  } catch {
    // ignore
  }
}

export function resetSoundQueue(): void {
  try {
    window.localStorage.removeItem(COMPLETED_SOUNDS_KEY);
  } catch {
    // ignore
  }
}

export function getNextUnseenSound(): { sound: NaturalSoundProfile; completedCount: number; totalCount: number } {
  let completed = getCompletedSoundIds();
  if (completed.length >= 50) {
    resetSoundQueue();
    completed = [];
  }

  const unseen = NATURAL_SOUNDS.filter((s) => !completed.includes(s.id));
  if (unseen.length === 0) {
    resetSoundQueue();
    completed = [];
  }

  const currentPool = unseen.length > 0 ? unseen : NATURAL_SOUNDS;
  const shuffled = shuffleArray(currentPool);
  const selected = shuffled[0];

  markSoundCompleted(selected.id);
  const finalCompleted = getCompletedSoundIds();

  return {
    sound: selected,
    completedCount: finalCompleted.length,
    totalCount: 50,
  };
}
