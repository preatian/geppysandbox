# 関心事

ブラウザで一文字クイズを実行するアプリ本体。

# 依存関係

```mermaid
flowchart LR
    main["main.ts"] --> questions["questions.ts"]
    main --> quiz["quiz.ts"]
    main --> sound["sound.ts"]
    main --> reward["special-reward.ts"]
    main -.-> types["types.ts"]
    questions -.-> types
    quiz -.-> types
```

点線は型だけの参照。`quiz.ts` はブラウザや収録問題を直接参照しない。

# 構成

[全体設計](../DESIGN.md)

- `types.ts`：クイズの処理間で受け渡すデータの形。[types.ts の詳細](types.ts.design.md)
- `questions.ts`：クイズが出題する登録済みの問題集。[データ設計](questions.ts.design.md)
- `quiz.ts`：画面に依存せず、文字候補の生成から結果の集計までクイズを進行させる規則。[関数仕様と単体テストケース](quiz.ts.design.md)
- `main.ts`：クイズの状態を画面に反映し、利用者の操作をクイズに渡すこと。[画面の詳細設計](main.ts.design.md)
- `sound.ts`：練習のBGMと操作結果の効果音を鳴らすこと。[音の詳細設計](sound.ts.design.md)

- `special-reward.ts`：特別合格の立ち絵の動きとボイスを管理すること。[演出の詳細設計](special-reward.ts.design.md)
