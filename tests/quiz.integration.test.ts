import assert from 'node:assert/strict';
import { test } from 'node:test';
import { questions } from '../src/questions.js';
import { answerSlots, choose, makeCandidates, next, retry, reveal, skip, splitAnswer, start, summarize, timeout } from '../src/quiz.js';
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

import { createHash } from 'node:crypto';
import { banks, learningModes, modeLabels } from '../src/question-banks.js';

test('all three banks are independent, valid, complete and answerable', () => {
  assert.equal(banks.fe, questions);
  assert.equal(questions.length, 580);
  assert.equal(createHash('sha256').update(JSON.stringify(questions)).digest('hex'), 'f8bae7e44c6a2343bbdbd89f28c46674cdf3a5bf8d2a9a0615f9b8bbd24fc90c');
  assert.deepEqual(learningModes, ['fe','oss-db-basic','oss-db-practical']);
  assert.deepEqual(learningModes.map(m => modeLabels[m]), ['基本情報技術者','OSS-DB Silver 基礎編','OSS-DB Silver 実践編']);
  const ids = new Set<string>();
  for (const mode of learningModes) {
    const bank = banks[mode];
    assert.ok(bank.length >= 30);
    assert.equal(new Set(bank.map(q=>q.prompt)).size,bank.length);
    if (mode !== 'fe') {
      assert.deepEqual(new Set(bank.map(q=>'topic' in q.source ? q.source.topic : '')),new Set(['S1.1','S1.2','S2.1','S2.2','S2.3','S2.4','S2.5','S3.1','S3.2','S3.3']));
    }
    for (const q of bank) {
      assert.ok(!ids.has(q.id),q.id); ids.add(q.id);
      assert.ok([q.id,q.prompt,q.answer,q.input,q.reading,q.explanation].every(v=>v.trim()),q.id);
      if (mode !== 'fe') {
        assert.ok(q.id.startsWith(mode+'-'),q.id);
        assert.ok('kind' in q.source,q.id);
        assert.ok(q.source.kind === 'original' || q.source.kind === 'past',q.id);
        assert.equal(new URL(q.source.url).protocol,'https:',q.id);
        if (q.source.version) assert.ok(q.prompt.includes(q.source.version),q.id);
        if (q.source.kind === 'past') {
          assert.ok(q.source.exam && q.source.year && q.source.number>0,q.id);
          assert.equal(new URL(q.source.pastUrl).protocol,'https:');
          assert.equal(new URL(q.source.permissionUrl).protocol,'https:');
        }
      }
      for (const ch of splitAnswer(q.input)) assert.ok(makeCandidates(ch,random).includes(ch),q.id);
      if (q.inputPattern) assert.equal(answerSlots(q,splitAnswer(q.input).length).map(s=>s.text).join(''),q.answer,q.id);
    }
    for (const n of [10,30,'all'] as const) {
      let state = start(bank,n,random);
      const len = n==='all'? bank.length:n;
      assert.equal(state.queue.length,len);
      assert.equal(new Set(state.queue.map(q=>q.id)).size,len);
      assert.ok(state.queue.every(q=>bank.includes(q)));
      for (let i=0;i<len;i++) {
        if (i===1) {
          assert.equal(state.phase,'thinking');
          const selected = reveal(state,state.token,random);
          assert.equal(selected.phase,'question');
          const wrong = selected.candidates.find(c=>c!==splitAnswer(selected.question.input)[0])!;
          state = next(choose(selected,wrong,selected.token,random));
        } else state=next(finish(state,i===2?'timedOut':i===3?'skipped':'correct'));
      }
      assert.equal(state.phase,'summary');
      assert.deepEqual(summarize(state),{correct:len-3,total:len,retryable:3,penalty:2,score:len-5,verdict:len-5>=len*0.6?'pass':'fail',pointsToSpecial:len-5>=len*0.6?Math.max(0,Math.ceil(len*0.9)-(len-5)):null});
      const retries=state.queue.slice(1,4);
      state=retry(state);
      assert.deepEqual(state.queue,retries);
      assert.deepEqual(state.attempts,[]);
    }
    let all=start(bank,'all',random);
    for (let i=0;i<bank.length;i++) {
      all=finish(all,'correct');
      assert.equal(all.phase,'result');
      assert.equal(all.outcome,'correct');
      all=next(all);
    }
    assert.equal(summarize(all).correct,bank.length);
  }
});
