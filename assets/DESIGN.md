# 関心事

クイズで使う女の子の立ち絵と背景。

# 依存関係

```mermaid
flowchart LR
    neutral["companion-neutral.webp"]
    cheer["companion-cheer.webp"]
    correct["companion-correct.webp"]
    wrong["companion-wrong.webp"]
    happy["companion-happy.webp"]
    special["companion-special.webp"]
    sad["companion-sad.webp"]
    room["companion-room.webp"]
```

# 構成

[全体設計](../DESIGN.md)

- `companion-neutral.webp`：通常。自然に立ち、穏やかに微笑む。
- `companion-cheer.webp`：応援。片手を握って励ます。
- `companion-happy.webp`：通常の合格。こちらを向き、ウインクしながら両手でハートを作る。
- `companion-special.webp`：特別演出。ロングヘアと黒ニーハイはそのまま、長いリボン付きのステージ衣装でターンする瞬間を描く。片足を上げ、振り向いてウインクし、片手で投げキッスをする。
- `companion-sad.webp`：悲しみ。肩を落とし、眉を下げる。
- `companion-correct.webp`：一問の正解。胸元で小さくこぶしを握って笑う。
- `companion-wrong.webp`：一問の不正解。腕を自然に下ろしたまま、肩を少し落とす。
- `companion-room.webp`：アニメ調の部屋。右のベッド横に大きなクマ、左の窓辺に花と紅茶を置く。人物は描き込まない。横長 3:2 の WebP とし、4:3 に中央から切り出してもクマの顔が残る構図にする。

立ち絵はすべてチャットで確認した黒ニーハイ版の女の子を使う。透過背景の WebP とし、2:3 の同じ比率で、髪の先から靴底まで収める。
