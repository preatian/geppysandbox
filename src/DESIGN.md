# 関心事

ブラウザで一文字クイズを実行するアプリ本体。

# 依存関係

```mermaid
flowchart LR
    main["main.ts"] --> banks["question-banks.ts"]
    banks --> questions["questions.ts"]
    banks --> basic["oss-db-basic.ts"]
    banks --> practical["oss-db-practical.ts"]
    main --> quiz["quiz.ts"]
    main --> sound["sound.ts"]
    main --> reward["special-reward.ts"]
    main -.-> types["types.ts"]
    questions -.-> types
    basic -.-> types
    practical -.-> types
    banks -.-> types
    quiz -.-> types
```

点線は型だけの参照。`quiz.ts` はブラウザや収録問題を直接参照しない。

# 構成

[全体設計](../DESIGN.md)

- `types.ts`：クイズの処理間で受け渡すデータの形。[types.ts の詳細](types.ts.design.md)
- `questions.ts`：クイズが出題する登録済みの問題集。[データ設計](questions.ts.design.md)
- `oss-db-basic.ts`：OSS-DB Silver 基礎編の問題集。[データ設計](oss-db-basic.ts.design.md)
- `oss-db-practical.ts`：OSS-DB Silver 実践編の問題集。[データ設計](oss-db-practical.ts.design.md)
- `question-banks.ts`：学習モードと対応する問題集・表示名を結び付けること。[データ設計](question-banks.ts.design.md)
- `quiz.ts`：画面に依存せず、文字候補の生成から結果の集計までクイズを進行させる規則。[関数仕様と単体テストケース](quiz.ts.design.md)
- `main.ts`：クイズの状態を画面に反映し、利用者の操作をクイズに渡すこと。[画面の詳細設計](main.ts.design.md)
- `sound.ts`：練習のBGMと操作結果の効果音を鳴らすこと。[音の詳細設計](sound.ts.design.md)

- `special-reward.ts`：特別合格の立ち絵の動きとボイスを管理すること。[演出の詳細設計](special-reward.ts.design.md)
