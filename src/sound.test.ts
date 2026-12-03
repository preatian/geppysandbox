import { expect, test } from '@playwright/test';

test('audio preparation is lazy, reusable, cancelable, and independent from one-shot cues', async ({ page }) => {
  await page.goto('/');
  const actual = await page.evaluate(async () => {
    const path = '/dist/src/sound.js';
    const { createQuizSound } = await import(path) as typeof import('./sound.js');
    const flush = async () => { for (let i = 0; i < 12; i++) await Promise.resolve(); };
    const buffers: Array<() => void> = [];
    const requests: Array<(ok: boolean) => void> = [];
    const resumes: Array<(ok: boolean) => void> = [];
    const paths: string[] = [];
    const musicDucks: number[] = [];
    const tones: Array<{ frequency: number; wave: string }> = [];
    const starts: boolean[] = [];
    let instances = 0, musicStops = 0, cueStops = 0, decodeFails = false;
    class Context {
      state = 'suspended';
      destination = {};
      currentTime = 0;
      gains = 0;
      constructor() { instances++; }
      createGain() {
        const isBgm = this.gains++ === 0;
        return { connect() {}, disconnect() {}, gain: {
          setValueAtTime(value: number) { if (isBgm) musicDucks.push(value); },
          cancelScheduledValues() {}, exponentialRampToValueAtTime() {}, linearRampToValueAtTime() {},
        } };
      }
      createOscillator() {
        let frequency = 0;
        return {
          type: '',
          frequency: { setValueAtTime(value: number) { frequency = value; }, exponentialRampToValueAtTime() {} },
          connect() {}, start() { tones.push({ frequency, wave: this.type }); },
          stop(at?: number) { if (at === undefined) cueStops++; },
        };
      }
      createBufferSource() {
        return {
          loop: false, buffer: undefined, connect() {}, disconnect() {},
          start() { starts.push(this.loop && Boolean(this.buffer)); },
          stop() { musicStops++; },
        };
      }
      decodeAudioData() {
        return new Promise((resolve, reject) => buffers.push(() =>
          decodeFails ? reject(new Error('undecodable')) : resolve({ duration: 1 })));
      }
      resume() {
        return new Promise<void>((resolve, fail) => resumes.push(ok => {
          if (!ok) { fail(new Error('blocked')); return; }
          this.state = 'running'; resolve();
        }));
      }
    }
    Object.defineProperty(window, 'AudioContext', { configurable: true, value: Context });
    Object.defineProperty(window, 'fetch', { configurable: true, value: (url: URL) => {
      paths.push(url.pathname);
      return new Promise(resolve => requests.push(ok => resolve({ ok, arrayBuffer: async () => new ArrayBuffer(1) })));
    } });
    const sound = createQuizSound();
    const lazy = instances === 0 && paths.length === 0;
    sound.setMusic(true);
    sound.playCue('correct');
    const pendingSilent = tones.length === 0;
    resumes.shift()!(true);
    await flush();
    sound.playCue('reveal');
    const cueWhileFetching = tones.length === 2;
    sound.setMusic(false);
    sound.setMusic(true);
    requests.shift()!(true);
    await flush();
    buffers.shift()!();
    await flush();
    const latestOnly = starts.length === 1 && paths.length === 1 && starts.every(Boolean);
    sound.setMusic(true);
    await flush();
    const single = starts.length === 1;
    tones.length = 0;
    const beforeDucks = musicDucks.filter(value => value === .27).length;
    sound.playCue('reveal'); sound.playCue('correct'); sound.playCue('wrong');
    const cueTones = tones.slice();
    const threeDucks = musicDucks.filter(value => value === .27).length - beforeDucks === 6;
    sound.setMusic(false);
    sound.playCue('wrong');
    const fullyStopped = musicStops === 1 && cueStops > 0 && tones.length === cueTones.length;
    sound.setMusic(true);
    await flush();
    const cached = paths.length === 1 && starts.length === 2;
    sound.setMusic(false);

    const canceled = createQuizSound();
    canceled.setMusic(true);
    canceled.setMusic(false);
    resumes.shift()!(true);
    requests.shift()!(true);
    await flush();
    buffers.shift()!();
    await flush();
    const staysOff = starts.length === 2;

    const failing = createQuizSound();
    failing.setMusic(true);
    resumes.shift()!(true);
    requests.shift()!(false);
    await flush();
    const httpFailure = starts.length === 2;
    const beforeErrorCue = tones.length;
    failing.playCue('wrong');
    const cueAfterFailure = tones.length === beforeErrorCue + 2;
    failing.setMusic(false);
    failing.setMusic(true);
    requests.shift()!(true);
    await flush();
    decodeFails = true;
    buffers.shift()!();
    await flush();
    const decodeFailure = starts.length === 2;
    failing.setMusic(false);
    failing.setMusic(true);
    requests.shift()!(true);
    await flush();
    decodeFails = false;
    buffers.shift()!();
    await flush();
    const recovered = starts.length === 3;
    failing.setMusic(false);

    const blocked = createQuizSound();
    blocked.setMusic(true);
    resumes.shift()!(false);
    requests.shift()!(true);
    await flush();
    buffers.shift()!();
    await flush();
    const beforeBlockedCue = tones.length;
    blocked.playCue('reveal');
    const rejected = starts.length === 3 && tones.length === beforeBlockedCue;
    Object.defineProperty(window, 'AudioContext', { configurable: true, value: undefined });
    createQuizSound().setMusic(true);
    return { lazy, pendingSilent, cueWhileFetching, latestOnly, single, cueTones, threeDucks, fullyStopped,
      cached, staysOff, httpFailure, cueAfterFailure, decodeFailure, recovered, rejected,
      relative: paths.every(path => path === '/dist/src/practice-bgm.mp3') };
  });
  expect(actual).toEqual({
    lazy: true, pendingSilent: true, cueWhileFetching: true, latestOnly: true, single: true,
    cueTones: [
      { frequency: 659, wave: 'sine' }, { frequency: 988, wave: 'sine' },
      { frequency: 784, wave: 'sine' }, { frequency: 1047, wave: 'sine' }, { frequency: 1568, wave: 'sine' },
      { frequency: 147, wave: 'sawtooth' }, { frequency: 139, wave: 'sawtooth' },
    ],
    threeDucks: true, fullyStopped: true, cached: true, staysOff: true, httpFailure: true,
    cueAfterFailure: true, decodeFailure: true, recovered: true, rejected: true, relative: true,
  });
});
