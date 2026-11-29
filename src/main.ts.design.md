# `src/main.ts` の詳細設計

[全体設計](../docs/quiz-design.md)

[クイズの公開関数](quiz.ts.design.md)を用いて、`index.html` の `#app` に画面を描画する。ブラウザがモジュールを読み込んだら、ルート要素に対して `mount` を1回呼ぶ。

## 画面状態と操作

```ts
type View = { phase: 'intro' } | QuizState
type ViewAction =
  | { type: 'start' | 'next' | 'retry' | 'restart' }
  | { type: 'choose'; char: string; token: symbol }
  | { type: 'skip'; token: symbol }
```

## 関数仕様

画面要素を作る共通条件は、呼び出し前にブラウザの文書が利用可能であり、`action` が渡される種類の操作を受け取れること。呼び出し後の必須操作はない。未接続の要素は、表示する場合だけ `render` がルートに取り付ける。

### `mount`

- **入出力**
  - **入力：** `root`（`HTMLElement`）。
  - **出力：** `void`。
  - `root`：アプリのルート要素。戻り値なし。開始画面を表示し、操作を `start`／`choose`／`skip`／`next`／`retry`／`restart` に渡す。状態の参照が変わった場合だけ再描画する。
- **呼び出し側の義務：** 前：ブラウザで、文書に接続済みの `#app` を渡し、同じルートに重ねて呼ばない。後：なし。
- **副作用：** ルートの内容とフォーカスを更新する。登録した操作を受けたとき、保持する画面状態を更新し、必要に応じて再描画する。
- **例外：** 初期表示に固有の明示的な例外なし。操作に起因する未捕捉の例外は、その操作のイベント処理で発生する。

### `render`

- **入出力**
  - **入力：** `root`（`HTMLElement`）、`view`（`View`）、`action`（`(event: ViewAction) => void`）。
  - **出力：** `void`。
  - `root`、表示する `view`、操作を受ける `action`。段階に応じた描画関数を選ぶ。戻り値なし。
- **呼び出し側の義務：** 前：ブラウザで、文書に接続済みの専用ルートと、対象の操作を受け取れる `action` を渡す。後：なし。
- **副作用：** ルートの子要素を置き換える。画面切り替えなら見出しへ、文字位置が進んだ場合は最初の文字ボタンへフォーカスを移す。
- **例外：** 固有の明示的な例外なし。

### `renderIntro`

- **入出力**
  - **入力：** `action`（`(event: ViewAction) => void`）。
  - **出力：** `HTMLElement`。
  - `action`。試験名・収録問数・説明と、`start` を伝えるボタンを含む未接続の要素を返す。
- **呼び出し側の義務：** 画面要素を作る共通条件に従う。
- **副作用：** 生成したボタンにイベント処理を登録する。既存画面は変えない。
- **例外：** 固有の明示的な例外なし。

### `renderQuestion`

- **入出力**
  - **入力：** `state`（`Extract<QuizState, { phase: 'question' }>`）、`action`（`(event: ViewAction) => void`）。
  - **出力：** `HTMLElement`。
  - 出題状態 `state` と `action`。全文、問番号、入力済み文字と空欄、ヒント、候補・スキップのボタンを含む未接続の要素を返す。操作には描画時のトークンを添える。
- **呼び出し側の義務：** 画面要素を作る共通条件に従い、出題状態を渡す。
- **副作用：** 生成したボタンにイベント処理を登録する。既存画面は変えない。
- **例外：** 固有の明示的な例外なし。

### `renderResult`

- **入出力**
  - **入力：** `state`（`Extract<QuizState, { phase: 'result' }>`）、`action`（`(event: ViewAction) => void`）。
  - **出力：** `HTMLElement`。
  - 結果状態 `state` と `action`。正誤、正答と読み、解説、固定の HTTPS 出典リンク、`next` ボタンを含む未接続の要素を返す。問題文・解説はテキストとして扱う。
- **呼び出し側の義務：** 画面要素を作る共通条件に従い、結果状態を渡す。
- **副作用：** 生成したボタンにイベント処理を登録する。既存画面は変えない。
- **例外：** 固有の明示的な例外なし。

### `renderSummary`

- **入出力**
  - **入力：** `state`（`Extract<QuizState, { phase: 'summary' }>`）、`action`（`(event: ViewAction) => void`）。
  - **出力：** `HTMLElement`。
  - 集計状態 `state` と `action`。`summarize` の正解数・出題数と `restart` ボタンを含む未接続の要素を返す。対象がある場合だけ `retry` ボタンを含める。
- **呼び出し側の義務：** 画面要素を作る共通条件に従い、集計状態を渡す。
- **副作用：** 生成したボタンにイベント処理を登録する。既存画面は変えない。
- **例外：** 固有の明示的な例外なし。

### `makeButton`

- **入出力**
  - **入力：** `label`（`string`）、`event`（`ViewAction`）、`action`（`(event: ViewAction) => void`）。
  - **出力：** `HTMLButtonElement`。
  - `label`：表示名。`event`：伝える操作。`action`：通知先。ラベルが設定された未接続のネイティブボタンを返す。
- **呼び出し側の義務：** 画面要素を作る共通条件に従う。
- **副作用：** 新しいボタンにイベント処理を登録し、押されたときに `action(event)` を呼ぶ。生成時には `action` を呼ばず、既存画面は変えない。
- **例外：** 生成時に固有の明示的な例外なし。`action` が投げた例外は、生成時ではなく押されたときのイベント処理で発生する。
