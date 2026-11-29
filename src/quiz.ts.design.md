# `src/quiz.ts` の詳細設計

[全体設計](../docs/quiz-design.md)

## 関数シグネチャ（src/quiz.ts の公開インターフェース）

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

- `splitAnswer` は NFC 正規化後の文字配列を返す。`makeCandidates` は正答が1つだけ入った重複のない4候補を返す。乱数の既定値は `Math.random`。
- `start` は既定では `questions` から開始する。呼び出し側が空の一覧を渡した場合は0問の集計を返す。`index` と `pos` は0始まり。集計時の `index` は出題数。
- `choose` と `skip` は出題中かつ現在の `token` が一致するときだけ受け付ける。同じ位置の候補と「わからない」はその画面の `token` を渡し、次の文字位置・問題には新しいトークンを発行する。`choose` に候補外の値を渡した場合も同じ状態を返す。
- `next` は結果表示中のみ次問または集計へ進む。`retry` は集計に誤答・未回答がある場合のみ、その問題でセッションを作り直す。`restart` は初回の全問題で作り直す。遷移が無効な場合は入力状態と同じ参照を返し、いずれの操作も入力状態を変更しない。
- `summarize` は記録済みの正解数、セッションの出題数、記録済みの誤答・未回答の合計を返す。

## 事前条件

- `makeCandidates` に渡す `correct` は、NFC 正規化後の Unicode コードポイント1つとする。
- `random` を差し替える場合は、呼ぶたびに 0 以上 1 未満の数値を返す関数を渡す。
- `start` に問題集を渡す場合、各問題の ID は問題集内で一意、各解答の入力文字列は空でないこと。問題集そのものは空でもよい。

出題中か、トークンが一致するか、候補に含まれるかは、呼び出し側の事前条件ではない。`choose`・`skip` が該当する条件を判定し、無効な操作は状態を変えずに無視する。

## 副作用

- 状態遷移は渡された状態・問題データを書き換えない。変更は戻り値で表す。画面操作、通信、保存は行わない。
- `makeCandidates` と、遷移先で新しい候補を生成する操作は乱数関数を呼び出す。差し替えた乱数関数が状態を持つ場合は、その呼び出しにより乱数側の状態が進む。無効な操作は乱数を消費しない。

## 関数ごとの処理内容

公開関数の完全な型は上の「関数シグネチャ」参照。

| 関数 | 公開範囲 | 処理内容 |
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
