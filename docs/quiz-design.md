# 過去問・一文字クイズ 初版設計

[仕様書](quiz-spec.md)に基づく。初版はスマートフォンとPCのブラウザで動く静的アプリ。ログイン、通信による回答判定、回答履歴の永続化は行わない。

## 画面と操作
| 画面 | 表示と操作 |
|---|---|
| 開始 | 試験名、収録問数、回答ルール、開始ボタン。 |
| 出題 | 全文、現在の問番号、入力形式のヒント、答えの枠、4つの文字ボタン、「わからない」。元の選択肢や正答、解説は表示しない。 |
| 結果 | 「正解」「不正解」「わからない」の区別、正答の表記と読み、解説、出典、次へ。最終問では集計へ進む。 |
| 集計 | 正解数／出題数。誤答・未回答があれば該当問だけ再練習できる。全問やり直しでは初回と同じ問題順に戻る。 |

操作はマウス、タップ、TabとEnter／Spaceに対応。画面が替わると見出しにフォーカスを移し、文字候補が更新されたら最初の候補に移す。文字進捗をスクリーンリーダーで確認できるようにし、正誤は色だけで伝えない。狭い画面では解答枠を折り返す。

## 状態遷移
- セッションは問題一覧、現在の問題番号、入力位置、候補、解答結果一覧からなる。問題データとセッション状態は分ける。
- 出題中だけ選択を受け付ける。候補外の操作や、描画更新前のボタンに紐づく操作は無視する。
- 正しい文字を選んだ場合は次の位置へ。最後の正しい文字で正解を記録する。誤った文字は即不正解、「わからない」は未回答。いずれも同じ問題では選び直せず、解説を表示する。時刻による自動遷移はない。
- 次へを押すまで結果は保持する。再練習は直前に不正解または未回答だった問題だけを元の順序で出し、新しい集計を開始する。再読み込みで初期画面に戻る。

## 問題データと選択肢
問題ID、出題文、正答表記、読み、入力文字列、入力形式のヒント、独自解説、出典を保持する。出典は年度、試験区分、科目、原問番号、資料へのリンク、加工の有無を含む。
初版候補は[令和8年度 基本情報技術者試験 科目A](https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/2026r08.html)の問2・4・5・13・19。元の選択肢なしで短い答えに特定できる問題に限定し、変更は「加工」と明記する。原問と公式の解答例を突き合わせる。

入力をNFCに正規化してUnicodeコードポイント単位で扱う。かな・英字・数字・記号を想定し、英字の大文字小文字などは出題時に案内する。各位置の候補には正しい1文字と別の3文字を含め、同じ種類の文字を優先し、不足は共通候補で補う。候補は重複させず、新しい位置ごとに順序をシャッフルする。ただし描画の都合で順序が変わらないよう、表示中の候補は状態に保持する。

## 関数シグネチャ（src/quiz.ts の公開インターフェース）

以下は TypeScript 実装の公開インターフェース。型チェックは strict モードで行う。

```ts
export type Result = 'correct' | 'wrong' | 'skipped'
export type Random = () => number // 0 以上 1 未満
export type Source = {
  year: string; exam: string; section: string;
  number: number; url: string; adapted: boolean
}
export type Question = {
  id: string; prompt: string; answer: string; reading: string;
  input: string; hint: string; explanation: string; source: Source
}
export type Entry = { id: string; status: Result }
export type Session = {
  all: readonly Question[]; queue: readonly Question[];
  index: number; entries: readonly Entry[]
}
export type QuizState =
  | (Session & { phase: 'question'; item: Question; pos: number;
      candidates: readonly string[]; token: symbol })
  | (Session & { phase: 'result'; item: Question; status: Result })
  | (Session & { phase: 'summary' })

export const questions: readonly Question[]
export function splitAnswer(input: string): string[]
export function makeCandidates(correct: string, random?: Random): string[]
export function start(bank?: readonly Question[], random?: Random): QuizState
export function choose(state: QuizState, char: string, token: symbol, random?: Random): QuizState
export function skip(state: QuizState, token: symbol): QuizState
export function next(state: QuizState, random?: Random): QuizState
export function retry(state: QuizState, random?: Random): QuizState
export function restart(state: QuizState, random?: Random): QuizState
export function summarize(state: QuizState): { correct: number; total: number; retryable: number }
```

- `splitAnswer` は NFC 正規化後の文字配列を返す。`makeCandidates` は1文字を受け取り、正答が1つだけ入った重複のない4候補を返す。乱数の既定値は `Math.random`。
- `start` は既定では `questions` から開始する。呼び出し側が空の一覧を渡した場合は0問の集計を返す。`index` と `pos` は0始まり。集計時の `index` は出題数。
- `choose` と `skip` は出題中かつ現在の `token` が一致するときだけ受け付ける。同じ位置の候補と「わからない」はその画面の `token` を渡し、次の文字位置・問題には新しいトークンを発行する。`choose` に候補外の値を渡した場合も同じ状態を返す。
- `next` は結果表示中のみ次問または集計へ進む。`retry` は集計に誤答・未回答がある場合のみ、その問題でセッションを作り直す。`restart` は初回の全問題で作り直す。遷移が無効な場合は入力状態と同じ参照を返し、いずれの操作も入力状態を変更しない。
- `summarize` は記録済みの正解数、セッションの出題数、記録済みの誤答・未回答の合計を返す。

## ファイルと関数の対応

### 配置と依存関係

| ファイル | 実装するもの | 依存先 |
|---|---|---|
| `index.html` | 開始・出題・結果・集計を描画するルート要素とスタイル。TypeScript から生成した入口を読み込む。関数は置かない。 | ビルド出力の `dist/src/main.js` |
| `src/types.ts` | `Result`、`Random`、`Source`、`Question`、`Entry`、`Session`、`QuizState` の型定義。関数は置かない。 | なし |
| `src/questions.ts` | `questions: readonly Question[]` の問題データと出典。関数は置かない。 | `types.ts`（型のみ） |
| `src/quiz.ts` | 下表の公開9関数と内部2関数。`questions` と公開シグネチャで使う型を再エクスポートする。 | `types.ts`、`questions.ts`。画面やタイマーには依存しない。 |
| `src/main.ts` | 下表の画面用7関数と起動処理。ブラウザのイベントを接続する。 | `quiz.ts`、ブラウザの画面要素 |
| `tests/quiz.test.ts` | `quiz.ts` の公開関数と問題データを検証する。アプリの関数は実装しない。 | `quiz.ts`、Node.js 標準テスト機能 |

### `src/quiz.ts`：問題進行と判定

公開関数の完全な型は上の「関数シグネチャ」参照。

| 関数 | 公開範囲 | 責務・呼び出し先 |
|---|---|---|
| `splitAnswer` | 公開 | 入力文字列を正規化し、1文字ずつに分解する。 |
| `makeCandidates` | 公開 | 渡された正答1文字から、異なる誤答3文字を選んで並べ替える。 |
| `start` | 公開 | 全問のセッションを初期化し、`openQuestion` で最初の問題を作る。空の問題集の場合は集計を返す。 |
| `choose` | 公開 | 状態・トークン・候補への所属を検証し、`splitAnswer` で得た正答文字と照合する。誤答・最終正答は `finishQuestion`、途中の正答は `makeCandidates` で次の文字候補と新トークンを設定する。 |
| `skip` | 公開 | 出題中かつトークン一致なら、`finishQuestion` に `skipped` を渡す。 |
| `next` | 公開 | 結果表示中なら `openQuestion` で次問を作る。最終問の後は集計へ。 |
| `retry` | 公開 | 集計の不正解・未回答を抽出し、元の順で出題一覧を作り直して `openQuestion` を呼ぶ。 |
| `restart` | 公開 | 元の全問題を使って `start` を呼ぶ。 |
| `summarize` | 公開 | 現在の出題一覧と記録済み結果から正解数・出題数・再練習対象数を数える。 |
| `openQuestion(session: Session, random: Random): QuizState` | 内部 | セッションの `index` に対応する問題を選び、`splitAnswer` と `makeCandidates` で最初の候補を作り、新しいトークンを発行する。 |
| `finishQuestion(state: Extract<QuizState, { phase: 'question' }>, status: Result): QuizState` | 内部 | 結果を1件追加し、次問に進めずに結果表示へ遷移する。入力状態は変更しない。 |

### `src/main.ts`：描画とイベントの接続

`type View = { phase: 'intro' } | QuizState` をこのファイル内に定義。状態を所有するのは `mount` だけとし、描画関数は受け取った状態から画面要素を生成する。下記はすべてファイル内の関数。

| 関数シグネチャ | 責務 |
|---|---|
| `mount(root: HTMLElement): void` | 開始画面を初期描画。以下の画面操作を公開関数に結びつけ、状態の参照が変わった時だけ `render` で更新する。開始操作だけは `start()` を呼ぶ。 |
| `render(root: HTMLElement, view: View, action: (event: ViewAction) => void): void` | 表示段階に応じて下の描画関数を呼び、ルートの内容を置き換える。画面切り替え時は見出しへ、文字位置が進んだ時は最初の文字ボタンへフォーカスを移す。 |
| `renderIntro(action: (event: ViewAction) => void): HTMLElement` | 試験名・説明・開始ボタンを作る。 |
| `renderQuestion(state: Extract<QuizState, { phase: 'question' }>, action: (event: ViewAction) => void): HTMLElement` | 全文、入力済み文字と空欄、候補とスキップを表示する。文字・スキップのボタンは描画時のトークンを操作に添える。 |
| `renderResult(state: Extract<QuizState, { phase: 'result' }>, action: (event: ViewAction) => void): HTMLElement` | 正誤・正答と読み・解説・出典リンク、次へを作る。本文はテキストとして表示し、出典は問題集に収録した固定の HTTPS URL を使う。 |
| `renderSummary(state: Extract<QuizState, { phase: 'summary' }>, action: (event: ViewAction) => void): HTMLElement` | `summarize` の結果とやり直しを表示。再練習対象がある場合だけ再練習を表示する。 |
| `makeButton(label: string, event: ViewAction, action: (event: ViewAction) => void): HTMLButtonElement` | ネイティブボタンを作成し、クリックで対応する操作を渡す。 |

`ViewAction` は `{ type: 'start' | 'next' | 'retry' | 'restart' } | { type: 'choose'; char: string; token: symbol } | { type: 'skip'; token: symbol }`。操作名と呼び出す公開関数は一対一。ブラウザ起動時はルート要素を取得し、`mount` を1回呼ぶ。

## ビルド
実装・テストは TypeScript で記述し、`tsc` の strict モードで型チェックとビルドを行う。実行時の JavaScript は生成物であり、手書きソースとして管理しない。自動テストはビルドしたテストを Node.js の標準テスト機能で実行する。
