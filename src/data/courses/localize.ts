import type { Language } from '../../i18n/translations';
import { OHS_COURSE_META_EN, OHS_LECTURES_EN, OHS_QUESTIONS_EN } from './ohsCourseEn';
import type { CourseModule, CourseQuestion, LectureMeta } from './types';

/**
 * Translates a single CourseQuestion into the target language while strictly preserving
 * any active option permutation (`optionOrder`) and `correctIndex`, enabling lossless
 * mid-question / mid-exam Arabic <-> English switching.
 */
export function localizeQuestion(question: CourseQuestion, lang: Language): CourseQuestion {
  if (lang === 'ar') return question;

  const tr = OHS_QUESTIONS_EN[question.id];
  if (!tr) return question;

  const mappedOptions =
    question.optionOrder && question.optionOrder.length === tr.options.length
      ? question.optionOrder.map((origIdx) => tr.options[origIdx] ?? tr.options[0])
      : tr.options;

  return {
    ...question,
    topic: tr.topic,
    question: tr.question,
    highlightPhrase: tr.highlightPhrase,
    options: mappedOptions,
    explanation: tr.explanation,
    hint: tr.hint,
    slideRef: tr.slideRef,
  };
}

export function localizeLecture(lecture: LectureMeta, lang: Language): LectureMeta {
  if (lang === 'ar') return lecture;
  const tr = OHS_LECTURES_EN[lecture.id];
  if (!tr) return lecture;

  return {
    ...lecture,
    shortLabel: tr.shortLabel,
    title: tr.title,
    summary: tr.summary,
    keyTopics: tr.keyTopics,
  };
}

export function localizeCourse(course: CourseModule, lang: Language): CourseModule {
  if (lang === 'ar') return course;

  const isOhs = course.id === 'ohs-stardom';
  return {
    ...course,
    title: isOhs ? OHS_COURSE_META_EN.title : course.englishTitle || course.title,
    institution: isOhs ? OHS_COURSE_META_EN.institution : course.institution,
    instructor: isOhs ? OHS_COURSE_META_EN.instructor : course.instructor,
    description: isOhs ? OHS_COURSE_META_EN.description : course.description,
    sourceNotice: isOhs ? OHS_COURSE_META_EN.sourceNotice : course.sourceNotice,
    lectures: course.lectures.map((l) => localizeLecture(l, lang)),
    questions: course.questions.map((q) => localizeQuestion(q, lang)),
  };
}
