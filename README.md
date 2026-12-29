# Kaseitako VS Code Theme

AI で生成し、手元で調整しながら育てる個人用の VS Code テーマ集です。

<img width="695" height="515" alt="淡い紫のライトテーマで package.json を開いた画面" src="https://github.com/user-attachments/assets/a51c330a-7d71-472a-891f-cc0f00f34467" />

## Frosted Glass

`Preferences: Color Theme` で `Frosted Glass` を検索すると、ダークとライトを切り替えて試せます。

| Kaseitako Dark Frosted Glass | Kaseitako Light Frosted Glass |
| --- | --- |
| ![深い紺にミントを合わせたダーク版](docs/kaseitako-dark-frosted-glass.png) | ![淡い水色に青緑を合わせたライト版](docs/kaseitako-light-frosted-glass.png) |

タブや選択範囲、入力欄、補完候補に半透明の色を重ね、細い縁取りで曇りガラスの質感を表現しています。コードの背景は読みやすさを優先して不透明にしています。

VS Code の標準テーマ機能だけで使えるため、追加の拡張機能や CSS の変更は不要です。ウィンドウ越しにデスクトップを透かしたり、背景をぼかしたりする機能はありません。

## セットアップ

Node.js の LTS 版（22 または 24）と npm を用意し、初回は依存パッケージをインストールします。

```powershell
npm ci
```

手元の VS Code にインストールするには、ターミナルで `code` コマンドが使える状態で次を実行します。テーマの検証と VSIX の作成に成功すると、今回作成した `vscode-theme.vsix` がインストールされます。

```powershell
npm run install:local
```

インストール後、VS Code で `Preferences: Color Theme` を開き、`Kaseitako` のテーマを選択します。

VSIX ファイルだけが必要な場合は次を実行します。検証後に `vscode-theme-<バージョン>.vsix` が作成されます。

```powershell
npm run package
```

## デバッグで確認する

このリポジトリを VS Code で開いて F5 を押すと、Extension Development Host として別の VS Code ウィンドウが起動します。

そのデバッグ用 VS Code では、このリポジトリの `package.json` にある `contributes.themes` が拡張機能の定義として読み込まれます。つまり、VSIX としてインストールしなくても、`package.json` に登録したテーマを `Preferences: Color Theme` から選択できます。

テーマを調整中に見た目を確認したい場合は F5 起動、普段使いとして別プロジェクトでも使いたい場合は VSIX インストール、という使い分けにします。

## テーマを追加する

1. `themes/` にテーマ名を小文字のハイフン区切りにした `<テーマ名>-color-theme.json` を追加します。
2. `package.json` の `contributes.themes` に登録します。`label` は JSON の `name` と揃え、`uiTheme` はダークなら `vs-dark`、ライトなら `vs` を指定します。
3. `npm test` で登録漏れ、名前やパスのずれ、色の形式、TextMate スコープの重複を確認します。
4. F5 で Extension Development Host を起動し、`Preferences: Color Theme` から追加したテーマを選んで確認します。
5. 普段使いする場合は `npm run install:local` を実行して VS Code にインストールします。

Frosted Glass では、通常の背景に加え、現在行、選択範囲、検索一致、書き込み箇所のハイライトをそれぞれ重ねた背景でも、構文色とのコントラスト比が 4.5:1 以上かをテストします。

## Codex でスクリーンショット証跡を取る

Codex にテーマの見た目確認を依頼するときは、`prompts/capture-theme-screenshots.md` の内容を参考にします。

例:

```text
10パターンぐらいテーマを作成したあとで、prompts/capture-theme-screenshots.md の内容を参考に、それぞれスクショの証跡をください。
```

## ディレクトリ構成

```text
.
├── package.json
├── themes/
│   └── *-color-theme.json
├── docs/
│   └── *.png
├── prompts/
│   └── capture-theme-screenshots.md
├── .vscode/
│   └── launch.json
└── test/
    └── *.test.mjs
```

## 運用メモ

- テーマ JSON は 1 ファイル 1 テーマで管理します。
- 大きく方向性が違うテーマは、別ファイルとして追加します。
- `prompts/` にはテーマごとの生成プロンプトではなく、Codex に作業を依頼するための運用プロンプトを置きます。
- 普段使いする場合は、VSIX としてインストールしておくと、どの VS Code ワークスペースからでも選べます。
