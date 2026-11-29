# `src/` のディレクトリ設計

[全体設計](../DESIGN.md)

## 目的

クイズの問題データ、回答判定、画面表示を実装する。単体テストは検証するソースファイルの隣に置く。

## ファイル構成

- `types.ts`：問題・状態・結果の型。[詳細設計](types.ts.design.md)
- `questions.ts`：問題データと出典。[詳細設計](questions.ts.design.md)
- `quiz.ts`：文字候補、進行、正誤判定。[詳細設計](quiz.ts.design.md)
- `quiz.test.ts`：`quiz.ts` の単体テスト。[詳細設計](quiz.test.ts.design.md)
- `main.ts`：画面描画と操作の接続。[詳細設計](main.ts.design.md)

## 依存関係

`main.ts` は画面操作を `quiz.ts` に渡す。`quiz.ts` は `questions.ts` の問題データを参照する。問題データと状態遷移はブラウザの画面に依存しない。
