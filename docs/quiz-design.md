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
type Result = 'correct' | 'wrong' | 'skipped'
type Random = () => number // 0 以上 1 未満
type Source = {
  year: string; exam: string; section: string;
  number: number; url: string; adapted: boolean
}
type Question = {
  id: string; prompt: string; answer: string; reading: string;
  input: string; hint: string; explanation: string; source: Source
}
type Entry = { id: string; status: Result }
type Session = {
  all: readonly Question[]; queue: readonly Question[];
  index: number; entries: readonly Entry[]
}
type QuizState =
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

## ファイル構成とビルド
- `index.html`：画面の土台とスタイル。ブラウザ向けにビルドしたエントリーポイントを読み込む。
- `src/quiz.ts`：問題データ、型、画面に依存しない状態遷移。乱数を差し替えて検証できる。
- `src/main.ts`：ブラウザのエントリーポイント。入力を状態遷移へ渡し、状態から画面を描画する。問題文と解説はテキストとして表示し、出典リンクは固定のHTTPS URLに限る。
- `tests/quiz.test.ts`：状態遷移と問題データを検証する自動テスト。テストコードも TypeScript で記述し、Node.js の標準テスト機能で実行する。実ブラウザでの表示と操作は別に確認する。
- `tsc` で型チェックとビルドを行う。ブラウザとテストの実行環境に渡す JavaScript は生成物とし、ソースとして手書き・管理しない。
