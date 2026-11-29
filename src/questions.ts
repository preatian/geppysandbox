import type { Question, Source } from './types.js';

const booklet = 'https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/rcu1hd0000012qj6-att/2026r08_fe_kamoku_a_qs.pdf';

const source = { year: '令和8年度', exam: '基本情報技術者試験', section: '科目A', adapted: true } satisfies Omit<Source, 'number' | 'url'>;

export const questions: readonly Question[] = [
  {
    id: 'fe-2026-a-2',
    prompt: '基準となる値を一つ選び、配列をその値より小さい側と大きい側に振り分ける。分けた部分にも同じ処理を繰り返して整列するアルゴリズムを何というか。',
    answer: 'クイックソート', reading: 'くいっくそーと', input: 'クイックソート', hint: 'カタカナで入力。',
    explanation: '基準値で分割してから各部分を整列するのがクイックソート。マージソートは、個別に整列した部分を結合して順序を作る。',
    source: { ...source, number: 2, url: booklet + '#page=4' },
  },
  {
    id: 'fe-2026-a-4',
    prompt: 'クラウドのサービスモデルで、利用者が自分のアプリケーションを開発して動かし、土台となる実行環境やミドルウェアは提供者が管理するものを、英字4文字の略称で答えよ。',
    answer: 'PaaS', reading: 'パース', input: 'PaaS', hint: '1・4文字目は大文字、2・3文字目は小文字。',
    explanation: 'Platform as a Service の略。完成済みのアプリを利用するのではなく、自分で作ったアプリを提供された環境で動かす。',
    source: { ...source, number: 4, url: booklet + '#page=5' },
  },
  {
    id: 'fe-2026-a-5',
    prompt: '仮想記憶を使う計算機で同時に動かす処理を増やすと、ページの入れ替えに時間を取られて本来の処理がほとんど進まなくなった。この現象を何というか。',
    answer: 'スラッシング', reading: 'すらっしんぐ', input: 'スラッシング', hint: 'カタカナで入力。',
    explanation: '必要なページが主記憶に収まらず、追い出したページをすぐに読み戻すことが続くため、処理の効率が大きく落ちる。',
    source: { ...source, number: 5, url: booklet + '#page=6' },
  },
];
