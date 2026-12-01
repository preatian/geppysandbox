import assert from 'node:assert/strict';
import { test } from 'node:test';
import { choose, makeCandidates, next, retry, skip, splitAnswer, start, summarize } from './quiz.js';
import type { Question, QuizState } from './types.js';

const failure = new Error('random failed');
const fails = () => { throw failure; };
const fixed = () => 0;
const keepOrder = () => 0.99;
const bank: readonly Question[] = Object.freeze(['あい', 'AB', '3', '4'].map((input, i) => Object.freeze({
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
  const draws = [0, 0.5, 0.99];
  let state = next(answer(start(bank, 'all', () => draws.shift() ?? 0)), fixed);
  const second = question(state);
  const wrong = second.candidates.find((c) => c !== splitAnswer(second.question.input)[0]);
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

test('makeCandidates: one correct and three distinct wrong characters from the same kind', () => {
  for (const [ch, kind] of [
    ['あ', /^\p{Script=Hiragana}$/u], ['ア', /^(?:\p{Script=Katakana}|ー)$/u],
    ['ー', /^(?:\p{Script=Katakana}|ー)$/u], ['A', /^[A-Z]$/], ['a', /^[a-z]$/], ['3', /^[0-9]$/],
  ] as const) {
    const out = makeCandidates(ch, fixed);
    assert.equal(out.length, 4);
    assert.equal(new Set(out).size, 4);
    assert.ok(out.includes(ch));
    assert.ok(out.every((c) => kind.test(c)));
  }
});

test('makeCandidates: the random draw changes wrong characters, not just their order', () => {
  const wrong = (random: () => number) => makeCandidates('a', random).filter((c) => c !== 'a').sort();
  const low = wrong(fixed);
  const high = wrong(() => 0.99);
  assert.equal(low.length, 3);
  assert.equal(high.length, 3);
  assert.notDeepEqual(low, high);
});

test('makeCandidates: rejects unsupported characters before consuming randomness', () => {
  for (const ch of ['.', '-', 'Ａ', '𠮷']) {
    assert.throws(() => makeCandidates(ch, fails), RangeError);
  }
  assert.throws(() => makeCandidates('A', fails), (error) => error === failure);
});

test('start: independently shuffles a copy of the question bank', () => {
  const three = Object.freeze(bank.slice(0, 3));
  const low = question(start(three, 'all', fixed));
  const high = question(start(three, 'all', keepOrder));
  assert.notEqual(low.queue, three);
  assert.deepEqual(low.queue, [three[1], three[2], three[0]]);
  assert.deepEqual(high.queue, three);
  assert.equal(low.question, three[1]);
  assert.deepEqual(three, bank.slice(0, 3));
});

test('start: samples 10, 30, or all without modifying the bank', () => {
  const many = Object.freeze(Array.from({ length: 31 }, (_, i) => ({ ...bank[0], id: String(i) })));
  const rotated = [...many.slice(1), many[0]];
  for (const length of [10, 30, 'all'] as const) {
    const expected = length === 'all' ? rotated : rotated.slice(0, length);
    const state = question(start(many, length, fixed));
    assert.deepEqual(state.queue, expected);
    assert.equal(new Set(state.queue.map((q) => q.id)).size, expected.length);
    assert.deepEqual(state.attempts, []);
  }
  assert.deepEqual(question(start(many, 10, keepOrder)).queue, many.slice(0, 10));
  assert.notDeepEqual(question(start(many, 10, keepOrder)).queue, rotated.slice(0, 10));
  assert.deepEqual(many.map((q) => q.id), Array.from({ length: 31 }, (_, i) => String(i)));
  assert.equal(question(start(many.slice(0, 10), 10, fixed)).queue.length, 10);
  let calls = 0;
  assert.throws(() => start(many.slice(0, 9), 10, () => { calls++; return 0; }), RangeError);
  assert.equal(calls, 0);
});

test('start: one or zero questions, and failure after a swap', () => {
  const one = Object.freeze(bank.slice(0, 1));
  let draws = 0;
  const s = question(start(one, 'all', () => { draws++; return 0; }));
  assert.equal(s.question, one[0]);
  assert.equal(s.index, 0);
  assert.equal(s.position, 0);
  assert.deepEqual(s.attempts, []);
  assert.equal(s.candidates.length, 4);
  assert.equal(typeof s.token, 'symbol');
  assert.equal(draws, 6, 'Only the candidate generator draws for one question');
  const empty = start([], 'all', fails);
  assert.equal(empty.phase, 'summary');
  assert.equal(empty.index, 0);
  assert.equal(empty.queue.length, 0);
  const three = Object.freeze(bank.slice(0, 3));
  let drew = false;
  assert.throws(() => start(three, 'all', () => {
    if (drew) throw failure;
    drew = true;
    return 0;
  }), (error) => error === failure);
  assert.deepEqual(three, bank.slice(0, 3));
});

test('choose: partial, final, wrong at each position, invalid operations and exceptions', () => {
  const before = question(start(bank, 'all', keepOrder));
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
  const sum = start([], 'all', fails);
  assert.equal(choose(sum, 'あ', before.token, fails), sum);
  assert.throws(() => choose(before, 'あ', before.token, fails), (error) => error === failure);
  assert.equal(before.position, 0);
});

test('choose: a matching candidate set for consecutive a characters still advances', () => {
  const first = question(start([{ ...bank[0], input: 'PaaS' }], 'all', fixed));
  const second = question(choose(first, 'P', first.token, fixed));
  const third = question(choose(second, 'a', second.token, fixed));
  assert.deepEqual([...third.candidates].sort(), [...second.candidates].sort());
  assert.equal(third.position, 2);
  assert.notEqual(third.token, second.token);
});

test('skip: records once or returns the same state', () => {
  const s = question(start(bank, 'all', keepOrder));
  const p = question(choose(s, 'あ', s.token, fixed));
  assert.equal(skip(p, s.token), p);
  const done = result(skip(p, p.token));
  assert.equal(done.index, 0);
  assert.equal(done.question, s.question);
  assert.deepEqual(done.attempts, [{ questionId: s.question.id, outcome: 'skipped' }]);
  assert.equal(skip(done, p.token), done);
  const summary = start([], 'all', fails);
  assert.equal(skip(summary, p.token), summary);
});

test('next: preserves attempts, opens next question or summary, propagates only used randomness', () => {
  const s = question(start(bank, 'all', keepOrder));
  const done = skip(s, s.token);
  const newQuestion = question(next(done, fixed));
  assert.equal(newQuestion.question, bank[1]);
  assert.equal(newQuestion.position, 0);
  assert.ok(newQuestion.candidates.includes('A'));
  assert.notEqual(newQuestion.token, s.token);
  assert.equal(newQuestion.attempts, done.attempts);
  const one = question(start(bank.slice(0, 1), 'all', fixed));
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
  assert.deepEqual(mixed.queue, [bank[3], bank[2], bank[1], bank[0]]);
  let draws = 0;
  const p = question(retry(mixed, () => { draws++; return 0; }));
  assert.deepEqual(p.queue, [bank[2], bank[1]]);
  assert.equal(draws, 6, 'Retry only draws for the first character choices');
  assert.deepEqual(p.attempts, []);
  assert.throws(() => retry(mixed, fails), (error) => error === failure);
  const one = question(start(bank.slice(0, 1), 'all', fixed));
  const ok = answer(one);
  for (const s of [one, ok, next(ok, fails), start([], 'all', fails)]) assert.equal(retry(s, fails), s);
});


test('summarize: counts a fresh, in-progress, mixed and empty round without changing records', () => {
  const initial = start(bank, 'all', fixed);
  assert.deepEqual(summarize(initial), { correct: 0, total: 4, retryable: 0 });
  assert.deepEqual(summarize(answer(initial)), { correct: 1, total: 4, retryable: 0 });
  const mixed = mixedSummary();
  Object.freeze(mixed.attempts);
  assert.deepEqual(summarize(mixed), { correct: 2, total: 4, retryable: 2 });
  assert.equal(mixed.attempts.length, 4);
  assert.deepEqual(summarize(start([], 'all', fails)), { correct: 0, total: 0, retryable: 0 });
});
