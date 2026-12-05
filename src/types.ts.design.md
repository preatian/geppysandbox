# 関心事

クイズの処理間で受け渡すデータの形。

# 設計

[ディレクトリ設計](DESIGN.md)

型定義だけを置き、実行時の処理は持たない。

## `Source`

公開された原問を特定する情報。

- `year`（`string`）：原問の年度。
- `period`（`string`、省略可）：元資料に記載された実施期。例：春期、秋期、特別試験。`section` が修了試験なら実施年月を `2026年7月` の形式で記録する。
- `exam`（`string`）：原問の試験名（基本情報技術者試験）。
- `section`（`string`）：原問の区分（科目A、午前、修了試験）。
- `number`（`number`）：資料に記載された原問番号。出題順ではない。
- `url`（`string`）：原問の公開資料への HTTPS リンク。
- `adapted`（`boolean`）：元の選択肢の省略や文面調整があれば `true`。

## `Question`

出題、採点、解説に必要な一問分のデータ。

- `id`（`string`）：問題集の中で一意な識別子。
- `prompt`（`string`）：出題画面に示す問題文の全文。
- `answer`（`string`）：結果画面に表示する正答の表記。
- `reading`（`string`）：結果画面に表示する正答の読み。
- `input`（`string`）：文字選択で入力する正答。空にせず、正規化後の各文字は[仕様で定めた文字候補](../docs/quiz-spec.md#文字候補)に含まれるものに限る。`answer` や `reading` と同じでなくてよい。
- `hint`（`string | null`）：出題時の入力表記のヒント。不要なら `null`。
- `explanation`（`string`）：結果画面に表示する、独自に書いた解説。
- `source`（`Source`）：原問の出典。

## `Outcome`

一問の結果。`'correct'` は全ての文字が正解、`'wrong'` は誤った文字の選択または時間切れ、`'skipped'` は候補表示前に「わからない」を選んだ未回答を表す。

## `Attempt`

確定した一問の解答記録。

- `questionId`（`string`）：対象の `Question.id`。
- `outcome`（`Outcome`）：確定した結果。

## `RoundLength`

新しい練習の出題数。`10` は10問、`30` は30問、`'all'` は収録問題の全問を表す。

## `Session`

出題・結果・集計の全状態で共有する進行情報。

- `mode`（`'practice' | 'retry'`）：開始画面から始めた練習か、不正解・未回答だけの再練習か。
- `queue`（`readonly Question[]`）：現在の回の出題順で並べた問題。再練習では対象問だけ。
- `index`（`number`）：現在の回の問題位置。0始まり。集計中は `queue.length`。
- `attempts`（`readonly Attempt[]`）：現在の回で確定した記録。出題順で保持する。

## `QuizState`

`Session` に、その時点で必要な情報を加えた状態。次の状態を `phase` で区別する。

- `phase: 'thinking'`：「わかった」を押す前。
  - `question`（`Question`）：現在の問題。
  - `token`（`symbol`）：この問題の考え中に表示したボタンを識別する値。
- `phase: 'question'`：文字選択中。
  - `question`（`Question`）：現在の問題。
  - `position`（`number`）：次に選ぶ文字の位置。正規化した入力をコードポイントで数える0始まりの位置。
  - `candidates`（`readonly string[]`）：現在の位置に出す、表示順の4文字。
  - `token`（`symbol`）：この位置の操作だけを識別する値。別の位置や別の回の操作は受け付けない。
- `phase: 'result'`：現在の問題の結果を表示中。
  - `question`（`Question`）：結果を出した問題。
  - `outcome`（`Outcome`）：その問題の結果。
  - `timedOut`（`boolean`）：時間切れで不正解になった場合だけ `true`。
- `phase: 'summary'`：現在の回の集計を表示中。追加プロパティはない。

## `Random`

問題順の決定、誤答の抽選、候補の並べ替えに使う関数。型は `() => number` で、呼び出すたびに 0 以上 1 未満の数値を返す。

## `Summary`

画面に表示する現在の回の集計値。

- `correct`（`number`）：確定済みの正解数。
- `total`（`number`）：現在の回の総出題数。まだ出していない問題を含む。
- `retryable`（`number`）：確定済みの不正解・未回答数。
- `penalty`（`number`）：誤答と時間切れに付いたペナルティの合計。
- `score`（`number`）：`correct - penalty`。負の値も取り得る。
- `verdict`（`'pass' | 'fail' | null`）：合格・不合格。通常の練習で1問以上を終えた集計以外は `null`。
- `pointsToSpecial`（`number | null`）：特別演出までに必要な追加得点。`0` は達成、正の数はあと何点かを示す。合格以外は `null`。
