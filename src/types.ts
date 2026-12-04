export interface Source {
  year: string;
  period?: string;
  exam: string;
  section: string;
  number: number;
  url: string;
  adapted: boolean;
}

export interface Question {
  id: string;
  prompt: string;
  answer: string;
  reading: string;
  input: string;
  hint: string | null;
  explanation: string;
  source: Source;
}

export type Outcome = 'correct' | 'wrong' | 'skipped';

export interface Attempt {
  questionId: string;
  outcome: Outcome;
}

export type RoundLength = 10 | 30 | 'all';

export interface Session {
  mode: 'practice' | 'retry';
  queue: readonly Question[];
  index: number;
  attempts: readonly Attempt[];
}

export type QuizState = Session & (
  | { phase: 'thinking'; question: Question; token: symbol }
  | { phase: 'question'; question: Question; position: number; candidates: readonly string[]; token: symbol }
  | { phase: 'result'; question: Question; outcome: Outcome; timedOut: boolean }
  | { phase: 'summary' }
);

export type Random = () => number;

export interface Summary {
  correct: number;
  total: number;
  retryable: number;
  penalty: number;
  score: number;
  verdict: 'pass' | 'fail' | null;
  pointsToSpecial: number | null;
}
