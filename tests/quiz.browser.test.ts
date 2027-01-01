import { expect, test, type Page } from '@playwright/test';
import { splitAnswer } from '../src/quiz.js';
import type { Question, Source, OssDbSource } from '../src/types.js';

const sourceA = { year: '令和8年度', exam: '基本情報技術者試験', section: '科目A', number: 1, url: 'https://example.test/current.pdf', adapted: true };
const sourceOld = { year: '令和元年度', period: '秋期', exam: '基本情報技術者試験', section: '午前', number: 1, url: 'https://example.test/morning.pdf', adapted: true };
const questions: readonly Question<Source>[] = [
  { id: 'first', prompt: '二文字の入力を確認するテスト問題。狭い画面でも問題文を読んでから回答できるよう、画面をスクロールして候補を選びます。この文章は回答に必要なヒントではなく、スクロールが発生する長さを確保するためのテスト用の説明です。', answer: 'あい', reading: 'あい', input: 'あい', hint: null, explanation: '先頭のテスト問題の解説。', source: sourceA },
  { id: 'paas', prompt: '同じ文字が続く入力を確認するテスト問題。', answer: 'PaaS', reading: 'パース', input: 'PaaS', hint: '半角英字で入力。', explanation: '連続する小文字のテスト問題の解説。', source: { ...sourceA, number: 2 } },
  { id: 'morning', prompt: '旧試験の出典を確認するテスト問題。', answer: 'スタブ', reading: 'すたぶ', input: 'スタブ', hint: null, explanation: '旧試験の表示を確認するテスト問題の解説。', source: sourceOld },
];

const longBank: readonly Question<Source>[] = [
  ...questions,
  ...Array.from({ length: 28 }, (_, i): Question<Source> => ({
    ...questions[0], id: 'extra-' + i, prompt: 'テスト問題：' + i, source: { ...sourceA, number: i + 3 },
  })),
];

async function useLongBank(page: Page): Promise<void> {
  await page.route('**/dist/src/questions.js', (route) => route.fulfill({
    contentType: 'text/javascript; charset=utf-8',
    body: 'export const questions = ' + JSON.stringify(longBank) + ';',
  }));
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    Math.random = () => Number(sessionStorage.getItem('quiz-test-random') ?? 0.99);
  });
  await page.route('**/dist/src/questions.js', (route) => route.fulfill({
    contentType: 'text/javascript; charset=utf-8',
    body: 'export const questions = ' + JSON.stringify(questions) + ';',
  }));
});

const reveal = (page: Page) => page.getByRole('button', { name: 'わかった', exact: true });
const skip = (page: Page) => page.getByRole('button', { name: 'わからない', exact: true });
const countdown = (page: Page) => page.locator('.countdown');
const heading = (page: Page) => page.getByRole('heading', { level: 1 });
const candidate = (page: Page, char: string) => page.getByRole('group', { name: '文字候補' }).getByRole('button', { name: char, exact: true });
const choices = (page: Page) => page.getByRole('group', { name: '文字候補' }).getByRole('button');

async function setRandom(page: Page, value: number) {
  await page.evaluate((value) => sessionStorage.setItem('quiz-test-random', String(value)), value);
}
async function start(page: Page, random = 0.99, paused = false) {
  await page.goto('/');
  await setRandom(page, random);
  const button = page.getByRole('button', { name: '全問で開始' });
  if (paused) await clickAtClock(button);
  else await button.click();
}
async function next(page: Page) {
  await page.getByRole('button', { name: '次へ' }).click();
}
async function finish(page: Page, q: Question, outcome: 'correct' | 'wrong' | 'skip') {
  if (outcome === 'skip') { await skip(page).click(); return; }
  await reveal(page).click();
  if (outcome === 'wrong') {
    const wrong = (await choices(page).allTextContents()).find((ch) => ch !== splitAnswer(q.input)[0]);
    expect(wrong).toBeDefined();
    await candidate(page, wrong!).click();
  } else {
    for (const ch of splitAnswer(q.input)) await candidate(page, ch).click();
  }
}
async function multiQuestion(page: Page): Promise<Question> {
  const i = questions.findIndex((q) => splitAnswer(q.input).length >= 2);
  expect(i).toBeGreaterThanOrEqual(0);
  for (const q of questions.slice(0, i)) {
    await finish(page, q, 'skip');
    await next(page);
  }
  return questions[i];
}

async function pauseClock(page: Page) {
  const startTime = new Date('2026-01-01T00:00:00Z');
  await page.clock.install({ time: startTime });
  await page.clock.pauseAt(new Date(startTime.getTime() + 60_000));
}

const clickAtClock = (button: ReturnType<typeof reveal>) => button.evaluate((el) => (el as HTMLButtonElement).click());

test('thinking is unlimited and each revealed letter has its own five seconds', async ({ page }) => {
  await pauseClock(page);
  await start(page, 0.99, true);
  const q = questions[0];
  await expect(page.locator('.prompt')).toHaveText(q.prompt);
  await expect(reveal(page)).toBeVisible();
  await expect(skip(page)).toBeVisible();
  await expect(choices(page)).toHaveCount(0);
  await expect(countdown(page)).toHaveCount(0);
  await expect(page.getByText('正答：', { exact: false })).toHaveCount(0);
  await expect(page.getByText(q.explanation, { exact: true })).toHaveCount(0);
  await expect(page.getByRole('link', { name: '元資料' })).toHaveCount(0);
  await expect(page.getByRole('textbox')).toHaveCount(0);
  await page.clock.runFor(60_000);
  await expect(page.locator('.prompt')).toHaveText(q.prompt);
  await expect(choices(page)).toHaveCount(0);

  await clickAtClock(reveal(page));
  await expect(choices(page)).toHaveCount(4);
  await expect(skip(page)).toHaveCount(0);
  expect(new Set(await choices(page).allTextContents()).size).toBe(4);
  await expect(countdown(page)).toHaveText('残り5秒');
  await page.clock.runFor(4900);
  await expect(countdown(page)).toHaveText('残り1秒');
  const letters = splitAnswer(q.input);
  await clickAtClock(candidate(page, letters[0]));
  await expect(skip(page)).toHaveCount(0);
  await expect(countdown(page)).toHaveText('残り5秒');
  await page.clock.runFor(4900);
  await clickAtClock(candidate(page, letters[1]));
  await expect(heading(page)).toHaveText('正解');
});

test('a five-second timeout on either letter stays wrong and is included in retry', async ({ page }) => {
  await pauseClock(page);
  await start(page, 0.99, true);
  await clickAtClock(reveal(page));
  await page.clock.runFor(4999);
  await expect(choices(page)).toHaveCount(4);
  await page.clock.runFor(1);
  await expect(heading(page)).toHaveText('不正解');
  await expect(page.getByText('時間切れ', { exact: true })).toBeVisible();
  await expect(choices(page)).toHaveCount(0);
  await page.clock.runFor(10_000);
  await expect(heading(page)).toHaveText('不正解');
  await clickAtClock(page.getByRole('button', { name: '次へ' }));

  await expect(page.locator('.prompt')).toHaveText(questions[1].prompt);
  await page.clock.runFor(10_000);
  await expect(reveal(page)).toBeVisible();
  await expect(choices(page)).toHaveCount(0);
  await clickAtClock(reveal(page));
  await page.clock.runFor(4500);
  await clickAtClock(candidate(page, splitAnswer(questions[1].input)[0]));
  await page.clock.runFor(4999);
  await expect(choices(page)).toHaveCount(4);
  await page.clock.runFor(1);
  await expect(heading(page)).toHaveText('不正解');
  await expect(page.getByText('時間切れ', { exact: true })).toBeVisible();
  await clickAtClock(page.getByRole('button', { name: '次へ' }));

  await clickAtClock(skip(page));
  await clickAtClock(page.getByRole('button', { name: '次へ' }));
  await expect(page.getByText('正解 0 / 3 問')).toBeVisible();
  await clickAtClock(page.getByRole('button', { name: '再練習' }));
  for (const q of questions.slice(0, 2)) {
    await page.clock.runFor(10_000);
    await expect(page.locator('.prompt')).toHaveText(q.prompt);
    await expect(choices(page)).toHaveCount(0);
    await expect(countdown(page)).toHaveCount(0);
    await clickAtClock(skip(page));
    await clickAtClock(page.getByRole('button', { name: '次へ' }));
  }
});

test('PaaS advances even when the two lowercase draws produce the same choices', async ({ page }) => {
  await start(page, 0);
  const paas = questions.find((q) => q.input === 'PaaS')!;
  for (let i = 0; i < questions.length && (await page.locator('.prompt').textContent()) !== paas.prompt; i++) {
    await page.getByRole('button', { name: 'わからない' }).click();
    await next(page);
  }
  await expect(page.locator('.prompt')).toHaveText(paas.prompt);
  const slots = page.locator('.slots span');
  const status = page.getByRole('status');
  async function expectProgress(text: string) {
    await expect(slots).toHaveText([...text, ...Array<string>(4 - text.length).fill('＿')]);
    await expect(status).toHaveText('全4文字中' + text.length + '文字入力済み');
  }
  async function lowercaseChoices() {
    const shown = await choices(page).allTextContents();
    expect(shown).toHaveLength(4);
    expect(new Set(shown).size).toBe(4);
    expect(shown).toContain('a');
    for (const ch of shown) expect(ch).toMatch(/^[a-z]$/);
    return shown.sort();
  }
  await reveal(page).click();
  await candidate(page, 'P').click();
  await expectProgress('P');
  const second = await lowercaseChoices();
  await candidate(page, 'a').click();
  await expectProgress('Pa');
  expect(await lowercaseChoices()).toEqual(second);
  await candidate(page, 'a').click();
  await expectProgress('Paa');
  await candidate(page, 'S').click();
  await expect(heading(page)).toHaveText('正解');
});

test('all three outcomes keep their result and show the registered answer and source', async ({ page }) => {
  await page.clock.install();
  await start(page);
  for (const [i, q] of questions.entries()) {
    const how = (['correct', 'wrong', 'skip'] as const)[i % 3];
    const label = { correct: '正解', wrong: '不正解', skip: 'わからない' }[how];
    await finish(page, q, how);
    await expect(heading(page)).toHaveText(label);
    await expect(page.getByText('正答：' + q.answer + '（' + q.reading + '）', { exact: true })).toBeVisible();
    await expect(page.getByText(q.explanation, { exact: true })).toBeVisible();
    const period = q.source.section === '午前' ? '秋期 ' : '';
    const source = page.getByText('出典：' + q.source.year + ' ' + period + q.source.exam + ' ' + q.source.section + ' 問' + q.source.number, { exact: false });
    await expect(source).toBeVisible();
    await expect(source.getByRole('link', { name: '元資料' })).toHaveAttribute('href', q.source.url);
    if (q.source.adapted) await expect(source).toContainText('加工');
    await expect(choices(page)).toHaveCount(0);
    await expect(page.getByText('時間切れ', { exact: true })).toHaveCount(0);
    await page.clock.runFor(60_000);
    await expect(heading(page)).toHaveText(label);
    await next(page);
  }
  await expect(heading(page)).toHaveText('集計');
  await page.getByRole('button', { name: '再練習' }).click();
  await skip(page).click();
  await expect(heading(page)).toHaveText('わからない');
  await page.clock.runFor(10_000);
  await expect(heading(page)).toHaveText('わからない');
});

test('summary, ordered retry, fresh shuffle, no retry after full success, and reload', async ({ page }) => {
  await start(page, 0);
  const initial = [questions[1], questions[2], questions[0]];
  const seen: string[] = [];
  for (const [i, q] of initial.entries()) {
    await expect(page.locator('.prompt')).toHaveText(q.prompt);
    seen.push((await page.locator('.prompt').textContent())!);
    await finish(page, q, i === 0 ? 'correct' : i === 1 ? 'wrong' : 'skip');
    await next(page);
  }
  expect(new Set(seen)).toEqual(new Set(questions.map((q) => q.prompt)));
  await expect(page.getByText('正解 1 / ' + questions.length + ' 問')).toBeVisible();
  await page.getByRole('button', { name: '再練習' }).click();
  for (const q of initial.slice(1)) {
    await expect(page.locator('.prompt')).toHaveText(q.prompt);
    await finish(page, q, 'skip');
    await next(page);
  }
  await expect(page.getByText('正解 0 / ' + (questions.length - 1) + ' 問')).toBeVisible();
  await setRandom(page, 0.99);
  await page.getByRole('button', { name: '新しく始める' }).click();
  await page.getByRole('button', { name: '全問で開始' }).click();
  for (const q of questions) {
    await expect(page.locator('.prompt')).toHaveText(q.prompt);
    await finish(page, q, 'correct');
    await next(page);
  }
  await expect(page.getByText('正解 ' + questions.length + ' / ' + questions.length + ' 問')).toBeVisible();
  await expect(page.getByRole('button', { name: '再練習' })).toHaveCount(0);
  await page.getByRole('button', { name: '新しく始める' }).click();
  await page.getByRole('button', { name: '全問で開始' }).click();
  await reveal(page).click();
  await candidate(page, splitAnswer(questions[0].input)[0]).click();
  await page.reload();
  await expect(page.getByRole('button', { name: '全問で開始' })).toBeVisible();
  await page.getByRole('button', { name: '全問で開始' }).click();
  await expect(choices(page)).toHaveCount(0);
  await expect(page.getByRole('status')).toBeEmpty();
  await reveal(page).click();
  await expect(page.getByRole('status')).toHaveText('全2文字中0文字入力済み');
});

test('10-question practice ends and retries the same subset before a new length is selected', async ({ page }) => {
  await useLongBank(page);
  await page.goto('/');
  await setRandom(page, 0);
  await page.getByRole('button', { name: '10問で開始', exact: true }).click();
  const expected = longBank.slice(1, 11);
  for (let round = 0; round < 2; round++) {
    for (const [i, q] of expected.entries()) {
      await expect(heading(page)).toHaveText('問題 ' + (i + 1) + ' / 10');
      await expect(page.locator('.prompt')).toHaveText(q.prompt);
      await finish(page, q, 'skip');
      await next(page);
    }
    await expect(page.getByText('正解 0 / 10 問')).toBeVisible();
    if (round === 0) await page.getByRole('button', { name: '再練習', exact: true }).click();
  }
  await page.getByRole('button', { name: '新しく始める', exact: true }).click();
  await page.getByRole('button', { name: '30問で開始', exact: true }).click();
  await expect(heading(page)).toHaveText('問題 1 / 30');
  await page.reload();
  await page.getByRole('button', { name: '全問で開始', exact: true }).click();
  await expect(heading(page)).toHaveText('問題 1 / 31');
});

test('keyboard updates focus and preserves the live progress region', async ({ page }) => {
  await page.goto('/');
  for (let i = 0; i < 4; i++) await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: '全問で開始' })).toBeFocused();
  await page.keyboard.press('Enter');
  await multiQuestion(page);
  await expect(heading(page)).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(reveal(page)).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(choices(page).first()).toBeFocused();
  const status = page.getByRole('status');
  await status.evaluate((el) => el.setAttribute('data-original', 'true'));
  const q = questions.find((x) => splitAnswer(x.input).length >= 2)!;
  const target = candidate(page, splitAnswer(q.input)[0]);
  for (let i = 0; i < 4 && !(await target.evaluate((el) => el === document.activeElement)); i++) await page.keyboard.press('Tab');
  await expect(target).toBeFocused();
  await page.keyboard.press('Space');
  await expect(choices(page).first()).toBeFocused();
  await expect(status).toHaveAttribute('data-original', 'true');
  await expect(status).toHaveText('全' + splitAnswer(q.input).length + '文字中1文字入力済み');
  await expect(skip(page)).toHaveCount(0);
  for (const letter of splitAnswer(q.input).slice(1)) {
    const key = candidate(page, letter);
    for (let i = 0; i < 4 && !(await key.evaluate(el => el === document.activeElement)); i++) await page.keyboard.press('Tab');
    await expect(key).toBeFocused();
    await page.keyboard.press('Enter');
  }
  await expect(heading(page)).toHaveText('正解');
  await expect(heading(page)).toBeFocused();
  await expect(status).toBeEmpty();
});

test.describe('narrow touch viewport', () => {
  test.use({ viewport: { width: 320, height: 640 }, hasTouch: true, isMobile: true });

  async function expectTouchLayout(page: Page) {
    const layout = await page.locator('main button:not(.sound-toggle), .slots span').evaluateAll((elements) => ({
      viewport: document.documentElement.clientWidth,
      available: document.querySelector('main')!.getBoundingClientRect().width
        - 2 * parseFloat(getComputedStyle(document.querySelector('main')!).paddingInlineStart),
      scrollWidth: document.documentElement.scrollWidth,
      elements: elements.map((element) => {
        const { left, right, top, bottom, width, height } = element.getBoundingClientRect();
        return { left, right, top, bottom, width, height, button: element.matches('button'), candidate: Boolean(element.closest('[role=group]')), label: element.textContent };
      }),
    }));
    expect(layout.viewport).toBe(320);
    expect(layout.scrollWidth).toBe(layout.viewport);

    const buttons = layout.elements.filter((element) => element.button);
    expect(buttons.length).toBeGreaterThan(0);
    const actions = buttons.filter((button) => !button.candidate);
    for (const action of actions) {
      expect(action.width).toBeCloseTo(layout.available, 1);
      expect(action.height).toBe(80);
    }
    if (actions.length === 2) expect(actions[1].top - actions[0].bottom).toBeGreaterThanOrEqual(8);
    if (await choices(page).count()) await expectCandidateRow(page);
    for (const element of layout.elements) {
      expect(element.left, element.label ?? '').toBeGreaterThanOrEqual(0);
      expect(element.right, element.label ?? '').toBeLessThanOrEqual(layout.viewport);
    }
    for (const [i, button] of buttons.entries()) {
      expect(button.width, button.label ?? '').toBeGreaterThanOrEqual(48);
      expect(button.height, button.label ?? '').toBeGreaterThanOrEqual(48);
      for (const other of buttons.slice(i + 1)) {
        const horizontalGap = Math.max(other.left - button.right, button.left - other.right);
        const verticalGap = Math.max(other.top - button.bottom, button.top - other.bottom);
        expect(Math.max(horizontalGap, verticalGap), button.label + ' / ' + other.label).toBeGreaterThanOrEqual(8);
      }
    }
  }

  async function expectCandidateRow(page: Page) {
    const layout = await choices(page).evaluateAll((buttons) => ({
      available: buttons[0]?.parentElement?.getBoundingClientRect().width ?? 0,
      rects: buttons.map((button) => button.getBoundingClientRect().toJSON() as DOMRect),
    }));
    expect(layout.rects).toHaveLength(4);
    const size = Math.min(88, Math.max(48, (layout.available - 24) / 4));
    for (const [i, box] of layout.rects.entries()) {
      expect(box.width).toBeCloseTo(size, 1);
      expect(box.height).toBeCloseTo(size, 1);
      expect(box.top).toBeCloseTo(layout.rects[0].top, 1);
      if (i > 0) expect(box.left - layout.rects[i - 1].right).toBeCloseTo(8, 1);
    }
    return layout.rects[0].width;
  }

  test('all quiz screens fit and a tap advances one character', async ({ page }) => {
    await useLongBank(page);
    await page.goto('.');
    for (const label of ['10問で開始', '30問で開始', '全問で開始']) {
      await expect(page.getByRole('button', { name: label, exact: true })).toBeVisible();
    }
    await expectTouchLayout(page);
    await page.getByRole('button', { name: '10問で開始', exact: true }).tap();

    for (const [i, question] of longBank.slice(0, 10).entries()) {
      const answer = splitAnswer(question.input);
      await expect(page.locator('.prompt')).toHaveText(question.prompt);
      await expectTouchLayout(page);
      if (i === 0) {
        expect(answer.length).toBeGreaterThan(1);
        await reveal(page).tap();
        await expect(countdown(page)).toHaveText('残り5秒');
        await expectTouchLayout(page);
        const hitTargets = await choices(page).evaluateAll(buttons => buttons.map(button => {
          const { x, y, width, height } = button.getBoundingClientRect();
          return document.elementFromPoint(x + width / 2, y + height / 2) === button;
        }));
        expect(hitTargets).toEqual([true, true, true, true]);
        await candidate(page, answer[0]).tap();
        await expect(page.getByRole('status')).toHaveText('全' + answer.length + '文字中1文字入力済み');
        await expectTouchLayout(page);
        await expect(skip(page)).toHaveCount(0);
        for (const letter of answer.slice(1)) await candidate(page, letter).tap();
      } else {
        await skip(page).tap();
      }
      await expect(heading(page)).toHaveText(i === 0 ? '正解' : 'わからない');
      await expectTouchLayout(page);
      await page.getByRole('button', { name: '次へ', exact: true }).tap();
    }

    await expect(heading(page)).toHaveText('集計');
    await expect(page.getByRole('button', { name: '再練習', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: '新しく始める', exact: true })).toBeVisible();
    await expectTouchLayout(page);
  });

  test('skip has its mobile width cap while thinking, not during character choice', async ({ page }) => {
    await start(page);
    await page.setViewportSize({ width: 600, height: 640 });
    expect((await skip(page).boundingBox())!.width).toBe(360);
    await page.setViewportSize({ width: 601, height: 640 });
    expect((await skip(page).boundingBox())!.height).toBe(48);
    await reveal(page).click();
    await expect(skip(page)).toHaveCount(0);
  });

  test('candidate row grows, caps and returns to desktop size without losing an answer', async ({ page }) => {
    await pauseClock(page);
    await start(page, 0.99, true);
    const q = await multiQuestion(page);
    await clickAtClock(reveal(page));
    await clickAtClock(candidate(page, splitAnswer(q.input)[0]));
    await page.clock.runFor(1100);
    await expect(countdown(page)).toHaveText('残り4秒');
    const order = await choices(page).allTextContents();
    const progress = '全' + splitAnswer(q.input).length + '文字中1文字入力済み';
    const initial = await expectCandidateRow(page);
    await expect(skip(page)).toHaveCount(0);
    for (const width of [390, 600, 601, 320]) {
      await page.setViewportSize({ width, height: 640 });
      await expect(choices(page)).toHaveText(order);
      await expect(countdown(page)).toHaveText('残り4秒');
      await expect(page.getByRole('status')).toHaveText(progress);
      if (width === 601) {
        const desktop = await choices(page).evaluateAll((buttons) => buttons.map((button) => {
          const { width, height } = button.getBoundingClientRect();
          return [width, height];
        }));
        expect(desktop).toEqual(Array.from({ length: 4 }, () => [48, 48]));
      } else {
        const size = await expectCandidateRow(page);
        if (width === 390) expect(size).toBeGreaterThan(initial);
        if (width === 600) {
          expect(size).toBe(88);
        }
        if (width === 320) expect(size).toBe(initial);
      }
    }
  });

  test('short screens scroll to the unchanged candidate row', async ({ page }) => {
    await start(page);
    const q = await multiQuestion(page);
    await reveal(page).tap();
    const size = await expectCandidateRow(page);
    await page.setViewportSize({ width: 320, height: 200 });
    expect(await expectCandidateRow(page)).toBe(size);
    const correct = candidate(page, splitAnswer(q.input)[0]);
    await page.evaluate(() => window.scrollTo(0, 0));
    const box = (await correct.boundingBox())!;
    expect(box.y + box.height).toBeGreaterThan(200);
    await correct.tap();
    expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
    await expect(page.getByRole('status')).toHaveText('全' + splitAnswer(q.input).length + '文字中1文字入力済み');
  });

  test('summary buttons expand in height to fit enlarged labels', async ({ page }) => {
    await start(page);
    for (const q of questions) {
      await finish(page, q, 'skip');
      await next(page);
    }
    await expect(heading(page)).toHaveText('集計');
    const restart = page.getByRole('button', { name: '新しく始める', exact: true });
    await page.evaluate(() => { document.documentElement.style.fontSize = '64px'; });
    const label = await restart.evaluate((button) => {
      const box = button.getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(button);
      const lines = Array.from(range.getClientRects(), ({ left, right, top, bottom }) => ({ left, right, top, bottom }));
      return { box: box.toJSON() as DOMRect, lines, viewport: document.documentElement.clientWidth, scrollWidth: document.documentElement.scrollWidth };
    });
    expect(label.box.height).toBeGreaterThan(80);
    expect(label.lines.length).toBeGreaterThan(1);
    expect(label.scrollWidth).toBe(label.viewport);
    for (const line of label.lines) {
      expect(line.left).toBeGreaterThanOrEqual(label.box.left);
      expect(line.right).toBeLessThanOrEqual(label.box.right);
      expect(line.top).toBeGreaterThanOrEqual(label.box.top);
      expect(line.bottom).toBeLessThanOrEqual(label.box.bottom);
    }
  });
});

test('a completion course question shows the execution month and official booklet', async ({ page }) => {
  const booklet = 'https://www.ipa.go.jp/shiken/about/gmcbt800000077l9-att/tokurei_Mondai_20260726_FE.pdf';
  const source = { year: '令和8年度', period: '2026年7月', exam: '基本情報技術者試験', section: '修了試験', number: 1, url: booklet, adapted: true };
  await page.route('**/dist/src/questions.js', (route) => route.fulfill({
    contentType: 'text/javascript; charset=utf-8',
    body: 'export const questions = ' + JSON.stringify([{ ...questions[0], source }]) + ';',
  }));
  await start(page);
  await page.getByRole('button', { name: 'わからない' }).click();
  await expect(page.getByText('出典：令和8年度 2026年7月 基本情報技術者試験 修了試験 問1', { exact: false })).toBeVisible();
  await expect(page.getByRole('link', { name: '元資料' })).toHaveAttribute('href', booklet);
});

for (const end of ['mute', 'summary'] as const) {
  test(`pending audio cannot stall the timer or start after ${end}`, async ({ page }) => {
    await page.addInitScript(() => {
      const audio = { created: 0, tones: 0, complete: () => {} };
      Object.assign(window, { quizAudioFixture: audio });
      class Context {
        state = 'suspended';
        currentTime = 0;
        destination = {};
        constructor() { audio.created++; }
        createGain() { return { connect() {}, gain: { cancelScheduledValues() {}, setValueAtTime() {} } }; }
        createOscillator() { audio.tones++; throw new Error('Audio must remain silent'); }
        resume() { return new Promise<void>(resolve => {
          audio.complete = () => { this.state = 'running'; resolve(); };
        }); }
      }
      Object.defineProperty(window, 'AudioContext', { value: Context });
    });
    await page.clock.install();
    await page.goto('/');
    expect(await page.evaluate(() => (window as unknown as { quizAudioFixture: { created: number } }).quizAudioFixture.created)).toBe(0);
    await page.getByRole('button', { name: '全問で開始' }).click();
    await reveal(page).click();
    await expect(choices(page)).toHaveCount(4);
    await expect(countdown(page)).toHaveText('残り5秒');
    await page.clock.runFor(5000);
    await expect(heading(page)).toHaveText('不正解');
    await expect(page.getByText('時間切れ')).toBeVisible();
    if (end === 'mute') {
      const sound = page.getByRole('button', { name: '音', exact: true });
      await sound.focus();
      await page.keyboard.press('Space');
      await expect(sound).toHaveAttribute('aria-pressed', 'false');
    } else {
      await next(page);
      for (let i = 1; i < questions.length; i++) { await skip(page).click(); await next(page); }
      await expect(heading(page)).toHaveText('集計');
    }
    expect(await page.evaluate(() => {
      const audio = (window as unknown as { quizAudioFixture: { created: number; tones: number; complete: () => void } }).quizAudioFixture;
      audio.complete();
      return Promise.resolve().then(() => ({ created: audio.created, tones: audio.tones }));
    })).toEqual({ created: 1, tones: 0 });
  });
}

test('delayed or failed music does not stall the quiz, and toggling on retries the real file', async ({ page }) => {
  await page.addInitScript(() => {
    const mix = { loops: 0, cues: 0 };
    Object.assign(window, { quizBgmFixture: mix });
    const BrowserAudio = window.AudioContext;
    class Observed extends BrowserAudio {
      override createBufferSource() {
        const source = super.createBufferSource();
        const start = source.start.bind(source);
        source.start = (...args: Parameters<typeof start>) => { if (source.loop) mix.loops++; start(...args); };
        return source;
      }
      override createOscillator() {
        mix.cues++;
        return super.createOscillator();
      }
    }
    Object.defineProperty(window, 'AudioContext', { value: Observed });
  });
  let attempts = 0;
  let unblock!: () => void;
  const held = new Promise<void>(resolve => { unblock = resolve; });
  await page.route('**/practice-bgm.mp3', async route => {
    if (++attempts === 1) { await held; await route.abort(); }
    else await route.continue();
  });
  const observe = () => page.evaluate(() =>
    (window as unknown as { quizBgmFixture: { loops: number; cues: number } }).quizBgmFixture);
  await page.clock.install();
  await page.goto('/');
  expect(attempts).toBe(0);
  await page.getByRole('button', { name: '全問で開始' }).click();
  await expect.poll(() => attempts).toBe(1);
  await reveal(page).click();
  await expect(choices(page)).toHaveCount(4);
  await expect(countdown(page)).toHaveText('残り5秒');
  await page.clock.runFor(5000);
  await expect(heading(page)).toHaveText('不正解');
  await expect.poll(async () => (await observe()).cues).toBeGreaterThanOrEqual(2);
  expect((await observe()).loops).toBe(0);
  const failed = page.waitForEvent('requestfailed', r => r.url().endsWith('/practice-bgm.mp3'));
  unblock();
  await failed;
  const sound = page.getByRole('button', { name: '音', exact: true });
  await sound.click();
  await sound.click();
  await expect.poll(() => attempts).toBe(2);
  await expect.poll(async () => (await observe()).loops).toBe(1);
});

const portrait = (page: Page) => page.locator('.quiz-companion');
const scene = (page: Page) => page.locator('.quiz-scene');
const verdict = (page: Page) => page.locator('.quiz-verdict');
const fireworks = (page: Page) => page.locator('.quiz-fireworks');

async function celebrationBank(page: Page, size: number): Promise<void> {
  const bank = Array.from({ length: size }, (_, i) => ({
    ...questions[0], id: String(i), prompt: '得点確認問題 ' + i, input: 'A', answer: 'A',
  }));
  await page.route('**/dist/src/questions.js', route => route.fulfill({
    contentType: 'text/javascript', body: 'export const questions = ' + JSON.stringify(bank) + ';',
  }));
}

async function solveForScore(page: Page, correct: number, total: number, checkPose = false): Promise<void> {
  for (let i = 0; i < total; i++) {
    if (checkPose) await expect(portrait(page)).toHaveAttribute('data-pose', 'cheer');
    if (i < correct) {
      await reveal(page).click();
      if (checkPose) await expect(portrait(page)).toHaveAttribute('data-pose', 'cheer');
      await candidate(page, 'A').click();
    } else {
      await skip(page).click();
    }
    if (checkPose) {
      await expect(portrait(page)).toHaveCount(1);
      await expect(portrait(page)).toHaveAttribute('data-pose', i < correct ? 'correct' : 'cheer');
    }
    await next(page);
  }
  await expect(heading(page)).toHaveText('集計');
  await expect(page.getByText('正解 ' + correct + ' / ' + total + ' 問', { exact: true })).toBeVisible();
}

test('penalties decide pass and fireworks; a retry is scored independently without a verdict', async ({ page }) => {
  await celebrationBank(page, 10);
  await pauseClock(page);
  await page.goto('/');
  const run = async (correct: number, wrong: number, timedOut: number, total: number) => {
    for (let i = 0; i < total; i++) {
      if (i < correct + wrong + timedOut) {
        await clickAtClock(reveal(page));
        if (i < correct) await clickAtClock(candidate(page, 'A'));
        else if (i < correct + wrong) {
          const wrongChar = (await choices(page).allTextContents()).find(ch => ch !== 'A')!;
          await clickAtClock(candidate(page, wrongChar));
        } else {
          await page.clock.runFor(5000);
          await expect(page.getByText('時間切れ', { exact: true })).toBeVisible();
        }
      } else await clickAtClock(skip(page));
      await clickAtClock(page.getByRole('button', { name: '次へ', exact: true }));
    }
    await expect(heading(page)).toHaveText('集計');
    await expect(page.getByText(`正解 ${correct} / ${total} 問`, { exact: true })).toBeVisible();
    await expect(page.getByText(`ペナルティ ${wrong + timedOut} 点`, { exact: true })).toBeVisible();
    await expect(page.getByText(`得点 ${correct - wrong - timedOut} 点`, { exact: true })).toBeVisible();
  };
  const begin = () => clickAtClock(page.getByRole('button', { name: '10問で開始', exact: true }));
  await begin();
  await run(7, 1, 0, 10);
  await expect(verdict(page)).toHaveText('合格');
  await expect(fireworks(page)).toHaveCount(1);
  await clickAtClock(page.getByRole('button', { name: '新しく始める', exact: true }));
  await begin();
  await run(6, 1, 1, 10);
  await expect(verdict(page)).toHaveText('不合格');
  await expect(fireworks(page)).toHaveCount(0);
  await clickAtClock(page.getByRole('button', { name: '再練習', exact: true }));
  await run(1, 0, 1, 4);
  await expect(verdict(page)).toHaveCount(0);
  await expect(fireworks(page)).toHaveCount(0);
});

for (const [correct, label, pose] of [[6, '合格', 'happy'], [5, '不合格', 'sad']] as const) {
  test(`a ${correct}/10 summary shows ${label} with an expressive portrait`, async ({ page }) => {
    await celebrationBank(page, 10);
    await page.goto('/');
    await expect(portrait(page)).toHaveCount(1);
    await expect(portrait(page)).toHaveAttribute('data-pose', 'neutral');
    await expect(portrait(page)).toHaveAttribute('aria-hidden', 'true');
    await page.getByRole('button', { name: '10問で開始', exact: true }).click();
    await solveForScore(page, correct, 10, true);
    await expect(verdict(page)).toHaveText(label);
    await expect(portrait(page)).toHaveCount(1);
    await expect(portrait(page)).toHaveAttribute('data-pose', pose);
    await expect(fireworks(page)).toHaveCount(correct === 6 ? 1 : 0);
    if (correct === 5) {
      await page.getByRole('button', { name: '再練習', exact: true }).click();
      await solveForScore(page, 5, 5, true);
      await expect(portrait(page)).toHaveAttribute('data-pose', 'neutral');
      await expect(verdict(page)).toHaveCount(0);
      await expect(fireworks(page)).toHaveCount(0);
    }
  });
}

for (const width of [320, 390, 1024]) {
  test(`full-body portraits fit at ${width}px and load for each pose`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await celebrationBank(page, 1);
    const see = async (pose: string) => {
      const img = portrait(page);
      await expect(img).toHaveCount(1);
      await expect(img).toHaveAttribute('data-pose', pose);
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
      const box = (await img.boundingBox())!;
      const backdrop = scene(page);
      await expect(backdrop).toHaveCount(1);
      await expect(backdrop).toHaveCSS('background-image', /companion-room\.webp/);
      const frame = (await backdrop.boundingBox())!;
      expect(frame.width).toBeLessThanOrEqual(420);
      expect(Math.abs(frame.height - frame.width * 0.75)).toBeLessThan(0.1);
      expect(Math.abs(box.x + box.width / 2 - frame.x - frame.width * 0.34)).toBeLessThan(0.1);
      expect(Math.abs(box.y + box.height - frame.y - frame.height * 0.98)).toBeLessThan(0.1);
      expect(box.y).toBeGreaterThanOrEqual(frame.y);
      expect(box.width).toBeGreaterThan(0);
      expect(box.width).toBeLessThanOrEqual(160);
      expect(box.height).toBeCloseTo(box.width * 1.5, 1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    };
    const roomResponse = page.waitForResponse(resp => resp.url().endsWith('/companion-room.webp'));
    await page.goto('/');
    expect((await roomResponse).ok()).toBe(true);
    await see('neutral');
    await page.getByRole('button', { name: '全問で開始', exact: true }).click();
    await see('cheer');
    await reveal(page).click();
    const row = (await page.getByRole('group', { name: '文字候補' }).boundingBox())!;
    const frame = (await scene(page).boundingBox())!;
    expect(frame.y).toBeGreaterThanOrEqual(row.y + row.height);
    for (const locator of [page.locator('.prompt'), countdown(page)]) {
      const box = (await locator.boundingBox())!;
      expect(frame.y).toBeGreaterThanOrEqual(box.y + box.height);
    }
    await candidate(page, 'A').click();
    await see('correct');
    await next(page);
    await see('special');
    await page.getByRole('button', { name: '新しく始める', exact: true }).click();
    await page.getByRole('button', { name: '全問で開始', exact: true }).click();
    await skip(page).click();
    await next(page);
    await see('sad');
  });
}

test('delayed scene artwork does not move the controls or delay answering', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await celebrationBank(page, 1);
  await page.clock.install();
  let release!: () => void;
  const pending = new Promise<void>(resolve => { release = resolve; });
  const blocked = new Set<string>();
  await page.route(/companion-(cheer|room)\.webp$/, async route => {
    blocked.add(new URL(route.request().url()).pathname.split('/').at(-1)!);
    await pending;
    await route.continue();
  });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: '全問で開始', exact: true }).click();
  await reveal(page).click();
  await expect(page.locator('.countdown')).toHaveText('残り5秒');
  const controls = page.getByRole('group', { name: '文字候補' });
  const before = await controls.boundingBox();
  const frame = await scene(page).boundingBox();
  const companion = await portrait(page).boundingBox();
  await expect.poll(() => blocked.size).toBe(2);
  await page.clock.runFor(1_000);
  await expect(page.locator('.countdown')).toHaveText('残り4秒');
  release();
  await expect.poll(() => portrait(page).evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  expect(await controls.boundingBox()).toEqual(before);
  expect(await scene(page).boundingBox()).toEqual(frame);
  expect(await portrait(page).boundingBox()).toEqual(companion);
  await candidate(page, 'A').click();
  await expect(heading(page)).toHaveText('正解');
});

test('an unavailable room leaves a plain scene with the portrait and usable controls', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await celebrationBank(page, 1);
  await page.route('**/companion-room.webp', route => route.fulfill({ status: 404, body: '' }));
  const roomResponse = page.waitForResponse(resp => resp.url().endsWith('/companion-room.webp'));
  await page.goto('/');
  expect((await roomResponse).status()).toBe(404);
  await expect(scene(page)).toHaveCSS('background-color', 'rgb(246, 234, 241)');
  await expect.poll(() => portrait(page).evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  await page.getByRole('button', { name: '全問で開始', exact: true }).click();
  await reveal(page).click();
  await candidate(page, 'A').click();
  await expect(heading(page)).toHaveText('正解');
});

test('an empty bank cannot start a round', async ({ page }) => {
  await celebrationBank(page, 0);
  await page.goto('/');
  await expect(heading(page)).toHaveText('基本情報技術者試験');
  await expect(page.getByText('収録問題がありません')).toBeVisible();
  await expect(page.getByRole('button', { name: /問で開始/ })).toHaveCount(0);
  await expect(portrait(page)).toHaveAttribute('data-pose', 'neutral');
  await expect(verdict(page)).toHaveCount(0);
  await expect(fireworks(page)).toHaveCount(0);
});

test('fireworks run once, finish within a second and never disable the controls', async ({ page }) => {
  await page.addInitScript(() => {
    const events: string[] = [];
    for (const type of ['animationstart', 'animationend']) {
      document.addEventListener(type, event => {
        const animation = event as AnimationEvent;
        if (animation.animationName !== 'quiz-burst') return;
        events.push(animation.type + ':' + animation.elapsedTime);
        document.documentElement.setAttribute('data-firework-events', events.join(','));
      });
    }
  });
  await celebrationBank(page, 1);
  await start(page);
  await solveForScore(page, 1, 1);
  await expect(fireworks(page)).toHaveCSS('pointer-events', 'none');
  await expect(fireworks(page)).toHaveCSS('animation-iteration-count', '1');
  await expect(page.locator('html')).toHaveAttribute('data-firework-events', 'animationstart:0,animationend:0.85');
  const audio = page.getByRole('button', { name: '音', exact: true });
  await audio.click();
  await expect(page.locator('html')).toHaveAttribute('data-firework-events', 'animationstart:0,animationend:0.85');
  await page.getByRole('button', { name: '新しく始める', exact: true }).click();
  await page.getByRole('button', { name: '全問で開始', exact: true }).click();
  await reveal(page).click();
  await candidate(page, 'A').click();
  await next(page);
  await page.getByRole('button', { name: '新しく始める', exact: true }).click();
  await expect(heading(page)).toHaveText(sourceA.exam);
  await expect(fireworks(page)).toHaveCount(0);
});

test('reduced motion displays a still celebration', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await celebrationBank(page, 1);
  await start(page);
  await solveForScore(page, 1, 1);
  await expect(verdict(page)).toHaveText('合格');
  await expect(fireworks(page)).toHaveCSS('animation-name', 'none');
  await expect(fireworks(page)).toBeVisible();
  await expect(fireworks(page)).toHaveCSS('opacity', '0.8');
});

for (const width of [320, 390]) {
  test('question portraits follow every practice and retry outcome at ' + width + 'px', async ({ page }) => {
    await page.setViewportSize({ width, height: 780 });
    await celebrationBank(page, 5);
    await pauseClock(page);
    await page.goto('/');
    const check = async (pose: string) => {
      await expect(portrait(page)).toHaveCount(1);
      await expect(portrait(page)).toHaveAttribute('data-pose', pose);
      await expect.poll(() => portrait(page).evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    };
    const run = async (outcomes: readonly ('correct' | 'wrong' | 'timeout' | 'skipped')[]) => {
      for (const outcome of outcomes) {
        await check('cheer');
        if (outcome === 'skipped') await clickAtClock(skip(page));
        else {
          await clickAtClock(reveal(page));
          await check('cheer');
          if (outcome === 'timeout') await page.clock.runFor(5000);
          else {
            const char = outcome === 'correct' ? 'A' : (await choices(page).allTextContents()).find(c => c !== 'A')!;
            await clickAtClock(candidate(page, char));
          }
        }
        await check(outcome === 'skipped' ? 'cheer' : outcome === 'correct' ? 'correct' : 'wrong');
        await expect(fireworks(page)).toHaveCount(0);
        await clickAtClock(page.getByRole('button', { name: '次へ', exact: true }));
      }
    };
    await clickAtClock(page.getByRole('button', { name: '全問で開始', exact: true }));
    await run(['correct', 'wrong', 'timeout', 'skipped', 'skipped']);
    await clickAtClock(page.getByRole('button', { name: '再練習', exact: true }));
    await run(['correct', 'wrong', 'timeout', 'skipped']);
    await expect(verdict(page)).toHaveCount(0);
  });
}

for (const [correct, wrong, note, pose] of [
  [6, 0, '特別演出まであと3点', 'happy'],
  [8, 0, '特別演出まであと1点', 'happy'],
  [9, 1, '特別演出まであと1点', 'happy'],
  [9, 0, '特別演出達成', 'special'],
  [10, 0, '特別演出達成', 'special'],
] as const) {
  test('reward uses the net points for ' + correct + ' correct and ' + wrong + ' wrong', async ({ page }) => {
    await page.setViewportSize({ width: correct === 9 ? 320 : 390, height: 780 });
    if (correct === 10) await page.emulateMedia({ reducedMotion: 'reduce' });
    await celebrationBank(page, 10);
    await page.goto('/');
    await expect(page.getByText('60%以上で合格・90%以上で特別演出', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: '10問で開始', exact: true }).click();
    for (let i = 0; i < 10; i++) {
      if (i >= correct + wrong) await skip(page).click();
      else {
        await reveal(page).click();
        const char = i < correct ? 'A' : (await choices(page).allTextContents()).find(c => c !== 'A')!;
        await candidate(page, char).click();
      }
      await next(page);
    }
    await expect(verdict(page)).toHaveText('合格');
    await expect(page.getByText(note, { exact: true })).toBeVisible();
    const caption = page.getByText('すっごーい！ 頑張ったねー！', { exact: true });
    if (pose === 'special') {
      await expect(caption).toBeVisible();
      await expect(page.getByText('VOICEVOX:四国めたん', { exact: true })).toBeVisible();
      const frame = page.locator('canvas.quiz-reward-frame');
      await expect(frame).toHaveCount(1);
      const box = (await frame.boundingBox())!;
      const area = (await scene(page).boundingBox())!;
      expect(box.y).toBeGreaterThan(area.y);
      expect(box.y + box.height).toBeLessThan(area.y + area.height);
      expect(box.x + box.width).toBeLessThan(area.x + area.width * .6);
      if (correct === 10) await expect(frame).toHaveAttribute('data-frame', '7');
    } else {
      await expect(caption).toHaveCount(0);
      await expect(page.locator('canvas.quiz-reward-frame')).toHaveCount(0);
    }
    await expect(portrait(page)).toHaveAttribute('data-pose', pose);
    await expect.poll(() => portrait(page).evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    await expect(page.getByRole('button', { name: '新しく始める', exact: true })).toBeEnabled();
    if (correct === 9 && !wrong) {
      await page.getByRole('button', { name: '再練習', exact: true }).click();
      await solveForScore(page, 1, 1);
      await expect(portrait(page)).toHaveAttribute('data-pose', 'neutral');
      await expect(page.getByText('特別演出達成', { exact: true })).toHaveCount(0);
    }
  });
}

for (const mode of ['on', 'muted', 'reject', 'failed'] as const) {
  test(`special reward voice respects ${mode} without delaying controls`, async ({ page }) => {
    await celebrationBank(page, 1);
    await page.addInitScript((m) => {
      const fixture = { starts: 0, stops: 0, detached: 0, live: false, source: '', order: [] as string[], complete() {} };
      const nativePlay = HTMLMediaElement.prototype.play;
      const nativePause = HTMLMediaElement.prototype.pause;
      const nativeLoad = HTMLMediaElement.prototype.load;
      const BrowserSource = AudioBufferSourceNode.prototype.stop;
      AudioBufferSourceNode.prototype.stop = function (...args) {
        if (this.loop) fixture.order.push('bgm stopped');
        return BrowserSource.apply(this, args);
      };
      HTMLMediaElement.prototype.play = function () {
        if (!this.src.endsWith('/special-pass-voice.mp3')) return nativePlay.call(this);
        const elem = this;
        fixture.starts++;
        fixture.order.push('voice requested');
        fixture.source = this.src;
        if (m === 'reject') return Promise.reject(new DOMException('Not allowed', 'NotAllowedError'));
        if (m === 'failed') return nativePlay.call(this);
        return new Promise<void>(resolve => { fixture.complete = () => { fixture.live = Boolean(elem.getAttribute('src')); resolve(); }; });
      };
      HTMLMediaElement.prototype.pause = function () {
        if (!this.src.endsWith('/special-pass-voice.mp3')) return nativePause.call(this);
        fixture.stops++;
        fixture.live = false;
      };
      HTMLMediaElement.prototype.load = function () {
        if (this.getAttribute('src') === null) fixture.detached++;
        return nativeLoad.call(this);
      };
      Object.assign(window, { rewardFixture: fixture });
    }, mode);
    if (mode === 'failed') await page.route('**/special-pass-voice.mp3', route => route.abort());
    await page.goto('/');
    const audioToggle = page.getByRole('button', { name: '音', exact: true });
    if (mode === 'muted') await audioToggle.click();
    await page.getByRole('button', { name: '全問で開始', exact: true }).click();
    await reveal(page).click();
    await candidate(page, 'A').click();
    await next(page);
    await expect(page.locator('.quiz-reward-caption')).toHaveText('すっごーい！ 頑張ったねー！');
    const reset = page.getByRole('button', { name: '新しく始める', exact: true });
    await expect(reset).toBeEnabled();
    const stats = () => page.evaluate(() => {
      const f = (window as unknown as { rewardFixture: { starts: number; stops: number; detached: number; live: boolean; order: string[] } }).rewardFixture;
      return { starts:f.starts, stops:f.stops, detached:f.detached,live:f.live,order:f.order };
    });
    expect((await stats()).starts).toBe(mode === 'muted' ? 0 : 1);
    if (mode === 'on') {
      await audioToggle.click();
      await audioToggle.click();
    } else if (mode === 'muted') await audioToggle.click();
    await reset.click();
    await expect(page.getByRole('button', { name: '全問で開始', exact: true })).toBeVisible();
    await page.evaluate(() => { (window as unknown as { rewardFixture: { complete(): void } }).rewardFixture.complete(); });
    const result = await stats();
    expect(result.live).toBe(false);
    expect(result.starts).toBe(mode === 'muted' ? 0 : 1);
    if (mode === 'on') {
      expect(result.stops).toBe(1);
      expect(result.detached).toBe(1);
      if (result.order.includes('bgm stopped')) expect(result.order.indexOf('bgm stopped')).toBeLessThan(result.order.indexOf('voice requested'));
    }
  });
}

test('leaving a special result cancels its late artwork and leaves the next screen intact', async ({ page }) => {
  await celebrationBank(page, 1);
  let finish!: () => void;
  const wait = new Promise<void>(resolve => { finish = resolve; });
  await page.route('**/companion-special-turn.webp', async r => { await wait; await r.continue().catch(() => {}); });
  await page.goto('/');
  const turned = page.waitForRequest('**/companion-special-turn.webp');
  await page.getByRole('button', { name: '全問で開始', exact: true }).click();
  await reveal(page).click();
  await candidate(page, 'A').click();
  await next(page);
  await turned;
  await expect(portrait(page)).toBeVisible();
  await expect(page.locator('canvas.quiz-reward-frame')).toHaveCount(0);
  await page.getByRole('button', { name: '新しく始める', exact: true }).click();
  finish();
  await expect(portrait(page)).toHaveAttribute('data-pose', 'neutral');
  await expect(page.locator('canvas.quiz-reward-frame')).toHaveCount(0);
});

for(const width of [320,390,480]) test('OSS-DB fixed punctuation and candidate dimensions at '+width+'px',async({page})=>{
  await page.setViewportSize({width,height:720});
  const fixed:Question<OssDbSource>={id:'fixed',prompt:'PG14のバックアップコマンドの名前',answer:'pg_dump',reading:'pg_dump',input:'pgdump',inputPattern:'□□_□□□□',hint:'英小文字',explanation:'論理バックアップ',source:{kind:'original',topic:'S2.4',url:'https://www.postgresql.org/docs/14/app-pgdump.html',version:'14'}};
  const practical:Question<OssDbSource>={...fixed,id:'practical',prompt:'件数のテスト',answer:'2',reading:'2',input:'2',inputPattern:undefined};
  await page.route('**/dist/src/oss-db-basic.js',route=>route.fulfill({contentType:'text/javascript',body:'export const ossDbBasicQuestions='+JSON.stringify([fixed])+';'}));
  await page.route('**/dist/src/oss-db-practical.js',route=>route.fulfill({contentType:'text/javascript',body:'export const ossDbPracticalQuestions='+JSON.stringify([practical])+';'}));
  await page.goto('/');
  await expect(page.locator('[data-mode=fe]')).toHaveAttribute('aria-pressed','true');
  await page.locator('[data-mode=oss-db-basic]').click();
  await expect(page.locator('[data-mode=oss-db-basic]')).toBeFocused();
  await expect(page.getByText('収録問題：1問')).toBeVisible();
  await page.getByRole('button',{name:'全問で開始'}).click();
  await expect(page.locator('.slots').locator('[data-fixed=true]')).toHaveText('_');
  await expect(page.locator('.slots')).toHaveText('＿＿_＿＿＿＿');
  await expect(countdown(page)).toHaveCount(0);
  await reveal(page).click();
  let boxes=await choices(page).evaluateAll(bs=>({available:bs[0].parentElement!.getBoundingClientRect().width,rects:bs.map(b=>b.getBoundingClientRect().toJSON())}));
  const size=Math.min(88,Math.max(48,(boxes.available-24)/4));
  expect(boxes.rects).toHaveLength(4);
  for(const [i,b] of boxes.rects.entries()){
    expect(b.width).toBeCloseTo(size,1);expect(b.height).toBeCloseTo(size,1);expect(b.top).toBeCloseTo(boxes.rects[0].top,1);
    if(i>0)expect(b.left-boxes.rects[i-1].right).toBeCloseTo(8,1);
  }
  if(width===480)expect(size).toBe(88);
  await candidate(page,'p').click();await candidate(page,'g').click();
  await expect(page.locator('.slots')).toHaveText('pg_＿＿＿＿');
  await expect(page.getByRole('status')).toHaveText('全6文字中2文字入力済み');
  await expect(countdown(page)).toHaveText('残り5秒');
  for(const ch of 'dump')await candidate(page,ch).click();
  await expect(heading(page)).toHaveText('正解');
  await expect(page.getByText('正答：pg_dump（pg_dump）')).toBeVisible();
  await expect(page.getByText('独自問題 OSS-DB Silver S2.4 PostgreSQL 14', {exact:false})).toBeVisible();
  await next(page);await page.getByRole('button',{name:'新しく始める'}).click();
  await expect(page.locator('[data-mode=oss-db-basic]')).toHaveAttribute('aria-pressed','true');
  await page.locator('[data-mode=oss-db-practical]').click();
  await page.getByRole('button',{name:'全問で開始'}).click();await expect(page.locator('.prompt')).toHaveText(practical.prompt);
  await finish(page,practical,'correct');await next(page);
  await expect(page.getByText('正解 1 / 1 問')).toBeVisible();
  await page.reload();await expect(page.locator('[data-mode=fe]')).toHaveAttribute('aria-pressed','true');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
});
