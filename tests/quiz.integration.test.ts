import assert from 'node:assert/strict';
import { test } from 'node:test';
import { questions } from '../src/questions.js';
import { choose, makeCandidates, next, restart, retry, skip, splitAnswer, start, summarize } from '../src/quiz.js';
import type { QuizState } from '../src/types.js';

const random = () => 0.25;

function finish(state: QuizState, how: 'correct' | 'wrong' | 'skipped'): QuizState {
  assert.equal(state.phase, 'question');
  const { token } = state;
  if (how === 'skipped') return skip(state, token);
  if (how === 'wrong') {
    const correct = splitAnswer(state.question.input)[0];
    const c = state.candidates.find((x) => x !== correct);
    assert.ok(c);
    return choose(state, c, token, random);
  }
  while (state.phase === 'question') state = choose(state, splitAnswer(state.question.input)[state.position], state.token, random);
  return state;
}

test('a round, two retries, and returning to the original order', () => {
  const bank = questions.slice(0, 3);
  let state = start(bank, random);
  for (const how of ['correct', 'wrong', 'skipped'] as const) state = next(finish(state, how), random);
  assert.deepEqual(summarize(state), { correct: 1, total: 3, retryable: 2 });
  state = retry(state, random);
  assert.deepEqual(state.queue, bank.slice(1));
  assert.deepEqual(state.attempts, []);
  for (const how of ['correct', 'skipped'] as const) state = next(finish(state, how), random);
  assert.deepEqual(summarize(state), { correct: 1, total: 2, retryable: 1 });
  state = retry(state, random);
  assert.deepEqual(state.queue, bank.slice(2));
  state = restart(state, random);
  assert.deepEqual(state.queue, bank);
  assert.deepEqual(state.attempts, []);
});

test('registered bank meets its structure and is used in order with its sources', () => {
  assert.deepEqual(new Set(questions.map((q) => q.source.section)), new Set(['科目A', '午前']));
  assert.equal(new Set(questions.map((q) => q.id)).size, questions.length);
  const sourceKeys = questions.map(({ source }) => JSON.stringify([source.year, source.period ?? '', source.section, source.number]));
  assert.equal(new Set(sourceKeys).size, questions.length);
  let state = start(questions, random);
  for (const q of questions) {
    for (const value of [q.id, q.prompt, q.answer, q.reading, q.input, q.explanation, q.source.year, q.source.exam, q.source.section]) assert.ok(value.trim());
    for (const ch of splitAnswer(q.input)) {
      assert.match(ch, /^(?:\p{Script=Hiragana}|\p{Script=Katakana}|[ーA-Za-z0-9])$/u, q.id);
      assert.ok(makeCandidates(ch, random).includes(ch), q.id);
    }
    assert.ok(q.hint === null || q.hint.trim());
    if (q.source.section === '午前') assert.ok(q.source.period?.trim(), q.id);
    if (q.source.period !== undefined) assert.ok(q.source.period.trim(), q.id);
    assert.ok(Number.isInteger(q.source.number) && q.source.number > 0);
    assert.equal(new URL(q.source.url).protocol, 'https:');
    assert.equal(typeof q.source.adapted, 'boolean');
    assert.equal(state.phase, 'question');
    assert.equal(state.question, q);
    state = finish(state, 'skipped');
    assert.equal(state.phase, 'result');
    assert.deepEqual(state.question.source, q.source);
    state = next(state, random);
  }
  assert.equal(state.phase, 'summary');
});
