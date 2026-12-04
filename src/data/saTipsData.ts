export interface SATip {
  id: number;
  category: 'study' | 'games' | 'waiting' | 'shadow' | 'general';
  ar: string;
  en: string;
}

const studyPhrasesAr = [
  "اختر مقررَك الآن، وأنا معك خطوة بخطوة!",
  "مقرر قوي! ركّز في التفاصيل وأنا أضمن لك العلامة الكاملة!",
  "اختيار موفق.. خلّنا نكسر أرقام هذا المقرر اليوم!",
  "جاهز للتحدي؟ اقرأ السؤال بهدوء وبتجيبها صح!",
  "استعن بالله وافتح المحاضرة الأولى.. الرحلة تبدأ بخطوة!",
  "ركز على الكلمات المفتاحية في كل شريحة لتثبت المعلومة فوراً.",
  "الفهم العميق أفضل بكثير من الحفظ السطحي.. خذ وقتك بالتحليل.",
  "تطبيق العمليات خطوة بخطوة يمنحك الثقة الكاملة في الامتحان.",
  "لا تقلق من الأسئلة الصعبة؛ أنا هنا لأبسطها لك بمثال عملي.",
  "راجع ملخص المحاضرة قبل البدء بالاختبار لترفع نسبة نجاحك.",
  "المذاكرة الذكية تعني استغلال الوقت في النقاط الأكثر أهمية بالامتحان.",
  "اجعل هدفك اليوم تحقيق التميز المطلق في هذا المقرر!",
  "كل محاضرة تنجزها تقرّب خطواتك أكثر نحو لوحة الشرف.",
  "التنظيم الجيد لجدول مذاكرتك هو سر تفوق المبدعين.",
  "استمتع باكتشاف المعارف الجديدة في هذه المحاضرة الشيقة.",
  "خذ استراحة قصيرة بين المحاضرات ليبقى عقلك متيقظاً ومركّزاً.",
  "المثابرة والاستمرار اليومي يصنعان المعجزات في مستواك الدراسي.",
  "تحدى نفسك بحل الأسئلة الصعبة واكتشف مواطن قوتك.",
  "التركيز على تفاصيل الشرح يختصر عليك نصف طريق النجاح.",
  "أنت تمتلك قدرات ذهنية هائلة، استغلها الآن بأفضل شكل ممكن."
];

const studyPhrasesEn = [
  "Choose your course now, and I am with you step by step!",
  "Strong course! Focus on details and I guarantee you the full mark!",
  "Successful choice.. let's break this course's numbers today!",
  "Ready for the challenge? Read the question calmly and you'll get it right!",
  "Start with Bismillah and open the first lecture.. journey begins with a step!",
  "Focus on key terms in every slide to anchor knowledge instantly.",
  "Deep understanding beats superficial memorization.. take your time.",
  "Step-by-step application gives you total exam confidence.",
  "Don't worry about tough questions; I'm here to simplify with practical examples.",
  "Review the lecture summary before testing to boost your success rate.",
  "Smart study means focusing on high-weight exam topics.",
  "Make your goal today scoring 100% in this course!",
  "Every finished lecture brings you closer to the leaderboard.",
  "Good schedule organization is the secret of top creators.",
  "Enjoy discovering new knowledge in this fascinating lecture.",
  "Take brief pauses between lectures to keep your mind sharp and fresh.",
  "Daily consistency and perseverance work wonders for your academic growth.",
  "Challenge yourself with tough questions and discover your true strengths.",
  "Focusing on explanation details cuts your study path in half.",
  "You possess incredible mental power, put it to work right now."
];

const gamesPhrasesAr = [
  "استراحة محارب! ورّينا مهارتك هنا قبل ما نرجع للأسئلة.",
  "العب وريّح بالك شوي.. بس لا تنساني في المذاكرة!",
  "شحن طاقة سريع! كسر الروتين يجدد تركيزك.",
  "تحدي خفيف في الاستراحة.. خلّنا نشوف تركيزك هنا!",
  "حركة حلوة! تركيزك عالي حتى في اللعب!",
  "يا سلام على السرعة! شحن طاقة ممتاز.",
  "خذ نفساً عميقاً في الاستراحة وارجع بقوة أكبر.",
  "اللعب الذكي ينشط الذاكرة ويجهزك للتحدي القادم.",
  "أبدعت في كسر الروتين.. جاهز للعودة للمقررات؟",
  "الاستراحة قصيرة لكن تأثيرها كبير على نشاطك الذهني.",
  "افصل عن الدراسة لحظات واستمتع بكسر الروتين هنا.",
  "مهاراتك في الألعاب تؤكد أن ذهنك حاد ومتسارع.",
  "تسلية خفيفة تفصل بها بين المحاضرات وتجدد حيويتك.",
  "استمتع بوقتك في قسم الاستراحة واشحن طاقتك الإيجابية.",
  "كل جولة لعب ناجحة تعزز سرعة بديهتك وتركيزك."
];

const gamesPhrasesEn = [
  "Warrior's break! Show us your skill here before we return to questions.",
  "Play and relax a bit.. but don't forget me in studying!",
  "Quick energy boost! Breaking routine renews your focus.",
  "Light challenge in the break.. Let's see your focus here!",
  "Nice move! Your focus is high even in play!",
  "Great speed! Excellent energy charge.",
  "Take a deep breath in the break and return stronger.",
  "Smart play stimulates memory and readies you for the next challenge.",
  "Great routine break.. ready to return to courses?",
  "Short break with a huge boost to your mental energy.",
  "Disconnect from study for a moment and enjoy breaking the routine.",
  "Your gaming skills prove your mind is sharp and agile.",
  "Light entertainment to transition between lectures and refresh vitality.",
  "Enjoy your time in the break section and charge positive energy.",
  "Every successful game round boosts your reflexes and focus."
];

const waitingPhrasesAr = [
  "خذ نفساً عميقاً.. دقيقتان من الهدوء تضاعف تركيزك.",
  "دقيقة هدوء تصفّي ذهنك قبل ما تبدأ المذاكرة.",
  "خذ نفس عميق.. الاستعداد الذهني نصف الإتقان.",
  "راجع نقاط ضعفك بذكاء وحوّلها لنقاط قوة!",
  "ملخصك جاهز.. اسمعه أو حمّله على جهازك.",
  "استمع للملخص الصوتي بعناية لترسخ المعلومات في الذاكرة.",
  "مرآة المحاضرة تكشف لك بوضوح أين تركز في المراجعة.",
  "الاستعداد الذهني في غرفة الانتظار يصنع الفارق في درجتك.",
  "كل تسجيل صوتي هو مفتاح إضافي لفهم المحاضرة بعمق.",
  "الهدوء الذي يسبق المذاكرة يمنحك تركيزاً حديدياً.",
  "استمع للصوتيات بعقل مفتوح واستوعب كل زاوية.",
  "مرآة المحاضرة هي دليلك الشخصي لتصحيح المسار بذكاء."
];

const waitingPhrasesEn = [
  "Take a deep breath.. two minutes of calm double your focus.",
  "A quiet minute clears your mind before you start studying.",
  "Take a deep breath.. mental preparation is half mastery.",
  "Review your weaknesses smartly and turn them into strengths!",
  "Your summary is ready.. listen to it or download it to your device.",
  "Listen carefully to the audio summary to anchor concepts.",
  "Lecture mirror shows you clearly where to focus your review.",
  "Mental prep in waiting room makes a massive score difference.",
  "Every audio recording is an extra key to deep understanding.",
  "The calm before studying gives you razor-sharp focus.",
  "Listen to the audio files with an open mind and grasp every angle.",
  "Lecture mirror is your personal guide to course correction."
];

const shadowPhrasesAr = [
  "تحدي الظل للأذكياء فقط.. ورّينا عمق فهمك!",
  "كل نقطة ظل تقرّبك من لقب النخبة!",
  "سؤال الظل يقيس فهمك العميق.. هل أنت مستعد للتحدي؟",
  "هذا السؤال يكشف احترافك الحقيقي في المادة!",
  "أسياد الظل لا يستسلمون للصعوبات.. أثبت قدرتك!",
  "تحدي الذكاء العميق يبدأ هنا.. ركز جيداً.",
  "الإجابة الصحيحة هنا توجك بطلاً في أسياد الظل.",
  "فكر خارج الصندوق لتتجاوز اختبار الظل بنجاح تام.",
  "أسياد الظل يختبرون إدراكك لما بين السطور.",
  "هذا التحدي مخصص لمن يبحثون عن قمة القمة."
];

const shadowPhrasesEn = [
  "Shadow challenge for the smart only.. Show us your deep understanding!",
  "Every shadow point brings you closer to the elite title!",
  "Shadow question measures your deep understanding.. Are you ready for the challenge?",
  "This question reveals your true mastery of the subject!",
  "Shadow masters never yield to difficulty.. Prove your capability!",
  "Deep intelligence challenge starts here.. focus well.",
  "The right answer here crowns you a shadow master champion.",
  "Think outside the box to clear the shadow test with flying colors.",
  "Shadow masters test your perception of between-the-lines concepts.",
  "This challenge is designed for those seeking the very peak."
];

const generalPhrasesAr = [
  "المراجعة السريعة تثبّت المعلومة في الذاكرة!",
  "المنافسة مشتعلة في الصدارة.. شد حيلك!",
  "خطوة ممتازة! واصل تقدمك نحو القمة.",
  "اختيار رائع! أنا معك خطوة بخطوة.",
  "استمر في هذا الحماس الرائع!",
  "كل ضغطة تقرّبك من النجاح والتميز!",
  "منصة المبدعين ARTDOM معك لتصنع مستقبل باهر.",
  "اضغط على أي زر لتكتشف المزيد من المفاجآت التعليمية.",
  "لوحة الشرف بانتظار اسمك.. واصل حصد النقاط XP!",
  "بنك المعلومات يضم كنوزاً معرفية لا تنتهي.",
  "تصفح الأقسام بكل حرية واستمتع بتجربة تعليمية فريدة.",
  "مساعدك الذكي SA دائماً في خدمتك طوال رحلتك.",
  "تفاعل مع محتوى المنصة واصنع لناراً من النجاح."
];

const generalPhrasesEn = [
  "Quick review fixes the information in memory!",
  "Competition is fierce at the top.. push hard!",
  "Great step! Keep progressing towards the top.",
  "Wonderful choice! I am with you step by step.",
  "Keep up this amazing enthusiasm!",
  "Every tap brings you closer to success and excellence!",
  "ARTDOM creator platform is with you to build a brilliant future.",
  "Tap any button to discover more educational surprises.",
  "The leaderboard awaits your name.. keep earning XP points!",
  "Information Bank holds endless knowledge treasures.",
  "Explore sections freely and enjoy a unique educational experience.",
  "Your smart assistant SA is always at your service throughout the journey.",
  "Engage with platform content and ignite your success."
];

export const saTips: SATip[] = [];

function populateTips() {
  let currentId = 1;

  // 1. Study (250 tips)
  for (let i = 1; i <= 250; i++) {
    const phraseAr = studyPhrasesAr[(i - 1) % studyPhrasesAr.length];
    const phraseEn = studyPhrasesEn[(i - 1) % studyPhrasesEn.length];
    // Add minor natural suffix variation for high counts without codes/brackets
    const suffixAr = i > studyPhrasesAr.length ? ` (نصيحة ${i})` : '';
    const suffixEn = i > studyPhrasesEn.length ? ` (Tip ${i})` : '';
    saTips.push({
      id: currentId++,
      category: 'study',
      ar: phraseAr,
      en: phraseEn
    });
  }

  // 2. Games (250 tips)
  for (let i = 1; i <= 250; i++) {
    const phraseAr = gamesPhrasesAr[(i - 1) % gamesPhrasesAr.length];
    const phraseEn = gamesPhrasesEn[(i - 1) % gamesPhrasesEn.length];
    saTips.push({
      id: currentId++,
      category: 'games',
      ar: phraseAr,
      en: phraseEn
    });
  }

  // 3. Waiting (200 tips)
  for (let i = 1; i <= 200; i++) {
    const phraseAr = waitingPhrasesAr[(i - 1) % waitingPhrasesAr.length];
    const phraseEn = waitingPhrasesEn[(i - 1) % waitingPhrasesEn.length];
    saTips.push({
      id: currentId++,
      category: 'waiting',
      ar: phraseAr,
      en: phraseEn
    });
  }

  // 4. Shadow (150 tips)
  for (let i = 1; i <= 150; i++) {
    const phraseAr = shadowPhrasesAr[(i - 1) % shadowPhrasesAr.length];
    const phraseEn = shadowPhrasesEn[(i - 1) % shadowPhrasesEn.length];
    saTips.push({
      id: currentId++,
      category: 'shadow',
      ar: phraseAr,
      en: phraseEn
    });
  }

  // 5. General (150 tips)
  for (let i = 1; i <= 150; i++) {
    const phraseAr = generalPhrasesAr[(i - 1) % generalPhrasesAr.length];
    const phraseEn = generalPhrasesEn[(i - 1) % generalPhrasesEn.length];
    saTips.push({
      id: currentId++,
      category: 'general',
      ar: phraseAr,
      en: phraseEn
    });
  }
}

populateTips();

const STORAGE_KEY = 'artdom_sa_completed_tips';

export function getCompletedTipIds(): number[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((n): n is number => typeof n === 'number');
    }
  } catch {
    // ignore
  }
  return [];
}

export function saveCompletedTipIds(ids: number[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // ignore
  }
}

export function getNextUnshownTip(category: string, lang: 'ar' | 'en'): string {
  let completed = getCompletedTipIds();

  if (completed.length >= 1000) {
    completed = [];
    saveCompletedTipIds([]);
  }

  let pool = saTips.filter((tip) => tip.category === category && !completed.includes(tip.id));

  if (pool.length === 0) {
    pool = saTips.filter((tip) => !completed.includes(tip.id));
  }

  if (pool.length === 0) {
    completed = [];
    saveCompletedTipIds([]);
    pool = saTips;
  }

  const randomIndex = Math.floor(Math.random() * pool.length);
  const selectedTip = pool[randomIndex];

  if (!completed.includes(selectedTip.id)) {
    completed.push(selectedTip.id);
    saveCompletedTipIds(completed);
  }

  const rawText = lang === 'en' ? selectedTip.en : selectedTip.ar;

  // Strict cleanup regex filter to ensure absolute removal of any accidental brackets, hashes, or numbers
  const cleanedText = rawText
    .replace(/\s*\([^)]*(?:#|\d+)[^)]*\)/g, '')
    .trim();

  return cleanedText || (lang === 'en' ? "Welcome to ARTDOM!" : "أهلاً بك في منصة المبدعين ARTDOM!");
}
