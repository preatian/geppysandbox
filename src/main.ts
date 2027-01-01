import { banks, learningModes, modeLabels } from './question-banks.js';
import * as rules from './quiz.js';
import { createQuizSound, type QuizSound } from './sound.js';
import { startSpecialReward, type SpecialReward } from './special-reward.js';
import type { LearningMode, QuestionBanks, QuestionSource, QuizState, RoundLength } from './types.js';

const letterTimeMs = 5000;

type CompanionPose = 'neutral' | 'cheer' | 'happy' | 'sad' | 'correct' | 'wrong' | 'special';

const fireworksSvg = `<svg xmlns="http://www.w3.org/2000/svg" class="quiz-fireworks" viewBox="0 0 240 104" width="240" height="104" aria-hidden="true" focusable="false">
  <path fill="#f4aa23" d="m48 12 5 13 14 1-11 8 3 14-11-8-11 8 3-14-11-8 14-1zm149 31 4 10 11 1-8 7 2 10-9-6-9 6 3-10-8-7 10-1z"/>
  <path fill="#c95591" d="m118 5 4 9 10 3-9 4-5 10-4-10-9-4 9-3zm34 52 6 13 14 3-13 7-7 14-5-14-13-7 13-3z"/>
  <path fill="none" stroke="#4b9f99" stroke-width="3" stroke-linecap="round" d="m13 52 10-5m48-25 8-8m-1 46 10 6m26-22 5 7m65-32 9-9m26 22 8-6m-13 55 10 8m-103-14-9 7"/>
  <g fill="#8d62cb"><circle cx="17" cy="29" r="3"/><circle cx="79" cy="42" r="3"/><circle cx="171" cy="49" r="3"/><circle cx="220" cy="48" r="3"/><circle cx="184" cy="83" r="3"/></g>
</svg>`;

type View = { phase: 'intro'; bankSize: number; token: symbol } | QuizState;
type Action =
  | { type: 'start'; length: RoundLength; token: symbol }
  | { type: 'selectMode'; mode: LearningMode; token: symbol }
  | { type: 'next' | 'retry' | 'newRound' | 'toggleSound' }
  | { type: 'choose'; char: string; token: symbol }
  | { type: 'reveal' | 'skip'; token: symbol };

export type QuizActions = Pick<typeof rules, 'start' | 'reveal' | 'choose' | 'timeout' | 'skip' | 'next' | 'retry' | 'summarize'>;

export function mount(root: HTMLElement, status: HTMLElement, banks: QuestionBanks, quiz: QuizActions = rules, sound: QuizSound = createQuizSound()): void {
  let learningMode: LearningMode = 'fe';
  let view: View = { phase: 'intro', bankSize: banks.fe.length, token: Symbol() };
  let soundEnabled = true;
  let specialReward: SpecialReward | undefined;
  const inRound = (phase: View['phase']) => phase !== 'intro' && phase !== 'summary';
  let countdown: { token: symbol; deadline: number; timer?: number } | undefined;

  function show(nextView: View): void {
    if (nextView === view) return;
    if (countdown) window.clearTimeout(countdown.timer);
    countdown = undefined;
    const previous = view;
    if (previous.phase === 'summary' && nextView.phase !== 'summary') {
      specialReward?.stopSpecialReward();
      specialReward = undefined;
    }
    view = nextView;
    render(root, status, previous, view, dispatch);
    if (view.phase === 'question') {
      countdown = { token: view.token, deadline: performance.now() + letterTimeMs };
      updateCountdown(view.token);
    }
    if (soundEnabled) {
      if (!inRound(previous.phase) && inRound(nextView.phase)) sound.setMusic(true);
      if (inRound(previous.phase) && !inRound(nextView.phase)) sound.setMusic(false);
      if (previous.phase === 'thinking' && nextView.phase === 'question') sound.playCue('reveal');
      if (nextView.phase === 'result' && (nextView.outcome === 'correct' || nextView.outcome === 'wrong')) {
        sound.playCue(nextView.outcome);
      }
    }
    if (previous.phase !== 'summary' && nextView.phase === 'summary') {
      const scene = root.querySelector<HTMLElement>('.quiz-scene[data-reward="special"]');
      if (scene) specialReward = startSpecialReward(scene, soundEnabled);
    }
  }

  function updateCountdown(token: symbol): void {
    if (!countdown || countdown.token !== token || view.phase !== 'question' || view.token !== token) return;
    const remaining = countdown.deadline - performance.now();
    if (remaining <= 0) {
      show(quiz.timeout(view, token));
      return;
    }
    const seconds = Math.ceil(remaining / 1000);
    const display = root.querySelector('.countdown');
    if (display && display.textContent !== '残り' + seconds + '秒') display.textContent = '残り' + seconds + '秒';
    countdown.timer = window.setTimeout(() => updateCountdown(token), Math.ceil(remaining - (seconds - 1) * 1000));
  }

  function dispatch(action: Action): void {
    if (action.type === 'toggleSound') {
      soundEnabled = !soundEnabled;
      root.querySelector('.sound-toggle')?.setAttribute('aria-pressed', String(soundEnabled));
      if (!soundEnabled) specialReward?.stopVoice();
      if (!soundEnabled || inRound(view.phase)) sound.setMusic(soundEnabled);
      return;
    }
    if (action.type === 'selectMode' || action.type === 'start') {
      if (view.phase !== 'intro' || action.token !== view.token) return;
      if (action.type === 'selectMode') {
        if (action.mode === learningMode || !learningModes.includes(action.mode)) return;
        learningMode = action.mode;
        show({ phase: 'intro', bankSize: banks[learningMode].length, token: Symbol() });
      } else if (view.bankSize > 0 && (action.length === 'all' || (action.length === 10 || action.length === 30) && action.length <= view.bankSize)) {
        show(quiz.start(banks[learningMode], action.length));
      }
      return;
    }
    if (action.type === 'skip' && view.phase !== 'thinking') return;
    if ('token' in action) {
      if ((view.phase !== 'thinking' && view.phase !== 'question') || view.token !== action.token) return;
      if (view.phase === 'question' && countdown?.token === action.token && performance.now() >= countdown.deadline) {
        updateCountdown(action.token);
        return;
      }
    }
    let nextView: View;
    if (view.phase === 'intro') return;
    else {
      switch (action.type) {
        case 'reveal': nextView = quiz.reveal(view, action.token); break;
        case 'choose': nextView = quiz.choose(view, action.char, action.token); break;
        case 'skip': nextView = quiz.skip(view, action.token); break;
        case 'next': nextView = quiz.next(view); break;
        case 'retry': nextView = quiz.retry(view); break;
        case 'newRound':
          if (view.phase !== 'summary') return;
          nextView = { phase: 'intro', bankSize: banks[learningMode].length, token: Symbol() };
          break;
      }
    }
    show(nextView);
  }
  render(root, status, null, view, dispatch);

  function render(
    root: HTMLElement, status: HTMLElement, previous: View | null, view: View,
    dispatch: (action: Action) => void,
  ): void {
    const document = root.ownerDocument;
    const heading = document.createElement('h1');
    heading.tabIndex = -1;
    const body = document.createDocumentFragment();
    const header = document.createElement('header');
    header.className = 'quiz-header';
    header.append(heading);
    body.append(header);
    let pose: CompanionPose = view.phase === 'intro' ? 'neutral' : 'cheer';

    const paragraph = (text: string, target: ParentNode = body) => {
      const p = document.createElement('p');
      p.textContent = text;
      target.append(p);
      return p;
    };
    const button = (label: string, action: Action, target: ParentNode = body) => {
      const el = document.createElement('button');
      el.type = 'button';
      el.textContent = label;
      el.addEventListener('click', () => dispatch(action));
      target.append(el);
      return el;
    };

    let selectedModeButton: HTMLButtonElement | undefined;
    let firstCandidate: HTMLButtonElement | undefined;
    function renderSlots(position: number) {
      if (view.phase !== 'thinking' && view.phase !== 'question') return;
      const slots = document.createElement('div');
      slots.className = 'slots';
      slots.setAttribute('aria-label', '解答欄');
      for (const value of rules.answerSlots(view.question, position)) {
        const slot = document.createElement('span');
        slot.textContent = value.text;
        if (value.fixed) {
          slot.dataset.fixed = 'true';
          if (value.text === ' ') slot.setAttribute('aria-label', '空白');
        }
        slots.append(slot);
      }
      body.append(slots);
    }
    function appendCitation(source: QuestionSource) {
      const link = (target: ParentNode, label: string, url: string) => {
        const a = document.createElement('a');
        try {
          if (url.startsWith('https://') && new URL(url).protocol === 'https:') a.href = url;
        } catch { /* invalid source URL stays plain text */ }
        a.textContent = label;
        target.append(a);
      };
      if (!('kind' in source)) {
        const citation = paragraph('出典：' + [source.year, source.period, source.exam, source.section, '問' + source.number].filter(Boolean).join(' ') + ' ');
        link(citation, '元資料', source.url);
        if (source.adapted) citation.append('（加工）');
        return;
      }
      const citation = paragraph('出典：' + (source.kind === 'original' ? '独自問題' : '公式過去問') + ' OSS-DB Silver ' + source.topic +
        (source.version ? ' PostgreSQL ' + source.version : '') + ' ');
      if (source.kind === 'past') {
        citation.append(source.year + ' ' + source.exam + ' 問' + source.number + ' ');
        link(citation, '原問', source.pastUrl);
        if (source.adapted) citation.append('（加工）');
        citation.append(' ');
      }
      link(citation, '根拠資料', source.url);
      if (source.sampleUrl) {
        citation.append(' ');
        link(citation, '参考例題', source.sampleUrl);
      }
    }
    let progress = '';
    switch (view.phase) {
      case 'intro': {
        heading.textContent = learningMode === 'fe' ? '基本情報技術者試験' : modeLabels[learningMode];
        const modes = document.createElement('div');
        modes.className = 'controls';
        for (const mode of learningModes) {
          const el = button(modeLabels[mode], { type: 'selectMode', mode, token: view.token }, modes);
          el.dataset.mode = mode;
          el.setAttribute('aria-pressed', String(mode === learningMode));
          if (mode === learningMode) selectedModeButton = el;
        }
        body.append(modes);
        paragraph('収録問題：' + view.bankSize + '問');
        if (view.bankSize === 0) paragraph('収録問題がありません');
        paragraph((learningMode === 'fe' ? '過去問' : '問題') + 'の答えを一文字ずつ選びます。「わかった」を押すと文字候補が出ます。一文字につき5秒で、誤答や時間切れは不正解になります。');
        paragraph('60%以上で合格・90%以上で特別演出');
        const controls = document.createElement('div');
        controls.className = 'controls';
        for (const length of [10, 30] as const) {
          if (length <= view.bankSize) button(length + '問で開始', { type: 'start', length, token: view.token }, controls);
        }
        if (view.bankSize > 0) button('全問で開始', { type: 'start', length: 'all', token: view.token }, controls);
        body.append(controls);
        break;
      }
      case 'thinking':
      case 'question': {
        heading.textContent = '問題 ' + (view.index + 1) + ' / ' + view.queue.length;
        paragraph(modeLabels[learningMode]).className = 'learning-mode';
        paragraph(view.question.prompt).className = 'prompt';
        if (view.question.hint !== null) paragraph(view.question.hint);
        if (view.phase === 'thinking') {
          if (view.question.inputPattern !== undefined) renderSlots(0);
          const controls = document.createElement('div');
          controls.className = 'controls';
          button('わかった', { type: 'reveal', token: view.token }, controls);
          button('わからない', { type: 'skip', token: view.token }, controls);
          body.append(controls);
          break;
        }
        const chars = rules.splitAnswer(view.question.input);
        renderSlots(view.position);
        paragraph('残り5秒').className = 'countdown';
        const controls = document.createElement('div');
        controls.className = 'controls';
        controls.setAttribute('role', 'group');
        controls.setAttribute('aria-label', '文字候補');
        view.candidates.forEach((char, i) => {
          const candidate = button(char, { type: 'choose', char, token: view.token }, controls);
          if (i === 0) firstCandidate = candidate;
        });
        body.append(controls);
        progress = '全' + chars.length + '文字中' + view.position + '文字入力済み';
        break;
      }
      case 'result': {
        if (view.outcome !== 'skipped') pose = view.outcome;
        heading.textContent = { correct: '正解', wrong: '不正解', skipped: 'わからない' }[view.outcome];
        if (view.timedOut) paragraph('時間切れ');
        const { answer, reading, explanation, source } = view.question;
        paragraph('正答：' + answer + '（' + reading + '）');
        paragraph(explanation);
        appendCitation(source);
        paragraph(modeLabels[learningMode]).className = 'learning-mode';
        button('次へ', { type: 'next' });
        break;
      }
      case 'summary': {
        heading.textContent = '集計';
        const score = quiz.summarize(view);
        paragraph('正解 ' + score.correct + ' / ' + score.total + ' 問');
        paragraph('ペナルティ ' + score.penalty + ' 点');
        paragraph('得点 ' + score.score + ' 点');
        paragraph(modeLabels[learningMode]).className = 'learning-mode';
        pose = 'neutral';
        if (score.verdict !== null) {
          const passed = score.verdict === 'pass';
          pose = passed ? (score.pointsToSpecial === 0 ? 'special' : 'happy') : 'sad';
          const verdict = paragraph(passed ? '合格' : '不合格');
          verdict.className = 'quiz-verdict';
          verdict.dataset.verdict = score.verdict;
          if (pose === 'special') {
            paragraph('特別演出達成');
            paragraph('すっごーい！ 頑張ったねー！').className = 'quiz-reward-caption';
            paragraph('VOICEVOX:四国めたん').className = 'quiz-reward-credit';
          }
          else if (score.pointsToSpecial !== null) paragraph(`特別演出まであと${score.pointsToSpecial}点`);
          if (passed && previous?.phase !== 'summary') header.insertAdjacentHTML('beforeend', fireworksSvg);
        }
        const controls = document.createElement('div');
        controls.className = 'controls';
        if (score.retryable > 0) button('再練習', { type: 'retry' }, controls);
        button('新しく始める', { type: 'newRound' }, controls);
        body.append(controls);
        break;
      }
    }
    const companion = document.createElement('img');
    companion.className = 'quiz-companion';
    companion.dataset.pose = pose;
    companion.alt = '';
    companion.setAttribute('aria-hidden', 'true');
    companion.width = 160;
    companion.height = 240;
    companion.decoding = 'async';
    const imagePath = pose === 'correct' ? './companion-correct.webp' : pose === 'wrong' ? './companion-wrong.webp' : pose === 'special' ? './companion-special.webp' : `./companion-${pose}.webp`;
    companion.src = new URL(imagePath, import.meta.url).href;
    const scene = document.createElement('div');
    scene.className = 'quiz-scene';
    if (pose === 'special') scene.dataset.reward = 'special';
    scene.setAttribute('aria-hidden', 'true');
    const room = new URL('./companion-room.webp', import.meta.url);
    scene.style.backgroundImage = `url("${room.href}")`;
    scene.append(companion);
    if (view.phase === 'thinking' || view.phase === 'question') body.append(scene);
    else heading.after(scene);
    const soundButton = button('音', { type: 'toggleSound' });
    soundButton.className = 'sound-toggle';
    soundButton.setAttribute('aria-pressed', String(soundEnabled));
    root.replaceChildren(body);
    if (firstCandidate) firstCandidate.focus();
    else if (previous?.phase === 'intro' && view.phase === 'intro') selectedModeButton?.focus();
    else if (previous?.phase !== view.phase) heading.focus();
    if (status.textContent !== progress) status.textContent = progress;
  }
}

if (typeof document !== 'undefined') {
  const root = document.getElementById('app');
  const status = document.getElementById('progress');
  if (root && status) mount(root, status, banks);
}
