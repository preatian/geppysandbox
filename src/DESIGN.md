# 関心事

アプリ本体の処理をどのファイルに分け、どうつなぐか。

# 構成

[全体設計](../DESIGN.md)

単体テストは対象ソースファイルの隣に置く。

- `types.ts`：クイズの処理間で受け渡すデータの形。[types.ts の詳細](types.ts.design.md)
- `questions.ts`：クイズが出題する登録済みの問題集。[データ設計](questions.ts.design.md)
- `quiz.ts`：利用者の操作に応じてクイズの進行状態をどう変えるか。[関数仕様と単体テストケース](quiz.ts.design.md)
- `quiz.test.ts`：画面や実データに依存しないクイズ関数の振る舞い。[単体テストケース](quiz.ts.design.md#関数仕様)
- `main.ts`：クイズの状態を画面に反映し、利用者の操作をクイズに渡すこと。[画面の詳細設計](main.ts.design.md)
- `main.test.ts`：クイズ処理を差し替えた状態での画面更新と操作の受け渡し。[単体テストケース](main.ts.design.md#関数仕様)

# 依存関係

`main.ts` が `questions.ts` の問題集を読み、操作を `quiz.ts` に渡す。`quiz.ts` はブラウザや実データを参照しない。
