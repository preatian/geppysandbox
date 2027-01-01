import assert from 'node:assert/strict';
import { test } from 'node:test';
import { answerSlots, choose, makeCandidates, next, retry, reveal, skip, splitAnswer, start, summarize, timeout } from './quiz.js';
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

function thinking(state: QuizState): Extract<QuizState, { phase: 'thinking' }> {
  assert.equal(state.phase, 'thinking');
  return state;
}

function open(state: QuizState): Extract<QuizState, { phase: 'question' }> {
  return question(reveal(state, thinking(state).token, fixed));
}

function result(state: QuizState): Extract<QuizState, { phase: 'result' }> {
  assert.equal(state.phase, 'result');
  return state;
}

function answer(state: QuizState): QuizState {
  state = open(state);
  while (state.phase === 'question') state = choose(state, splitAnswer(state.question.input)[state.position], state.token, fixed);
  return state;
}

function mixedSummary(): QuizState {
  const draws = [0, 0.5, 0.99];
  let state = next(answer(start(bank, 'all', () => draws.shift() ?? 0)));
  const second = open(state);
  state = next(timeout(second, second.token));
  const third = thinking(state);
  state = next(skip(third, third.token));
  return next(answer(state));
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
  const low = thinking(start(three, 'all', fixed));
  const high = thinking(start(three, 'all', keepOrder));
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
    const state = thinking(start(many, length, fixed));
    assert.deepEqual(state.queue, expected);
    assert.equal(new Set(state.queue.map((q) => q.id)).size, expected.length);
    assert.deepEqual(state.attempts, []);
  }
  assert.deepEqual(thinking(start(many, 10, keepOrder)).queue, many.slice(0, 10));
  assert.notDeepEqual(thinking(start(many, 10, keepOrder)).queue, rotated.slice(0, 10));
  assert.deepEqual(many.map((q) => q.id), Array.from({ length: 31 }, (_, i) => String(i)));
  assert.equal(thinking(start(many.slice(0, 10), 10, fixed)).queue.length, 10);
  let calls = 0;
  assert.throws(() => start(many.slice(0, 9), 10, () => { calls++; return 0; }), RangeError);
  assert.equal(calls, 0);
});

test('start: one or zero questions, and failure after a swap', () => {
  const one = Object.freeze(bank.slice(0, 1));
  let draws = 0;
  const s = thinking(start(one, 'all', () => { draws++; return 0; }));
  assert.equal(s.question, one[0]);
  assert.equal(s.index, 0);
  assert.deepEqual(s.attempts, []);
  assert.equal(typeof s.token, 'symbol');
  assert.equal(draws, 0);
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

test('reveal: creates the first choices only for the current thinking token', () => {
  const before = Object.freeze(thinking(start(bank, 'all', keepOrder)));
  const revealed = open(before);
  assert.equal(revealed.position, 0);
  assert.equal(revealed.candidates.length, 4);
  assert.ok(revealed.candidates.includes('あ'));
  assert.equal(revealed.question, before.question);
  assert.equal(revealed.attempts, before.attempts);
  assert.notEqual(revealed.token, before.token);
  assert.equal(reveal(before, thinking(start(bank, 'all', keepOrder)).token, fails), before);
  assert.equal(reveal(revealed, revealed.token, fails), revealed);
  assert.equal(reveal(revealed, before.token, fails), revealed);
  assert.throws(() => reveal(before, before.token, fails), (error) => error === failure);
});

test('choose: partial, final, wrong at each position, invalid operations and exceptions', () => {
  const waiting = thinking(start(bank, 'all', keepOrder));
  const before = open(waiting);
  assert.equal(choose(waiting, 'あ', waiting.token, fails), waiting);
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
  assert.equal(correct.timedOut, false);
  assert.deepEqual(correct.attempts, [{ questionId: before.question.id, outcome: 'correct' }]);
  for (const s of [before, partial]) {
    const wrong = s.candidates.find((c) => c !== splitAnswer(s.question.input)[s.position]);
    assert.ok(wrong);
    const done = result(choose(s, wrong, s.token, fails));
    assert.deepEqual(done.attempts, [{ questionId: s.question.id, outcome: 'wrong' }]);
    assert.equal(done.question, s.question);
    assert.equal(done.timedOut, false);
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
  const first = open(start([{ ...bank[0], input: 'PaaS' }], 'all', fixed));
  const second = question(choose(first, 'P', first.token, fixed));
  const third = question(choose(second, 'a', second.token, fixed));
  assert.deepEqual([...third.candidates].sort(), [...second.candidates].sort());
  assert.equal(third.position, 2);
  assert.notEqual(third.token, second.token);
});

test('timeout: marks the current letter wrong exactly once and ignores stale tokens', () => {
  const waiting = thinking(start(bank, 'all', keepOrder));
  const first = open(waiting);
  const second = question(choose(first, 'あ', first.token, fixed));
  assert.equal(timeout(waiting, waiting.token), waiting);
  assert.equal(timeout(second, first.token), second);
  for (const state of [first, second]) {
    const done = result(timeout(state, state.token));
    assert.equal(done.question, state.question);
    assert.equal(done.outcome, 'wrong');
    assert.equal(done.timedOut, true);
    assert.deepEqual(done.attempts, [{ questionId: state.question.id, outcome: 'wrong' }]);
    assert.equal(timeout(done, state.token), done);
  }
});

test('skip: records once or returns the same state', () => {
  const waiting = thinking(start(bank, 'all', keepOrder));
  const missed = result(skip(waiting, waiting.token));
  assert.deepEqual(missed.attempts, [{ questionId: waiting.question.id, outcome: 'skipped' }]);
  assert.equal(missed.timedOut, false);
  const s = open(waiting);
  const p = question(choose(s, 'あ', s.token, fixed));
  assert.equal(missed.index, 0);
  assert.equal(missed.question, waiting.question);
  assert.equal(skip(s, s.token), s);
  assert.equal(skip(p, s.token), p);
  assert.equal(skip(p, p.token), p);
  assert.equal(skip(missed, p.token), missed);
  const summary = start([], 'all', fails);
  assert.equal(skip(summary, p.token), summary);
});

test('next: preserves attempts and opens the next question for thinking or the summary', () => {
  const s = thinking(start(bank, 'all', keepOrder));
  const done = skip(s, s.token);
  const newQuestion = thinking(next(done));
  assert.equal(newQuestion.question, bank[1]);
  assert.notEqual(newQuestion.token, s.token);
  assert.equal(newQuestion.attempts, done.attempts);
  const one = thinking(start(bank.slice(0, 1), 'all', fixed));
  const last = skip(one, one.token);
  const summary = next(last);
  assert.equal(summary.phase, 'summary');
  assert.equal(summary.index, 1);
  assert.equal(summary.attempts, last.attempts);
  for (const state of [one, open(one), summary]) assert.equal(next(state), state);
});

test('retry: includes timeouts and skips in presentation order, with no previous attempts', () => {
  const mixed = mixedSummary();
  assert.deepEqual(mixed.queue, [bank[3], bank[2], bank[1], bank[0]]);
  const p = thinking(retry(mixed));
  assert.deepEqual(p.queue, [bank[2], bank[1]]);
  assert.equal(p.question, bank[2]);
  assert.deepEqual(p.attempts, []);
  const one = thinking(start(bank.slice(0, 1), 'all', fixed));
  const ok = answer(one);
  for (const state of [one, open(one), ok, next(ok), start([], 'all', fails)]) assert.equal(retry(state), state);
});

test('summarize: counts a fresh, in-progress, mixed and empty round without changing records', () => {
  const initial = start(bank, 'all', fixed);
  assert.deepEqual(summarize(initial), { correct: 0, total: 4, retryable: 0, penalty: 0, score: 0, verdict: null, pointsToSpecial: null });
  assert.deepEqual(summarize(answer(initial)), { correct: 1, total: 4, retryable: 0, penalty: 0, score: 1, verdict: null, pointsToSpecial: null });
  const mixed = mixedSummary();
  Object.freeze(mixed.attempts);
  assert.deepEqual(summarize(mixed), { correct: 2, total: 4, retryable: 2, penalty: 1, score: 1, verdict: 'fail', pointsToSpecial: null });
  assert.equal(mixed.attempts.length, 4);
  assert.deepEqual(summarize(start([], 'all', fails)), { correct: 0, total: 0, retryable: 0, penalty: 0, score: 0, verdict: null, pointsToSpecial: null });
});

test('summarize: exact 60 percent passes only a completed ordinary round', () => {
  for (const [correct, count, length, verdict] of [
    [6, 10, 10, 'pass'], [5, 10, 10, 'fail'], [18, 30, 30, 'pass'],
    [17, 30, 30, 'fail'], [59, 99, 'all', 'fail'],
  ] as const) {
    const source = Array.from({ length: count }, (_, i) => ({ ...bank[0], id: String(i) }));
    let state = start(source, length, keepOrder);
    assert.equal(state.mode, 'practice');
    for (let i = 0; i < count; i++) {
      const wait = thinking(state);
      const result = i < correct ? answer(wait) : skip(wait, wait.token);
      assert.equal(summarize(result).verdict, null);
      state = next(result);
    }
    assert.equal(state.mode, 'practice');
    assert.equal(summarize(state).verdict, verdict);
    state = retry(state);
    assert.equal(state.mode, 'retry');
    for (let i = correct; i < count; i++) {
      const result = answer(state);
      assert.equal(result.mode, 'retry');
      state = next(result);
    }
    assert.deepEqual(summarize(state), { correct: count - correct, total: count - correct, retryable: 0, penalty: 0, score: count - correct, verdict: null, pointsToSpecial: null });
  }
});

test('summarize: wrong answers and timeouts cost one point, skips do not, and scores can be negative', () => {
  const source = Array.from({ length: 10 }, (_, i) => ({ ...bank[0], id: String(i) }));
  for (const [correct, wrong, timedOut, score, verdict] of [
    [7, 1, 0, 6, 'pass'], [6, 1, 1, 4, 'fail'], [0, 1, 0, -1, 'fail'],
  ] as const) {
    let state = start(source, 10, keepOrder);
    for (let i = 0; i < source.length; i++) {
      const waiting = thinking(state);
      const openState = open(waiting);
      const completed = i < correct ? answer(waiting)
        : i < correct + wrong ? choose(openState, openState.candidates.find(ch => ch !== 'あ')!, openState.token, fixed)
        : i < correct + wrong + timedOut ? timeout(openState, openState.token)
        : skip(waiting, waiting.token);
      assert.equal(summarize(completed).verdict, null);
      state = next(completed);
    }
    assert.deepEqual(summarize(state), { correct, total: 10, retryable: 10 - correct, penalty: wrong + timedOut, score, verdict, pointsToSpecial: verdict === 'pass' ? Math.max(0, 9 - score) : null });
    state = next(answer(retry(state)));
    const stage = open(thinking(state));
    state = next(timeout(stage, stage.token));
    while (state.phase === 'thinking') state = next(skip(state, state.token));
    assert.deepEqual(summarize(state), { correct: 1, total: 10 - correct, retryable: 9 - correct, penalty: 1, score: 0, verdict: null, pointsToSpecial: null });
  }
});

test('special reward uses the net score and rounds the required point count upward', () => {
  for (const [correct, wrong, total, points] of [
    [8, 0, 10, 1], [9, 0, 10, 0], [10, 0, 10, 0], [9, 1, 10, 1],
    [9, 0, 11, 1], [10, 0, 11, 0], [5, 0, 10, null],
  ] as const) {
    const question = bank[0]!;
    const attempts = Array.from({ length: total }, (_, i) => ({
      questionId: question.id,
      outcome: i < correct ? 'correct' as const : i < correct + wrong ? 'wrong' as const : 'skipped' as const,
      timedOut: false,
    }));
    const state = { phase: 'summary' as const, mode: 'practice' as const, queue: Array.from({ length: total }, () => question), index: total, attempts };
    assert.equal(summarize(state).pointsToSpecial, points);
    assert.equal(summarize({ ...state, mode: 'retry' }).pointsToSpecial, null);
  }
});

test('answerSlots preserves selected positions and fixed literal characters', () => {
  const q = bank[0];
  assert.deepEqual(answerSlots(q, 1), [{ text: 'あ', fixed: false }, { text: '＿', fixed: false }]);
  const sql = Object.freeze({ ...q, input: 'pgdump', inputPattern: '□□_□□□□' });
  assert.deepEqual(answerSlots(sql, 0).map(s => s.text), ['＿','＿','_','＿','＿','＿','＿']);
  assert.equal(answerSlots(sql, 2).map(s => s.text).join(''), 'pg_＿＿＿＿');
  assert.equal(answerSlots(sql, 6).map(s => s.text).join(''), 'pg_dump');
  assert.deepEqual(answerSlots(sql, 2).filter(s => s.fixed), [{text:'_',fixed:true}]);
  const rr = {...q, input:'READCOMMITTED', inputPattern:'□□□□ □□□□□□□□□'};
  assert.equal(answerSlots(rr, 13).map(s => s.text).join(''), 'READ COMMITTED');
  assert.deepEqual(answerSlots({...q,input:'A',inputPattern:'(□);'},1).map(s=>s.text),['(','A',')',';']);
  for (const [input,inputPattern,position] of [
    ['',undefined,0], ['', '_',0], ['A','□',0], ['A','□□_',0], ['AA','□_',0],
    ['A','□@',0], ['A','□_',-1], ['A','□_',2], ['A','□_',0.5], ['.','□_',0],
  ] as const) assert.throws(() => answerSlots({...q,input,inputPattern},position), RangeError);
});
