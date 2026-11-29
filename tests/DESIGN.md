# 関心事

複数の処理を組み合わせたときの振る舞いを、どのテストで確認するか。

# 構成

[全体設計](../DESIGN.md)

単体テストは対象のソース側に置く。

- `quiz.integration.test.ts`：登録済みの問題集とクイズの処理をつないだときの振る舞い。[設計とケース](quiz.integration.test.ts.design.md)
- `quiz.browser.test.ts`：配信されたアプリを利用者がブラウザで操作したときの振る舞い。[テストケース](quiz.browser.test.ts.design.md)
