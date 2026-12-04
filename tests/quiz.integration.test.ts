import assert from 'node:assert/strict';
import { test } from 'node:test';
import { questions } from '../src/questions.js';
import { choose, makeCandidates, next, retry, reveal, skip, splitAnswer, start, summarize, timeout } from '../src/quiz.js';
import type { QuizState } from '../src/types.js';

const random = () => 0.25;

function finish(state: QuizState, how: 'correct' | 'timedOut' | 'skipped'): QuizState {
  assert.equal(state.phase, 'thinking');
  if (how === 'skipped') return skip(state, state.token);
  state = reveal(state, state.token, random);
  assert.equal(state.phase, 'question');
  if (how === 'timedOut') return timeout(state, state.token);
  while (state.phase === 'question') state = choose(state, splitAnswer(state.question.input)[state.position], state.token, random);
  return state;
}

test('a shuffled round, two ordered retries, and a fresh full shuffle', () => {
  const bank = questions.slice(0, 3);
  let state = start(bank, 'all', random);
  const originalRound = [bank[1], bank[2], bank[0]];
  assert.deepEqual(state.queue, originalRound);
  for (const how of ['correct', 'timedOut', 'skipped'] as const) state = next(finish(state, how));
  assert.deepEqual(summarize(state), { correct: 1, total: 3, retryable: 2, penalty: 1, score: 0, verdict: 'fail', pointsToSpecial: null });
  state = retry(state);
  assert.deepEqual(state.queue, originalRound.slice(1));
  assert.deepEqual(state.attempts, []);
  for (const how of ['correct', 'skipped'] as const) state = next(finish(state, how));
  assert.deepEqual(summarize(state), { correct: 1, total: 2, retryable: 1, penalty: 0, score: 1, verdict: null, pointsToSpecial: null });
  state = retry(state);
  assert.deepEqual(state.queue, originalRound.slice(2));
  state = start(bank, 'all', () => 0.99);
  assert.deepEqual(state.queue, bank);
  assert.deepEqual(state.attempts, []);
  assert.deepEqual(summarize(state), { correct: 0, total: 3, retryable: 0, penalty: 0, score: 0, verdict: null, pointsToSpecial: null });
});

test('registered bank meets its structure and each question is presented once with its source', () => {
  assert.deepEqual(new Set(questions.map((q) => q.source.section)), new Set(['科目A', '午前', '修了試験']));
  assert.equal(new Set(questions.map((q) => q.id)).size, questions.length);
  assert.equal(new Set(questions.map((q) => q.prompt)).size, questions.length);
  const sourceKeys = questions.map(({ source }) => JSON.stringify(source.section === '修了試験'
    ? [source.section, source.url, source.number]
    : [source.year, source.period ?? '', source.section, source.number]));
  assert.equal(new Set(sourceKeys).size, questions.length);
  for (const q of questions) {
    for (const value of [q.id, q.prompt, q.answer, q.reading, q.input, q.explanation, q.source.year, q.source.exam, q.source.section]) assert.ok(value.trim());
    for (const ch of splitAnswer(q.input)) {
      assert.match(ch, /^(?:\p{Script=Hiragana}|\p{Script=Katakana}|[ーA-Za-z0-9])$/u, q.id);
      assert.ok(makeCandidates(ch, random).includes(ch), q.id);
    }
    assert.ok(q.hint === null || q.hint.trim());
    if (q.source.section === '修了試験') {
      assert.match(q.source.period ?? '', /^\d{4}年(?:[1-9]|1[0-2])月$/, q.id);
      const url = new URL(q.source.url);
      assert.equal(url.hostname, 'www.ipa.go.jp', q.id);
      assert.match(url.pathname, /^\/shiken\/about\/.*\/tokurei_Mondai_\d{6,8}_FE\.pdf$/i, q.id);
    }
    if (q.source.section === '午前') assert.ok(q.source.period?.trim(), q.id);
    if (q.source.period !== undefined) assert.ok(q.source.period.trim(), q.id);
    assert.ok(Number.isInteger(q.source.number) && q.source.number > 0);
    assert.equal(new URL(q.source.url).protocol, 'https:');
    assert.equal(typeof q.source.adapted, 'boolean');
  }
  const byId = new Map(questions.map((q) => [q.id, q]));
  const shown: string[] = [];
  let state = start(questions, 'all', random);
  for (let count = 0; count < questions.length; count++) {
    assert.equal(state.phase, 'thinking');
    const q = byId.get(state.question.id);
    assert.ok(q);
    assert.equal(state.question, q);
    shown.push(q.id);
    state = finish(state, 'skipped');
    assert.equal(state.phase, 'result');
    assert.deepEqual(state.question.source, q.source);
    state = next(state);
  }
  assert.equal(state.phase, 'summary');
  assert.equal(shown.length, questions.length);
  assert.deepEqual(new Set(shown), new Set(byId.keys()));
});
