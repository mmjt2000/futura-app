export type SubjectId =
  | 'matematicas' | 'habilidad-matematica' | 'espanol' | 'habilidad-verbal'
  | 'biologia' | 'fisica' | 'quimica' | 'historia' | 'geografia'
  | 'formacion-civica';

export type Difficulty = 'basico' | 'intermedio' | 'avanzado';

export interface QuestionImage {
  url: string;
  alt: string;
  description?: string;
}

export interface Option {
  id: string;
  text: string;
  image?: QuestionImage;  // ← AJOUTÉ : image optionnelle dans chaque option
}

export interface Question {
  id: string;
  subjectId: SubjectId;
  lessonId: string;
  difficulty: Difficulty;
  prompt: string;
  options: Option[];
  correctOptionId: string;
  explanation: string;
  distractorsExplanation?: Record<string, string>;
  tags: string[];
  image?: QuestionImage;  // ← image optionnelle du prompt
}

export interface Lesson {
  id: string;
  subjectId: SubjectId;
  order: number;
  title: string;
  objective: string;
  explanation: string[];
  keyConcepts: { term: string; definition: string }[];
  workedExample?: { statement: string; steps: string[]; result: string };
  summary: string[];
  questionIds: string[];
  reviewTips: string[];
}

export interface Subject {
  id: SubjectId;
  name: string;
  shortName: string;
  icon: string;
  color: string;
  description: string;
}