![FM-1](assets/banner-ja.png)

# FM-1

ブラウザで動く FM-1 エミュレーター。オープンソースのファームウェア付き。 · [Français](README.md) · [English](README.en.md)

**[ninjathune-human.github.io/Fm1](https://ninjathune-human.github.io/Fm1/)**：パソコン、iPad、iPhone（マウス、タッチ、ペン）。iPad ではアプリとして：[FM1.ipa](https://github.com/Ninjathune-Human/Fm1/releases/download/ipad/FM1.ipa) を [Sideloadly](https://sideloadly.io/) で。

## 使い方

- **電源オン**、またはファームウェアを選びます。一覧はパネルの下に開き、検索は打ち間違いを許容します。**.fwsc を開く…** はお手元のパッケージを実行し、アップロードはしません。
- 各ファームウェアはメモリーをブラウザ内に保持します。**コピー**は名前付きの版を残し、**バックアップと復元**は [Jake Pawlik のフォーク](https://github.com/jpawlik/Fm1)と同じ形式で、すべてを .json に書き出します。
- **デュオ**（`?duo`）：FM-1 を 2 台、それぞれ別のファームウェアで。**テンポリンク**：MIDI クロックを共有し、PLAY 一つで両方が始まります。
- **FR / EN / JP**：ドラッグするか、クリックして一目盛り進めるスライダー。インターフェースとマニュアルが翻訳されます（ファームウェアの解説は、日本語表示では英語のままです）。

## サンプルモジュール

![サンプルモジュール](assets/module-sample.png)

ソロでも FM1-B（デュオ）でも、ファームウェア一覧の先頭の「デバイス」セクションにあるサンプラーのタイルから。音を取り込み（マイク、隣の FM-1、ファイル、タブ）、16 のスライスに切ってパッドで鳴らし、プラッターと XY パッドで変形して、.wav に保存するか、デュオでは FM1-A に送ります。

## 仕組み

- **ネイティブ 101 ファームウェア**：GitHub Action がソースから WebAssembly にコンパイルします（[性能](docs/performance.md)）。ソース非公開の Orrery は、作者のビルドを実行します。
- **エミュレート 43**：[fm1-emu](https://github.com/joakimeriksson/fm1-emu)（Joakim Eriksson）上で動作。コミット `12d6b57` に固定しています。
- **FM-1+VA** は Baud Girl のマニュアルから書き起こしたもので、彼女のファームウェアは再配布していません。
- `.fwsc` パッケージは各作者のもので、SHA-256 で検証しています（[カタログ](firmwares/catalogue.json)、[検証](docs/verification.md)）。

作者、ライセンス、各パッケージの正確な出典を含む完全な一覧は、[フランス語版 README](README.md#firmwares) にあります。

## ライセンス

- このリポジトリ：MIT。ただし `index.html`（[DUB-1 エミュレーター](https://github.com/sbegueria/fm1-dub)から改変したパネル）と `tools/worklets/` のファームウェアアダプターは GPL-3.0 のままです。
- fm1-emu：MIT、© 2026 Joakim Eriksson。各ファームウェアは作者のライセンスを保持します（`firmwares/licences/`）。Orrery：XWAVE Art が自由な使用を許可していますが、再配布のライセンスは明示されていません。カタログは zvenson の [FM-1 Firmware Hub](https://thefirmwarehub.com/) に拠ります。
- FM-1 はその権利者の商標です。独立したプロジェクトです。
