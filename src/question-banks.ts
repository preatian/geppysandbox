import { questions } from './questions.js';
import { ossDbBasicQuestions } from './oss-db-basic.js';
import { ossDbPracticalQuestions } from './oss-db-practical.js';
import type { LearningMode, QuestionBanks } from './types.js';

export const learningModes: readonly LearningMode[] = ['fe', 'oss-db-basic', 'oss-db-practical'];
export const modeLabels: Readonly<Record<LearningMode, string>> = {
  fe: '基本情報技術者',
  'oss-db-basic': 'OSS-DB Silver 基礎編',
  'oss-db-practical': 'OSS-DB Silver 実践編',
};
export const banks: QuestionBanks = {
  fe: questions, 'oss-db-basic': ossDbBasicQuestions, 'oss-db-practical': ossDbPracticalQuestions,
};
