import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.route('**/reward-unit-host', route => route.fulfill({
    contentType: 'text/html',
    body: '<main id="target"><img class="quiz-companion" alt=""></main>',
  }));
  await page.goto('/reward-unit-host');
});

test('a cancelled pending voice is not replayed and a removed view never draws a delayed image', async ({ page }) => {
  const calls = await page.evaluate(async () => {
    const { startSpecialReward } = await import('/dist/src/special-reward.js' as string) as typeof import('./special-reward.js');
    const target = document.querySelector<HTMLElement>('#target')!;
    const calls: string[] = [];
    let done!: () => void;
    HTMLMediaElement.prototype.play = function () {
      calls.push('play ' + this.src.split('/').at(-1));
      return new Promise<void>(resolve => { done = resolve; });
    };
    HTMLMediaElement.prototype.pause = function () { calls.push('pause'); };
    HTMLMediaElement.prototype.load = function () { calls.push('load:' + this.getAttribute('src')); };
    const reward = startSpecialReward(target, true);
    reward.stopVoice();
    reward.stopSpecialReward();
    reward.stopSpecialReward();
    done();
    await Promise.resolve();
    return calls;
  });
  expect(calls).toEqual(['play special-pass-voice.mp3', 'pause', 'load:null']);
  await expect(page.locator('canvas')).toHaveCount(0);
});

test('disabled audio and missing artwork keep the still usable', async ({ page }) => {
  await page.route('**/companion-special-turn.webp', route => route.abort());
  const req = page.waitForRequest('**/companion-special-turn.webp');
  expect(await page.evaluate(async () => {
    const { startSpecialReward } = await import('/dist/src/special-reward.js' as string) as typeof import('./special-reward.js');
    let calls = 0;
    HTMLMediaElement.prototype.play = async function () { calls++; };
    startSpecialReward(document.querySelector<HTMLElement>('#target')!, false);
    return calls;
  })).toBe(0);
  await req;
  await expect(page.locator('.quiz-companion')).not.toHaveClass(/quiz-reward-still-hidden/);
  await expect(page.locator('canvas')).toHaveCount(0);
});

test('eight visibly distinct frames advance once, with the final frame held', async ({ page }) => {
  await page.clock.install();
  await page.evaluate(async () => {
    const module = await import('/dist/src/special-reward.js' as string) as typeof import('./special-reward.js');
    const scene = document.querySelector<HTMLElement>('#target')!;
    const recorded: Array<[string | undefined, string]> = [];
    function record() {
      const frame = scene.querySelector('canvas');
      const index = frame?.dataset.frame;
      if (frame && recorded.at(-1)?.[0] !== index) recorded.push([index, frame.toDataURL()]);
    }
    new MutationObserver(record).observe(scene, { attributes:true, childList:true, subtree:true, attributeFilter:['data-frame'] });
    module.startSpecialReward(scene, false);
    Object.assign(window, { rewardSequence: recorded });
  });
  await expect(page.locator('canvas')).toHaveAttribute('data-frame', '0');
  await page.clock.runFor(3000);
  await expect(page.locator('canvas')).toHaveAttribute('data-frame', '7');
  await page.clock.runFor(3000);
  const sequence = await page.evaluate(() => {
    const frames = (window as unknown as {rewardSequence:Array<[string,string]>}).rewardSequence;
    return { order:frames.map(x=>x[0]), distinct:new Set(frames.map(x=>x[1])).size };
  });
  expect(sequence).toEqual({ order:['0','1','2','3','4','5','6','7'],distinct:8 });
});
