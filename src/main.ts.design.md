# `src/main.ts` の詳細設計

[全体設計](../docs/quiz-design.md)

[クイズの公開関数](quiz.ts.design.md)を用いて、`index.html` の `#app` に画面を描画する。ブラウザがモジュールを読み込んだら、ルート要素に対して `mount` を1回呼ぶ。

## 関数と操作の接続

`type View = { phase: 'intro' } | QuizState` をこのファイル内に定義。状態を所有するのは `mount` だけとし、描画関数は受け取った状態から画面要素を生成する。下記はすべてファイル内の関数。

| 関数シグネチャ | 処理内容 |
|---|---|
| `mount(root: HTMLElement): void` | 開始画面を初期描画。以下の画面操作を公開関数に結びつけ、状態の参照が変わった時だけ `render` で更新する。開始操作だけは `start()` を呼ぶ。 |
| `render(root: HTMLElement, view: View, action: (event: ViewAction) => void): void` | 表示段階に応じて下の描画関数を呼び、ルートの内容を置き換える。画面切り替え時は見出しへ、文字位置が進んだ時は最初の文字ボタンへフォーカスを移す。 |
| `renderIntro(action: (event: ViewAction) => void): HTMLElement` | 試験名・説明・開始ボタンを作る。 |
| `renderQuestion(state: Extract<QuizState, { phase: 'question' }>, action: (event: ViewAction) => void): HTMLElement` | 全文、入力済み文字と空欄、候補とスキップを表示する。文字・スキップのボタンは描画時のトークンを操作に添える。 |
| `renderResult(state: Extract<QuizState, { phase: 'result' }>, action: (event: ViewAction) => void): HTMLElement` | 正誤・正答と読み・解説・出典リンク、次へを作る。本文はテキストとして表示し、出典は問題集に収録した固定の HTTPS URL を使う。 |
| `renderSummary(state: Extract<QuizState, { phase: 'summary' }>, action: (event: ViewAction) => void): HTMLElement` | `summarize` の結果とやり直しを表示。再練習対象がある場合だけ再練習を表示する。 |
| `makeButton(label: string, event: ViewAction, action: (event: ViewAction) => void): HTMLButtonElement` | ネイティブボタンを作成し、クリックで対応する操作を渡す。 |

`ViewAction` は `{ type: 'start' | 'next' | 'retry' | 'restart' } | { type: 'choose'; char: string; token: symbol } | { type: 'skip'; token: symbol }`。操作名と呼び出す公開関数は一対一。

## 副作用

- `mount` は初回の画面を描画する。ボタン操作を受けると、関数内に保持する現在の画面状態を更新する。クイズの状態遷移自体は `src/quiz.ts` に任せる。
- `render` は `root` の子要素を置き換え、フォーカスを移す。
- 各画面を作る関数と `makeButton` は、新しい画面要素を作り、必要なボタンにイベント処理を登録して返す。呼び出した時点では表示済みの画面やフォーカスを変更しない。
