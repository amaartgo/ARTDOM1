import type { Language } from '../../i18n/translations';
import { CIS_COURSE_META_EN, CIS_LECTURES_EN, CIS_QUESTIONS_EN } from './cisCourseEn';
import {
  ETHICS_COURSE_META_EN,
  ETHICS_LECTURES_EN,
  ETHICS_QUESTIONS_EN,
} from './ethicsCourseEn';
import { MGT_COURSE_META_EN, MGT_LECTURES_EN, MGT_QUESTIONS_EN } from './mgtCourseEn';
import { OHS_COURSE_META_EN, OHS_LECTURES_EN, OHS_QUESTIONS_EN } from './ohsCourseEn';
import type { CourseModule, CourseQuestion, LectureMeta } from './types';

/**
 * Translates a single CourseQuestion into the target language while strictly preserving
 * any active option permutation (`optionOrder`) and `correctIndex`, enabling lossless
 * mid-question / mid-exam Arabic <-> English switching.
 */
export function localizeQuestion(question: CourseQuestion, lang: Language): CourseQuestion {
  if (lang === 'ar') return question;

  const tr =
    OHS_QUESTIONS_EN[question.id] ??
    ETHICS_QUESTIONS_EN[question.id] ??
    CIS_QUESTIONS_EN[question.id] ??
    MGT_QUESTIONS_EN[question.id];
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

export function localizeLecture(
  lecture: LectureMeta,
  lang: Language,
  courseId = 'ohs-stardom',
): LectureMeta {
  if (lang === 'ar') return lecture;
  const table =
    courseId === 'ethics-stardom'
      ? ETHICS_LECTURES_EN
      : courseId === 'cis-stardom'
        ? CIS_LECTURES_EN
        : courseId === 'mgt-stardom'
          ? MGT_LECTURES_EN
          : OHS_LECTURES_EN;
  const tr = table[lecture.id];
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

  const metaEn =
    course.id === 'ohs-stardom'
      ? OHS_COURSE_META_EN
      : course.id === 'ethics-stardom'
        ? ETHICS_COURSE_META_EN
        : course.id === 'cis-stardom'
          ? CIS_COURSE_META_EN
          : course.id === 'mgt-stardom'
            ? MGT_COURSE_META_EN
            : null;

  return {
    ...course,
    title: metaEn ? metaEn.title : course.englishTitle || course.title,
    institution: metaEn ? metaEn.institution : course.institution,
    instructor: metaEn ? metaEn.instructor : course.instructor,
    description: metaEn ? metaEn.description : course.description,
    sourceNotice: metaEn ? metaEn.sourceNotice : course.sourceNotice,
    lectures: course.lectures.map((l) => localizeLecture(l, lang, course.id)),
    questions: course.questions.map((q) => localizeQuestion(q, lang)),
  };
}
