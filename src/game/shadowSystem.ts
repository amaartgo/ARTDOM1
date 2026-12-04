export interface ShadowProfile {
  shadowPoints: number;
  usedShadowQuestionIds: string[]; // question ids where shadow question was already opened/answered
  unlockedTiers: number[];
}

export interface ShadowMasterEntry {
  id: string;
  name: string;
  shadowPoints: number;
  tierTitle: string;
  date: string;
}

const SHADOW_PROFILE_KEY = 'artdom_shadow_profile';
const SHADOW_MASTERS_KEY = 'artdom_shadow_masters_v1';

export function loadShadowProfile(): ShadowProfile {
  if (typeof window === 'undefined') {
    return { shadowPoints: 0, usedShadowQuestionIds: [], unlockedTiers: [] };
  }
  try {
    const saved = window.localStorage.getItem(SHADOW_PROFILE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        shadowPoints: typeof parsed.shadowPoints === 'number' ? parsed.shadowPoints : 0,
        usedShadowQuestionIds: Array.isArray(parsed.usedShadowQuestionIds) ? parsed.usedShadowQuestionIds : [],
        unlockedTiers: Array.isArray(parsed.unlockedTiers) ? parsed.unlockedTiers : [],
      };
    }
  } catch {
    // Ignore storage restriction
  }
  return { shadowPoints: 0, usedShadowQuestionIds: [], unlockedTiers: [] };
}

export function saveShadowProfile(profile: ShadowProfile): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SHADOW_PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage restriction
  }
}

export interface ShadowTierInfo {
  level: number;
  minPoints: number;
  title: string;
  description: string;
  badgeName: string;
}

export const SHADOW_TIERS: ShadowTierInfo[] = [
  {
    level: 1,
    minPoints: 10,
    title: 'بداية الظل',
    description: 'خطوتك الأولى نحو اكتشاف أعماق المعرفة وفهم ما وراء السطور.',
    badgeName: 'شارة ظل فضية وبنفسجية',
  },
  {
    level: 2,
    minPoints: 30,
    title: 'فاهم الظل',
    description: 'قدرة استثنائية على ربط المفاهيم واستنباط الحلول بدقة متناهية.',
    badgeName: 'إطار بصري فضي وبنفسجي مميز',
  },
  {
    level: 3,
    minPoints: 60,
    title: 'سيد الظل',
    description: 'إتقان تام واحتراف لعمق المفاهيم مع استحقاق شهادة الظل الرسمية القابلة للطباعة.',
    badgeName: 'شهادة الظل الرسمية',
  },
  {
    level: 4,
    minPoints: 100,
    title: 'ظل ARTDOM',
    description: 'مرتبة النخبة العليا والوصول إلى قمة أسياد الظل في المنصة.',
    badgeName: 'عضوية النخبة (أسياد الظل)',
  },
];

export function getShadowTier(points: number): ShadowTierInfo | null {
  let matched: ShadowTierInfo | null = null;
  for (const tier of SHADOW_TIERS) {
    if (points >= tier.minPoints) {
      matched = tier;
    }
  }
  return matched;
}

export function getNextShadowTier(points: number): ShadowTierInfo | null {
  for (const tier of SHADOW_TIERS) {
    if (points < tier.minPoints) {
      return tier;
    }
  }
  return null;
}

export function getShadowProgressPercent(points: number): number {
  const currentTier = getShadowTier(points);
  const nextTier = getNextShadowTier(points);
  if (!nextTier) return 100;
  const prevMin = currentTier ? currentTier.minPoints : 0;
  const span = nextTier.minPoints - prevMin;
  const progress = points - prevMin;
  return Math.min(100, Math.max(0, Math.round((progress / span) * 100)));
}

// Deterministic check for ~35% question rarity
export function isQuestionShadowEligible(questionId: string): boolean {
  let hash = 0;
  for (let i = 0; i < questionId.length; i++) {
    hash = (hash << 5) - hash + questionId.charCodeAt(i);
    hash |= 0;
  }
  const positive = Math.abs(hash);
  return (positive % 100) < 35;
}

export interface ShadowQuestionData {
  id: string;
  title: string;
  scenario: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export function generateShadowQuestion(basicQuestion: {
  id: string;
  text?: string;
  question?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}): ShadowQuestionData {
  const basicCorrectText = basicQuestion.options[basicQuestion.correctIndex] ?? '';
  const qText = basicQuestion.question || basicQuestion.text || '';
  
  // Create an applied / reversed / practical scenario based on the basic question
  const shadowId = `shadow_${basicQuestion.id}`;
  const scenarios = [
    {
      title: 'سؤال الظل – اختبار التطبيق العميق والمواقف العملية',
      scenario: `بناءً على المفهوم الأساسي (${qText.slice(0, 75)}...)، إذا واجهت موقفاً ميدانياً معقداً يتطلب تطبيق هذه القاعدة تحت ضغط العمل، فما هو الاستنتاج الأصح والأكثر دقة عمقاً؟`,
      options: [
        `تطبيق القاعدة عكسياً عبر التركيز على الناتج الوقائي المعاكس لـ (${basicCorrectText})`,
        `الاعتماد حصراً على التجربة المباشرة وتجاهل المعيار النظري المرتبط بالمفهوم`,
        `التحليل المعمق للمتغيرات المحيطة وتطبيق المبدأ الأساسي بمرونة توافق الحالة`,
        `التوقف الفوري عن اتخاذ القرار لحين استشارة خبير خارجي مختص`,
      ],
      correctIndex: 2,
      explanation: `التفسير العميق: سؤال الظل يختبر قدرتك على التطبيق المرن والتحليل العميق للمفهوم بدلاً من الحفظ السطحي. الخيار الثالث يمثل التطبيق العملي السليم.`,
    },
    {
      title: 'سؤال الظل – اختبار التحليل المعكوس',
      scenario: `في تحليل متقدم للسياق المرتبط بـ (${qText.slice(0, 60)}...)، افترض أن النتيجة المعتادة قد انحرفت بسبب ظرف استثنائي. ما هو التوجيه الهندسي أو الفني الأدق لتصحيح المسار؟`,
      options: [
        `إعادة ضبط المعايير بالعودة للمبدأ الجوهري المتمثل في (${basicCorrectText})`,
        `استبدال النظام بالكامل دون فحص الأسباب الجذرية للانحراف`,
        `تجاهل الظرف الاستثنائي لكونه لا يؤثر على الكفاءة العامة`,
        `زيادة معدل السرعة التشغيلية لتعويض الفاقد الزمني`,
      ],
      correctIndex: 0,
      explanation: `التفسير العميق: التصحيح الجذري يتطلب دائماً العودة إلى المبدأ الأساسي المرتبط بالإجابة (${basicCorrectText}) لضمان الاستقرار والاتزان.`,
    },
  ];

  // Pick deterministically based on hash
  let h = 0;
  for (let i = 0; i < basicQuestion.id.length; i++) {
    h = (h << 3) ^ basicQuestion.id.charCodeAt(i);
  }
  const chosen = scenarios[Math.abs(h) % scenarios.length];

  return {
    id: shadowId,
    title: chosen.title,
    scenario: chosen.scenario,
    options: chosen.options,
    correctIndex: chosen.correctIndex,
    explanation: chosen.explanation,
  };
}

export function loadShadowMasters(): ShadowMasterEntry[] {
  if (typeof window === 'undefined') return DEFAULT_SHADOW_MASTERS;
  try {
    const saved = window.localStorage.getItem(SHADOW_MASTERS_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Ignore storage restriction
  }
  return DEFAULT_SHADOW_MASTERS;
}

export function saveShadowMasters(masters: ShadowMasterEntry[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SHADOW_MASTERS_KEY, JSON.stringify(masters));
  } catch {
    // Ignore storage restriction
  }
}

const DEFAULT_SHADOW_MASTERS: ShadowMasterEntry[] = [
  { id: 'sm_1', name: 'سارة الأحمد', shadowPoints: 145, tierTitle: 'ظل ARTDOM', date: '2026-03-01' },
  { id: 'sm_2', name: 'عمر الخالد', shadowPoints: 130, tierTitle: 'ظل ARTDOM', date: '2026-03-02' },
  { id: 'sm_3', name: 'فاطمة الزهراء', shadowPoints: 115, tierTitle: 'ظل ARTDOM', date: '2026-03-03' },
  { id: 'sm_4', name: 'زياد العامري', shadowPoints: 110, tierTitle: 'ظل ARTDOM', date: '2026-03-04' },
  { id: 'sm_5', name: 'لينا السعيد', shadowPoints: 105, tierTitle: 'ظل ARTDOM', date: '2026-03-05' },
];

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export async function renderShadowCertificateToPngDataUrl(
  studentName: string,
  shadowPoints: number,
): Promise<string> {
  const width = 1600;
  const height = 1130;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');

  const headingFont = '"Cairo", sans-serif';
  const bodyFont = '"IBM Plex Sans Arabic", "Cairo", sans-serif';

  // Light, pristine background with gentle silver/purple tones
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#FFFFFF');
  bg.addColorStop(0.5, '#F7F5FC');
  bg.addColorStop(1, '#EEEDF7');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Silver & Gentle Purple Outer/Inner Borders
  ctx.strokeStyle = '#8E7CC3'; // gentle purple / silver
  ctx.lineWidth = 6;
  drawRoundedRect(ctx, 44, 44, width - 88, height - 88, 34);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(142, 124, 195, 0.35)';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, 64, 64, width - 128, height - 128, 24);
  ctx.stroke();

  // Platform Header Badge / Logo representation
  ctx.fillStyle = '#142D8C';
  ctx.font = `900 36px ${headingFont}`;
  ctx.textAlign = 'center';
  ctx.fillText('منصة المبدعين ARTDOM', width / 2, 130);

  // Title: شهادة الظل الرسمية
  ctx.fillStyle = '#2C1D4D';
  ctx.font = `900 62px ${headingFont}`;
  ctx.fillText('شهادة الظل واختبار الفهم العميق', width / 2, 230);

  // Purple/Silver divider rule
  const ruleGrad = ctx.createLinearGradient(width / 2 - 260, 0, width / 2 + 260, 0);
  ruleGrad.addColorStop(0, 'rgba(142, 124, 195, 0)');
  ruleGrad.addColorStop(0.5, '#8E7CC3');
  ruleGrad.addColorStop(1, 'rgba(142, 124, 195, 0)');
  ctx.fillStyle = ruleGrad;
  ctx.fillRect(width / 2 - 260, 270, 520, 4);

  // Subtitle
  ctx.fillStyle = '#4A3D68';
  ctx.font = `600 24px ${bodyFont}`;
  ctx.fillText('تمنح منصة المبدعين ARTDOM هذه الشهادة الرسمية الفخرية تقديراً للاستنساخ الذهني العميق والتفوق في أسئلة الظل إلى البطل المتميز:', width / 2, 345);

  // Student Plaque Box
  const boxW = 980;
  const boxH = 240;
  const boxX = (width - boxW) / 2;
  const boxY = 400;

  ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
  drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 28);
  ctx.fill();
  ctx.strokeStyle = '#8E7CC3';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Rank / Title inside box
  ctx.fillStyle = '#674EA7';
  ctx.font = `900 24px ${headingFont}`;
  ctx.fillText('رتبة سيد الظل (Shadow Master) — رصيد النخبة المعرفية', width / 2, boxY + 56);

  // Student Name
  ctx.fillStyle = '#142D8C';
  ctx.font = `900 58px ${headingFont}`;
  ctx.fillText(studentName, width / 2, boxY + 135);

  // Points
  ctx.fillStyle = '#333333';
  ctx.font = `800 26px ${bodyFont}`;
  ctx.fillText(`رصيد نقاط الظل المحقق: ${shadowPoints.toLocaleString('en-US')} نقطة`, width / 2, boxY + 195);

  // Citation
  ctx.fillStyle = '#2C1D4D';
  ctx.font = `700 26px ${bodyFont}`;
  ctx.fillText('تثميناً للقدرة الاستثنائية على سبر أغوار المفاهيم، حل المعضلات التطبيقية المعقدة، وبلوغ مرتبة التميز العميق.', width / 2, 720);

  // Footer seal / date
  const dateStr = new Date().toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' });
  ctx.fillStyle = '#674EA7';
  ctx.font = `700 22px ${bodyFont}`;
  ctx.fillText(`تاريخ الإصدار: ${dateStr}`, width / 2, 860);

  ctx.fillStyle = '#4A3D68';
  ctx.font = `700 20px ${bodyFont}`;
  ctx.fillText('منصة المبدعين ARTDOM — جميع الحقوق محفوظة لبيئة التعلم الذكي', width / 2, 930);

  return canvas.toDataURL('image/png');
}
