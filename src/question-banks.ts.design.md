# 関心事

学習モードと対応する問題集・表示名を結び付けること。

# 設計

[ディレクトリ設計](DESIGN.md) · [型の定義](types.ts.design.md)

関数は持たない。3つの静的な問題集を読み込み、`banks`（`QuestionBanks`）を公開する。

- `fe`：既存の `questions`（同じ配列を参照）。
- `oss-db-basic`：`ossDbBasicQuestions`。
- `oss-db-practical`：`ossDbPracticalQuestions`。

`modeLabels`（`Readonly<Record<LearningMode, string>>`）は上記順に「基本情報技術者」「OSS-DB Silver 基礎編」「OSS-DB Silver 実践編」を保持する。表示順は `learningModes`（この順序の `readonly LearningMode[]`）で定める。

このモジュールは組み合わせるだけで、問題を書き換えない。ネットワーク取得、乱数、永続化は行わない。[統合テスト](../tests/quiz.integration.test.ts.design.md#学習モード別の登録データと出題)で検証する。
