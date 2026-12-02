import { expect, test } from '@playwright/test';

test('audio is lazy, loops once, ducks for the three cues, stops and resumes', async ({ page }) => {
  await page.goto('/');
  const actual = await page.evaluate(async () => {
    const path = '/dist/src/sound.js';
    const { createQuizSound } = await import(path) as typeof import('./sound.js');
    let instances = 0, clock = 0, next = 0, musicDucks = 0, stopped = 0;
    let complete = () => {};
    let reject = () => {};
    let intervals = new Map<number, () => void>();
    const tones: Array<{ frequency: number; wave: string }> = [];
    class Context {
      state = 'suspended';
      destination = {};
      gains = 0;
      constructor() { instances++; }
      get currentTime() { return clock; }
      createGain() {
        const output = this.gains++ === 0;
        return { connect() {}, disconnect() {}, gain: {
          setValueAtTime(value: number) { if (output && value === .27) musicDucks++; },
          cancelScheduledValues() {}, exponentialRampToValueAtTime() {}, linearRampToValueAtTime() {},
        } };
      }
      createOscillator() {
        let frequency = 0;
        return {
          type: '',
          frequency: { setValueAtTime(value: number) { frequency = value; }, exponentialRampToValueAtTime() {} },
          connect() {}, start() { tones.push({ frequency, wave: this.type }); },
          stop(at?: number) { if (at === undefined) stopped++; },
        };
      }
      resume() {
        return new Promise<void>((resolve, fail) => {
          complete = () => { this.state = 'running'; resolve(); };
          reject = () => fail(new Error('blocked'));
        });
      }
    }
    Object.defineProperty(window, 'AudioContext', { configurable: true, value: Context });
    Object.defineProperty(window, 'setInterval', { value: (fn: () => void) => { intervals.set(++next, fn); return next; } });
    Object.defineProperty(window, 'clearInterval', { value: (id: number) => { intervals.delete(id); } });
    const sound = createQuizSound();
    const lazy = instances === 0;
    sound.setMusic(true);
    sound.playCue('correct');
    const pendingSilent = tones.length === 0;
    sound.setMusic(false);
    complete();
    await Promise.resolve();
    const canceled = tones.length === 0 && intervals.size === 0;
    sound.setMusic(true);
    const opening = tones.length;
    sound.setMusic(true);
    const single = intervals.size === 1 && tones.length === opening && opening > 0;
    const interval = intervals.values().next().value!;
    for (let i = 1; i < 126; i++) { clock = i / 20; interval(); }
    const looped = tones.length > 60 && tones.filter(t => t.frequency === tones[0].frequency && t.wave === 'triangle').length > 2;
    const beforeCues = tones.length;
    sound.playCue('reveal'); sound.playCue('correct'); sound.playCue('wrong');
    const cueTones = tones.slice(beforeCues);
    sound.setMusic(false);
    sound.playCue('wrong');
    const fullyStopped = intervals.size === 0 && stopped > 0 && tones.length === beforeCues + cueTones.length;
    sound.setMusic(true);
    const restarted = intervals.size === 1 && tones.at(-3)?.frequency === tones[0].frequency;
    sound.setMusic(false);
    const blocked = createQuizSound();
    blocked.setMusic(true);
    reject();
    await Promise.resolve(); await Promise.resolve();
    blocked.playCue('reveal');
    const rejected = intervals.size === 0;
    Object.defineProperty(window, 'AudioContext', { configurable: true, value: undefined });
    createQuizSound().setMusic(true);
    return { lazy, pendingSilent, canceled, single, looped, cueTones, musicDucks, fullyStopped, restarted, rejected };
  });
  expect(actual).toEqual({
    lazy: true, pendingSilent: true, canceled: true, single: true, looped: true,
    cueTones: [
      { frequency: 659, wave: 'sine' }, { frequency: 988, wave: 'sine' },
      { frequency: 784, wave: 'sine' }, { frequency: 1047, wave: 'sine' }, { frequency: 1568, wave: 'sine' },
      { frequency: 147, wave: 'sawtooth' }, { frequency: 139, wave: 'sawtooth' },
    ],
    musicDucks: 6, fullyStopped: true, restarted: true, rejected: true,
  });
});
