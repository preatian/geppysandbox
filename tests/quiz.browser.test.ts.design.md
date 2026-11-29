# `quiz.browser.test.ts` の実行方法

[ディレクトリ設計](DESIGN.md) · [画面の詳細設計とテストケース](../src/main.ts.design.md)

コンパイルしたアプリをローカルの HTTP サーバーで配信し、Playwright で操作する。用意された選択肢の表示順に依存せず、検証に必要な操作を文字やボタンの表示名で選ぶ。確認するのは利用者から見える画面、操作、現在のフォーカスと通知内容。

テストケースの手順と期待結果は、画面の振る舞いと一緒に [操作のケース](../src/main.ts.design.md#mount) と [表示のケース](../src/main.ts.design.md#render内部) に記載する。
