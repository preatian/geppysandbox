import type { AnswerSlot, Outcome, Question, QuizState, Random, RoundLength, Session, Summary } from './types.js';

const pools = [
  'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをんぁぃぅぇぉっゃゅょがぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽゔゐゑゝゞ',
  'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヰヱヲンァィゥェォッャュョガギグゲゴザジズゼゾダヂヅデドバビブベボパピプペポヴヵヶヮーヽヾ',
  'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  'abcdefghijklmnopqrstuvwxyz',
  '0123456789',
];

export function splitAnswer(input: string): string[] {
  return Array.from(input.normalize('NFC'));
}

export function answerSlots(question: Question, position: number): AnswerSlot[] {
  const input = splitAnswer(question.input);
  if (!input.length || !Number.isInteger(position) || position < 0 || position > input.length ||
      input.some(ch => !pools.some(pool => pool.includes(ch)))) throw new RangeError('Invalid answer input or position');
  const pattern = question.inputPattern === undefined ? input.map(() => '□') : splitAnswer(question.inputPattern);
  const permitted = new Set(Array.from(" _.-+/\\()=,:;'\"%*<>!|~"));
  if (question.inputPattern !== undefined && (
    pattern.filter(ch => ch === '□').length !== input.length ||
    !pattern.some(ch => ch !== '□') ||
    pattern.some(ch => ch !== '□' && !permitted.has(ch))
  )) throw new RangeError('Invalid answer pattern');
  let i = 0;
  return pattern.map(ch => {
    if (ch !== '□') return { text: ch, fixed: true };
    const at = i++;
    return { text: at < position ? input[at] : '＿', fixed: false };
  });
}

export function makeCandidates(correct: string, random: Random = Math.random): string[] {
  const matching = Array.from(correct).length === 1
    ? pools.find((pool) => pool.includes(correct))
    : undefined;
  if (!matching) throw new RangeError('Unsupported answer character: ' + correct);

  const remaining = Array.from(matching).filter((ch) => ch !== correct);
  const choices = [correct];
  for (let i = 0; i < 3; i++) {
    const j = Math.floor(random() * remaining.length);
    choices.push(remaining.splice(j, 1)[0]);
  }
  for (let i = choices.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [choices[i], choices[j]] = [choices[j], choices[i]];
  }
  return choices;
}

function openQuestion(session: Session): QuizState {
  return { ...session, phase: 'thinking', question: session.queue[session.index], token: Symbol() };
}

function finishQuestion(
  state: Extract<QuizState, { phase: 'thinking' | 'question' }>, outcome: Outcome, timedOut = false,
): QuizState {
  const { mode, queue, index, attempts, question } = state;
  return { mode, queue, index, attempts: [...attempts, { questionId: question.id, outcome }], phase: 'result', question, outcome, timedOut };
}

function shuffleQuestions(bank: readonly Question[], random: Random): Question[] {
  const queue = [...bank];
  for (let i = queue.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [queue[i], queue[j]] = [queue[j], queue[i]];
  }
  return queue;
}

export function start(bank: readonly Question[], length: RoundLength, random: Random = Math.random): QuizState {
  if (length !== 'all' && length > bank.length) throw new RangeError('Round length exceeds the question bank');
  const shuffled = shuffleQuestions(bank, random);
  const queue = length === 'all' ? shuffled : shuffled.slice(0, length);
  const session: Session = { mode: 'practice', queue, index: 0, attempts: [] };
  return queue.length ? openQuestion(session) : { ...session, phase: 'summary' };
}

export function reveal(state: QuizState, token: symbol, random: Random = Math.random): QuizState {
  if (state.phase !== 'thinking' || state.token !== token) return state;
  const candidates = makeCandidates(splitAnswer(state.question.input)[0], random);
  return { ...state, phase: 'question', position: 0, candidates, token: Symbol() };
}

export function choose(state: QuizState, char: string, token: symbol, random: Random = Math.random): QuizState {
  if (state.phase !== 'question' || state.token !== token || !state.candidates.includes(char)) return state;
  const answer = splitAnswer(state.question.input);
  if (char !== answer[state.position]) return finishQuestion(state, 'wrong');
  const position = state.position + 1;
  if (position === answer.length) return finishQuestion(state, 'correct');
  return { ...state, position, candidates: makeCandidates(answer[position], random), token: Symbol() };
}

export function timeout(state: QuizState, token: symbol): QuizState {
  return state.phase === 'question' && state.token === token ? finishQuestion(state, 'wrong', true) : state;
}

export function skip(state: QuizState, token: symbol): QuizState {
  return state.phase === 'thinking' && state.token === token
    ? finishQuestion(state, 'skipped') : state;
}

export function next(state: QuizState): QuizState {
  if (state.phase !== 'result') return state;
  const { mode, queue, index, attempts } = state;
  const session = { mode, queue, index: index + 1, attempts };
  return session.index < queue.length ? openQuestion(session) : { ...session, phase: 'summary' };
}

export function retry(state: QuizState): QuizState {
  if (state.phase !== 'summary') return state;
  const retryable = new Set(state.attempts.filter((attempt) => attempt.outcome !== 'correct').map((attempt) => attempt.questionId));
  const queue = state.queue.filter((question) => retryable.has(question.id));
  return queue.length ? openQuestion({ mode: 'retry', queue, index: 0, attempts: [] }) : state;
}

export function summarize(state: QuizState): Summary {
  const correct = state.attempts.filter((attempt) => attempt.outcome === 'correct').length;
  const total = state.queue.length;
  const penalty = state.attempts.filter((attempt) => attempt.outcome === 'wrong').length;
  const score = correct - penalty;
  const verdict = state.phase === 'summary' && state.mode === 'practice' && total > 0
    ? score * 5 >= total * 3 ? 'pass' : 'fail'
    : null;
  const pointsToSpecial = verdict === 'pass' ? Math.max(0, Math.ceil(total * 9 / 10) - score) : null;
  return { correct, total, retryable: state.attempts.length - correct, penalty, score, verdict, pointsToSpecial };
}
