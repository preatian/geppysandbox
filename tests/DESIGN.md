# 関心事

複数の処理を組み合わせたときのクイズの振る舞いの検証。

# 依存関係

```mermaid
flowchart LR
    integration["quiz.integration.test.ts"]
    browser["quiz.browser.test.ts"]
    pages["pages.browser.test.ts"]
```

# 構成

[全体設計](../DESIGN.md)

- `quiz.integration.test.ts`：画面を介さず、出題・集計・再練習をつなげたときの振る舞い。[設計とケース](quiz.integration.test.ts.design.md)
- `quiz.browser.test.ts`：配信されたアプリを利用者がブラウザで操作したときの振る舞い。[テストケース](quiz.browser.test.ts.design.md)
- `pages.browser.test.ts`：配信用ファイルだけでクイズが動くことの検証。[テストケース](pages.browser.test.ts.design.md)
