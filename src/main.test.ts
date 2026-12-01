import { expect, test } from '@playwright/test';
import type { QuizActions } from './main.js';
import type { Question, QuizState } from './types.js';

test('screen module starts, forwards old tokens, and preserves the current rendering', async ({ page }) => {
  await page.route('**/screen-fixture', (route) => route.fulfill({
    contentType: 'text/html',
    body: '<!doctype html><main id="fixture"></main><p role="status" id="fixture-status"></p>',
  }));
  await page.goto('/screen-fixture');
  const result = await page.evaluate(async () => {
    const modulePath = '/dist/src/main.js';
    const { mount } = await import(modulePath) as typeof import('./main.js');
    const q: Question = {
      id: 'fixture', prompt: 'テスト用問題', answer: 'あい', reading: 'あい', input: 'あい',
      hint: null, explanation: '確認用', source: { year: '年度', exam: 'テスト用試験', section: '科目', number: 1, url: 'https://example.com/', adapted: false },
    };
    const other: Question = { ...q, id: 'first-in-bank', prompt: '登録順で先頭の問題' };
    const bank = [other, q, ...Array.from({ length: 28 }, (_, i) => ({ ...q, id: String(i) }))];
    const core = { queue: [q, other], index: 0, attempts: [] };
    const old = Symbol();
    const fresh = Symbol();
    const first: QuizState = { ...core, phase: 'question', question: q, position: 0, token: old, candidates: ['あ', 'か', 'さ', 'た'] };
    const second: QuizState = { ...core, phase: 'question', question: q, position: 1, token: fresh, candidates: ['い', 'き', 'し', 'ち'] };
    const done: QuizState = { ...core, phase: 'result', question: q, outcome: 'correct' };
    let startedWithBank = false;
    const seen: Array<{ char: string; token: symbol }> = [];
    const quiz: QuizActions = {
      start(input, length) { startedWithBank = input === bank && length === 10; return first; },
      choose(state, char, token) {
        seen.push({ char, token });
        if (state === first && token === old) return second;
        if (state === second && token === fresh) return done;
        return state;
      },
      next: (s) => s, skip: (s) => s, retry: (s) => s,
      summarize: () => ({ correct: 0, total: 1, retryable: 0 }),
    };
    const root = document.querySelector<HTMLElement>('#fixture')!;
    const status = document.querySelector<HTMLElement>('#fixture-status')!;
    const buttonsFor = [9, 10, 29, 30].map((count) => {
      const host = document.createElement('main');
      document.body.append(host);
      mount(host, status, count === 30 ? bank : bank.slice(0, count), quiz);
      const labels = Array.from(host.querySelectorAll('button'), (button) => button.textContent);
      host.remove();
      return labels;
    });
    mount(root, status, bank, quiz);
    const findButton = (label: string) => Array.from(root.querySelectorAll('button')).find((b) => b.textContent === label)!;
    const intro = root.querySelector('h1')?.textContent;
    findButton('10問で開始').click();
    const prompt = root.querySelector('.prompt')?.textContent;
    const firstFocus = document.activeElement === root.querySelector('h1');
    const oldButton = findButton('あ');
    oldButton.click();
    const newButton = findButton('い');
    const partialFocus = document.activeElement === newButton;
    const partialProgress = status.textContent;
    const partialSlots = root.querySelector('.slots')?.textContent;
    const partialPrompt = root.querySelector('.prompt')?.textContent;
    oldButton.click();
    const buttonUnchanged = findButton('い') === newButton;
    const oldForwarded = seen.length === 2 && seen[1]?.token === old && seen[1]?.char === 'あ';
    newButton.click();
    return {
      intro, buttonsFor, startedWithBank, prompt, firstFocus, partialFocus, partialProgress, partialPrompt, partialSlots, buttonUnchanged,
      oldForwarded, sameStatus: status === document.querySelector('#fixture-status'), finalProgress: status.textContent,
      resultFocus: document.activeElement === root.querySelector('h1'),
    };
  });
  expect(result).toEqual({
    intro: 'テスト用試験',
    buttonsFor: [['全問で開始'], ['10問で開始', '全問で開始'], ['10問で開始', '全問で開始'], ['10問で開始', '30問で開始', '全問で開始']],
    startedWithBank: true, prompt: 'テスト用問題', firstFocus: true,
    partialFocus: true, partialProgress: '全2文字中1文字入力済み', partialPrompt: 'テスト用問題', partialSlots: 'あ＿', buttonUnchanged: true,
    oldForwarded: true, sameStatus: true, finalProgress: '', resultFocus: true,
  });
});
