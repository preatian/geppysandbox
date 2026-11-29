import { expect, test, type Page } from '@playwright/test';
import { questions } from '../src/questions.js';
import { splitAnswer } from '../src/quiz.js';
import type { Question } from '../src/types.js';

const heading = (page: Page) => page.getByRole('heading', { level: 1 });
const candidate = (page: Page, char: string) => page.getByRole('group', { name: '文字候補' }).getByRole('button', { name: char, exact: true });
const choices = (page: Page) => page.getByRole('group', { name: '文字候補' }).getByRole('button');

async function start(page: Page) {
  await page.goto('/');
  await page.getByRole('button', { name: '開始' }).click();
}
async function next(page: Page) {
  await page.getByRole('button', { name: '次へ' }).click();
}
async function finish(page: Page, q: Question, outcome: 'correct' | 'wrong' | 'skip') {
  if (outcome === 'skip') await page.getByRole('button', { name: 'わからない' }).click();
  else if (outcome === 'wrong') {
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

test('served app shows its first prompt immediately and does not advance with time', async ({ page }) => {
  await page.clock.install();
  await start(page);
  await expect(page.locator('.prompt')).toHaveText(questions[0].prompt);
  await expect(choices(page)).toHaveCount(4);
  expect(new Set(await choices(page).allTextContents()).size).toBe(4);
  await expect(page.getByText('正答：', { exact: false })).toHaveCount(0);
  await expect(page.getByText(questions[0].explanation, { exact: true })).toHaveCount(0);
  await expect(page.getByRole('link', { name: '元資料' })).toHaveCount(0);
  await expect(page.getByRole('textbox')).toHaveCount(0);
  const q = await multiQuestion(page);
  async function unchangedAfterTime() {
    const order = await choices(page).allTextContents();
    const progress = await page.getByRole('status').textContent();
    const prompt = await page.locator('.prompt').textContent();
    await page.clock.runFor(60_000);
    await expect(page.locator('.prompt')).toHaveText(prompt!);
    await expect(page.getByRole('status')).toHaveText(progress!);
    await expect(choices(page)).toHaveText(order);
  }
  await unchangedAfterTime();
  await candidate(page, splitAnswer(q.input)[0]).click();
  await unchangedAfterTime();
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
    const source = page.getByText('出典：' + q.source.year + ' ' + q.source.exam + ' ' + q.source.section + ' 問' + q.source.number, { exact: false });
    await expect(source).toBeVisible();
    await expect(source.getByRole('link', { name: '元資料' })).toHaveAttribute('href', q.source.url);
    if (q.source.adapted) await expect(source).toContainText('加工');
    await expect(choices(page)).toHaveCount(0);
    await page.clock.runFor(60_000);
    await expect(heading(page)).toHaveText(label);
    await next(page);
  }
  await expect(heading(page)).toHaveText('集計');
});

test('summary, retry, reset, no retry after full success, and reload', async ({ page }) => {
  await start(page);
  for (const [i, q] of questions.entries()) {
    await finish(page, q, i === 0 ? 'correct' : i === 1 ? 'wrong' : 'skip');
    await next(page);
  }
  await expect(page.getByText('正解 1 / ' + questions.length + ' 問')).toBeVisible();
  await page.getByRole('button', { name: '再練習' }).click();
  for (const q of questions.slice(1)) {
    await expect(page.locator('.prompt')).toHaveText(q.prompt);
    await finish(page, q, 'skip');
    await next(page);
  }
  await expect(page.getByText('正解 0 / ' + (questions.length - 1) + ' 問')).toBeVisible();
  await page.getByRole('button', { name: '全問やり直し' }).click();
  await expect(page.locator('.prompt')).toHaveText(questions[0].prompt);
  await page.reload();
  await expect(page.getByRole('button', { name: '開始' })).toBeVisible();
  await page.getByRole('button', { name: '開始' }).click();
  for (const q of questions) {
    await expect(page.locator('.prompt')).toHaveText(q.prompt);
    await finish(page, q, 'correct');
    await next(page);
  }
  await expect(page.getByText('正解 ' + questions.length + ' / ' + questions.length + ' 問')).toBeVisible();
  await expect(page.getByRole('button', { name: '再練習' })).toHaveCount(0);
});

test('keyboard updates focus and preserves the live progress region', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: '開始' })).toBeFocused();
  await page.keyboard.press('Enter');
  await multiQuestion(page);
  await expect(heading(page)).toBeFocused();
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
  for (let i = 0; i < 4; i++) await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'わからない' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(heading(page)).toHaveText('わからない');
  await expect(heading(page)).toBeFocused();
  await expect(status).toBeEmpty();
});

test.describe('narrow touch viewport', () => {
  test.use({ viewport: { width: 320, height: 640 }, hasTouch: true, isMobile: true });
  test('slots and candidates fit and a tap advances one character', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: '開始' }).tap();
    const q = await multiQuestion(page);
    expect(await page.locator('.slots span, .controls button').evaluateAll((nodes) => nodes.every((el) => {
      const r = el.getBoundingClientRect();
      return r.left >= 0 && r.right <= document.documentElement.clientWidth;
    }))).toBe(true);
    await candidate(page, splitAnswer(q.input)[0]).tap();
    await expect(page.getByRole('status')).toContainText('1文字入力済み');
  });
});
