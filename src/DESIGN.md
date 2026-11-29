# `src/` のディレクトリ設計

[全体設計](../DESIGN.md)

## 目的

問題データを保持し、解答を判定し、ブラウザに画面を表示する。単体テストは対象ソースファイルの隣に置く。

## ファイル構成

- `types.ts`：問題・解答結果・進行状態の型。[types.ts の詳細](types.ts.design.md)
- `questions.ts`：登録済みの問題集。[データ設計](questions.ts.design.md)
- `quiz.ts`：文字候補とクイズの状態遷移。[関数仕様と単体テストケース](quiz.ts.design.md)
- `quiz.test.ts`：`quiz.ts` の単体テスト。対応するケースは `quiz.ts` の詳細設計に併記する。
- `main.ts`：ブラウザでの表示・操作・フォーカス管理。[画面の詳細設計](main.ts.design.md)
- `main.test.ts`：`main.ts` の単体テスト。[テストケース](main.ts.design.md#関数仕様)

## 依存関係

`main.ts` が `questions.ts` の問題集を読み、操作を `quiz.ts` に渡す。`quiz.ts` はブラウザや実データを参照しない。
