import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';
import { questions } from '../src/questions.js';
import { splitAnswer } from '../src/quiz.js';

test('Pages artifact contains only the four runtime files', async () => {
  test.skip(Boolean(process.env.PAGES_URL), 'The artifact file list is checked before deployment.');
  const site = join(process.env.PAGES_PREVIEW_ROOT!, 'geppysandbox');
  const entries = await readdir(site, { recursive: true, withFileTypes: true });
  expect(entries.filter((entry) => !entry.isDirectory()).map((entry) =>
    entry.isFile() ? join(entry.parentPath, entry.name).slice(site.length + 1) : 'unexpected file type',
  ).sort()).toEqual([
    'dist/src/main.js',
    'dist/src/questions.js',
    'dist/src/quiz.js',
    'index.html',
  ]);
});

test('the project URL serves a working quiz without sign-in', async ({ page, baseURL }) => {
  const response = await page.goto(baseURL!);
  expect(response?.ok()).toBe(true);
  await page.getByRole('button', { name: '10問で開始', exact: true }).click();
  await expect(page.getByRole('heading', { name: '問題 1 / 10', exact: true })).toBeVisible();
  const shown = await page.locator('.prompt').textContent();
  const matching = questions.filter((question) => question.prompt === shown);
  expect(matching, 'The displayed prompt must identify a registered question').toHaveLength(1);
  const first = matching[0];
  const choices = page.getByRole('group', { name: '文字候補' });
  for (const char of splitAnswer(first.input)) {
    await choices.getByRole('button', { name: char, exact: true }).click();
  }
  await expect(page.getByRole('heading', { name: '正解', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: '元資料' })).toHaveAttribute('href', first.source.url);
});
