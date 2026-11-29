import assert from 'node:assert/strict';
import { test } from 'node:test';
import { choose, makeCandidates, next, restart, retry, skip, splitAnswer, start, summarize } from './quiz.js';
import type { Question, QuizState } from './types.js';

const failure = new Error('random failed');
const fails = () => { throw failure; };
const fixed = () => 0;
const bank: readonly Question[] = Object.freeze(['あい', 'AB', '3', '-'].map((input, i) => Object.freeze({
  id: String(i), input, prompt: '問題', answer: input, reading: input, hint: null, explanation: '解説',
  source: Object.freeze({ year: '年度', exam: '試験', section: '科目', number: i + 1, url: 'https://example.com/', adapted: true }),
})));

function question(state: QuizState): Extract<QuizState, { phase: 'question' }> {
  assert.equal(state.phase, 'question');
  return state;
}

function result(state: QuizState): Extract<QuizState, { phase: 'result' }> {
  assert.equal(state.phase, 'result');
  return state;
}

function answer(state: QuizState): QuizState {
  while (state.phase === 'question') state = choose(state, splitAnswer(state.question.input)[state.position], state.token, fixed);
  return state;
}

function mixedSummary(): QuizState {
  let state = next(answer(start(bank, fixed)), fixed);
  const second = question(state);
  const wrong = second.candidates.find((c) => c !== 'A');
  assert.ok(wrong);
  state = next(choose(second, wrong, second.token, fails), fixed);
  const third = question(state);
  state = next(skip(third, third.token), fixed);
  return next(answer(state), fails);
}

test('splitAnswer: empty, mixed, NFC and supplementary-plane input', () => {
  assert.deepEqual(splitAnswer(''), []);
  assert.deepEqual(splitAnswer('あA3-'), ['あ', 'A', '3', '-']);
  assert.deepEqual(splitAnswer('か\u3099'), ['が']);
  assert.deepEqual(splitAnswer('𠮷A'), ['𠮷', 'A']);
});

test('makeCandidates: four unique characters, same-kind preference, fallback, ordering and exceptions', () => {
  for (const [ch, kind] of [['A', /^[A-Z]$/], ['a', /^[a-z]$/], ['3', /^[0-9]$/], ['あ', /^\p{Script=Hiragana}$/u], ['ア', /^\p{Script=Katakana}$/u]] as const) {
    const out = makeCandidates(ch, fixed);
    assert.equal(out.length, 4);
    assert.equal(new Set(out).size, 4);
    assert.ok(out.includes(ch));
    assert.ok(out.every((c) => kind.test(c)));
  }
  const fallback = makeCandidates('𠮷', fixed);
  assert.equal(new Set(fallback).size, 4);
  assert.ok(fallback.includes('𠮷'));
  assert.notDeepEqual(makeCandidates('A', fixed), makeCandidates('A', () => 0.99));
  assert.throws(() => makeCandidates('A', fails), (error) => error === failure);
});

test('start: order, position, token, empty bank and exceptions', () => {
  const two = Object.freeze(bank.slice(0, 2));
  const s = question(start(two, fixed));
  assert.deepEqual(s.all, two);
  assert.deepEqual(s.queue, two);
  assert.equal(s.question, two[0]);
  assert.equal(s.index, 0);
  assert.equal(s.position, 0);
  assert.deepEqual(s.attempts, []);
  assert.equal(s.candidates.length, 4);
  assert.equal(typeof s.token, 'symbol');
  const empty = start([], fails);
  assert.equal(empty.phase, 'summary');
  assert.equal(empty.index, 0);
  assert.equal(empty.queue.length, 0);
  assert.throws(() => start(two, fails), (error) => error === failure);
  assert.deepEqual(two, bank.slice(0, 2));
});

test('choose: partial, final, wrong at each position, invalid operations and exceptions', () => {
  const before = question(start(bank, fixed));
  Object.freeze(before);
  Object.freeze(before.attempts);
  const partial = question(choose(before, 'あ', before.token, fixed));
  assert.equal(partial.position, 1);
  assert.equal(before.position, 0);
  assert.deepEqual(before.attempts, []);
  assert.deepEqual(partial.attempts, []);
  assert.ok(partial.candidates.includes('い'));
  assert.notEqual(partial.token, before.token);
  const correct = result(choose(partial, 'い', partial.token, fails));
  assert.equal(correct.outcome, 'correct');
  assert.deepEqual(correct.attempts, [{ questionId: before.question.id, outcome: 'correct' }]);
  for (const s of [before, partial]) {
    const wrong = s.candidates.find((c) => c !== splitAnswer(s.question.input)[s.position]);
    assert.ok(wrong);
    const done = result(choose(s, wrong, s.token, fails));
    assert.deepEqual(done.attempts, [{ questionId: s.question.id, outcome: 'wrong' }]);
    assert.equal(done.question, s.question);
    assert.equal(choose(done, wrong, s.token, fails), done);
  }
  assert.equal(choose(partial, 'い', before.token, fails), partial);
  assert.equal(choose(partial, '🧪', partial.token, fails), partial);
  const sum = start([], fails);
  assert.equal(choose(sum, 'あ', before.token, fails), sum);
  assert.throws(() => choose(before, 'あ', before.token, fails), (error) => error === failure);
  assert.equal(before.position, 0);
});

test('skip: records once or returns the same state', () => {
  const s = question(start(bank, fixed));
  const p = question(choose(s, 'あ', s.token, fixed));
  assert.equal(skip(p, s.token), p);
  const done = result(skip(p, p.token));
  assert.equal(done.index, 0);
  assert.equal(done.question, s.question);
  assert.deepEqual(done.attempts, [{ questionId: s.question.id, outcome: 'skipped' }]);
  assert.equal(skip(done, p.token), done);
  const summary = start([], fails);
  assert.equal(skip(summary, p.token), summary);
});

test('next: preserves attempts, opens next question or summary, propagates only used randomness', () => {
  const s = question(start(bank, fixed));
  const done = skip(s, s.token);
  const newQuestion = question(next(done, fixed));
  assert.equal(newQuestion.question, bank[1]);
  assert.equal(newQuestion.position, 0);
  assert.ok(newQuestion.candidates.includes('A'));
  assert.notEqual(newQuestion.token, s.token);
  assert.equal(newQuestion.attempts, done.attempts);
  const one = question(start(bank.slice(0, 1), fixed));
  const last = skip(one, one.token);
  const summary = next(last, fails);
  assert.equal(summary.phase, 'summary');
  assert.equal(summary.index, 1);
  assert.equal(summary.attempts, last.attempts);
  assert.equal(next(one, fails), one);
  assert.equal(next(summary, fails), summary);
  assert.throws(() => next(done, fails), (error) => error === failure);
});

test('retry: eligible questions retain order; no eligible items or wrong phase returns same state', () => {
  const mixed = mixedSummary();
  const p = question(retry(mixed, fixed));
  assert.deepEqual(p.queue, bank.slice(1, 3));
  assert.equal(p.all, bank);
  assert.deepEqual(p.attempts, []);
  assert.throws(() => retry(mixed, fails), (error) => error === failure);
  const one = question(start(bank.slice(0, 1), fixed));
  const ok = answer(one);
  for (const s of [one, ok, next(ok, fails), start([], fails)]) assert.equal(retry(s, fails), s);
});

test('restart: restores original bank, clears attempts and forms a fresh token', () => {
  const narrowed = question(retry(mixedSummary(), fixed));
  const withAttempt = question(next(answer(narrowed), fixed));
  assert.equal(withAttempt.attempts.length, 1);
  const restarted = question(restart(withAttempt, fixed));
  assert.equal(restarted.all, bank);
  assert.equal(restarted.queue, bank);
  assert.equal(restarted.position, 0);
  assert.deepEqual(restarted.attempts, []);
  assert.notEqual(restarted.token, withAttempt.token);
  const empty = restart(start([], fails), fails);
  assert.equal(empty.phase, 'summary');
  assert.equal(empty.queue.length, 0);
  assert.throws(() => restart(narrowed, fails), (error) => error === failure);
});

test('summarize: counts a fresh, in-progress, mixed and empty round without changing records', () => {
  const initial = start(bank, fixed);
  assert.deepEqual(summarize(initial), { correct: 0, total: 4, retryable: 0 });
  assert.deepEqual(summarize(answer(initial)), { correct: 1, total: 4, retryable: 0 });
  const mixed = mixedSummary();
  Object.freeze(mixed.attempts);
  assert.deepEqual(summarize(mixed), { correct: 2, total: 4, retryable: 2 });
  assert.equal(mixed.attempts.length, 4);
  assert.deepEqual(summarize(start([], fails)), { correct: 0, total: 0, retryable: 0 });
});
