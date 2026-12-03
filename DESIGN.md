# 関心事

一文字クイズを動かすための要素の分け方。

# 依存関係

```mermaid
flowchart TD
    page["index.html"] -->|アプリを読み込む| app["src/"]
    app -->|画像を参照| images["assets/"]
    app -->|音源を参照| music["audio/"]
```

# 構成

対象：[仕様書](docs/quiz-spec.md)。

静的なブラウザアプリとする。画面にはブラウザ標準の要素を使い、フレームワーク、バックエンド、回答の保存先は設けない。

- `assets/`：クイズで使う女の子の立ち絵と背景。[ディレクトリ設計](assets/DESIGN.md)
- `audio/`：クイズで配信する練習BGMと特別演出のボイス。[ディレクトリ設計](audio/DESIGN.md)
- `index.html`：クイズをブラウザで読み込み、表示するためのページの土台。[詳細設計](index.html.design.md)
- `src/`：ブラウザで一文字クイズを実行するアプリ本体。[ディレクトリ設計](src/DESIGN.md)

# ビルド

アプリと自動テストは TypeScript とし、strict で型チェックする。アプリの出力はブラウザ向けの ECMAScript モジュールとし、ローカルの HTTP サーバーで配信する。

立ち絵・背景・BGM・特別演出のボイスは画面と同じ配信版に含め、サイトの設置先がサブパスでも相対 URL で読み込めるようにする。
