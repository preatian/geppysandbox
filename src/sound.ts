export type Cue = 'reveal' | 'correct' | 'wrong';

export type QuizSound = {
  setMusic(playing: boolean): void;
  playCue(cue: Cue): void;
};

const cueNotes = {
  reveal: [[659, 0, .085], [988, .075, .15]],
  correct: [[784, 0, .14], [1047, .13, .27], [1568, .13, .16]],
  wrong: [[147, 0, .25], [139, .035, .23]],
} as const;
const beat = 60 / 160;
const melody = [
  72, 75, 79, 75, 82, 79, 75, 79, 72, 75, 79, 84, 82, 79, 75, 70,
  70, 74, 77, 74, 81, 77, 74, 77, 68, 72, 75, 77, 79, 82, 83, 79,
];
const bass = [36, 36, 39, 39, 34, 34, 32, 31];
const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

export function createQuizSound(): QuizSound {
  let context: AudioContext | undefined;
  let music: GainNode | undefined;
  let effects: GainNode | undefined;
  let generation = 0;
  let requested = false;
  let timer: number | undefined;
  let step = 0;
  let nextNote = 0;
  let duckUntil = 0;
  const notes = new Set<OscillatorNode>();

  function note(
    ctx: AudioContext, output: GainNode, frequency: number, at: number, duration: number,
    volume: number, wave: OscillatorType, endFrequency = frequency,
  ): void {
    const oscillator = ctx.createOscillator();
    const envelope = ctx.createGain();
    oscillator.type = wave;
    oscillator.frequency.setValueAtTime(frequency, at);
    oscillator.frequency.exponentialRampToValueAtTime(endFrequency, at + duration);
    envelope.gain.setValueAtTime(0, at);
    envelope.gain.linearRampToValueAtTime(volume, at + .007);
    envelope.gain.exponentialRampToValueAtTime(.0001, at + duration);
    oscillator.connect(envelope);
    envelope.connect(output);
    notes.add(oscillator);
    oscillator.onended = () => {
      notes.delete(oscillator);
      oscillator.disconnect();
      envelope.disconnect();
    };
    oscillator.start(at);
    oscillator.stop(at + duration);
  }

  function fillMusic(ctx: AudioContext, output: GainNode): void {
    if (ctx.state !== 'running') return;
    const now = ctx.currentTime;
    if (nextNote < now) nextNote = now + .015;
    while (nextNote < now + .16) {
      note(ctx, output, hz(melody[step]), nextNote, .13, .08, 'triangle');
      if (step % 2 === 0) {
        note(ctx, output, hz(bass[Math.floor(step / 4)]), nextNote, .17, .16, 'triangle');
        note(ctx, output, step % 4 === 0 ? 104 : 370, nextNote, .075, .11, 'sine', step % 4 === 0 ? 44 : 120);
      }
      step = (step + 1) % melody.length;
      nextNote += beat / 2;
    }
  }

  function setMusic(playing: boolean): void {
    if (!playing) {
      generation++;
      requested = false;
      if (timer !== undefined) window.clearInterval(timer);
      timer = undefined;
      for (const oscillator of notes) oscillator.stop();
      notes.clear();
      return;
    }
    if (requested) return;
    requested = true;
    const request = ++generation;
    const reset = () => { if (generation === request) requested = false; };
    try {
      if (!context) {
        const ctx = new AudioContext();
        music = ctx.createGain();
        effects = ctx.createGain();
        music.connect(ctx.destination);
        effects.connect(ctx.destination);
        context = ctx;
      }
      const ctx = context;
      const output = music!;
      const start = () => {
        if (generation !== request) return;
        if (ctx.state !== 'running') { reset(); return; }
        output.gain.cancelScheduledValues(ctx.currentTime);
        output.gain.setValueAtTime(1, ctx.currentTime);
        duckUntil = 0;
        step = 0;
        nextNote = ctx.currentTime + .015;
        fillMusic(ctx, output);
        timer = window.setInterval(() => fillMusic(ctx, output), 44);
      };
      if (ctx.state === 'running') start();
      else void ctx.resume().then(start).catch(reset);
    } catch {
      reset();
    }
  }

  function playCue(cue: Cue): void {
    const ctx = context;
    if (!ctx || ctx.state !== 'running' || timer === undefined || !music || !effects) return;
    const now = ctx.currentTime;
    const sequence = cueNotes[cue];
    duckUntil = Math.max(duckUntil, now + Math.max(...sequence.map(([, offset, length]) => offset + length)));
    music.gain.cancelScheduledValues(now);
    music.gain.setValueAtTime(.27, now);
    music.gain.setValueAtTime(.27, duckUntil);
    music.gain.linearRampToValueAtTime(1, duckUntil + .08);
    for (const [frequency, offset, length] of sequence) {
      note(ctx, effects, frequency, now + offset, length, cue === 'wrong' ? .12 : .17, cue === 'wrong' ? 'sawtooth' : 'sine');
    }
  }

  return { setMusic, playCue };
}
