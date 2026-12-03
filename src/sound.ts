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
export function createQuizSound(): QuizSound {
  let context: AudioContext | undefined;
  let music: GainNode | undefined;
  let effects: GainNode | undefined;
  let generation = 0;
  let requested = false;
  let source: AudioBufferSourceNode | undefined;
  let pending: Promise<AudioBuffer> | undefined;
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

  function loadMusic(ctx: AudioContext): Promise<AudioBuffer> {
    if (!pending) {
      pending = fetch(new URL('./practice-bgm.mp3', import.meta.url))
        .then((response) => {
          if (!response.ok) throw new Error('Unable to load practice BGM');
          return response.arrayBuffer();
        })
        .then((bytes) => ctx.decodeAudioData(bytes))
        .catch((error: unknown) => {
          pending = undefined;
          throw error;
        });
    }
    return pending;
  }

  function setMusic(playing: boolean): void {
    if (!playing) {
      generation++;
      requested = false;
      if (source) {
        source.stop();
        source.disconnect();
        source = undefined;
      }
      for (const oscillator of notes) oscillator.stop();
      notes.clear();
      return;
    }
    if (requested) return;
    requested = true;
    const request = ++generation;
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
      const ready = ctx.state === 'running' ? Promise.resolve() : ctx.resume();
      output.gain.cancelScheduledValues(ctx.currentTime);
      output.gain.setValueAtTime(1, ctx.currentTime);
      duckUntil = 0;
      void Promise.all([ready, loadMusic(ctx)]).then(([, buffer]) => {
        if (generation !== request || ctx.state !== 'running') return;
        const loop = ctx.createBufferSource();
        loop.buffer = buffer;
        loop.loop = true;
        loop.connect(output);
        try {
          loop.start();
          source = loop;
        } catch {
          loop.disconnect();
        }
      }).catch(() => {});
    } catch {
      // Audio is optional; playback setup must not interrupt the quiz.
    }
  }

  function playCue(cue: Cue): void {
    const ctx = context;
    if (!requested || !ctx || ctx.state !== 'running' || !music || !effects) return;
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
