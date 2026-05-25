export type Category = 'python' | 'claude-code';

export const QUIZ_TOTAL = 10;

export interface Question {
  id: string;
  category: Category;
  statement: string;
  answer: boolean;
  explanation: string;
}

export type Phase = 'start' | 'question' | 'feedback' | 'result';

export interface QuizState {
  questions: Question[];
  currentIndex: number;
  score: number;
  pythonScore: number;
  claudeCodeScore: number;
  answers: (boolean | null)[];
  phase: Phase;
  selectedAnswer: boolean | null;
  timeExpired: boolean;
}

export type QuizAction =
  | { type: 'START'; questions: Question[] }
  | { type: 'ANSWER'; answer: boolean }
  | { type: 'EXPIRE' }
  | { type: 'NEXT' }
  | { type: 'RESTART'; questions: Question[] };
