# `tests/quiz.test.ts` の詳細設計

[全体設計](../docs/quiz-design.md)

このファイルは Node.js 標準のテスト機能と検証機能で [src/quiz.ts](../src/quiz.ts.design.md) の公開インターフェースを検証する。アプリの関数は実装しない。乱数を引数で差し替え、ブラウザやタイマーなしで実行できるようにする。ブラウザ操作の検証はこのファイルの対象外。
