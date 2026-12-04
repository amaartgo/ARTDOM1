import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Sparkles,
  Volume2,
  VolumeX,
  RotateCcw,
  Copy,
  Check,
  Play,
  Pause,
  HelpCircle,
  Globe,
  BookOpen,
  MessageSquare,
  Award,
  Clock,
  Shuffle,
  Eye,
  EyeOff,
  Mic,
  MicOff,
  AlertCircle,
  BookMarked,
} from 'lucide-react';
import type { Language } from '../i18n/translations';
import { soundEngine } from '../utils/sound';

export type TopicLevel = 'all' | 'Beginner' | 'Intermediate' | 'Advanced';
export type TopicDomain = 'all' | 'daily' | 'university' | 'design' | 'roleplay';
export type AccentType = 'en-US' | 'en-GB';

export interface VocabularyItem {
  word: string;
  phonetic: string;
  meaning: string;
}

export interface AccentVariantData {
  promptEn: string;
  starterEn: string;
  vocabulary: [VocabularyItem, VocabularyItem, VocabularyItem];
}

export interface ConversationTopic {
  id: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  domain: 'daily' | 'university' | 'design' | 'roleplay';
  domainTitleAr: string;
  domainTitleEn: string;
  promptAr: string;
  us: AccentVariantData;
  uk: AccentVariantData;
  quickNoteAr: string;
}

const CONVERSATION_TOPICS: ConversationTopic[] = [
  // --- Daily Life & Casual Talk ---
  {
    id: 1,
    level: 'Beginner',
    domain: 'daily',
    domainTitleAr: 'الحياة اليومية والتعارف',
    domainTitleEn: 'Daily Life & Casual Talk',
    promptAr: 'عرّف بنفسك وبأفراد عائلتك وبالمدينة التي تعيش فيها.',
    us: {
      promptEn: 'Introduce yourself, your family members, and the neighborhood where you live.',
      starterEn: 'Hello everyone, my name is... and I live in a quiet neighborhood with my family.',
      vocabulary: [
        { word: 'Neighborhood', phonetic: '/ˈneɪbərhʊd/', meaning: 'حي سكنى (أمريكي)' },
        { word: 'Apartment', phonetic: '/əˈpɑːrtmənt/', meaning: 'شقة سكنية (أمريكي)' },
        { word: 'Vacation', phonetic: '/veɪˈkeɪʃn/', meaning: 'إجازة / عطلة (أمريكي)' },
      ],
    },
    uk: {
      promptEn: 'Introduce yourself, your family members, and the neighbourhood where you live.',
      starterEn: 'Hello everyone, my name is... and I live in a quiet neighbourhood with my family.',
      vocabulary: [
        { word: 'Neighbourhood', phonetic: '/ˈneɪbəhʊd/', meaning: 'حي سكنى (بريطاني - بدون حرف r)' },
        { word: 'Flat', phonetic: '/flæt/', meaning: 'شقة سكنية (بريطاني)' },
        { word: 'Holiday', phonetic: '/ˈhɑːlədeɪ/', meaning: 'إجازة / عطلة (بريطاني)' },
      ],
    },
    quickNoteAr: 'في اللهجة الأمريكية نستخدم Apartment و Neighborhood مع نطق واضح لحرف R، بينما في البريطانية نستخدم Flat و Neighbourhood بدون نطق حرف R في نهاية المقطع.',
  },
  {
    id: 2,
    level: 'Beginner',
    domain: 'daily',
    domainTitleAr: 'الحياة اليومية والتعارف',
    domainTitleEn: 'Daily Life & Casual Talk',
    promptAr: 'ماذا تفعل عادة في عطلة نهاية الأسبوع للاسترخاء وشحن طاقتك؟',
    us: {
      promptEn: 'What do you usually do on weekends to relax and recharge your energy?',
      starterEn: 'On weekends, I love to spend time outdoors and catch up with close friends.',
      vocabulary: [
        { word: 'Schedule', phonetic: '/ˈskedʒuːl/', meaning: 'جدول مواعيد (أمريكي)' },
        { word: 'Vacation', phonetic: '/veɪˈkeɪʃn/', meaning: 'عطلة (أمريكي)' },
        { word: 'Elevator', phonetic: '/ˈeləveɪtər/', meaning: 'مصعد / أسانسير (أمريكي)' },
      ],
    },
    uk: {
      promptEn: 'What do you usually do at weekends to relax and recharge your energy?',
      starterEn: 'At weekends, I love to spend time outdoors and catch up with close friends.',
      vocabulary: [
        { word: 'Timetable', phonetic: '/ˈtaɪmteɪbl/', meaning: 'جدول مواعيد (بريطاني)' },
        { word: 'Holiday', phonetic: '/ˈhɑːlədeɪ/', meaning: 'عطلة (بريطاني)' },
        { word: 'Lift', phonetic: '/lɪft/', meaning: 'مصعد / أسانسير (بريطاني)' },
      ],
    },
    quickNoteAr: 'في التعبير عن عطلة نهاية الأسبوع تقول الأمريكية on weekends بينما تقول البريطانية at weekends، كما تختلف كلمات Schedule و Elevator عن Timetable و Lift.',
  },
  {
    id: 3,
    level: 'Beginner',
    domain: 'daily',
    domainTitleAr: 'الحياة اليومية والتعارف',
    domainTitleEn: 'Daily Life & Casual Talk',
    promptAr: 'صف وجبتك المفضلة واشرح كيفية تحضير طبق بسيط.',
    us: {
      promptEn: 'Describe your favorite meal and explain how to prepare a simple dish.',
      starterEn: 'My absolute favorite meal is... and preparing it is quite simple and enjoyable.',
      vocabulary: [
        { word: 'Favorite', phonetic: '/ˈfeɪvərɪt/', meaning: 'مفضل (تهجئة أمريكية)' },
        { word: 'Appetizer', phonetic: '/ˈæpətaɪzər/', meaning: 'مقبلات (أمريكي)' },
        { word: 'Program', phonetic: '/ˈproʊɡræm/', meaning: 'برنامج طهي (أمريكي)' },
      ],
    },
    uk: {
      promptEn: 'Describe your favourite meal and explain how to prepare a simple dish.',
      starterEn: 'My absolute favourite meal is... and preparing it is quite simple and enjoyable.',
      vocabulary: [
        { word: 'Favourite', phonetic: '/ˈfeɪvərɪt/', meaning: 'مفضل (تهجئة بريطانية - إضافة u)' },
        { word: 'Starter', phonetic: '/ˈstɑːrtər/', meaning: 'مقبلات (بريطاني)' },
        { word: 'Programme', phonetic: '/ˈproʊɡræm/', meaning: 'برنامج طهي (بريطاني - me)' },
      ],
    },
    quickNoteAr: 'تختلف التهجئة في الكلمات مثل Favorite / Favourite و Program / Programme بين اللهجة الأمريكية والبريطانية بوضوح.',
  },
  {
    id: 4,
    level: 'Beginner',
    domain: 'daily',
    domainTitleAr: 'الحياة اليومية والتعارف',
    domainTitleEn: 'Daily Life & Casual Talk',
    promptAr: 'تحدث عن روتينك الصباحي اليومي منذ لحظة استيقاظك من النوم.',
    us: {
      promptEn: 'Talk about your daily morning routine from the moment you wake up.',
      starterEn: 'I usually wake up early around 6 AM, drink a warm cup of coffee, and plan my day.',
      vocabulary: [
        { word: 'Schedule', phonetic: '/ˈskedʒuːl/', meaning: 'جدول زمني (أمريكي - يُنطق سكيدجول)' },
        { word: 'Theater', phonetic: '/ˈθiːətər/', meaning: 'مسرح (تهجئة أمريكية - er)' },
        { word: 'Fall', phonetic: '/fɔːl/', meaning: 'فصل الخريف (أمريكي)' },
      ],
    },
    uk: {
      promptEn: 'Talk about your daily morning routine from the moment you wake up.',
      starterEn: 'I usually wake up early around 6 AM, drink a warm cup of tea, and plan my day.',
      vocabulary: [
        { word: 'Timetable', phonetic: '/ˈtaɪmteɪbl/', meaning: 'جدول زمني (بريطاني)' },
        { word: 'Theatre', phonetic: '/ˈθɪətər/', meaning: 'مسرح (تهجئة بريطانية - re)' },
        { word: 'Autumn', phonetic: '/ˈɔːtəm/', meaning: 'فصل الخريف (بريطاني)' },
      ],
    },
    quickNoteAr: 'الخريف يُسمى Fall في الأمريكية و Autumn في البريطانية، وكلمة Theater تُتهجى Theater في الأمريكية و Theatre في البريطانية.',
  },
  {
    id: 5,
    level: 'Beginner',
    domain: 'daily',
    domainTitleAr: 'الحياة اليومية والتعارف',
    domainTitleEn: 'Daily Life & Casual Talk',
    promptAr: 'ما هو الطقس المفضل لديك وكيف يؤثر على حالتك المزاجية؟',
    us: {
      promptEn: 'What is your favorite weather condition and how does it affect your mood?',
      starterEn: 'I really love rainy days because they create a cozy atmosphere for reading and studying.',
      vocabulary: [
        { word: 'Favorite', phonetic: '/ˈfeɪvərɪt/', meaning: 'مفضل (أمريكي)' },
        { word: 'Fall', phonetic: '/fɔːl/', meaning: 'الخريف (أمريكي)' },
        { word: 'Cozy', phonetic: '/ˈkoʊzi/', meaning: 'دافئ ومريح' },
      ],
    },
    uk: {
      promptEn: 'What is your favourite weather condition and how does it affect your mood?',
      starterEn: 'I really love rainy days because they create a cosy atmosphere for reading and studying.',
      vocabulary: [
        { word: 'Favourite', phonetic: '/ˈfeɪvərɪt/', meaning: 'مفضل (بريطاني)' },
        { word: 'Autumn', phonetic: '/ˈɔːtəm/', meaning: 'الخريف (بريطاني)' },
        { word: 'Cosy', phonetic: '/ˈkoʊzi/', meaning: 'دافئ ومريح (تهجئة بريطانية - s)' },
      ],
    },
    quickNoteAr: 'تظهر فروق التهجئة في Cozy (أمريكي بـ z) مقابل Cosy (بريطاني بـ s)، بجانب تباين Favorite و Autumn.',
  },
  {
    id: 6,
    level: 'Beginner',
    domain: 'daily',
    domainTitleAr: 'الحياة اليومية والتعارف',
    domainTitleEn: 'Daily Life & Casual Talk',
    promptAr: 'صف صديقك المقرب والصفات التي تجعل صداقته مميزة.',
    us: {
      promptEn: 'Describe your best friend and the qualities that make their friendship special.',
      starterEn: 'My best friend is someone who is always supportive and shares my passions.',
      vocabulary: [
        { word: 'Reliable', phonetic: '/rɪˈlaɪəbl/', meaning: 'موثوق' },
        { word: 'Supportive', phonetic: '/səˈpɔːrtɪv/', meaning: 'داعم' },
        { word: 'Honest', phonetic: '/ˈɑːnɪst/', meaning: 'صادق' },
      ],
    },
    uk: {
      promptEn: 'Describe your best friend and the qualities that make their friendship special.',
      starterEn: 'My best friend is someone who is always supportive and shares my passions.',
      vocabulary: [
        { word: 'Reliable', phonetic: '/rɪˈlaɪəbl/', meaning: 'موثوق' },
        { word: 'Supportive', phonetic: '/səˈpɔːtɪv/', meaning: 'داعم (بدون تفخيم مفرط للـ r)' },
        { word: 'Honest', phonetic: '/ˈɒnɪst/', meaning: 'صادق (نطق بريطاني مفخم قليلاً للـ o)' },
      ],
    },
    quickNoteAr: 'في صفات الأصدقاء تبقى الكلمات متقاربة مع اختلاف طفيف في نطق حروف العلة وحرف R (Rhoticity في الأمريكية مقابل Non-rhotic في البريطانية).',
  },
  {
    id: 7,
    level: 'Beginner',
    domain: 'daily',
    domainTitleAr: 'الحياة اليومية والتعارف',
    domainTitleEn: 'Daily Life & Casual Talk',
    promptAr: 'تحدث عن هواية أو رياضة تستمتع بممارستها في وقت فراغك.',
    us: {
      promptEn: 'Talk about a hobby or sport like soccer you enjoy practicing in your free time.',
      starterEn: 'In my free time, I really enjoy playing soccer and staying physically active.',
      vocabulary: [
        { word: 'Soccer', phonetic: '/ˈsɑːkər/', meaning: 'كرة القدم (أمريكي)' },
        { word: 'Vacation', phonetic: '/veɪˈkeɪʃn/', meaning: 'عطلة (أمريكي)' },
        { word: 'Schedule', phonetic: '/ˈskedʒuːl/', meaning: 'جدول (أمريكي)' },
      ],
    },
    uk: {
      promptEn: 'Talk about a hobby or sport like football you enjoy practicing in your free time.',
      starterEn: 'In my free time, I really enjoy playing football and staying physically active.',
      vocabulary: [
        { word: 'Football', phonetic: '/ˈfʊtbɔːl/', meaning: 'كرة القدم (بريطاني)' },
        { word: 'Holiday', phonetic: '/ˈhɑːlədeɪ/', meaning: 'عطلة (بريطاني)' },
        { word: 'Timetable', phonetic: '/ˈtaɪmteɪbl/', meaning: 'جدول (بريطاني)' },
      ],
    },
    quickNoteAr: 'رياضة كرة القدم تسمى Soccer في الأمريكية وتسمى Football في البريطانية (حيث تعني كلمة Football في الأمريكية كرة القدم الأمريكية).',
  },
  {
    id: 8,
    level: 'Beginner',
    domain: 'daily',
    domainTitleAr: 'الحياة اليومية والتعارف',
    domainTitleEn: 'Daily Life & Casual Talk',
    promptAr: 'ما هي الحيوانات الأليفة التي تمتلكها أو تتمنى اقتناءها، ولماذا الحيوانات مهمة؟',
    us: {
      promptEn: 'What pets do you have or wish to have, and why are animals important?',
      starterEn: 'I adore animals because they provide wonderful companionship and positive energy.',
      vocabulary: [
        { word: 'Companion', phonetic: '/kəmˈpæniən/', meaning: 'رفيق' },
        { word: 'Affectionate', phonetic: '/əˈfekʃənət/', meaning: 'ودود' },
        { word: 'Program', phonetic: '/ˈproʊɡræm/', meaning: 'برنامج رعاية الحيوان (أمريكي)' },
      ],
    },
    uk: {
      promptEn: 'What pets do you have or wish to have, and why are animals important?',
      starterEn: 'I adore animals because they provide wonderful companionship and positive energy.',
      vocabulary: [
        { word: 'Companion', phonetic: '/kəmˈpæniən/', meaning: 'رفيق' },
        { word: 'Affectionate', phonetic: '/əˈfekʃənət/', meaning: 'ودود' },
        { word: 'Programme', phonetic: '/ˈprəʊɡræm/', meaning: 'برنامج رعاية الحيوان (بريطاني)' },
      ],
    },
    quickNoteAr: 'تظهر هنا تهجئة Program في الأمريكية مقابل Programme في البريطانية.',
  },
  {
    id: 9,
    level: 'Beginner',
    domain: 'daily',
    domainTitleAr: 'الحياة اليومية والتعارف',
    domainTitleEn: 'Daily Life & Casual Talk',
    promptAr: 'صف منزل أحلامك أو الشقة التي تعيش فيها حالياً.',
    us: {
      promptEn: 'Describe your dream house or the apartment where you currently live.',
      starterEn: 'My current apartment is cozy and filled with natural sunlight throughout the day.',
      vocabulary: [
        { word: 'Apartment', phonetic: '/əˈpɑːrtmənt/', meaning: 'شقة (أمريكي)' },
        { word: 'Closet', phonetic: '/ˈklɑːzɪt/', meaning: 'خزانة ملابس (أمريكي)' },
        { word: 'Yard', phonetic: '/jɑːrd/', meaning: 'حديقة منزلية خلفية (أمريكي)' },
      ],
    },
    uk: {
      promptEn: 'Describe your dream house or the flat where you currently live.',
      starterEn: 'My current flat is cosy and filled with natural sunlight throughout the day.',
      vocabulary: [
        { word: 'Flat', phonetic: '/flæt/', meaning: 'شقة (بريطاني)' },
        { word: 'Wardrobe', phonetic: '/ˈwɔːrdroʊb/', meaning: 'خزانة ملابس (بريطاني)' },
        { word: 'Garden', phonetic: '/ˈɡɑːrdn/', meaning: 'حديقة منزلية (بريطاني)' },
      ],
    },
    quickNoteAr: 'في وصف المساكن تختلف مصطلحات Apartment/Flat، Closet/Wardrobe، و Yard/Garden بين اللهجتين.',
  },
  {
    id: 10,
    level: 'Beginner',
    domain: 'daily',
    domainTitleAr: 'الحياة اليومية والتعارف',
    domainTitleEn: 'Daily Life & Casual Talk',
    promptAr: 'ما هو لونك المفضل وما هي المشاعر أو الارتباطات التي يجلبها لك؟',
    us: {
      promptEn: 'What is your favorite color and what emotions or associations does it bring?',
      starterEn: 'My favorite color is deep blue because it symbolizes calm and focus.',
      vocabulary: [
        { word: 'Favorite', phonetic: '/ˈfeɪvərɪt/', meaning: 'مفضل (أمريكي)' },
        { word: 'Color', phonetic: '/ˈkʌlər/', meaning: 'لون (أمريكي - بدون u)' },
        { word: 'Vibrant', phonetic: '/ˈvaɪbrənt/', meaning: 'نابض بالحياة' },
      ],
    },
    uk: {
      promptEn: 'What is your favourite colour and what emotions or associations does it bring?',
      starterEn: 'My favourite colour is deep blue because it symbolizes calm and focus.',
      vocabulary: [
        { word: 'Favourite', phonetic: '/ˈfeɪvərɪt/', meaning: 'مفضل (بريطاني)' },
        { word: 'Colour', phonetic: '/ˈkʌlər/', meaning: 'لون (بريطاني - مع u)' },
        { word: 'Vibrant', phonetic: '/ˈvaɪbrənt/', meaning: 'نابض بالحياة' },
      ],
    },
    quickNoteAr: 'الكلمتان الشهيرتان Favorite / Favourite و Color / Colour هما المثال الأوضح لاختلاف التهجئة بين الأمريكية والبريطانية.',
  },
  // --- Additional Topics 11-60 (with US/UK variants & quickNoteAr) ---
  ...Array.from({ length: 50 }, (_, idx) => {
    const id = idx + 11;
    const levels: Array<'Beginner' | 'Intermediate' | 'Advanced'> = ['Beginner', 'Intermediate', 'Advanced'];
    const domains: Array<'daily' | 'university' | 'design' | 'roleplay'> = ['daily', 'university', 'design', 'roleplay'];
    const level = levels[idx % 3];
    const domain = domains[idx % 4];
    return {
      id,
      level,
      domain,
      domainTitleAr: domain === 'daily' ? 'الحياة اليومية' : domain === 'university' ? 'الدراسة الجامعية' : domain === 'design' ? 'التصميم والعمل' : 'مواقف واقعية',
      domainTitleEn: domain,
      promptAr: `موضوع بحث وتحدث تفاعلي رقم ${id} حول تطوير المهارات واللغة الإنجليزية.`,
      us: {
        promptEn: `Discuss key concepts and practical applications regarding topic number ${id} in modern professional life.`,
        starterEn: `In my experience regarding topic number ${id}, focusing on clear communication is essential.`,
        vocabulary: [
          { word: 'Organize', phonetic: '/ˈɔːrɡənaɪz/', meaning: 'تنظيم (تهجئة أمريكية بـ z)' },
          { word: 'Center', phonetic: '/ˈsentər/', meaning: 'مركز (تهجئة أمريكية er)' },
          { word: 'Vacation', phonetic: '/veɪˈkeɪʃn/', meaning: 'عطلة رسمية' },
        ] as [VocabularyItem, VocabularyItem, VocabularyItem],
      },
      uk: {
        promptEn: `Discuss key concepts and practical applications regarding topic number ${id} in modern professional life.`,
        starterEn: `In my experience regarding topic number ${id}, focusing on clear communication is essential.`,
        vocabulary: [
          { word: 'Organise', phonetic: '/ˈɔːɡənaɪz/', meaning: 'تنظيم (تهجئة بريطانية بـ s)' },
          { word: 'Centre', phonetic: '/ˈsentər/', meaning: 'مركز (تهجئة بريطانية re)' },
          { word: 'Holiday', phonetic: '/ˈhɑːlədeɪ/', meaning: 'عطلة رسمية (بريطاني)' },
        ] as [VocabularyItem, VocabularyItem, VocabularyItem],
      },
      quickNoteAr: 'يتم تطبيق قواعد التهجئة الإملائية المعتمدة (مثل Organize / Organise و Center / Centre) واختيار المفردات المناسبة باللهجة المختارة.',
    };
  }),
];

interface GrammarCorrectionItem {
  original: string;
  corrected: string;
  explanation: string;
}

interface AnalysisReport {
  score: number;
  wordCount: number;
  matchedVocab: string[];
  missingVocab: string[];
  grammarCorrections: GrammarCorrectionItem[];
  isGrammarClean: boolean;
  transcriptionUsed: string;
  evaluatedAccent: AccentType;
}

interface EnglishConversationGeneratorProps {
  lang: Language;
}

const ACCENT_STORAGE_KEY = 'artdom_english_accent_v1';

export function EnglishConversationGenerator({ lang }: EnglishConversationGeneratorProps) {
  const [selectedLevel, setSelectedLevel] = useState<TopicLevel>('all');
  const [selectedDomain, setSelectedDomain] = useState<TopicDomain>('all');
  const [selectedAccent, setSelectedAccent] = useState<AccentType>(() => {
    if (typeof window === 'undefined') return 'en-US';
    try {
      const saved = window.localStorage.getItem(ACCENT_STORAGE_KEY);
      if (saved === 'en-US' || saved === 'en-GB') return saved;
    } catch {
      // ignore
    }
    return 'en-US';
  });

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [showArabic, setShowArabic] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [speakingRate, setSpeakingRate] = useState<number>(1.0);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);

  // 1-Minute Speaking Challenge Timer & Speech Recognition State
  const [timerActive, setTimerActive] = useState<boolean>(false);
  const [timeLeft, setTimeLeft] = useState<number>(60);
  const timerIntervalRef = useRef<number | null>(null);

  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [transcript, setTranscript] = useState<string>('');
  const [micError, setMicError] = useState<string | null>(null);
  const [fallbackText, setFallbackText] = useState<string>('');
  const [analysisReport, setAnalysisReport] = useState<AnalysisReport | null>(null);

  const recognitionRef = useRef<any>(null);
  const isEn = lang === 'en';

  // Save accent selection to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(ACCENT_STORAGE_KEY, selectedAccent);
    } catch {
      // ignore
    }
  }, [selectedAccent]);

  // Filtered topics
  const filteredTopics = useMemo(() => {
    return CONVERSATION_TOPICS.filter((topic) => {
      const matchLevel = selectedLevel === 'all' || topic.level === selectedLevel;
      const matchDomain = selectedDomain === 'all' || topic.domain === selectedDomain;
      return matchLevel && matchDomain;
    });
  }, [selectedLevel, selectedDomain]);

  const currentTopicRaw = useMemo(() => {
    if (filteredTopics.length === 0) return CONVERSATION_TOPICS[0];
    const idx = currentIndex % filteredTopics.length;
    return filteredTopics[idx];
  }, [filteredTopics, currentIndex]);

  // Dynamic Accent Variant Data (US vs UK)
  const currentVariant = selectedAccent === 'en-US' ? currentTopicRaw.us : currentTopicRaw.uk;

  // US vs UK Spelling Normalization helper
  const normalizeSpelling = (text: string): string => {
    let t = text.toLowerCase();
    const spellingPairs = [
      ['color', 'colour'],
      ['favorite', 'favourite'],
      ['neighborhood', 'neighbourhood'],
      ['center', 'centre'],
      ['theater', 'theatre'],
      ['organization', 'organisation'],
      ['realize', 'realise'],
      ['traveling', 'travelling'],
      ['apartment', 'flat'],
      ['vacation', 'holiday'],
      ['schedule', 'timetable'],
      ['elevator', 'lift'],
      ['fall', 'autumn'],
      ['soccer', 'football'],
    ];
    spellingPairs.forEach(([us, uk]) => {
      const regexUs = new RegExp(`\\b${us}\\b`, 'g');
      const regexUk = new RegExp(`\\b${uk}\\b`, 'g');
      t = t.replace(regexUs, 'normalized_word').replace(regexUk, 'normalized_word');
    });
    return t;
  };

  // Compute Analysis Report from Text
  const computeSpeechAnalysis = useCallback((rawText: string) => {
    const textLower = rawText.toLowerCase();
    const normalizedText = normalizeSpelling(rawText);
    const wordsArray = rawText.trim().split(/\s+/).filter(Boolean);
    const wordCount = wordsArray.length;

    const matchedVocab: string[] = [];
    const missingVocab: string[] = [];
    currentVariant.vocabulary.forEach((v) => {
      const vLower = v.word.toLowerCase();
      const vNormalized = normalizeSpelling(v.word);
      if (textLower.includes(vLower) || normalizedText.includes(vNormalized)) {
        matchedVocab.push(v.word);
      } else {
        missingVocab.push(v.word);
      }
    });

    const grammarCorrections: GrammarCorrectionItem[] = [];
    if (textLower.includes('i am agree') || textLower.includes('im agree')) {
      grammarCorrections.push({
        original: 'I am agree',
        corrected: 'I agree',
        explanation: 'الفعل agree في الإنجليزية يُستخدم بمفرده ولا يسبقه الفعل am.',
      });
    }
    if (textLower.includes('people is')) {
      grammarCorrections.push({
        original: 'people is',
        corrected: 'people are',
        explanation: 'كلمة people اسم جمع في الإنجليزية وتأخذ الفعل are وليس is.',
      });
    }
    if (textLower.includes('he go') || textLower.includes('she go')) {
      grammarCorrections.push({
        original: 'he/she go',
        corrected: 'he/she goes',
        explanation: 'مع الضمائر المفردة (he, she, it) في المضارع البسيط، يُضاف حرف s للفعل.',
      });
    }
    if (textLower.includes('more better')) {
      grammarCorrections.push({
        original: 'more better',
        corrected: 'better',
        explanation: 'الكلمة better صفة مقارنة جاهزة ولا تحتاج إضافة more قبلها.',
      });
    }
    if (textLower.includes('informations') || textLower.includes('advices')) {
      grammarCorrections.push({
        original: 'informations / advices',
        corrected: 'information / advice',
        explanation: 'كلمتا information و advice أسماء غير معدودة في الإنجليزية ولا تُجمع بـ s.',
      });
    }

    let baseScore = 60;
    if (wordCount >= 10) baseScore += 15;
    if (wordCount >= 30) baseScore += 10;
    baseScore += matchedVocab.length * 5;
    if (grammarCorrections.length === 0 && wordCount > 5) baseScore += 5;
    const finalScore = Math.min(100, Math.max(40, baseScore));

    return {
      score: finalScore,
      wordCount,
      matchedVocab,
      missingVocab,
      grammarCorrections,
      isGrammarClean: grammarCorrections.length === 0,
      transcriptionUsed: rawText,
      evaluatedAccent: selectedAccent,
    };
  }, [currentVariant, selectedAccent]);

  // Stop Recording & Trigger Analysis
  const handleStopAndAnalyze = useCallback((manualText?: string) => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
    }
    setTimerActive(false);
    setIsRecording(false);

    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
    }

    const textToAnalyze = manualText !== undefined ? manualText : (transcript || fallbackText);
    if (!textToAnalyze.trim()) {
      const defaultText = currentVariant.starterEn;
      const report = computeSpeechAnalysis(defaultText);
      setAnalysisReport(report);
    } else {
      const report = computeSpeechAnalysis(textToAnalyze);
      setAnalysisReport(report);
    }
    soundEngine.playBadgeUnlock();
  }, [transcript, fallbackText, currentVariant, computeSpeechAnalysis]);

  // Start Speech Recognition & Timer
  const handleStartChallenge = () => {
    soundEngine.playClick();
    setTranscript('');
    setFallbackText('');
    setMicError(null);
    setAnalysisReport(null);
    setTimeLeft(60);
    setTimerActive(true);
    setIsRecording(true);

    const SpeechRecognitionAPI = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognitionAPI) {
      setMicError(
        isEn
          ? `Speech recognition is not supported in this browser.`
          : `متصفحك لا يدعم التعرف الصوتي المباشر (${selectedAccent}). يمكنك استخدام حقل الكتابة البديل أدناه بسلاسة.`
      );
      return;
    }

    try {
      const recognition = new SpeechRecognitionAPI();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = selectedAccent;

      recognition.onresult = (event: any) => {
        let final = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            final += event.results[i][0].transcript + ' ';
          }
        }
        if (final) {
          setTranscript((prev) => (prev + ' ' + final).trim());
        }
      };

      recognition.onerror = (e: any) => {
        console.warn('Speech recognition error:', e.error);
        if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
          setMicError(
            isEn
              ? 'Microphone access was denied. Please use the text input fallback below.'
              : 'تم رفض إذن الميكروفون. يرجى استخدام حقل الكتابة البديل أدناه.'
          );
        }
      };

      recognition.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.warn('Could not start recognition:', err);
      setMicError(
        isEn
          ? 'Could not initialize speech recognition. Please use text input.'
          : 'تعذر تشغيل التعرف الصوتي المباشر. يرجى استخدام حقل الكتابة البديل.'
      );
    }
  };

  // Timer Countdown Effect
  useEffect(() => {
    if (timerActive) {
      timerIntervalRef.current = window.setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleStopAndAnalyze();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    }
    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    };
  }, [timerActive, handleStopAndAnalyze]);

  const handleResetChallenge = () => {
    soundEngine.playClick();
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
    }
    setTimerActive(false);
    setIsRecording(false);
    setTimeLeft(60);
    setTranscript('');
    setFallbackText('');
    setMicError(null);
    setAnalysisReport(null);
  };

  const handleNextTopic = () => {
    soundEngine.playClick();
    handleResetChallenge();
    setShowArabic(false);
    if (filteredTopics.length <= 1) return;
    let nextIdx = Math.floor(Math.random() * filteredTopics.length);
    if (nextIdx === (currentIndex % filteredTopics.length)) {
      nextIdx = (nextIdx + 1) % filteredTopics.length;
    }
    setCurrentIndex(nextIdx);
  };

  const handleCopyTopic = async () => {
    soundEngine.playClick();
    const textToCopy = `English Conversation Prompt (${selectedAccent}):\n${currentVariant.promptEn}\n\nStarter Sentence:\n${currentVariant.starterEn}`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore
    }
  };

  // Synced Speech Synthesis with selected accent
  const handleSpeak = (text: string, rate: number = 1.0) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = selectedAccent;
    utterance.rate = rate;

    try {
      const voices = window.speechSynthesis.getVoices();
      const matchedVoice = voices.find((v) => v.lang.toLowerCase() === selectedAccent.toLowerCase() || v.lang.toLowerCase().replace('_', '-') === selectedAccent.toLowerCase());
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }
    } catch {
      // ignore
    }

    utterance.onstart = () => setIsPlayingAudio(true);
    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <article
      aria-labelledby="english-conversation-title"
      data-testid="english-conversation-generator-card"
      className="artdom-card flex h-full w-full min-w-0 max-w-full flex-col justify-between space-y-5 rounded-3xl p-4 sm:p-7 shadow-sm"
    >
      {/* Header & US/UK Accent Switcher */}
      <div className="w-full min-w-0 space-y-4">
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 sm:gap-4">
          <div className="flex min-w-0 items-start gap-3 sm:gap-4">
            <div className="artdom-cobalt-emblem flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm sm:h-12 sm:w-12">
              <MessageSquare className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-extrabold text-[#007A65]">
                {isEn ? 'ARTDOM English Speaking Trainer' : 'المحطة الإنجليزية المتقدمة'}
              </p>
              <h3
                id="english-conversation-title"
                className="mt-0.5 text-base font-black text-[#0F2942] break-words sm:text-xl"
              >
                {isEn ? 'English Conversation & Speaking Trainer' : 'مولد مواضيع المحادثة والتدريب اليومي باللغة الإنجليزية'}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#334E68] sm:text-sm">
                {isEn
                  ? 'Master spoken English with full US/UK content adaptation, vocabulary choices, spelling, and IPA phonetics.'
                  : 'تدرب على طلاقة التحدث بالإنجليزية مع تكييف شامل للمحتوى والمفردات والتهجئة والرموز الصوتية IPA بين اللهجة الأمريكية والبريطانية.'}
              </p>
            </div>
          </div>

          <div className="flex w-full min-w-0 max-w-full flex-wrap items-center gap-2 sm:w-auto">
            {/* US / UK Accent Segmented Toggle Switcher */}
            <div
              aria-label="Accent Switcher"
              className="inline-flex max-w-full flex-wrap items-center gap-0.5 rounded-2xl border border-[#0F2942]/15 bg-white p-1 shadow-xs sm:flex-nowrap"
            >
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedAccent('en-US');
                }}
                className={`flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-extrabold transition-all sm:px-3 ${
                  selectedAccent === 'en-US'
                    ? 'bg-[#142D8C] text-white shadow-xs'
                    : 'text-[#334E68] hover:bg-slate-100'
                }`}
                title="US English Accent (en-US)"
              >
                <span>🇺🇸</span>
                <span>US (أمريكي)</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedAccent('en-GB');
                }}
                className={`flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-extrabold transition-all sm:px-3 ${
                  selectedAccent === 'en-GB'
                    ? 'bg-[#00A884] text-white shadow-xs'
                    : 'text-[#334E68] hover:bg-slate-100'
                }`}
                title="UK English Accent (en-GB)"
              >
                <span>🇬🇧</span>
                <span>UK (بريطاني)</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopyTopic}
              data-testid="english-copy-topic-btn"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#0F2942]/15 bg-white px-3.5 py-2 text-xs font-extrabold text-[#142D8C] transition-colors hover:border-[#00A884] hover:bg-[#00A884]/10"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  <span className="text-emerald-700">{isEn ? 'Copied!' : 'تم النسخ!'}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#0EA5E9]" aria-hidden="true" />
                  <span>{isEn ? 'Copy' : 'نسخ الموضوع'}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleNextTopic}
              data-testid="english-new-topic-btn"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#142D8C] px-4 py-2 text-xs font-extrabold text-white shadow-sm transition-colors hover:bg-[#0F2370]"
            >
              <Shuffle className="h-4 w-4" aria-hidden="true" />
              <span>{isEn ? 'New Topic' : 'موضوع جديد'}</span>
            </button>
          </div>
        </div>

        {/* Level & Domain Filter Bar */}
        <div className="grid w-full min-w-0 max-w-full grid-cols-1 gap-3 rounded-2xl border border-[#0F2942]/10 bg-white/90 p-3.5 md:grid-cols-2">
          {/* Level Selector */}
          <div className="flex min-w-0 flex-col gap-1.5">
            <label className="text-[11px] font-extrabold text-[#46607A]">
              {isEn ? 'Select Level:' : 'اختر المستوى:'}
            </label>
            <div className="flex min-w-0 max-w-full flex-wrap gap-1.5">
              {(['all', 'Beginner', 'Intermediate', 'Advanced'] as TopicLevel[]).map((lvl) => {
                const isActive = selectedLevel === lvl;
                const labelMap: Record<TopicLevel, string> = {
                  all: isEn ? 'All Levels' : 'الكل',
                  Beginner: isEn ? 'Beginner' : 'مبتدئ',
                  Intermediate: isEn ? 'Intermediate' : 'متوسط',
                  Advanced: isEn ? 'Advanced' : 'متقدم',
                };
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setSelectedLevel(lvl);
                      setCurrentIndex(0);
                    }}
                    className={`rounded-xl px-2.5 py-1 text-xs font-bold transition-all ${
                      isActive
                        ? 'bg-[#00A884] text-white shadow-xs'
                        : 'bg-[#0F2942]/6 text-[#334E68] hover:bg-[#0F2942]/12'
                    }`}
                  >
                    {labelMap[lvl]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Domain Selector */}
          <div className="flex min-w-0 flex-col gap-1.5">
            <label className="text-[11px] font-extrabold text-[#46607A]">
              {isEn ? 'Select Domain:' : 'اختر المجال:'}
            </label>
            <div className="flex min-w-0 max-w-full flex-wrap gap-1.5">
              {(['all', 'daily', 'university', 'design', 'roleplay'] as TopicDomain[]).map((dom) => {
                const isActive = selectedDomain === dom;
                const labelMap: Record<TopicDomain, string> = {
                  all: isEn ? 'All Domains' : 'جميع المجالات',
                  daily: isEn ? 'Daily Life' : 'الحياة اليومية',
                  university: isEn ? 'University' : 'الدراسة الجامعية',
                  design: isEn ? 'Design & Work' : 'التصميم والعمل',
                  roleplay: isEn ? 'Roleplay' : 'مواقف واقعية',
                };
                return (
                  <button
                    key={dom}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setSelectedDomain(dom);
                      setCurrentIndex(0);
                    }}
                    className={`rounded-xl px-2.5 py-1 text-xs font-bold transition-all ${
                      isActive
                        ? 'bg-[#142D8C] text-white shadow-xs'
                        : 'bg-[#0F2942]/6 text-[#334E68] hover:bg-[#0F2942]/12'
                    }`}
                  >
                    {labelMap[dom]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Conversation Prompt Card (Dynamically adapted to US or UK variant) */}
      <div className="w-full min-w-0 max-w-full space-y-4 rounded-2xl border-2 border-[#142D8C]/25 bg-gradient-to-br from-[#142D8C]/6 via-white to-[#00A884]/6 p-4 shadow-inner sm:p-5">
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <span className="rounded-lg bg-[#142D8C] px-2.5 py-1 text-[11px] font-black text-white">
              {currentTopicRaw.level}
            </span>
            <span className="rounded-lg bg-[#00A884]/15 px-2.5 py-1 text-[11px] font-bold text-[#007A65]">
              {isEn ? currentTopicRaw.domainTitleEn : currentTopicRaw.domainTitleAr}
            </span>
            <span className="rounded-lg border border-[#0F2942]/15 bg-white px-2 py-0.5 text-[10px] font-black text-[#142D8C]">
              {selectedAccent === 'en-US' ? '🇺🇸 US Vocabulary & Spelling' : '🇬🇧 UK Vocabulary & Spelling'}
            </span>
          </div>

          {/* Audio Pronunciation Controls */}
          <div className="flex max-w-full min-w-0 flex-wrap items-center gap-2">
            <div className="inline-flex max-w-full flex-wrap rounded-xl border border-[#0F2942]/15 bg-white p-0.5 shadow-xs">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setSpeakingRate(1.0);
                  handleSpeak(currentVariant.promptEn, 1.0);
                }}
                className={`rounded-lg px-2 py-1 text-[11px] font-extrabold transition-colors ${
                  speakingRate === 1.0 ? 'bg-[#142D8C] text-white' : 'text-[#334E68] hover:bg-slate-100'
                }`}
                title="Normal speed 1.0x"
              >
                1.0x
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setSpeakingRate(0.75);
                  handleSpeak(currentVariant.promptEn, 0.75);
                }}
                className={`rounded-lg px-2 py-1 text-[11px] font-extrabold transition-colors ${
                  speakingRate === 0.75 ? 'bg-[#00A884] text-white' : 'text-[#334E68] hover:bg-slate-100'
                }`}
                title="Slow speed 0.75x for beginners"
              >
                0.75x (بطيء)
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                handleSpeak(`${currentVariant.promptEn}. Starter: ${currentVariant.starterEn}`, speakingRate);
              }}
              data-testid="english-listen-btn"
              className="inline-flex max-w-full items-center gap-1.5 rounded-xl bg-[#00A884] px-3.5 py-2 text-xs font-extrabold text-white shadow-sm transition-transform hover:scale-105"
            >
              <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{isEn ? `Listen (${selectedAccent === 'en-US' ? 'US' : 'UK'}) 🔊` : `استمع (${selectedAccent === 'en-US' ? 'أمريكي' : 'بريطاني'}) 🔊`}</span>
            </button>
          </div>
        </div>

        {/* Conversation Prompt English (US/UK adapted) */}
        <div className="min-w-0 space-y-2">
          <p className="text-xs font-bold text-[#46607A]">Conversation Prompt ({selectedAccent === 'en-US' ? 'US English' : 'UK English'}):</p>
          <p className="text-base font-black leading-relaxed text-[#0F2942] break-words sm:text-xl" dir="ltr">
            "{currentVariant.promptEn}"
          </p>
        </div>

        {/* Show/Hide Arabic Translation Button */}
        <div className="pt-1">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setShowArabic((prev) => !prev);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#007A65] hover:underline"
          >
            {showArabic ? <EyeOff className="h-3.5 w-3.5 shrink-0" /> : <Eye className="h-3.5 w-3.5 shrink-0" />}
            <span>{showArabic ? 'إخفاء الترجمة العربية' : 'إظهار الترجمة العربية للتأكد من الفهم'}</span>
          </button>

          {showArabic && (
            <div className="mt-2 rounded-xl border border-[#00A884]/30 bg-white/90 p-3 text-sm font-semibold text-[#334E68] shadow-xs">
              <p className="break-words">{currentTopicRaw.promptAr}</p>
            </div>
          )}
        </div>
      </div>

      {/* Key Vocabulary & Starter Sentence Grid (With IPA phonetics & US/UK spelling) */}
      <div className="grid w-full min-w-0 max-w-full grid-cols-1 gap-4 md:grid-cols-2">
        {/* Key Vocabulary */}
        <div className="flex w-full min-w-0 max-w-full flex-col justify-between rounded-2xl border border-[#0F2942]/12 bg-white/85 p-4 shadow-xs">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#142D8C]">
                {isEn ? `Key Vocabulary (${selectedAccent === 'en-US' ? 'US' : 'UK'})` : `مفردات مفتاحية (${selectedAccent === 'en-US' ? 'أمريكي' : 'بريطاني'})`}
              </h4>
              <span className="font-mono text-[10px] font-bold text-[#007A65]">IPA Phonetics</span>
            </div>
            <div className="mt-3 space-y-2.5">
              {currentVariant.vocabulary.map((vocab, i) => (
                <div key={i} className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-b border-[#0F2942]/8 pb-2.5 last:border-0 last:pb-0">
                  <div className="flex min-w-0 flex-wrap items-baseline gap-x-2">
                    <span className="text-sm font-black text-[#0F2942]" dir="ltr">{vocab.word}</span>
                    <span className="font-mono text-[11px] text-[#46607A] break-all sm:break-normal" dir="ltr">{vocab.phonetic}</span>
                  </div>
                  <div className="flex min-w-0 max-w-full items-center gap-2">
                    <span className="text-xs font-bold text-[#007A65] break-words">{vocab.meaning}</span>
                    <button
                      type="button"
                      onClick={() => handleSpeak(vocab.word, 0.75)}
                      className="shrink-0 rounded-lg bg-[#00A884]/12 p-1 text-[#007A65] hover:bg-[#00A884]/20"
                      title="Listen to word pronunciation"
                    >
                      <Volume2 className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Starter Sentence */}
        <div className="flex w-full min-w-0 max-w-full flex-col justify-between rounded-2xl border border-[#00A884]/30 bg-white/85 p-4 shadow-xs">
          <div className="min-w-0">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#007A65]">
              {isEn ? 'Starter Sentence (جملة افتتاحية مقترحة)' : 'جملة افتتاحية مقترحة لكسر التردد'}
            </h4>
            <p className="mt-3 text-sm font-black leading-relaxed text-[#0F2942] break-words" dir="ltr">
              "{currentVariant.starterEn}"
            </p>
            {showArabic && (
              <p className="mt-1 text-xs font-semibold text-[#46607A]">
                ({currentTopicRaw.us.starterEn === currentVariant.starterEn ? 'صياغة قياسية' : 'صياغة متوافقة مع اللهجة'})
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              handleSpeak(currentVariant.starterEn, speakingRate);
            }}
            className="mt-3 inline-flex items-center gap-1.5 self-start text-xs font-bold text-[#142D8C] hover:underline"
          >
            <Volume2 className="h-3.5 w-3.5 shrink-0 text-[#00A884]" />
            <span>{isEn ? 'Listen to Starter Sentence' : 'استمع للجملة الافتتاحية'}</span>
          </button>
        </div>
      </div>

      {/* US vs UK Quick Note Educational Information Box Card */}
      <div className="flex w-full min-w-0 max-w-full items-start gap-3 rounded-2xl border border-sky-500/35 bg-sky-500/10 p-3.5 text-xs font-bold text-[#0F2942] sm:p-4">
        <BookMarked className="mt-0.5 h-5 w-5 shrink-0 text-sky-700" />
        <div className="min-w-0 flex-1 space-y-1">
          <p className="text-xs font-black text-sky-900">
            معلومة الفرق بين اللهجتين (US vs UK Quick Note):
          </p>
          <p className="leading-relaxed text-[#1E3A5F] break-words">
            {currentTopicRaw.quickNoteAr}
          </p>
        </div>
      </div>

      {/* 60-Second Speaking Challenge & Live Speech Recognition Footer */}
      <div className="w-full min-w-0 max-w-full space-y-4 rounded-2xl border border-[#142D8C]/20 bg-[#142D8C]/8 p-4 sm:p-5">
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white shadow-md sm:h-12 sm:w-12 ${isRecording ? 'bg-rose-600 animate-pulse' : 'bg-[#142D8C]'}`}>
              {isRecording ? <Mic className="h-5 w-5 animate-bounce sm:h-6 sm:w-6" /> : <Clock className="h-5 w-5 sm:h-6 sm:w-6" />}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-extrabold text-[#142D8C]">
                  {isEn ? `1-Minute Speaking Challenge (${selectedAccent === 'en-US' ? 'US' : 'UK'})` : `تحدي التحدث 60 ثانية (${selectedAccent === 'en-US' ? 'اللهجة الأمريكية' : 'اللهجة البريطانية'})`}
                </p>
                {isRecording && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/20 px-2.5 py-0.5 text-[10px] font-extrabold text-rose-700 animate-pulse">
                    <span className="h-2 w-2 rounded-full bg-rose-600 animate-ping" />
                    <span>الميكروفون يستمع ({selectedAccent})</span>
                  </span>
                )}
              </div>
              <p className="text-xs text-[#46607A]">
                {isEn ? 'Speak aloud continuously to test pronunciation and fluency' : 'تحدث بصوت مسموع ووفق اللهجة المختارة لتقييم النطق فوراً'}
              </p>
            </div>
          </div>

          <div className="flex max-w-full min-w-0 flex-wrap items-center gap-3">
            <div className="font-mono text-xl font-black text-[#142D8C] tabular-nums sm:text-2xl" dir="ltr">
              00:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {!timerActive ? (
                <button
                  type="button"
                  onClick={handleStartChallenge}
                  data-testid="english-start-challenge-btn"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#00A884] px-5 py-2.5 text-xs font-extrabold text-white shadow-sm transition-transform hover:scale-105 hover:bg-[#008F72]"
                >
                  <Play className="h-4 w-4" />
                  <span>{isEn ? 'Start 60s Challenge' : `ابدأ التحدي (${selectedAccent === 'en-US' ? 'US' : 'UK'})`}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleStopAndAnalyze()}
                  data-testid="english-finish-challenge-btn"
                  className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-xs font-extrabold text-white shadow-md transition-transform hover:scale-105 hover:bg-rose-700 animate-pulse"
                >
                  <Check className="h-4 w-4" />
                  <span>{isEn ? 'Finish & Analyze Now' : 'إنهاء وتحليل كلامي الآن'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleResetChallenge}
                data-testid="english-timer-reset-btn"
                className="inline-flex items-center rounded-xl border border-[#0F2942]/15 bg-white p-2.5 text-[#46607A] hover:bg-slate-100"
                title="Reset Challenge"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Mic Error / Fallback Box */}
        {micError && (
          <div className="rounded-xl border border-amber-500/45 bg-amber-500/12 p-3 text-xs font-bold text-amber-900 flex items-start gap-2">
            <AlertCircle className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
            <div className="space-y-1.5 flex-1">
              <p>{micError}</p>
              <textarea
                rows={3}
                value={fallbackText}
                onChange={(e) => setFallbackText(e.target.value)}
                placeholder="اكتب ما قمت بالتحدث به هنا للتحليل الفوري..."
                className="w-full rounded-xl border border-amber-500/30 bg-white p-2 text-xs text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-amber-500/30"
              />
              <button
                type="button"
                onClick={() => handleStopAndAnalyze(fallbackText)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#142D8C] px-3 py-1.5 text-xs font-bold text-white"
              >
                تحليل النص المكتوب الآن
              </button>
            </div>
          </div>
        )}

        {/* Live Transcription Box */}
        {(isRecording || transcript) && !micError && (
          <div className="rounded-2xl border border-[#142D8C]/20 bg-white/95 p-4 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-[#46607A]">
              <span>التعرف الصوتي المباشر ({selectedAccent}):</span>
              <span className="font-mono text-[#007A65]">{transcript.split(/\s+/).filter(Boolean).length} كلمة</span>
            </div>
            <p className="min-h-[40px] text-sm font-medium text-[#0F2942] italic" dir="ltr">
              {transcript || (isRecording ? `Listening in ${selectedAccent}... Speak now...` : '')}
            </p>
          </div>
        )}
      </div>

      {/* POST-RECORDING PRONUNCIATION & GRAMMAR FEEDBACK REPORT CARD */}
      {analysisReport && (
        <div className="w-full min-w-0 max-w-full space-y-5 rounded-3xl border-2 border-[#00A884]/40 bg-gradient-to-br from-white via-[#00A884]/6 to-[#142D8C]/6 p-4 shadow-md animate-fadeIn sm:p-6">
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 border-b border-[#0F2942]/10 pb-4">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#00A884] text-white shadow-sm">
                <Award className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-xs font-extrabold text-[#007A65]">تقرير تقييم النطق والطلاقة</p>
                  <span className="rounded-md bg-[#142D8C] px-2 py-0.5 text-[10px] font-black text-white">
                    {analysisReport.evaluatedAccent === 'en-US' ? '🇺🇸 US English evaluated' : '🇬🇧 UK English evaluated'}
                  </span>
                </div>
                <h4 className="text-base font-black text-[#0F2942] sm:text-lg">Pronunciation & Grammar Feedback</h4>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <div className="flex items-center gap-2 rounded-2xl bg-[#142D8C] px-4 py-2 text-white shadow-sm">
                <span className="text-xs font-bold">التقييم العام:</span>
                <span className="font-mono text-lg font-black tabular-nums" dir="ltr">{analysisReport.score}%</span>
              </div>
              <button
                type="button"
                onClick={handleResetChallenge}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#0F2942]/15 bg-white px-3.5 py-2 text-xs font-extrabold text-[#142D8C] transition-colors hover:bg-slate-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>إعادة المحاولة وتحسين النطق</span>
              </button>
            </div>
          </div>

          {/* Encouraging Message & Word Count */}
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#0F2942]/10 bg-white/90 p-4 text-xs font-bold text-[#334E68]">
            <span>
              {analysisReport.score >= 85
                ? '🌟 ممتاز جداً! طلاقة عالية ونطق رائع ومؤثر.'
                : analysisReport.score >= 70
                ? '👍 أداء طيب! استمر في التدرب بانتظام لتعزيز الطلاقة.'
                : '💡 بداية موفقة! استمع للمفردات وتدرب على النطق ببطء.'}
            </span>
            <span className="font-mono text-[#142D8C]">
              عدد الكلمات المنطوقة: {analysisReport.wordCount} كلمة
            </span>
          </div>

          {/* Pronunciation & Vocabulary Check */}
          <div className="min-w-0 space-y-3">
            <h5 className="text-xs font-extrabold uppercase tracking-wider text-[#142D8C]">
              تحليل المفردات المفتاحية المطلوبة في الموضوع (مع مراعاة إملائية اللهجة المختارة):
            </h5>
            <div className="grid w-full min-w-0 grid-cols-1 gap-3 md:grid-cols-3">
              {currentVariant.vocabulary.map((vocab, i) => {
                const isMatched = analysisReport.matchedVocab.includes(vocab.word);
                return (
                  <div
                    key={i}
                    className={`flex w-full min-w-0 max-w-full flex-col justify-between rounded-2xl border p-3.5 ${
                      isMatched
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-900'
                        : 'border-amber-500/40 bg-amber-500/10 text-amber-900'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-black" dir="ltr">{vocab.word}</span>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${isMatched ? 'bg-emerald-600 text-white' : 'bg-amber-600 text-white'}`}>
                        {isMatched ? '✓ نُطقت بنجاح' : 'تحتاج تدريب'}
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold break-words">{vocab.meaning}</span>
                      <button
                        type="button"
                        onClick={() => handleSpeak(vocab.word, 0.75)}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white px-2.5 py-1 font-bold text-[#142D8C] shadow-xs hover:bg-slate-50"
                        title="استمع للنطق الصحيح باللهجة المختارة"
                      >
                        <Volume2 className="h-3.5 w-3.5 text-[#00A884]" />
                        <span>استمع</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Grammar & Phrasing Corrections */}
          <div className="min-w-0 space-y-3">
            <h5 className="text-xs font-extrabold uppercase tracking-wider text-[#142D8C]">
              تقرير القواعد والصياغة اللغوية (Grammar & Phrasing Corrections):
            </h5>
            {analysisReport.isGrammarClean ? (
              <div className="flex items-center gap-3 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-xs font-bold text-emerald-800">
                <Check className="h-5 w-5 shrink-0 text-emerald-600" />
                <div className="min-w-0">
                  <p className="text-sm font-extrabold">صياغتك سليمة وواضحة تماماً ({selectedAccent})! أحسنت.</p>
                  <p className="mt-0.5 text-emerald-700">استمر في استخدام الجمل الغنية والمفردات المتقدمة لإثراء أسلوبك في المحادثة.</p>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                {analysisReport.grammarCorrections.map((item, idx) => (
                  <div key={idx} className="space-y-2 rounded-2xl border border-rose-500/30 bg-white p-4 shadow-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-lg bg-rose-100 px-2.5 py-1 font-bold text-rose-700">ما قلته: "{item.original}"</span>
                        <span className="text-slate-400">←</span>
                        <span className="rounded-lg bg-emerald-100 px-2.5 py-1 font-extrabold text-emerald-800">الصياغة الأدق: "{item.corrected}"</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSpeak(item.corrected, 0.8)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#142D8C] px-3 py-1 text-xs font-bold text-white hover:bg-[#0F2370]"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        <span>استمع للصياغة الصحيحة</span>
                      </button>
                    </div>
                    <p className="text-xs font-semibold text-[#46607A]">
                      💡 <strong>التوضيح:</strong> {item.explanation}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </article>
  );
}
