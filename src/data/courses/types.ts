export type LectureId = number;
export type Difficulty = 'easy' | 'medium' | 'hard';
export type QuestionType = 'mcq' | 'true_false' | 'case_roi' | 'sign_code';

export interface LectureMeta {
  id: LectureId;
  shortLabel: string;
  title: string;
  englishTitle: string;
  summary: string;
  keyTopics: string[];
  accentColor: string;
  slideCount: number;
}

export interface CourseQuestion {
  id: string;
  lectureId: LectureId;
  conceptKey: string;
  topic: string;
  questionType: QuestionType;
  difficulty: Difficulty;
  question: string;
  highlightPhrase?: string;
  englishTerm?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  hint: string;
  slideRef: string;
  signColor?: 'yellow' | 'red' | 'green' | 'blue';
  /** Maps displayed option slots back to original option indices after shuffling. */
  optionOrder?: number[];
}

export interface CourseModule {
  id: string;
  code: string;
  title: string;
  englishTitle: string;
  institution: string;
  instructor: string;
  description: string;
  sourceNotice: string;
  unitType?: 'lecture' | 'unit';
  examPerLecture?: number;
  lectures: LectureMeta[];
  questions: CourseQuestion[];
}
