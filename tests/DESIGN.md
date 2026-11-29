# 関心事

複数の処理を組み合わせたときの振る舞いを、どのテストで確認するか。

# 設計

[全体設計](../DESIGN.md)

単体テストは対象のソース側に置く。

- `quiz.integration.test.ts`：画面なしで出題・集計・再練習と、実データの接続を検証する。[設計とケース](quiz.integration.test.ts.design.md)
- `quiz.browser.test.ts`：実ブラウザで画面表示と利用者の操作を検証する。[テストケース](quiz.browser.test.ts.design.md)
