# `tests/quiz.integration.test.ts` の詳細設計

[`tests/` のディレクトリ設計](DESIGN.md)

[クイズの公開関数](../src/quiz.ts.design.md)を組み合わせ、出題から集計、再練習までの一連の動作を検証する。また、[問題データ](../src/questions.ts.design.md)が既定の出題元として接続されていることを確認する。Node.js 標準のテスト機能を使用し、ブラウザ操作や原問との照合は対象外。自動テストのケース文書は `quiz.integration.test.ts.cases.md` に置く。
