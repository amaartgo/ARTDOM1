import { CIS_COURSE } from './cisCourse';
import { ETHICS_COURSE } from './ethicsCourse';
import { MGT_COURSE } from './mgtCourse';
import { OHS_COURSE } from './ohsCourse';
import type { CourseModule } from './types';

/**
 * ARTDOM Modular Course Catalog Registry.
 * Add any new subject module (built strictly from its attached lectures) here
 * and the entire ARTDOM platform UI, gamification engine, and exam diagnostics
 * automatically adapt to it.
 */
export const COURSE_CATALOG: CourseModule[] = [
  OHS_COURSE,
  ETHICS_COURSE,
  CIS_COURSE,
  MGT_COURSE,
];

export function getCourseById(courseId?: string): CourseModule {
  if (!courseId) return COURSE_CATALOG[0];
  return COURSE_CATALOG.find((c) => c.id === courseId) ?? COURSE_CATALOG[0];
}
