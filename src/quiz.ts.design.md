# `src/quiz.ts` の詳細設計

[全体設計](../docs/quiz-design.md)

## 関数シグネチャ

公開関数で使う型は [src/types.ts](types.ts.design.md) で定義し、このモジュールから再エクスポートする。問題データの `questions` は [src/questions.ts](questions.ts.design.md) から再エクスポートする。

```ts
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

内部関数：
```ts
function openQuestion(session: Session, random: Random): QuizState
function finishQuestion(state: Extract<QuizState, { phase: 'question' }>, status: Result): QuizState
```

## 関数ごとの契約

- 状態を受け取る関数には、このモジュールが返した状態を渡す。渡された状態や問題データを書き換える関数はない。画面操作・通信・保存も行わない。
- 乱数の共通条件：省略可能な乱数の既定値は `Math.random`。差し替えた関数は呼ぶたび 0 以上 1 未満の数値を返すこと。以下の「乱数を消費する」は、この関数を呼ぶことを指す。
- `index` と `pos` は0始まり。集計時の `index` は出題数。
- 表の義務はすべて呼び出し前。呼び出し後に必須の操作はない。「例外なし」は、型と呼び出し側の義務を守った場合に関数固有の例外を仕様に定めない、という意味。

| 関数 | 入出力 | 呼び出し側の義務 | 副作用 | 例外 |
|---|---|---|---|---|
| `splitAnswer` | `input`：解答の文字列。NFC 正規化後の Unicode コードポイントを順に並べた配列を返す。空文字列は空配列。 | 追加なし。 | なし。 | なし。 |
| `makeCandidates` | `correct`：正答1文字。`random`：乱数関数（省略時 `Math.random`）。正答1つと異なる誤答3つを並べ替え、重複のない4文字を返す。誤答は同種の文字を優先し、不足は共通候補で補う。 | `correct` は NFC 正規化後の1コードポイント。渡す `random` は呼ぶたび 0 以上 1 未満を返すこと。 | 乱数を消費する。 | 乱数関数が投げた例外は伝播する。 |
| `start` | `bank`：問題集（省略時 `questions`）。`random`：乱数関数。全問を元の順でキューにし、記録を空にして最初の出題状態を返す。空の問題集なら0問の集計状態を返す。 | 渡す問題集の ID は一意で、各解答の入力文字列は空でないこと。乱数は共通条件に従う。 | 問題集が空でなければ乱数を消費する。 | 乱数を呼んだ場合、その例外は伝播する。 |
| `choose` | `state`：現在の状態。`char`：選択文字。`token`：操作に紐づく識別子。`random`：乱数関数。出題中でない、トークン不一致、候補外なら入力と同じ状態を返す。有効な誤答なら不正解、最終文字の正答なら正解として、記録を1件追加した結果状態を返す。途中の正答なら位置を1つ進め、新しい候補とトークンを持つ出題状態を返す。 | 乱数は共通条件に従う。出題中かどうか、トークンと候補の有効性は呼び出し側に要求しない。 | 途中の正答で候補を作る場合だけ乱数を消費する。 | 不正解や無効操作では投げない。乱数を呼んだ場合、その例外は伝播する。 |
| `skip` | `state` と操作の `token`。出題中でトークン一致なら、未回答を1件記録した結果状態を返す。それ以外は入力と同じ状態を返す。 | 追加なし。 | なし。 | なし。 |
| `next` | `state` と `random`。結果表示中なら次の問題の出題状態を返す。最終問の結果なら全記録を保持して集計状態を返す。それ以外は入力と同じ状態を返す。 | 乱数は共通条件に従う。結果表示中であることは関数側で判定する。 | 次問を作る場合だけ乱数を消費する。 | 乱数を呼んだ場合、その例外は伝播する。 |
| `retry` | `state` と `random`。集計中に誤答・未回答があれば、該当問を元の順で並べ、記録を空にした最初の出題状態を返す。それ以外は入力と同じ状態を返す。 | 乱数は共通条件に従う。集計状態や対象の有無は関数側で判定する。 | 再練習を開始する場合だけ乱数を消費する。 | 乱数を呼んだ場合、その例外は伝播する。 |
| `restart` | `state` と `random`。元の全問題で `start` と同じ初期状態を返し、以前の記録は引き継がない。 | 乱数は共通条件に従う。 | 元の問題集が空でなければ乱数を消費する。 | 乱数を呼んだ場合、その例外は伝播する。 |
| `summarize` | `state`。`correct` は記録済みの正解数、`total` は現在の出題数、`retryable` は記録済みの誤答・未回答数。未集計の状態でも同じ定義で数える。 | 追加なし。 | なし。 | なし。 |
| `openQuestion`（内部） | `session` と `random`。`index` にある問題を選び、入力位置0の候補と新しいトークンを含む出題状態を返す。セッションの記録は保持する。 | `index` はキュー内の有効な位置で、その問題の入力文字列が空でないこと。乱数は共通条件に従う。 | 最初の候補を作るため乱数を消費する。 | 乱数関数の例外は伝播する。 |
| `finishQuestion`（内部） | 出題状態 `state` と記録する `status`。結果を1件追加した結果状態を返す。問題と位置はそのままで、次問には進めない。 | 対象の問題がまだ終了していないこと。出題状態以外は渡さない。 | なし。 | なし。 |
