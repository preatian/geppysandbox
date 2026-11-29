# 関心事

ブラウザで一文字クイズを実行するアプリ本体。

# 構成

[全体設計](../DESIGN.md)

単体テストは対象ソースファイルの隣に置く。

- `types.ts`：クイズの処理間で受け渡すデータの形。[types.ts の詳細](types.ts.design.md)
- `questions.ts`：クイズが出題する登録済みの問題集。[データ設計](questions.ts.design.md)
- `quiz.ts`：画面に依存せず、文字候補の生成から結果の集計までクイズを進行させる規則。[関数仕様と単体テストケース](quiz.ts.design.md)
- `quiz.test.ts`：画面や実データに依存しないクイズ関数の振る舞い。[単体テストケース](quiz.ts.design.md#関数仕様)
- `main.ts`：クイズの状態を画面に反映し、利用者の操作をクイズに渡すこと。[画面の詳細設計](main.ts.design.md)
- `main.test.ts`：クイズ処理を差し替えた状態での画面更新と操作の受け渡し。[単体テストケース](main.ts.design.md#関数仕様)

# 依存関係

`main.ts` が `questions.ts` から問題集を読み込む。画面の操作を `quiz.ts` に渡し、返された状態で表示を更新する。三つのファイル間で渡すデータの型は `types.ts` に置く。`quiz.ts` はブラウザや収録問題を直接参照しない。
