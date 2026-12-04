export type ToolCategoryId = 'all' | 'calc' | 'research' | 'study' | 'org' | 'skills';

export type UniversityToolId =
  // Calc (4)
  | 'gpa-calc'
  | 'course-grade-dist'
  | 'unit-converter'
  | 'student-budget'
  // Research (2)
  | 'intro-conclusion-gen'
  | 'punctuation-cleaner'
  // Study (5)
  | 'exam-study-planner'
  | 'pomodoro-timer'
  | 'cornell-notes'
  | 'memory-challenge'
  | 'five-line-summary'
  // Org (3)
  | 'eisenhower-matrix'
  | 'deadline-tracker'
  | 'hydration-eye-care'
  // Skills (2)
  | 'speech-pacer'
  | 'academic-booster';

export interface ToolCategoryMeta {
  id: ToolCategoryId;
  labelAr: string;
  labelEn: string;
  count: number;
}

export interface UniversityToolMeta {
  id: UniversityToolId;
  number: number;
  category: Exclude<ToolCategoryId, 'all'>;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  keywords: string;
}

export const TOOL_CATEGORIES: ToolCategoryMeta[] = [
  { id: 'all', labelAr: 'الكل 16', labelEn: 'All 16', count: 16 },
  { id: 'calc', labelAr: 'الحسابات والمعدل', labelEn: 'Calculations & GPA', count: 4 },
  { id: 'research', labelAr: 'الأبحاث والكتابة', labelEn: 'Research & Writing', count: 2 },
  { id: 'study', labelAr: 'المذاكرة والاختبارات', labelEn: 'Study & Exams', count: 5 },
  { id: 'org', labelAr: 'التنظيم والإنتاجية', labelEn: 'Organization & Productivity', count: 3 },
  { id: 'skills', labelAr: 'العروض والمهارات', labelEn: 'Presentations & Skills', count: 2 },
];

export const UNIVERSITY_TOOLS: UniversityToolMeta[] = [
  // ==================== الحسابات والمعدل (4) ====================
  {
    id: 'gpa-calc',
    number: 1,
    category: 'calc',
    titleAr: 'حاسبة المعدل التراكمي والفصلي (من 4 و 5)',
    titleEn: 'GPA & Cumulative Calculator (4.0 / 5.0)',
    descAr: 'احسب معدلك الفصلي والتراكمي بدقة على نظام 4 أو 5 نقاط مع حفظ المواد.',
    descEn: 'Calculate term and cumulative GPA on 4.0 or 5.0 scales with saved courses.',
    keywords: 'معدل gpa تراكمي فصلي درجات ساعات 4 5',
  },
  {
    id: 'course-grade-dist',
    number: 5,
    category: 'calc',
    titleAr: 'حاسبة توزيع درجات المقرر',
    titleEn: 'Course Grade Weight Distribution Calculator',
    descAr: 'حساب مجموع أعمال السنة (كويزات، ميد، حضور، مشاركة) والمعدل المرحلي.',
    descEn: 'Calculate term coursework total (quizzes, midterms, attendance, participation).',
    keywords: 'توزيع درجات ميدتيرم كويز أعمال سنة حضور مشاركة',
  },
  {
    id: 'unit-converter',
    number: 8,
    category: 'calc',
    titleAr: 'مُحوّل الوحدات العلمية والهندسية الفوري',
    titleEn: 'Instant Scientific & Engineering Unit Converter',
    descAr: 'تحويل فوري لوحدات الطول، الكتلة، الحرارة، والبيانات الرقمية والضغط والطاقة.',
    descEn: 'Convert length, mass, temperature, digital data, pressure, energy, and speed units.',
    keywords: 'تحويل وحدات علمية هندسية حرارة طول كتلة بيانات ضغط طاقة',
  },
  {
    id: 'student-budget',
    number: 9,
    category: 'calc',
    titleAr: 'حاسبة الميزانية الشهرية للطالب الجامعي',
    titleEn: 'University Student Monthly Budget Calculator',
    descAr: 'تقسيم المكافأة والمصاريف الشهرية وتحديد حد الصرف اليومي الآمن ونسبة الادخار.',
    descEn: 'Plan monthly student allowance, expenses, safe daily limit, and savings.',
    keywords: 'ميزانية مصروف شهري طالب ادخار مكافأة',
  },

  // ==================== الأبحاث والكتابة (2) ====================
  {
    id: 'intro-conclusion-gen',
    number: 16,
    category: 'research',
    titleAr: 'مُولّد مقدمات وخاتمات الأبحاث والبرزنتيشن',
    titleEn: 'Research & Presentation Intro/Conclusion Builder',
    descAr: 'قوالب افتتاحية وختامية احترافية للأبحاث والعروض بالعربية والإنجليزية.',
    descEn: 'Build compelling hooks, introductions, and conclusions in Arabic or English.',
    keywords: 'مقدمة خاتمة بحث برزنتيشن عرض قوالب',
  },
  {
    id: 'punctuation-cleaner',
    number: 20,
    category: 'research',
    titleAr: 'مُدقّق علامات الترقيم والمسافات الزائدة',
    titleEn: 'Punctuation Fixer & PDF Text Cleaner',
    descAr: 'تنظيف نصوص الأبحاث المنسوخة من PDF وضبط المسافات وعلامات الترقيم بدقة.',
    descEn: 'Clean PDF-copied research text, remove extra spaces, and fix AR/EN punctuation.',
    keywords: 'علامات ترقيم تنظيف نص pdf فواصل مسافات زائدة',
  },

  // ==================== المذاكرة والاختبارات (5) ====================
  {
    id: 'exam-study-planner',
    number: 21,
    category: 'study',
    titleAr: 'مُقسّم خطة المذاكرة قبل الاختبار',
    titleEn: 'Pre-Exam Study Schedule Divider',
    descAr: 'تقسيم فصول المقرر على الأيام المتبقية مع تخصيص أيام للمراجعة والاختبار التجريبي.',
    descEn: 'Distribute chapters evenly across remaining days with revision buffers.',
    keywords: 'خطة مذاكرة اختبار جدول فصول مراجعة',
  },
  {
    id: 'pomodoro-timer',
    number: 22,
    category: 'study',
    titleAr: 'مؤقت بومودورو الجامعي الذكي (25/5 و 50/10)',
    titleEn: 'Smart University Pomodoro Timer (25/5 & 50/10)',
    descAr: 'تنظيم جلسات التركيز العميق مع دورات 25/5 و 50/10 وتنبيه صوتي وحفظ الجلسات.',
    descEn: 'Real focus timer with 25/5 & 50/10 presets, audio alert, and session tracking.',
    keywords: 'بومودورو مؤقت تركيز عميق 25 50 استراحة',
  },
  {
    id: 'cornell-notes',
    number: 26,
    category: 'study',
    titleAr: 'مُدوّن الملاحظات السريع بنظام كورنيل (Cornell Notes)',
    titleEn: 'Cornell Notes Quick System',
    descAr: 'تدوين منظم (ملاحظات + أسئلة + ملخص) مع الحفظ المحلي السريع.',
    descEn: 'Structured 3-zone Cornell note-taking workspace with local saving.',
    keywords: 'كورنيل تدوين ملاحظات أسئلة محاضرة ملخص',
  },
  {
    id: 'memory-challenge',
    number: 29,
    category: 'study',
    titleAr: 'مُدرب تركيز الذاكرة (تحدي التذكر السريع)',
    titleEn: 'Memory Focus Trainer (Quick Recall Challenge)',
    descAr: 'عرض المصطلح لثوانٍ ثم إخفاؤه لاختبار الحفظ وتنشيط الذاكرة العاملة.',
    descEn: 'Timed short-term recall drill to sharpen exam concentration.',
    keywords: 'ذاكرة تركيز تحدي تذكر حفظ استرجاع',
  },
  {
    id: 'five-line-summary',
    number: 30,
    category: 'study',
    titleAr: 'مُولّد ملخص المحاضرة في 5 أسطر',
    titleEn: '5-Line Lecture Executive Summary',
    descAr: 'قالب منظم لتلخيص المحاضرة فور انتهائها في 5 أسطر مركزة.',
    descEn: 'Distill any lecture text into 5 structured high-impact summary lines.',
    keywords: 'ملخص 5 أسطر محاضرة خلاصة قالب',
  },

  // ==================== التنظيم والإنتاجية (3) ====================
  {
    id: 'eisenhower-matrix',
    number: 32,
    category: 'org',
    titleAr: 'مُصنّف الأولويات الجامعية (مصفوفة أيزنهاور)',
    titleEn: 'University Priority Matrix (Eisenhower)',
    descAr: 'فرز المهام حسب العاجل والمهم في 4 مربعات لتركز على ما يصنع الفارق.',
    descEn: 'Prioritize tasks across Urgent/Important quadrants and mark them done.',
    keywords: 'أولويات أيزنهاور عاجل مهم مهام فرز',
  },
  {
    id: 'deadline-tracker',
    number: 33,
    category: 'org',
    titleAr: 'مُتابع تسليم الواجبات والمشاريع (Deadlines)',
    titleEn: 'Assignments & Projects Deadline Tracker',
    descAr: 'عد تنازلي للتكاليف الجامعية ومراقبة المواعيد النهائية مع ترتيب الأولوية.',
    descEn: 'Track assignment deadlines with live days remaining and urgency badges.',
    keywords: 'تسليم واجبات مشاريع تكاليف عد تنازلي مواعيد نهائية deadlines',
  },
  {
    id: 'hydration-eye-care',
    number: 37,
    category: 'org',
    titleAr: 'مُتابع شرب الماء والراحة البصرية أثناء المذاكرة',
    titleEn: 'Study Hydration & 20-20-20 Eye Care Tracker',
    descAr: 'تنبيهات صحية لحماية العين والتركيز مع عداد أكواب الماء وقاعدة 20-20-20.',
    descEn: 'Track daily water cups and run a 20-20-20 eye rest countdown timer.',
    keywords: 'ماء راحة بصرية عيون صحة مذاكرة 20-20-20 تنبيهات',
  },

  // ==================== العروض والمهارات (2) ====================
  {
    id: 'speech-pacer',
    number: 43,
    category: 'skills',
    titleAr: 'مُدرب الإلقاء وتقليل التأتأة (Speech Pacer)',
    titleEn: 'Speech Pacer & Fluency Coach',
    descAr: 'ضبط سرعة الكلام للعروض التقديمية مع علامات التنفس وشاشة تلقين متدرجة.',
    descEn: 'Teleprompter pacer with breathing cues and adjustable WPM speed.',
    keywords: 'إلقاء تأتأة سرعة كلام تلقين برزنتيشن عرض تقديمي',
  },
  {
    id: 'academic-booster',
    number: 50,
    category: 'skills',
    titleAr: 'مُشجّع الإنجاز الأكاديمي (دفعة معنوية قبل الاختبار)',
    titleEn: 'Exam Readiness Booster & Encouragement',
    descAr: 'عبارات وإرشادات لتهدئة توتر الامتحانات مع قائمة جاهزية عملية قبل دخول القاعة.',
    descEn: 'Pre-exam grounding checklist, practical mindset tips, and motivation.',
    keywords: 'تشجيع تحفيز دفعة معنوية قبل الاختبار توتر إرشادات نجاح',
  },
];

export interface BoosterScenario {
  id: string;
  labelAr: string;
  labelEn: string;
  affirmationAr: string;
  affirmationEn: string;
  stepsAr: string[];
  stepsEn: string[];
}

export const BOOSTER_SCENARIOS: BoosterScenario[] = [
  {
    id: 'before-exam',
    labelAr: 'قبل دخول القاعة',
    labelEn: 'Right Before Exam',
    affirmationAr: 'أنت استعديت بما يكفي؛ الهدوء الآن يفتح لك أبواب التذكر السريع.',
    affirmationEn: 'You have prepared well; staying calm unlocks rapid recall.',
    stepsAr: [
      'خذ 3 أنفاس عميقة (4 ثوانٍ شهيق، 6 ثوانٍ زفير).',
      'ابدأ بالأسئلة السهلة لتكسب ثقة وسرعة في الدقائق الأولى.',
      'اقرأ رأس السؤال مرتين قبل النظر للخيارات لتجنب التسرع.',
    ],
    stepsEn: [
      'Take 3 slow breaths (4s inhale, 6s exhale).',
      'Answer confident questions first to build momentum.',
      'Read each prompt twice before scanning choices.',
    ],
  },
  {
    id: 'procrastination',
    labelAr: 'كسر التسويف',
    labelEn: 'Beat Procrastination',
    affirmationAr: 'المطلوب الآن ليس إنهاء كل شيء، بل البدء بـ 10 دقائق فقط.',
    affirmationEn: 'You do not need to finish everything—just start for 10 minutes.',
    stepsAr: [
      'أغلق الإشعارات وضع الهاتف بعيداً لمدة 20 دقيقة.',
      'اختر أصغر مهمة في المقرر وافتح الصفحة الأولى فقط.',
      'كافئ نفسك بعد إتمام جولة تركيز واحدة.',
    ],
    stepsEn: [
      'Silence notifications and move your phone out of reach.',
      'Pick the smallest sub-task and open just the first page.',
      'Reward yourself after completing one short sprint.',
    ],
  },
  {
    id: 'night-revision',
    labelAr: 'ليلة المراجعة',
    labelEn: 'Revision Night',
    affirmationAr: 'النوم الكافي يثبّت المعلومات في الذاكرة طويلة المدى أكثر من السهر المرهق.',
    affirmationEn: 'Quality sleep consolidates memory far better than exhausted cramming.',
    stepsAr: [
      'راجع العناوين الرئيسية والتعريفات والمقارنات فقط.',
      'توقف عن المذاكرة قبل النوم بـ 30 دقيقة لتهدئة الذهن.',
      'جهّز أدواتك وبطاقتك الجامعية قبل النوم.',
    ],
    stepsEn: [
      'Focus only on key headings, definitions, and contrasts.',
      'Stop studying 30 minutes before sleep to let memory settle.',
      'Pack your ID and stationery tonight.',
    ],
  },
  {
    id: 'recovery',
    labelAr: 'بعد نتيجة صعبة',
    labelEn: 'After a Tough Grade',
    affirmationAr: 'اختبار واحد لا يختصر مستواك؛ هو فقط خريطة توضح أين تركز لاحقاً.',
    affirmationEn: 'One score does not define your ability; it simply maps where to focus next.',
    stepsAr: [
      'راجع أخطاء الورقة بهدوء لمعرفة نوع الخلل (فهم أم استعجال).',
      'استخدم أداة توزيع درجات المقرر لإعادة ترتيب خطة التعويض.',
      'تواصل مع أستاذ المادة في الساعات المكتبية للاستفادة من توجيهه.',
    ],
    stepsEn: [
      'Review mistakes calmly to see if they were conceptual or rushed.',
      'Check your remaining course weights in the Grade Distribution tool.',
      'Visit instructor office hours for targeted feedback.',
    ],
  },
];
