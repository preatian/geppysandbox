const turnUrl = new URL('./companion-special-turn.webp', import.meta.url).href;
const voiceUrl = new URL('./special-pass-voice.mp3', import.meta.url).href;
const frameStarts = [0, 15, 19, 22, 26, 30, 33, 80] as const;
const finalFrame = frameStarts.length - 1;

export interface SpecialReward {
  stopVoice(): void;
  stopSpecialReward(): void;
}

export function startSpecialReward(portrait: HTMLElement, soundEnabled: boolean): SpecialReward {
  const doc = portrait.ownerDocument;
  const win = doc.defaultView;
  if (!win) return { stopVoice() {}, stopSpecialReward() {} };
  const motion = win.matchMedia('(prefers-reduced-motion: reduce)');
  let stopped = false;
  let paintTimer: number | undefined;
  let playing: HTMLAudioElement | undefined;
  let frame = -1;
  const still = portrait.querySelector<HTMLElement>('.quiz-companion');
  const target = doc.createElement('canvas');
  const pen = target.getContext('2d');
  const atlas = doc.createElement('img');

  function stopVoice(): void {
    const audio = playing;
    playing = undefined;
    if (!audio) return;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
  }

  function stopSpecialReward(): void {
    if (stopped) return;
    stopped = true;
    stopVoice();
    if (paintTimer !== undefined) win!.cancelAnimationFrame(paintTimer);
    paintTimer = undefined;
    motion.removeEventListener('change', reduceMotion);
    target.remove();
    still?.classList.remove('quiz-reward-still-hidden');
    atlas.removeAttribute('src');
  }

  function reduceMotion(): void {
    if (stopped || !motion.matches || !target.isConnected) return;
    if (paintTimer !== undefined) win!.cancelAnimationFrame(paintTimer);
    paintTimer = undefined;
    showFrame(finalFrame);
  }

  function showFrame(index: number): void {
    if (!pen || frame === index) return;
    frame = index;
    const x = (index % 4) * target.width;
    const y = Math.floor(index / 4) * target.height;
    pen.clearRect(0, 0, target.width, target.height);
    pen.drawImage(atlas, x, y, target.width, target.height, 0, 0, target.width, target.height);
    target.dataset.frame = String(index);
  }

  function advanceFrame(elapsedMs: number, start: number): void {
    if (stopped || !portrait.isConnected) return;
    const tick = Math.max(0, Math.floor(elapsedMs * 30 / 1000));
    let index = finalFrame;
    while (index > 0 && frameStarts[index] > tick) index--;
    showFrame(index);
    if (index !== finalFrame) {
      paintTimer = win!.requestAnimationFrame(now => advanceFrame(now - start, start));
    } else {
      paintTimer = undefined;
    }
  }

  if (pen) {
    atlas.addEventListener('load', () => {
      if (stopped || !portrait.isConnected || atlas.naturalWidth % 4 !== 0 ||
          atlas.naturalHeight % 2 !== 0 || atlas.naturalWidth === 0 ||
          atlas.naturalHeight * 4 !== atlas.naturalWidth * 3) return;
      target.width = atlas.naturalWidth / 4;
      target.height = atlas.naturalHeight / 2;
      target.className = 'quiz-reward-frame';
      target.setAttribute('aria-hidden', 'true');
      portrait.append(target);
      still?.classList.add('quiz-reward-still-hidden');
      motion.addEventListener('change', reduceMotion);
      if (motion.matches) showFrame(finalFrame);
      else {
        showFrame(0);
        const start = win.performance.now();
        paintTimer = win.requestAnimationFrame(now => advanceFrame(now - start, start));
      }
    }, { once: true });
    atlas.src = turnUrl;
  }
  if (soundEnabled) {
    const audio = doc.createElement('audio');
    playing = audio;
    audio.preload = 'auto';
    audio.src = voiceUrl;
    audio.addEventListener('ended', () => { if (playing === audio) stopVoice(); }, { once: true });
    audio.addEventListener('error', () => { if (playing === audio) stopVoice(); }, { once: true });
    void audio.play().catch(() => { if (playing === audio) stopVoice(); });
  }
  return { stopVoice, stopSpecialReward };
}
