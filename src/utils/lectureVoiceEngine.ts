interface SessionAnalysisInput {
  courseTitle: string;
  correctCount: number;
  totalCount: number;
  elapsedSec: number;
  questions: Array<{
    id: string;
    question: string;
    lectureId?: string | number;
    slideRef?: string;
    correctIndex: number;
  }>;
  answers: Record<string, number>;
}

export function generateDynamicVoiceScript(input: SessionAnalysisInput): {
  title: string;
  transcript: string;
  strongAxis: string;
  weakAxis: string;
  wrongConcepts: string[];
} {
  const { courseTitle, correctCount, totalCount, questions, answers } = input;
  const percentage = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  const lectureStats: Record<string, { total: number; correct: number }> = {};
  const wrongList: Array<{ question: string; slideRef?: string }> = [];

  questions.forEach((q) => {
    const lec = String(q.lectureId || 'المحور الرئيسي');
    if (!lectureStats[lec]) {
      lectureStats[lec] = { total: 0, correct: 0 };
    }
    lectureStats[lec].total += 1;
    const userAns = answers[q.id];
    if (userAns === q.correctIndex) {
      lectureStats[lec].correct += 1;
    } else {
      wrongList.push({ question: q.question, slideRef: q.slideRef });
    }
  });

  let strongAxis = 'المحور الأساسي';
  let weakAxis = 'بعض التفاصيل';
  let bestScore = -1;
  let worstScore = 999;

  Object.entries(lectureStats).forEach(([lec, st]) => {
    const ratio = st.total > 0 ? st.correct / st.total : 0;
    if (ratio > bestScore) {
      bestScore = ratio;
      strongAxis = `المحور ${lec}`;
    }
    if (ratio < worstScore) {
      worstScore = ratio;
      weakAxis = `المحور ${lec}`;
    }
  });

  const slideReference = wrongList[0]?.slideRef ? ` (مرجع: ${wrongList[0].slideRef})` : '';

  const phrasingVariations = [
    `مرحباً بك في ملخص منصة المبدعين ARTDOM. أظهرت أداءً متميزاً في ${strongAxis} بنسبة إتقان ${percentage}%. لكنك تحتاج إلى إعادة ضبط تركيزك قليلاً على ${weakAxis}${slideReference}. نوصي بمراجعة هذه النقطة لتثبيت إبداعك المعرفي. استمر في التميز!`,
    `أهلاً بك في التوجيه الصوتي لجلسة ARTDOM. لقد أبدعت في استيعاب ${strongAxis}، بينما تطلب مفهوم ${weakAxis} مراجعة سريعة${slideReference} لتعزيز حصيلتك. أعد المحاولة بثقة لتصل إلى القمة.`,
    `تقرير منصة المبدعين ARTDOM الذكي يحييك. لقد حققت نتائج طيبة في ${strongAxis}، وننصحك بالتركيز على إتقان ${weakAxis}${slideReference} في جولتك القادمة. أنت في مسار تصاعدي مذهل نحو النجاح.`,
  ];

  const randomScript = phrasingVariations[Math.floor(Math.random() * phrasingVariations.length)];
  const title = `ملخص صوتي - ${courseTitle} (${percentage}%)`;

  return {
    title,
    transcript: randomScript,
    strongAxis,
    weakAxis,
    wrongConcepts: wrongList.map((w) => w.question).slice(0, 2),
  };
}
