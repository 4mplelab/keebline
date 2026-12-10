# Keebline

**アプリと自作キーボード（のFW）をつなぐ JavaScript ライブラリです。**

共通のインターフェース、FWごとの接続部品、キーマップの表示からなります。現在は **ZMK** に対応しています。

4mple Lab の [Chirakey](https://github.com/4mplelab/chirakey) と [4mple Keeb Studio](https://github.com/4mplelab/keeb-studio) が、Git サブモジュールとして使っています。

---

## 🧭 範囲

| ✅ 入るもの | ❌ 入らないもの |
| --- | --- |
| アプリとキーボードの間の共通のデータ形式と、接続部品が持つ機能の取り決め | アプリの画面・設定の保存 |
| FWごとの接続部品（キーマップ・コンボなどの読み書き、押下・レイヤーの通知、電池） | OSとの連携（ネイティブのBluetooth、入力配列、キーチェーンなど） |
| キーマップの表示（キー・コンボのSVG、アイコン、keymap-drawer の設定の読み込みと表示ルール） | FW そのもの |

---

## 📦 パッケージ

| パッケージ | 層 | 内容 |
| --- | --- | --- |
| `@4mplelab/keebline` | 🧩 インターフェース | FWに依存しない取り決め（キー、レイヤー、コンボ、表示ラベル、電池） |
| `@4mplelab/keebline-zmk` | 🔌 接続部品（ZMK） | ZMK Studio・fast-keymap・input-stream とのやり取り、keymap-drawer の設定、キーコード表 |
| `@4mplelab/keebline-render` | 🖼️ 表示 | キーマップのSVG描画 |

アプリはインターフェースを通して接続部品と表示を使います。
ほかのFWに対応するときは、接続部品（例：`keebline-qmk`）を足し、アプリ側は変えません。

---

## 🚀 使い方

サブモジュールとして追加し、アプリの `package.json` の `workspaces` にパッケージを足します。

```sh
git submodule add https://github.com/4mplelab/keebline.git keebline
```

```json
"workspaces": ["keebline/packages/*"]
```

---

## 🛠️ 直すとき

共通部分はこのリポジトリで直します。

1. 直したら、使っている両方のアプリでサブモジュールの参照先を更新する
2. 両方のアプリのテストを通す

---

## 🧪 テスト

```sh
npm install
npm test
```

---

## ⚖️ ライセンス

**MIT**

同梱しているものの元のライセンスは `licenses/` と各パッケージの NOTICE を参照してください。

- Material Design Icons
- yaml
- ZMK のキーコード表
- zmk-studio-ts-client
- zmk-feature-fast-keymap の標準動作の表と照合処理
