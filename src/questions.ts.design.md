# 関心事

クイズが出題する登録済みの問題集。

# 設計

[ディレクトリ設計](DESIGN.md) · [仕様書](../docs/quiz-spec.md)

`questions`（`readonly Question[]`）を公開する。配列順を初回の出題順にする。既存の三問に続けて採用した問題を登録する。

登録前に、[仕様書の収録条件](../docs/quiz-spec.md#収録する問題)を満たすか、問題冊子と公式解答例を照合する。出典は[原問を特定する情報](types.ts.design.md#source)として記録する。
