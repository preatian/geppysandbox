export interface Source {
  year: string;
  period?: string;
  exam: string;
  section: string;
  number: number;
  url: string;
  adapted: boolean;
}

export type LearningMode = 'fe' | 'oss-db-basic' | 'oss-db-practical';
export type OssDbTopic = 'S1.1' | 'S1.2' | 'S2.1' | 'S2.2' | 'S2.3' | 'S2.4' | 'S2.5' | 'S3.1' | 'S3.2' | 'S3.3';
type OssDbEvidence = { topic: OssDbTopic; url: string; version?: string; sampleUrl?: string };
export type OssDbSource = OssDbEvidence & (
  | { kind: 'original' }
  | { kind: 'past'; exam: string; year: string; number: number; pastUrl: string; permissionUrl: string; adapted: boolean }
);
export type QuestionSource = Source | OssDbSource;
export type QuestionBanks = Readonly<Record<LearningMode, readonly Question[]>>;
export interface AnswerSlot { text: string; fixed: boolean }

export interface Question<S extends QuestionSource = QuestionSource> {
  id: string;
  prompt: string;
  answer: string;
  reading: string;
  input: string;
  hint: string | null;
  explanation: string;
  source: S;
  inputPattern?: string;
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
