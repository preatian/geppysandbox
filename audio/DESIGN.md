# 関心事

クイズで配信する練習BGMと特別演出のボイス。

# 依存関係

```mermaid
flowchart LR
    bgm["practice-bgm.mp3"]
    voice["special-pass-voice.mp3"]
```

# 構成

[全体設計](../DESIGN.md) · [再生の設計](../src/sound.ts.design.md)

- `practice-bgm.mp3`：オリジナル曲『静かな窓辺』。柔らかなピアノと控えめなヴィオラを重ね、強い打音や急な音量変化を入れない。約50.5秒のステレオMP3、1 MiB以下。曲末から曲頭へ途切れず戻る。
- BGMの楽器の音には、[Versilian Studios の VSCO 2 Community Edition](https://versilian-studios.com/vsco-community/) の [CC0](https://creativecommons.org/publicdomain/zero/1.0/) の単音サンプルだけを使う。既成曲や演奏録音は流用せず、ゲーム画面にクレジットを載せない。

- `special-pass-voice.mp3`：「すっごーい！ 頑張ったねー！」。試作で確認した[特別演出の声](../src/special-reward.ts.design.md#設計)を、冒頭約1.2秒の間を含むモノラルMP3で配信する。楽曲と効果音は混ぜない。集計の台詞の下に「VOICEVOX:四国めたん」と表示する。
