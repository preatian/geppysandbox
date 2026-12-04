import { expect, test } from '@playwright/test';
import type { QuizActions } from './main.js';
import type { Question, QuizState } from './types.js';

test.beforeEach(async ({ page }) => {
  await page.route('**/screen-fixture', (route) => route.fulfill({
    contentType: 'text/html',
    body: '<!doctype html><main id="fixture"></main><p role="status" id="fixture-status"></p>',
  }));
  await page.goto('/screen-fixture');
});

test('screen module starts, forwards current tokens, and preserves the current rendering', async ({ page }) => {
  const result = await page.evaluate(async () => {
    const modulePath = '/dist/src/main.js';
    const { mount } = await import(modulePath) as typeof import('./main.js');
    const q: Question = {
      id: 'fixture', prompt: 'テスト用問題', answer: 'あい', reading: 'あい', input: 'あい',
      hint: null, explanation: '確認用', source: { year: '年度', exam: 'テスト用試験', section: '科目', number: 1, url: 'https://example.com/', adapted: false },
    };
    const other: Question = { ...q, id: 'first-in-bank', prompt: '登録順で先頭の問題' };
    const bank = [other, q, ...Array.from({ length: 28 }, (_, i) => ({ ...q, id: String(i) }))];
    const core = { mode: 'practice' as const, queue: [q, other], index: 0, attempts: [] };
    const thinkingToken = Symbol();
    const thinking: QuizState = { ...core, phase: 'thinking', question: q, token: thinkingToken };
    const old = Symbol();
    const fresh = Symbol();
    const first: QuizState = { ...core, phase: 'question', question: q, position: 0, token: old, candidates: ['あ', 'か', 'さ', 'た'] };
    const second: QuizState = { ...core, phase: 'question', question: q, position: 1, token: fresh, candidates: ['い', 'き', 'し', 'ち'] };
    const done: QuizState = { ...core, phase: 'result', question: q, outcome: 'correct', timedOut: false };
    let startedWithBank = false;
    let revealedWithToken = false;
    const seen: Array<{ char: string; token: symbol }> = [];
    const quiz: QuizActions = {
      start(input, length) { startedWithBank = input === bank && length === 10; return thinking; },
      reveal(state, token) { revealedWithToken = state === thinking && token === thinkingToken; return first; },
      timeout: (s) => s,
      choose(state, char, token) {
        seen.push({ char, token });
        if (state === first && token === old) return second;
        if (state === second && token === fresh) return done;
        return state;
      },
      next: (s) => s, skip: (s) => s, retry: (s) => s,
      summarize: () => ({ correct: 0, total: 1, retryable: 0, penalty: 0, score: 0, verdict: null, pointsToSpecial: null }),
    };
    const root = document.querySelector<HTMLElement>('#fixture')!;
    const status = document.querySelector<HTMLElement>('#fixture-status')!;
    const buttonsFor = [9, 10, 29, 30].map((count) => {
      const host = document.createElement('main');
      document.body.append(host);
      mount(host, status, count === 30 ? bank : bank.slice(0, count), quiz);
      const labels = Array.from(host.querySelectorAll('.controls button'), (button) => button.textContent);
      host.remove();
      return labels;
    });
    mount(root, status, bank, quiz);
    const findButton = (label: string) => Array.from(root.querySelectorAll('button')).find((b) => b.textContent === label)!;
    const intro = root.querySelector('h1')?.textContent;
    const readPortrait = () => Array.from(root.querySelectorAll<HTMLImageElement>('img.quiz-companion'), img =>
      [img.src.split('/').at(-1), img.alt, img.tabIndex,
        img.parentElement?.style.backgroundImage.endsWith('/companion-room.webp")'), img.parentElement?.tabIndex],
    );
    const poses = [readPortrait()];
    findButton('10問で開始').click();
    poses.push(readPortrait());
    const prompt = root.querySelector('.prompt')?.textContent;
    const firstFocus = document.activeElement === root.querySelector('h1');
    findButton('わかった').click();
    poses.push(readPortrait());
    const oldButton = findButton('あ');
    const revealedFocus = document.activeElement === oldButton;
    oldButton.click();
    const newButton = findButton('い');
    const partialFocus = document.activeElement === newButton;
    const partialProgress = status.textContent;
    const partialSlots = root.querySelector('.slots')?.textContent;
    const partialPrompt = root.querySelector('.prompt')?.textContent;
    oldButton.click();
    const buttonUnchanged = findButton('い') === newButton;
    const oldIgnored = seen.length === 1 && seen[0]?.token === old && seen[0]?.char === 'あ';
    newButton.click();
    poses.push(readPortrait());
    const newForwarded = seen.length === 2 && seen[1]?.token === fresh && seen[1]?.char === 'い';
    return {
      intro, poses, buttonsFor, startedWithBank, prompt, firstFocus, partialFocus, partialProgress, partialPrompt, partialSlots, buttonUnchanged,
      revealedWithToken, revealedFocus, oldIgnored, newForwarded, sameStatus: status === document.querySelector('#fixture-status'), finalProgress: status.textContent,
      resultFocus: document.activeElement === root.querySelector('h1'),
    };
  });
  expect(result).toEqual({
    intro: 'テスト用試験',
    poses: ['neutral', 'cheer', 'cheer', 'correct'].map(pose => [[`companion-${pose}.webp`, '', -1, true, -1]]),
    buttonsFor: [['全問で開始'], ['10問で開始', '全問で開始'], ['10問で開始', '全問で開始'], ['10問で開始', '30問で開始', '全問で開始']],
    startedWithBank: true, prompt: 'テスト用問題', firstFocus: true,
    partialFocus: true, partialProgress: '全2文字中1文字入力済み', partialPrompt: 'テスト用問題', partialSlots: 'あ＿', buttonUnchanged: true,
    revealedWithToken: true, revealedFocus: true, oldIgnored: true, newForwarded: true, sameStatus: true, finalProgress: '', resultFocus: true,
  });
});


for (const elapsed of [4999, 5000, 5001]) {
  test(`screen checks the deadline before choosing at ${elapsed} ms even with delayed callbacks`, async ({ page }) => {
    const actual = await page.evaluate(async (elapsed) => {
      const mainPath = '/dist/src/main.js';
      const quizPath = '/dist/src/quiz.js';
      const { mount } = await import(mainPath) as typeof import('./main.js');
      const rules = await import(quizPath) as typeof import('./quiz.js');
      const q: Question = {
        id: 'timed', input: 'あい', answer: 'あい', reading: 'あい', prompt: '問題', hint: null, explanation: '解説',
        source: { year: '年度', exam: '試験', section: '科目', number: 1, url: 'https://example.com/', adapted: false },
      };
      const root = document.querySelector<HTMLElement>('#fixture')!;
      const status = document.querySelector<HTMLElement>('#fixture-status')!;
      let now = 0;
      Object.defineProperty(performance, 'now', { configurable: true, value: () => now });
      const timers = new Map<number, () => void>();
      let lastTimer = 0;
      Object.defineProperty(window, 'setTimeout', { configurable: true, value: (handler: () => void) => {
        timers.set(++lastTimer, handler);
        return lastTimer;
      } });
      Object.defineProperty(window, 'clearTimeout', { configurable: true, value: (id?: number) => {
        if (id !== undefined) timers.delete(id);
      } });
      const operations: string[] = [];
      const cues: string[] = [];
      mount(root, status, [q], {
        ...rules,
        choose(state, char, token) { operations.push('choose'); return rules.choose(state, char, token); },
        skip(state, token) { operations.push('skip'); return rules.skip(state, token); },
        timeout(state, token) { operations.push('timeout'); return rules.timeout(state, token); },
      }, { setMusic() {}, playCue(cue) { cues.push(cue); } });
      const button = (label: string) => Array.from(root.querySelectorAll('button')).find((el) => el.textContent === label)!;
      button('全問で開始').click();
      const oldSkip = button('わからない');
      button('わかった').click();
      const action = button('あ');
      const first = root.querySelector('[role=group] button');
      const queued = timers.get(lastTimer)!;
      now = 1000;
      queued();
      const tick = {
        text: root.querySelector('.countdown')?.textContent,
        sameCandidate: root.querySelector('[role=group] button') === first,
        sameFocus: document.activeElement === first,
      };
      const stale = timers.get(lastTimer)!;
      now = elapsed;
      oldSkip.click();
      const staleSkipIgnored = operations.length === 0
        && root.querySelector('[role=group] button') === first && timers.get(lastTimer) === stale;
      action.click();
      stale();
      action.click();
      return {
        operations, cues, tick, staleSkipIgnored, heading: root.querySelector('h1')?.textContent,
        isTimedOut: Array.from(root.querySelectorAll('p')).some((el) => el.textContent === '時間切れ'),
        remaining: root.querySelector('.countdown')?.textContent,
        progress: status.textContent,
      };
    }, elapsed);
    const accepted = elapsed < 5000;
    expect(actual).toEqual({
      staleSkipIgnored: true,
      operations: [accepted ? 'choose' : 'timeout'],
      cues: accepted ? ['reveal'] : ['reveal', 'wrong'],
      tick: { text: '残り4秒', sameCandidate: true, sameFocus: true },
      heading: accepted ? '問題 1 / 1' : '不正解',
      isTimedOut: !accepted,
      remaining: accepted ? '残り5秒' : undefined,
      progress: accepted ? '全2文字中1文字入力済み' : '',
    });
  });
}

test('accepted transitions control music and cues, and muting preserves the timer and candidates', async ({ page }) => {
  const actual = await page.evaluate(async () => {
    const mainPath = '/dist/src/main.js';
    const quizPath = '/dist/src/quiz.js';
    const { mount } = await import(mainPath) as typeof import('./main.js');
    const rules = await import(quizPath) as typeof import('./quiz.js');
    const q: Question = {
      id: 'sounds', input: 'あい', answer: 'あい', reading: 'あい', prompt: '問題', hint: null, explanation: '解説',
      source: { year: '年度', exam: '試験', section: '科目', number: 1, url: 'https://example.com/', adapted: false },
    };
    const root = document.querySelector<HTMLElement>('#fixture')!;
    const status = document.querySelector<HTMLElement>('#fixture-status')!;
    let now = 0;
    let tick: () => void = () => {};
    Object.defineProperty(performance, 'now', { value: () => now });
    Object.defineProperty(window, 'setTimeout', { value: (fn: () => void) => { tick = fn; return 1; } });
    Object.defineProperty(window, 'clearTimeout', { value: () => {} });
    const events: (string | boolean)[] = [];
    mount(root, status, [q, { ...q, id: 'second' }, { ...q, id: 'third' }, { ...q, id: 'fourth' }], rules,
      { setMusic(playing) { events.push(playing); }, playCue(cue) { events.push(cue); } });
    const btn = (label: string) => Array.from(root.querySelectorAll('button')).find(el => el.textContent === label)!;
    const select = (label: string) => btn(label).click();
    const initial = [...events];
    select('全問で開始');
    select('わかった');
    const first = btn('あ');
    const focus = document.activeElement;
    now = 1000; tick();
    select('音');
    const muted = btn('音').getAttribute('aria-pressed');
    select('音');
    const resumed = btn('音').getAttribute('aria-pressed');
    const unchanged = first === btn('あ') && document.activeElement === focus && root.querySelector('.countdown')?.textContent === '残り4秒';
    first.click();
    const second = btn('い');
    first.click();
    second.click();
    select('次へ');
    select('わかった');
    (Array.from(root.querySelectorAll<HTMLButtonElement>('[aria-label="文字候補"] button')).find(b => b.textContent !== 'あ')!).click();
    select('次へ');
    select('わからない');
    select('次へ');
    select('わかった');
    now = 6000;
    const stale = tick;
    tick();
    stale();
    select('次へ');
    select('再練習');
    return { events, initial, unchanged, muted, resumed };
  });
  expect(actual).toEqual({
    initial: [], unchanged: true, muted: 'false', resumed: 'true',
    events: [true, 'reveal', false, true, 'correct', 'reveal', 'wrong', 'reveal', 'wrong', false, true],
  });
});

test('screen displays a scored summary with the correct portrait and decoration', async ({ page }) => {
  const actual = await page.evaluate(async () => {
    const path = '/dist/src/main.js';
    const quizPath = '/dist/src/quiz.js';
    const { mount } = await import(path) as typeof import('./main.js');
    const rules = await import(quizPath) as typeof import('./quiz.js');
    const status = document.querySelector<HTMLElement>('#fixture-status')!;
    return ([['pass', 1], ['pass', 0], ['fail', null], [null, null]] as const).map(([verdict, pointsToSpecial]) => {
      const root = document.createElement('main');
      document.body.append(root);
      mount(root, status, [], { ...rules, summarize: () => ({ correct: 6, total: 10, retryable: 4, penalty: verdict === 'fail' ? 8 : 0, score: verdict === 'fail' ? -2 : pointsToSpecial === 0 ? 9 : 6, verdict, pointsToSpecial }) });
      const readPortrait = () => {
        const images = root.querySelectorAll<HTMLImageElement>('img.quiz-companion');
        const img = images[0];
        return [images.length, img?.src.split('/').at(-1), img?.alt, img?.tabIndex,
          img?.parentElement?.style.backgroundImage.endsWith('/companion-room.webp")'), img?.parentElement?.tabIndex];
      };
      const intro = readPortrait();
      root.querySelector('button')!.click();
      const observed = {
        intro, image: readPortrait(),
        score: Array.from(root.querySelectorAll('p')).map(p => p.textContent).slice(0, 3),
        verdict: root.querySelector('.quiz-verdict')?.textContent ?? null,
        reward: Array.from(root.querySelectorAll('p'), p => p.textContent).find(t => t?.startsWith('特別演出')) ?? null,
        pose: root.querySelector('.quiz-companion')?.getAttribute('data-pose'),
        fireworks: root.querySelectorAll('.quiz-fireworks').length,
      };
      root.remove();
      return observed;
    });
  });
  expect(actual).toEqual([
    { intro: [1, 'companion-neutral.webp', '', -1, true, -1], image: [1, 'companion-happy.webp', '', -1, true, -1], score: ['正解 6 / 10 問', 'ペナルティ 0 点', '得点 6 点'], verdict: '合格', reward: '特別演出まであと1点', pose: 'happy', fireworks: 1 },
    { intro: [1, 'companion-neutral.webp', '', -1, true, -1], image: [1, 'companion-special.webp', '', -1, true, -1], score: ['正解 6 / 10 問', 'ペナルティ 0 点', '得点 9 点'], verdict: '合格', reward: '特別演出達成', pose: 'special', fireworks: 1 },
    { intro: [1, 'companion-neutral.webp', '', -1, true, -1], image: [1, 'companion-sad.webp', '', -1, true, -1], score: ['正解 6 / 10 問', 'ペナルティ 8 点', '得点 -2 点'], verdict: '不合格', reward: null, pose: 'sad', fireworks: 0 },
    { intro: [1, 'companion-neutral.webp', '', -1, true, -1], image: [1, 'companion-neutral.webp', '', -1, true, -1], score: ['正解 6 / 10 問', 'ペナルティ 0 点', '得点 6 点'], verdict: null, reward: null, pose: 'neutral', fireworks: 0 },
  ]);
});

test('each question result chooses only its own portrait, then returns to cheering', async ({ page }) => {
  const actual = await page.evaluate(async () => {
    const path = '/dist/src/main.js';
    const { mount } = await import(path) as typeof import('./main.js');
    const q: Question = {
      id: 'pose', input: 'A', answer: 'A', reading: 'えー', prompt: '確認用', hint: null, explanation: '解説',
      source: { year: '年度', exam: '試験', section: '科目', number: 1, url: 'https://example.com/', adapted: false },
    };
    const root = document.querySelector<HTMLElement>('#fixture')!;
    const status = document.querySelector<HTMLElement>('#fixture-status')!;
    const core = { mode: 'practice' as const, queue: [q, q], index: 0, attempts: [] };
    const states = [['correct', false], ['wrong', false], ['wrong', true], ['skipped', false]] as const;
    const result = [];
    for (const [outcome, timedOut] of states) {
      const end: QuizState = { ...core, phase: 'result', outcome, timedOut, question: q };
      const thinking: QuizState = { ...core, index: 1, phase: 'thinking', question: q, token: Symbol() };
      const stay = (state: QuizState) => state;
      const quiz: QuizActions = {
        start: () => end, next: () => thinking, reveal: stay, timeout: stay, choose: stay, skip: stay, retry: stay,
        summarize: () => ({ correct: 0, total: 2, retryable: 0, penalty: 0, score: 0, verdict: null, pointsToSpecial: null }),
      };
      mount(root, status, [q], quiz);
      const click = (text: string) => Array.from(root.querySelectorAll('button')).find(b => b.textContent === text)!.click();
      const images = () => Array.from(root.querySelectorAll<HTMLImageElement>('img.quiz-companion'), img => img.src.split('/').at(-1));
      click('全問で開始');
      const after = images();
      click('次へ');
      result.push([after, images()]);
    }
    return result;
  });
  expect(actual).toEqual(['correct', 'wrong', 'wrong', 'cheer'].map(pose => [
    ['companion-' + pose + '.webp'], ['companion-cheer.webp'],
  ]));
});
