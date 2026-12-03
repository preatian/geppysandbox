# 関心事

練習BGMとして配信するオリジナル音源。

# 依存関係

```mermaid
flowchart LR
    bgm["practice-bgm.mp3"]
```

# 構成

[全体設計](../DESIGN.md) · [再生の設計](../src/sound.ts.design.md)

- `practice-bgm.mp3`：試聴したオリジナル曲『暁の反撃』。トランペットの主旋律を低い金管・弦・ティンパニで支える。中盤で旋律を変え、曲頭の戦闘のフレーズへ戻る。約37秒のステレオMP3とし、容量は1 MiB以下。
- 楽器の音には、[Versilian Studios の VSCO 2 Community Edition](https://versilian-studios.com/vsco-community/) の [CC0](https://creativecommons.org/publicdomain/zero/1.0/) の単音サンプルだけを使う。既成曲や演奏録音は流用せず、ゲーム画面にクレジットを載せない。
