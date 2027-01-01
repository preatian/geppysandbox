import { execFile } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { promisify } from 'node:util';
import { join } from 'node:path';
import { expect, test, type Page } from '@playwright/test';
import { banks, learningModes, modeLabels } from '../src/question-banks.js';
import { splitAnswer } from '../src/quiz.js';

const oldModules = ['main.js', 'questions.js', 'quiz.js'];
const bankModules = ['question-banks.js', 'oss-db-basic.js', 'oss-db-practical.js'] as const;
const newModules = [...oldModules, ...bankModules, 'sound.js'];
const companionFiles = ['neutral', 'cheer', 'happy', 'sad'].map(pose => `companion-${pose}.webp`);
const room = 'companion-room.webp';
const special = 'companion-special.webp';
const reactionFiles = ['companion-correct.webp', 'companion-wrong.webp'];
const audio = 'practice-bgm.mp3';
const rewardFiles = ['special-reward.js', 'companion-special-turn.webp', 'special-pass-voice.mp3'];
const runtimeFiles = [...newModules, ...companionFiles, room, ...reactionFiles, special, audio, ...rewardFiles];
type Build = '旧版' | '新版' | '次版' | 'FE版';
const pathFor = (id: string) => id === 'legacy' ? 'dist/src' : `releases/${id}`;

test('Pages artifact contains only the HTML and two coherent runtime sets', async () => {
  test.skip(Boolean(process.env.PAGES_URL), 'The artifact file list is checked before deployment.');
  const site = join(process.env.PAGES_PREVIEW_ROOT!, 'geppysandbox');
  const html = await readFile(join(site, 'index.html'), 'utf8');
  const active = html.match(/src="\.\/releases\/([a-f0-9]{64})\/main\.js"/)?.[1];
  const previous = html.match(/name="quiz-previous-release" content="(legacy|[a-f0-9]{64})"/)?.[1];
  expect(active).toBeTruthy();
  expect(previous).toBeTruthy();
  expect(previous).not.toBe(active);
  const previousMain = await readFile(join(site, pathFor(previous!), 'main.js'), 'utf8');
  const previousHasSound = previousMain.includes("'./sound.js'");
  const previousSound = previousHasSound ? await readFile(join(site, pathFor(previous!), 'sound.js'), 'utf8') : '';
  const expectedPrevious = [...oldModules, ...(previousMain.includes("'./question-banks.js'") ? bankModules : []), ...(previousHasSound ? ['sound.js'] : []),
    ...(previousMain.includes('./companion-') ? companionFiles : []),
    ...(previousMain.includes('./companion-room.webp') ? [room] : []),
    ...[...reactionFiles, special].filter(name => previousMain.includes('./' + name)),
    ...(previousSound.includes('./' + audio) ? [audio] : []),
    ...(previousMain.includes('./special-reward.js') ? rewardFiles : [])];
  const entries = await readdir(site, { recursive: true, withFileTypes: true });
  expect(entries.filter((entry) => !entry.isDirectory()).map((entry) =>
    entry.isFile() ? join(entry.parentPath, entry.name).slice(site.length + 1) : 'unexpected file type',
  ).sort()).toEqual(['index.html', ...runtimeFiles.map(name => `${pathFor(active!)}/${name}`),
    ...expectedPrevious.map(name => `${pathFor(previous!)}/${name}`)].sort());
  for (const name of runtimeFiles) {
    expect(await readFile(join(site, pathFor(active!), name))).toEqual(await readFile(join('dist/src', name)));
  }
  const main = await readFile(join(site, pathFor(active!), 'main.js'), 'utf8');
  expect(main).toContain("'./question-banks.js'");
  expect(main).toContain("'./quiz.js'");
  expect(main).toContain("'./sound.js'");
});

for (const mode of learningModes) test('the project URL serves ' + mode + ' without sign-in', async ({ page, baseURL }) => {
  const failures: string[] = [];
  page.on('response', r => { if (r.status() === 404 && r.url().includes('/releases/')) failures.push(r.url()); });
  const response = await page.goto(baseURL!);
  expect(response?.ok()).toBe(true);
  await page.locator('[data-mode="' + mode + '"]').click();
  await page.getByRole('button', { name: '10問で開始', exact: true }).click();
  await expect(page.getByRole('heading', { name: '問題 1 / 10', exact: true })).toBeVisible();
  await expect(page.locator('.learning-mode')).toHaveText(modeLabels[mode]);
  const shown = await page.locator('.prompt').textContent();
  const matching = banks[mode].filter(question => question.prompt === shown);
  expect(matching).toHaveLength(1);
  const first = matching[0];
  await expect(page.getByRole('group', { name: '文字候補' })).toHaveCount(0);
  await page.getByRole('button', { name: 'わかった', exact: true }).click();
  await expect(page.locator('.countdown')).toBeVisible();
  for (const char of splitAnswer(first.input)) await page.getByRole('group', { name: '文字候補' }).getByRole('button', { name: char, exact: true }).click();
  await expect(page.getByRole('heading', { name: '正解', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: mode === 'fe' ? '元資料' : '根拠資料' })).toHaveAttribute('href', first.source.url);
  expect(failures).toEqual([]);
});

test('all portraits and the room load from the project release subpath', async ({ page, baseURL, request }) => {
  await page.goto(baseURL!);
  const companion = page.locator('img.quiz-companion');
  await expect.poll(() => companion.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  const src = await companion.evaluate((img: HTMLImageElement) => img.src);
  await expect(page.locator('.quiz-scene')).toHaveCSS('background-image', /companion-room\.webp/);
  for (const name of [...companionFiles, room, ...reactionFiles, special]) {
    const url = new URL(name, src);
    expect(url.pathname).toMatch(/^\/geppysandbox\/releases\/[a-f0-9]{64}\/companion-/);
    const response = await request.get(url.href);
    expect(response.ok()).toBe(true);
    expect(response.headers()['content-type']).toMatch(/^image\/webp\b/);
    expect(await page.evaluate(async ({ href, isRoom }) => {
      const img = new Image();
      img.src = href;
      await img.decode();
      return isRoom ? img.naturalWidth * 2 === img.naturalHeight * 3 : img.naturalWidth * 3 === img.naturalHeight * 2;
    }, { href: url.href, isRoom: name === room })).toBe(true);
  }
});

const run = promisify(execFile);

async function withRollout<T>(check: (fixture: {
  url: string;
  legacy: string;
  output: (folder: string) => string;
  prepare: (build: Build, folder: string) => Promise<string>;
  serve: (site: string, htmlFrom?: string) => void;
  reads: Map<string, number>;
  fault: (name: 'missing' | 'corrupt', module?: typeof bankModules[number] | 'questions.js' | 'sound.js' | 'companion-cheer.webp' | 'companion-room.webp' | 'practice-bgm.mp3') => void;
}) => Promise<T>, audioContentType = 'audio/mpeg'): Promise<T> {
  const root = await mkdtemp(join(tmpdir(), 'quiz-pages-'));
  const index = await readFile('index.html', 'utf8');
  const main = await readFile('dist/src/main.js', 'utf8');
  const oldMain = await readFile('tests/fixtures/fe-only-main.js', 'utf8');
  const oldQuiz = await readFile('tests/fixtures/fe-only-quiz.js');
  const quiz = await readFile('dist/src/quiz.js');
  const sound = await readFile('dist/src/sound.js');
  for (const [label, input] of [['旧版', 'A'], ['新版', 'B'], ['次版', 'C'], ['FE版', 'D']] as const) {
    const dir = join(root, label);
    await mkdir(join(dir, 'dist/src'), { recursive: true });
    await writeFile(join(dir, 'index.html'), index);
    let entry = label === 'FE版' ? oldMain : (label === '旧版' ? oldMain : main).replace("correct: '正解'", `correct: '正解（${label}）'`);
    if (label === '旧版') {
      entry = entry.replace(/^import .* from ['"]\.\/sound\.js['"];?\r?\n/m,
        'const createQuizSound = () => ({ setMusic() {}, playCue() {} });\n')
        .replace(/^import .*special-reward\.js.*$/m, 'const startSpecialReward = () => ({stopVoice() {}, stopSpecialReward() {}});')
        .replace(/^.*(?:const room = new URL|scene\.style\.backgroundImage =).*\n/gm, '')
        .replace(/\.\/companion-(correct|wrong|special)\.webp/g, './companion-cheer.webp');
      // A static-import lookalike in a comment or string must not require a bank.
      entry += "\n/*\nimport { banks } from './question-banks.js';\n*/\nconst unused = \x60\nimport { banks } from './question-banks.js';\n\x60;\n";
    } else {
      if (label !== 'FE版') await Promise.all(bankModules.map(async name => writeFile(join(dir, 'dist/src', name), await readFile(join('dist/src', name)))));
      await writeFile(join(dir, 'dist/src/sound.js'), sound);
      await writeFile(join(dir, 'dist/src', audio), await readFile(join('dist/src', audio)));
      await Promise.all(rewardFiles.map(async name => writeFile(join(dir, 'dist/src', name), await readFile(join('dist/src', name)))));
    }
    await writeFile(join(dir, 'dist/src/main.js'), entry);
    await Promise.all((label === '旧版' ? companionFiles : [...companionFiles, room, ...reactionFiles, special]).map(async name =>
      writeFile(join(dir, 'dist/src', name), await readFile(join('dist/src', name))),
    ));
    await writeFile(join(dir, 'dist/src/quiz.js'), label === '旧版' || label === 'FE版' ? oldQuiz : quiz);
    await writeFile(join(dir, 'dist/src/questions.js'), label === 'FE版' ? await readFile('dist/src/questions.js') : 'export const questions = ' + JSON.stringify(
      Array.from({ length: 10 }, (_, i) => ({
        id: `${label}-${i}`, prompt: `${label}の問題 ${i}`, input, answer: input, reading: input, hint: null,
        explanation: label, source: { year: '試験用', exam: '試験用', section: '試験用', number: i + 1,
          adapted: true, url: 'https://example.com/' },
      })),
    ) + ';\n');
  }
  const legacy = join(root, '旧版');
  let served = legacy;
  let htmlFrom = legacy;
  let failure: 'missing' | 'corrupt' | undefined;
  let brokenModule = 'questions.js';
  const reads = new Map<string, number>();
  const server = createServer(async (req, res) => {
    const path = new URL(req.url!, 'http://127.0.0.1').pathname;
    const file = path === '/geppysandbox/' ? 'index.html' : path.slice('/geppysandbox/'.length);
    const isHtml = file === 'index.html';
    const isImage = /^(dist\/src|releases\/[a-f0-9]{64})\/companion-(neutral|cheer|happy|sad|room|correct|wrong|special|special-turn)\.webp$/.test(file);
    const isAudio = /^(dist\/src|releases\/[a-f0-9]{64})\/(?:practice-bgm|special-pass-voice)\.mp3$/.test(file);
    if (!isHtml && !isImage && !isAudio && !/^(dist\/src|releases\/[a-f0-9]{64})\/(main|questions|quiz|question-banks|oss-db-basic|oss-db-practical|sound|special-reward)\.js$/.test(file)) {
      res.writeHead(404).end();
      return;
    }
    reads.set(file, (reads.get(file) ?? 0) + 1);
    try {
      const bytes = await readFile(join(isHtml ? htmlFrom : served, file));
      if (file.endsWith('/' + brokenModule) && failure === 'missing') { res.writeHead(404).end(); return; }
      res.writeHead(200, {
        'Content-Type': isHtml ? 'text/html; charset=utf-8' : isImage ? 'image/webp' : isAudio ? audioContentType : 'text/javascript; charset=utf-8',
        'Cache-Control': isHtml ? 'no-store' : 'public, max-age=3600, immutable',
      }).end(file.endsWith('/' + brokenModule) && failure === 'corrupt' ? '// wrong bundle' : bytes);
    } catch {
      res.writeHead(404).end();
    }
  });
  try {
    await new Promise<void>((resolve, reject) => server.listen(0, '127.0.0.1', resolve).once('error', reject));
    const address = server.address();
    if (!address || typeof address === 'string') throw new Error('No preview port');
    const url = `http://127.0.0.1:${address.port}/geppysandbox/`;
    return await check({
      url, legacy, reads,
      output: folder => join(root, folder),
      serve(site, priorHtml = site) { served = site; htmlFrom = priorHtml; },
      fault(name, module = 'questions.js') { failure = name; brokenModule = module; },
      async prepare(build, folder) {
        const output = join(root, folder);
        await run(process.execPath, ['scripts/prepare-pages.mjs', output, url, join(root, build)]);
        return output;
      },
    });
  } finally {
    server.closeAllConnections();
    await new Promise<void>(resolve => server.close(() => resolve()));
    await rm(root, { recursive: true, force: true });
  }
}

async function start(page: Page, url: string, label: string) {
  expect((await page.goto(url))?.ok()).toBe(true);
  await page.getByRole('button', { name: '10問で開始', exact: true }).click();
  await expect(page.locator('.prompt')).toHaveText(new RegExp(`^${label}の問題 `));
}

async function answer(page: Page, label: string) {
  await page.getByRole('button', { name: 'わかった', exact: true }).click();
  const choices = page.getByRole('group', { name: '文字候補' });
  await choices.getByRole('button', { name: label === '旧版' ? 'A' : label === '新版' ? 'B' : 'C', exact: true }).click();
  await expect(page.getByRole('heading', { name: `正解（${label}）`, exact: true })).toBeVisible();
}

test('a cached browser starts the new release while its old round continues', async ({ context, page }) => {
  test.skip(Boolean(process.env.PAGES_URL), 'Requires a controlled release switch.');
  await withRollout(async ({ url, prepare, serve, reads }) => {
    const old = await prepare('旧版', 'old');
    serve(old);
    await start(page, url, '旧版');
    const oldReads = [...reads].filter(([file]) => file.endsWith('.js'));
    expect(oldReads).toHaveLength(6);
    const warm = await context.newPage();
    await start(warm, url, '旧版');
    for (const [file, hits] of oldReads) expect(reads.get(file)).toBe(hits);
    await warm.close();

    serve(await prepare('新版', 'new'));
    const fresh = await context.newPage();
    await start(fresh, url, '新版');
    await answer(fresh, '新版');
    await answer(page, '旧版');
    await page.getByRole('button', { name: '次へ', exact: true }).click();
    await expect(page.getByRole('heading', { name: '問題 2 / 10', exact: true })).toBeVisible();
    await expect(page.locator('.prompt')).toHaveText(/^旧版の問題 /);
  });
});

for (const versioned of [false, true]) {
  test(`a cold browser can use old ${versioned ? 'versioned' : 'legacy'} HTML after rollover`, async ({ page }) => {
    test.skip(Boolean(process.env.PAGES_URL), 'Requires a controlled release switch.');
    await withRollout(async ({ url, legacy, prepare, serve }) => {
      const old = versioned ? await prepare('旧版', 'old') : legacy;
      serve(old);
      const next = await prepare('新版', 'new');
      serve(next, old);
      await start(page, url, '旧版');
      await answer(page, '旧版');
    });
  });
}

test('an identical runtime deploy keeps the previous distinct release', async ({ page }) => {
  test.skip(Boolean(process.env.PAGES_URL), 'Requires a controlled release switch.');
  await withRollout(async ({ url, prepare, serve }) => {
    const old = await prepare('旧版', 'old');
    serve(old);
    const current = await prepare('新版', 'current');
    serve(current);
    const repeat = await prepare('新版', 'repeat');
    serve(repeat, old);
    await start(page, url, '旧版');
    await answer(page, '旧版');
  });
});

for (const fault of ['missing', 'corrupt'] as const) {
  test(`a ${fault} retained module blocks preparation without an uploadable site`, async () => {
    test.skip(Boolean(process.env.PAGES_URL), 'Requires a controlled release switch.');
    await withRollout(async ({ prepare, serve, fault: inject, output }) => {
      serve(await prepare('旧版', 'old'));
      inject(fault);
      await expect(prepare('新版', 'broken')).rejects.toThrow(
        fault === 'missing' ? /Cannot retain .*questions\.js/ : /Retained release digest does not match/,
      );
      await expect(readdir(output('broken'))).rejects.toMatchObject({ code: 'ENOENT' });
    });
  });
}

test('cold browser can use previous versioned HTML with sound after another rollout', async ({ page }) => {
  test.skip(Boolean(process.env.PAGES_URL), 'Requires a controlled release switch.');
  await withRollout(async ({ url, prepare, serve, reads }) => {
    const previous = await prepare('新版', 'with-sound');
    serve(previous);
    const active = await prepare('次版', 'successor');
    serve(active, previous);
    reads.clear();
    await start(page, url, '新版');
    await answer(page, '新版');
    expect([...reads.keys()].some(path => /^releases\/[^/]+\/sound\.js$/.test(path))).toBe(true);
  });
});

for (const fault of ['missing', 'corrupt'] as const) {
  test(`a ${fault} retained sound module blocks preparation`, async () => {
    test.skip(Boolean(process.env.PAGES_URL), 'Requires a controlled release switch.');
    await withRollout(async ({ prepare, serve, fault: inject, output }) => {
      serve(await prepare('新版', 'with-sound'));
      inject(fault, 'sound.js');
      await expect(prepare('次版', 'broken-sound')).rejects.toThrow(
        fault === 'missing' ? /Cannot retain .*sound\.js/ : /Retained release digest does not match/,
      );
      await expect(readdir(output('broken-sound'))).rejects.toMatchObject({ code: 'ENOENT' });
    });
  });
}

for (const fault of ['missing', 'corrupt'] as const) {
  test(`a ${fault} retained portrait blocks preparation`, async () => {
    test.skip(Boolean(process.env.PAGES_URL), 'Requires a controlled release switch.');
    await withRollout(async ({ prepare, serve, fault: inject, output }) => {
      serve(await prepare('新版', 'with-portrait'));
      inject(fault, 'companion-cheer.webp');
      await expect(prepare('次版', 'broken-portrait')).rejects.toThrow(
        fault === 'missing' ? /Cannot retain .*companion-cheer\.webp/ : /Retained release digest does not match/,
      );
      await expect(readdir(output('broken-portrait'))).rejects.toMatchObject({ code: 'ENOENT' });
    });
  });
}

test('a missing room in the retained release blocks publishing', async () => {
  test.skip(Boolean(process.env.PAGES_URL), 'Requires a controlled release switch.');
  await withRollout(async ({ prepare, serve, fault, output }) => {
    serve(await prepare('新版', 'with-room'));
    fault('missing', room);
    await expect(prepare('次版', 'broken-room')).rejects.toThrow(/Cannot retain .*companion-room\.webp/);
    await expect(readdir(output('broken-room'))).rejects.toMatchObject({ code: 'ENOENT' });
  });
});

test('the published music comes from the current release and decodes in the browser', async ({ page, baseURL }) => {
  let reads = 0;
  page.on('request', req => { if (req.url().endsWith('/' + audio)) reads++; });
  await page.goto(baseURL!);
  expect(reads).toBe(0);
  await expect(page.getByText('BGMのクレジット', { exact: true })).toHaveCount(0);
  const loaded = page.waitForResponse(res => res.url().endsWith('/' + audio));
  await page.getByRole('button', { name: '10問で開始', exact: true }).click();
  const response = await loaded;
  const entry = await page.locator('script[type=module]').getAttribute('src');
  expect(response.url()).toBe(new URL(audio, new URL(entry!, baseURL!)).href);
  expect(response.headers()['content-type']).toMatch(/^audio\/(?:mpeg|mp3)(?:\s*;|$)/i);
  expect(response.ok()).toBe(true);
  const media = await page.evaluate(async (url) => {
    const ctx = new AudioContext();
    try {
      const decoded = await ctx.decodeAudioData(await (await fetch(url)).arrayBuffer());
      return { channels: decoded.numberOfChannels, duration: decoded.duration };
    } finally { await ctx.close(); }
  }, response.url());
  expect(media.channels).toBe(2);
  expect(media.duration).toBeCloseTo(36.923, 2);
});

function releaseOf(html: string): string {
  return html.match(/src="\.\/releases\/([a-f0-9]{64})\/main\.js"/)![1];
}

for (const mediaType of ['audio/mpeg', 'audio/mp3'] as const) {
  test(`release rollover preserves the old music served as ${mediaType}`, async ({ page }) => {
    test.skip(Boolean(process.env.PAGES_URL), 'Requires a controlled release switch.');
    await withRollout(async ({ url, prepare, serve, reads }) => {
      const old = await prepare('旧版', 'pre-audio');
      serve(old);
      const withMusic = await prepare('新版', 'with-music');
      const oldId = releaseOf(await readFile(join(old, 'index.html'), 'utf8'));
      const withMusicHtml = await readFile(join(withMusic, 'index.html'), 'utf8');
      const withMusicId = releaseOf(withMusicHtml);
      expect(withMusicHtml).toContain(`content="${oldId}"`);
      await expect(readFile(join(withMusic, pathFor(oldId), audio))).rejects.toMatchObject({ code: 'ENOENT' });
      serve(withMusic, old);
      await start(page, url, '旧版');
      await answer(page, '旧版');
      serve(withMusic);
      const successor = await prepare('次版', 'successor-with-music');
      expect(await readFile(join(successor, 'index.html'), 'utf8')).toContain(`content="${withMusicId}"`);
      expect(await readFile(join(successor, pathFor(withMusicId), audio)))
        .toEqual(await readFile(join(withMusic, pathFor(withMusicId), audio)));
      serve(successor, withMusic);
      reads.clear();
      const request = page.waitForResponse(res => res.url().endsWith('/' + audio));
      await start(page, url, '新版');
      const response = await request;
      expect(response.ok()).toBe(true);
      expect(response.headers()['content-type']).toBe(mediaType);
      expect(reads.get(`${pathFor(withMusicId)}/${audio}`)).toBe(1);
      const decoded = await page.evaluate(async url => {
        const ctx = new AudioContext();
        try {
          return (await ctx.decodeAudioData(await (await fetch(url)).arrayBuffer())).duration;
        } finally { await ctx.close(); }
      }, response.url());
      expect(decoded).toBeCloseTo(36.923, 2);
      await answer(page, '新版');
    }, mediaType);
  });
}

for (const condition of ['missing', 'html', 'corrupt'] as const) {
  test(`a retained MP3 that is ${condition} blocks publication`, async () => {
    test.skip(Boolean(process.env.PAGES_URL), 'Requires a controlled release switch.');
    await withRollout(async ({ prepare, serve, fault, output }) => {
      serve(await prepare('新版', 'with-music'));
      if (condition !== 'html') fault(condition, audio);
      await expect(prepare('次版', 'no-upload')).rejects.toThrow(
        condition === 'corrupt' ? /Retained release digest does not match/ : /Cannot retain .*practice-bgm\.mp3/,
      );
      await expect(readdir(output('no-upload'))).rejects.toMatchObject({ code: 'ENOENT' });
    }, condition === 'html' ? 'text/html' : 'audio/mpeg');
  });
}

test('new question portraits roll forward without changing the old release', async ({ page }) => {
  test.skip(Boolean(process.env.PAGES_URL), 'Requires a controlled release switch.');
  await withRollout(async ({ url, prepare, serve }) => {
    const old = await prepare('旧版', 'before-reaction');
    const oldId = releaseOf(await readFile(join(old, 'index.html'), 'utf8'));
    serve(old);
    const current = await prepare('新版', 'with-reaction');
    const activeHtml = await readFile(join(current, 'index.html'), 'utf8');
    const currentId = releaseOf(activeHtml);
    expect(activeHtml).toContain('content="' + oldId + '"');
    expect(await readFile(join(current, pathFor(oldId), 'main.js')))
      .toEqual(await readFile(join(old, pathFor(oldId), 'main.js')));
    for (const file of reactionFiles) {
      await expect(readFile(join(current, pathFor(oldId), file))).rejects.toMatchObject({ code: 'ENOENT' });
      expect(await readFile(join(current, pathFor(currentId), file))).toEqual(await readFile(join('dist/src', file)));
    }
    serve(current, old);
    await start(page, url, '旧版');
    await answer(page, '旧版');
    const assertReaction = async (isCorrect: boolean) => {
      await start(page, url, '新版');
      await page.getByRole('button', { name: 'わかった', exact: true }).click();
      const options = page.getByRole('group', { name: '文字候補' }).getByRole('button');
      if (isCorrect) await page.getByRole('button', { name: 'B', exact: true }).click();
      else {
        const wrong = (await options.allTextContents()).find(c => c !== 'B')!;
        await page.getByRole('button', { name: wrong, exact: true }).click();
      }
      const img = page.locator('img.quiz-companion');
      await expect(img).toHaveAttribute('data-pose', isCorrect ? 'correct' : 'wrong');
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
      expect((await img.getAttribute('src'))).toContain('/' + pathFor(currentId) + '/' + reactionFiles[isCorrect ? 0 : 1]);
    };
    serve(current);
    await assertReaction(true);
    await assertReaction(false);
    const successor = await prepare('次版', 'retain-reaction');
    for (const file of reactionFiles) {
      expect(await readFile(join(successor, pathFor(currentId), file)))
        .toEqual(await readFile(join(current, pathFor(currentId), file)));
    }
    serve(successor, current);
    await assertReaction(true);
    await assertReaction(false);
  });
});

test('special reward artwork is present only in releases that reference it', async ({ page }) => {
  test.skip(Boolean(process.env.PAGES_URL), 'Requires a controlled release switch.');
  await withRollout(async ({ url, prepare, serve }) => {
    const old = await prepare('旧版', 'before-special');
    const oldId = releaseOf(await readFile(join(old, 'index.html'), 'utf8'));
    serve(old);
    const current = await prepare('新版', 'with-special');
    const currentHtml = await readFile(join(current, 'index.html'), 'utf8');
    const currentId = releaseOf(currentHtml);
    expect(currentHtml).toContain('content="' + oldId + '"');
    await expect(readFile(join(current, pathFor(oldId), special))).rejects.toMatchObject({ code: 'ENOENT' });
    serve(current, old);
    await start(page, url, '旧版');
    await answer(page, '旧版');
    serve(current);
    const successor = await prepare('次版', 'retains-special');
    expect(await readFile(join(successor, pathFor(currentId), special)))
      .toEqual(await readFile(join(current, pathFor(currentId), special)));
    serve(successor, current);
    await start(page, url, '新版');
    for (let i = 0; i < 10; i++) {
      await answer(page, '新版');
      await page.getByRole('button', { name: '次へ', exact: true }).click();
    }
    const img = page.locator('img.quiz-companion');
    await expect(img).toHaveAttribute('data-pose', 'special');
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    expect(await img.getAttribute('src')).toContain('/' + pathFor(currentId) + '/' + special);
  });
});

test('new and retained special reward assets resolve within their own release', async ({ page }) => {
  await withRollout(async ({ prepare, serve, url, reads }) => {
    const entryId = async (folder: string) => {
      const index = await readFile(join(folder, 'index.html'), 'utf8');
      return index.match(/src="\.\/releases\/([a-f0-9]{64})\/main\.js"/)![1];
    };
    const first = await prepare('新版', 'reward-with-assets');
    const firstId = await entryId(first);
    serve(first);
    const next = await prepare('次版', 'reward-successor');
    const nextId = await entryId(next);
    expect(nextId).not.toBe(firstId);
    for (const name of rewardFiles) {
      expect(await readFile(join(next, pathFor(firstId), name))).toEqual(await readFile(join(first, pathFor(firstId), name)));
      expect(await readFile(join(next, pathFor(nextId), name))).toEqual(await readFile(join('dist/src', name)));
    }
    for (const [indexFrom, release, answer] of [[next, nextId, 'C'], [first, firstId, 'B']]) {
      serve(next, indexFrom);
      await page.goto(url);
      await page.getByRole('button', { name: '10問で開始', exact: true }).click();
      const voice = page.waitForResponse(r => r.url().includes('/' + pathFor(release) + '/special-pass-voice.mp3'));
      const drawing = page.waitForResponse(r => r.url().includes('/' + pathFor(release) + '/companion-special-turn.webp'));
      for (let i = 0; i < 10; i++) {
        if (i === 9) await page.getByRole('button', { name: 'わからない', exact:true }).click();
        else {
          await page.getByRole('button', { name: 'わかった', exact: true }).click();
          await page.getByRole('group', { name: '文字候補' }).getByRole('button', { name: answer, exact: true }).click();
        }
        await page.getByRole('button', {name:'次へ',exact:true}).click();
      }
      await expect(page.locator('.quiz-reward-caption')).toHaveText('すっごーい！ 頑張ったねー！');
      expect((await voice).ok()).toBe(true);
      expect((await drawing).ok()).toBe(true);
      for(const name of rewardFiles) expect(reads.get(pathFor(release) + '/' + name)).toBeGreaterThan(0);
    }
  });
});

for(const module of bankModules) for(const fault of ['missing','corrupt'] as const)
  test('a '+fault+' retained '+module+' blocks publishing',async()=>{
    test.skip(Boolean(process.env.PAGES_URL),'Requires controlled release switch');
    await withRollout(async({prepare,serve,fault:inject,output})=>{
      const old=await prepare('新版','with-banks');serve(old);
      inject(fault,module);
      await expect(prepare('次版','broken-bank')).rejects.toThrow(fault==='missing'?/Cannot retain .*\.js/:/Retained release digest does not match/);
      await expect(readdir(output('broken-bank'))).rejects.toMatchObject({code:'ENOENT'});
    });
  });

test('original FE-only release digest and its old HTML survive a three-mode rollout',async({page})=>{
  test.skip(Boolean(process.env.PAGES_URL),'Requires controlled release switch');
  await withRollout(async({prepare,serve,url,reads})=>{
    const before=await prepare('FE版','baseline-fe');
    const oldId=releaseOf(await readFile(join(before,'index.html'),'utf8'));
    // Generated with the pre-implementation build at merged design commit 1358eae.
    expect(oldId).toBe('9355276d8a7f0080b3dc3f2d5ebe2717b7d6b54f45f24c4e9c21d9df6ad9adcc');
    serve(before);
    reads.clear();
    const current=await prepare('新版','three-modes');
    expect(await readFile(join(current,'index.html'),'utf8')).toContain('content="'+oldId+'"');
    for(const name of bankModules) {
      expect([...reads.keys()].some(path=>path===pathFor(oldId)+'/'+name)).toBe(false);
      await expect(readFile(join(current,pathFor(oldId),name))).rejects.toMatchObject({code:'ENOENT'});
    }
    serve(current,before);
    await page.goto(url);
    await expect(page.locator('[data-mode]')).toHaveCount(0);
    await page.getByRole('button',{name:'10問で開始'}).click();
    const prompt=await page.locator('.prompt').textContent();
    const question=banks.fe.find(q=>q.prompt===prompt)!;
    expect(question).toBeDefined();
    await page.getByRole('button',{name:'わかった',exact:true}).click();
    for(const ch of splitAnswer(question.input))await page.getByRole('group',{name:'文字候補'}).getByRole('button',{name:ch,exact:true}).click();
    await expect(page.getByRole('heading',{name:'正解'})).toBeVisible();
    serve(current);
    const currentId=releaseOf(await readFile(join(current,'index.html'),'utf8'));
    const successor=await prepare('次版','three-modes-successor');
    for(const name of bankModules) expect(await readFile(join(successor,pathFor(currentId),name))).toEqual(await readFile(join(current,pathFor(currentId),name)));
  });
});
