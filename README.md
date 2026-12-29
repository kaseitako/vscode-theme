# Kaseitako VS Code Theme

33 種類の配色を収録した個人用の VS Code テーマ集です。5 テーマに天体写真、4 テーマにイラストを同梱しています。

[背景を有効にすると](#テーマに合わせて背景を表示する任意)、いつものカラーテーマ選択で背景も一緒に切り替わります。ほかのテーマを選ぶと画像は消えます。配色だけでも使えます。

## 天体写真のテーマ

### Kaseitako Dark Cat Paw Nebula

さそり座にある猫の手星雲（NGC 6334）の赤い光を右下に配置しました。深い赤紫の地に、キーワードは珊瑚色、関数は琥珀色で表示します。

![猫の手星雲を背景にした TypeScript エディター](docs/kaseitako-dark-cat-paw-nebula.png)

| Kaseitako Dark Rosette Nebula | Kaseitako Dark Helix Nebula |
| --- | --- |
| ![ばら星雲の青緑と金色](docs/kaseitako-dark-rosette-nebula.png) | ![らせん星雲の青紫とピンク](docs/kaseitako-dark-helix-nebula.png) |
| **Kaseitako Dark Trifid Nebula** | **Kaseitako Dark Southern Pinwheel Galaxy** |
| ![三裂星雲の青とローズピンク](docs/kaseitako-dark-trifid-nebula.png) | ![南の回転花火銀河の銀白色と淡い青](docs/kaseitako-dark-southern-pinwheel-galaxy.png) |

### 写真の出典と利用条件

5 枚とも Dylan O’Donnell 氏が撮影した実写です。各作品に「Public Domain」の表示があり、[撮影者の利用条件](https://deography.com/yes-its-free/)に [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/deed.ja) が明記されています。CC0 の対象は以下の写真です。

| 天体 | 撮影者の作品ページ |
| --- | --- |
| 猫の手星雲（NGC 6334） | [Cats Paw Nebula, NGC 6334](https://deography.com/cats-paw-nebula-ngc-6334/) |
| ばら星雲（NGC 2237） | [Rosette Nebula](https://deography.com/rosette-nebula-test-with-petzval-quintuplet/) |
| らせん星雲（NGC 7293） | [Helix Nebula](https://deography.com/helix-nebula-ill-be-watching-you/) |
| 三裂星雲（M20） | [M20 Trifid Nebula](https://deography.com/m20-trifid-nebula-2/) |
| 南の回転花火銀河（M83） | [M83 – Southern Pinwheel Galaxy](https://deography.com/m83-southern-pinwheel-galaxy/) |

## イラストのテーマ

| Kaseitako Dark Aurora Observatory | Kaseitako Dark Matcha Library |
| --- | --- |
| ![オーロラの下の天文台](docs/kaseitako-dark-aurora-observatory.png) | ![丸窓と抹茶と本](docs/kaseitako-dark-matcha-library.png) |
| **Kaseitako Light Milky Galaxy** | **Kaseitako Light Nerikiri Sakura** |
| ![淡い雲と環のある惑星](docs/kaseitako-light-milky-galaxy.png) | ![桜の枝と練り切り](docs/kaseitako-light-nerikiri-sakura.png) |

<details>
<summary>背景なしの配色例</summary>

<img width="695" height="515" alt="配色のみで使用したときの VS Code" src="https://github.com/user-attachments/assets/a51c330a-7d71-472a-891f-cc0f00f34467" />

</details>

## VSIX からインストールする

1. デスクトップ版 VS Code で拡張機能ビューを開き、右上の「…」から「VSIX からのインストール」を選びます。
2. 手元の `.vsix` ファイルを選択します。Marketplace への公開や Node.js のインストールは不要です。
3. コマンドパレットで `Preferences: Color Theme`（Windows / Linux では `Ctrl+K` → `Ctrl+T`）を開き、`Kaseitako` で検索します。

インストールとテーマ選択だけなら、VS Code 本体のファイルは変更しません。

## テーマに合わせて背景を表示する（任意）

> [!WARNING]
> 背景画像は VS Code の公式テーマ API では設定できません。有効化すると、確認画面に表示された本体の `workbench.desktop.main.css` に CSS と画像を追記します。同じインストール先を使うすべてのプロファイルに影響します。
>
> 検証時には VS Code の整合性チェックで「インストールが破損している」という警告が出ました。警告は抑止しません。普段使いの環境への影響を避けたい場合は、[ポータブル版](https://code.visualstudio.com/docs/editor/portable)など別のインストール先で試してください。

### 有効化・更新

0.0.4 から更新する場合も、新しい VSIX をインストールした後に以下の手順で画像を更新してください。古い背景を先に解除する必要はありません。

1. コマンドパレット（`Ctrl+Shift+P` または `Cmd+Shift+P`）で `Kaseitako: テーマ背景を有効化・更新` を実行します。
2. 変更先と注意事項を確認し、同意する場合は「背景を有効化・更新」を選びます。
3. 作業を保存し、VS Code を完全に終了して開き直します。ウィンドウの再読み込みだけでは以前の CSS が残る場合があります。
4. 上の 9 テーマのどれかを選び、テキストファイルを開きます。以降、テーマを切り替えるたびに再起動する必要はありません。

背景はテキストエディターの右下に表示します。天体写真は分割時にも各エディターの幅に合わせて縮小します。画像は端末内で読み込むため、外部サービスや追加の拡張機能は不要です。テーマのプレビューにも連動し、`settings.json` は書き換えません。

### 解除・更新

- **アンインストールの前に** `Kaseitako: テーマ背景を解除` を実行し、VS Code を完全に終了して開き直してください。この拡張が追記した部分だけを削除します。拡張機能の無効化や削除だけでは追記が残ります。
- 先にアンインストールした場合は、この VSIX を再インストールして解除できます。解除できない場合や警告が続く場合は、公式の VS Code を再インストールしてください。
- VS Code の更新で背景が消えた場合や、同梱画像を差し替えた場合は、再び「テーマ背景を有効化・更新」を実行して再起動します。本体の画面構造が変わると動作しなくなる場合があります。
- 本体のインストール先に書き込めない環境やブラウザー版では、背景機能は使えません。WSL などで作業する場合は、デスクトップ側に VSIX をインストールします。

## ソースからビルドする

Node.js の LTS 版（22 または 24）と npm を用意し、初回は依存パッケージをインストールします。

```sh
npm ci
```

| コマンド | 内容 |
| --- | --- |
| `npm test` | テーマの登録、色やスコープ、画像の対応関係、CSS の更新と復元を検証 |
| `npm run package` | 検証後に `vscode-theme-<バージョン>.vsix` を作成 |
| `npm run install:local` | 検証後に `vscode-theme.vsix` を作成し、`code` コマンドでインストール |

F5 で Extension Development Host を起動すると、VSIX を作らずに配色を確認できます。デバッグ用のウィンドウも VS Code 本体を共有するため、背景を有効にする場合は同じ注意事項が適用されます。

### テーマを追加する

1. `themes/` にテーマ名を小文字のハイフン区切りにした `<テーマ名>-color-theme.json` を追加します。
2. `package.json` の `contributes.themes` に登録します。`label` は JSON の `name` と揃え、`uiTheme` はダークなら `vs-dark`、ライトなら `vs` を指定します。
3. `npm test` と F5 で確認し、普段使いする場合は `npm run install:local` を実行します。

### 背景画像を追加・差し替えする

テーマのファイル名から `-color-theme.json` を除いた名前で、`backgrounds/` に画像を 1 枚置きます。拡張子は小文字の `.svg`、`.png`、`.jpg`、`.jpeg`、`.webp` に対応します。

たとえば Clear Stationery に写真を追加する場合は、次の組み合わせにします。

```text
themes/kaseitako-light-clear-stationery-color-theme.json
backgrounds/kaseitako-light-clear-stationery.jpg
```

画像は VSIX と本体 CSS の両方に埋め込まれるため、サイズを抑え、配布してよい画像を使ってください。`npm run install:local` のあと「テーマ背景を有効化・更新」を実行し、VS Code を再起動します。

### スクリーンショットを確認する

Codex にテーマの表示確認を依頼する場合は、[スクリーンショットの手順](prompts/capture-theme-screenshots.md)を参照してください。
