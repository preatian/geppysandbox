import { questions } from './questions.js';
import * as rules from './quiz.js';
import type { Question, QuizState, RoundLength } from './types.js';

type View = { phase: 'intro'; bankSize: number } | QuizState;
type Action =
  | { type: 'start'; length: RoundLength }
  | { type: 'next' | 'retry' | 'newRound' }
  | { type: 'choose'; char: string; token: symbol }
  | { type: 'skip'; token: symbol };

export type QuizActions = Pick<typeof rules, 'start' | 'choose' | 'skip' | 'next' | 'retry' | 'summarize'>;

export function mount(root: HTMLElement, status: HTMLElement, bank: readonly Question[], quiz: QuizActions = rules): void {
  const intro: View = { phase: 'intro', bankSize: bank.length };
  let view: View = intro;
  function dispatch(action: Action): void {
    let nextView: View;
    if (view.phase === 'intro') {
      if (action.type !== 'start') return;
      nextView = quiz.start(bank, action.length);
    } else {
      switch (action.type) {
        case 'start': return;
        case 'choose': nextView = quiz.choose(view, action.char, action.token); break;
        case 'skip': nextView = quiz.skip(view, action.token); break;
        case 'next': nextView = quiz.next(view); break;
        case 'retry': nextView = quiz.retry(view); break;
        case 'newRound':
          if (view.phase !== 'summary') return;
          nextView = intro;
          break;
      }
    }
    if (nextView === view) return;
    const previous = view;
    view = nextView;
    render(root, status, previous, view, dispatch);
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
    body.append(heading);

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

    let firstCandidate: HTMLButtonElement | undefined;
    let progress = '';
    switch (view.phase) {
      case 'intro': {
        heading.textContent = bank[0]?.source.exam ?? '基本情報技術者試験';
        paragraph('過去問の答えを一文字ずつ選びます。違う文字を選ぶと、その問題は不正解になります。時間制限はありません。');
        const controls = document.createElement('div');
        controls.className = 'controls';
        for (const length of [10, 30] as const) {
          if (length <= view.bankSize) button(length + '問で開始', { type: 'start', length }, controls);
        }
        button('全問で開始', { type: 'start', length: 'all' }, controls);
        body.append(controls);
        break;
      }
      case 'question': {
        heading.textContent = '問題 ' + (view.index + 1) + ' / ' + view.queue.length;
        paragraph(view.question.prompt).className = 'prompt';
        if (view.question.hint !== null) paragraph(view.question.hint);
        const chars = rules.splitAnswer(view.question.input);
        const slots = document.createElement('div');
        slots.className = 'slots';
        slots.setAttribute('aria-label', '解答欄');
        chars.forEach((ch, i) => {
          const slot = document.createElement('span');
          slot.textContent = i < view.position ? ch : '＿';
          slots.append(slot);
        });
        body.append(slots);
        const controls = document.createElement('div');
        controls.className = 'controls';
        controls.setAttribute('role', 'group');
        controls.setAttribute('aria-label', '文字候補');
        view.candidates.forEach((char, i) => {
          const candidate = button(char, { type: 'choose', char, token: view.token }, controls);
          if (i === 0) firstCandidate = candidate;
        });
        body.append(controls);
        button('わからない', { type: 'skip', token: view.token });
        progress = '全' + chars.length + '文字中' + view.position + '文字入力済み';
        break;
      }
      case 'result': {
        heading.textContent = { correct: '正解', wrong: '不正解', skipped: 'わからない' }[view.outcome];
        const { answer, reading, explanation, source } = view.question;
        paragraph('正答：' + answer + '（' + reading + '）');
        paragraph(explanation);
        const citation = paragraph('出典：' + [source.year, source.period, source.exam, source.section, '問' + source.number].filter(Boolean).join(' ') + ' ');
        const link = document.createElement('a');
        if (source.url.startsWith('https://')) link.href = source.url;
        link.textContent = '元資料';
        citation.append(link);
        if (source.adapted) citation.append('（加工）');
        button('次へ', { type: 'next' });
        break;
      }
      case 'summary': {
        heading.textContent = '集計';
        const score = quiz.summarize(view);
        paragraph('正解 ' + score.correct + ' / ' + score.total + ' 問');
        const controls = document.createElement('div');
        controls.className = 'controls';
        if (score.retryable > 0) button('再練習', { type: 'retry' }, controls);
        button('新しく始める', { type: 'newRound' }, controls);
        body.append(controls);
        break;
      }
    }
    root.replaceChildren(body);
    if (previous?.phase !== view.phase) heading.focus();
    else if (view.phase === 'question' && previous.phase === 'question' && previous.question.id === view.question.id && view.position > previous.position) firstCandidate?.focus();
    if (status.textContent !== progress) status.textContent = progress;
  }
}

if (typeof document !== 'undefined') {
  const root = document.getElementById('app');
  const status = document.getElementById('progress');
  if (root && status) mount(root, status, questions);
}
