# Ontology Studio

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Palantir 風のオントロジー意味モデリングデスクトップアプリ（Electron + React + TypeScript）。

**最新リリース:** [v0.1.0](https://github.com/gatesenman/ontology-studio/releases/tag/v0.1.0)

Palantir 風のオントロジー意味モデリングデスクトップアプリ（Electron + React + TypeScript）。一つの意味層で事業領域をモデル化し、オントロジーの一貫性検査と試験が組み込まれています。

[简体中文](README.md) · **English**

- 6 種のオントロジー要素の視覚編集器：オブジェクト型、リンク型、アクション型、値型、指標、ルール。
- サンプルインスタンス管理（JSON で編集）。ルールと指標の試験に使います。
- 「試験と検証」パネル：オントロジー検証、ルール試験、指標評価、インスタンス型検査。上バーはライブの検証エラー件数を示します。
- 組み込みの物流サンプルオントロジー（「サンプルを読み込む」）とワンクリックの「クリア」。
- JSON の入出力。デスクトップモードはユーザーデータディレクトリに自動保存し、ブラウザモードは localStorage に保存します。

> UI は現在中国語のみです。スクリーンショットは実アプリ（`pnpm run build` で構築し、`vite preview` で提供し、ヘッドレス Chromium で開いたもの）で、組み込みの物流サンプルオントロジーを使っています。

オブジェクト型編集器：

試験と検証パネル（オントロジー検証、ルール試験、指標評価、インスタンス型検査）：

## スクリーンショット

![オブジェクトタイプ編集器](docs/screenshots/object-types.png)

*オブジェクトタイプ編集器*

![試験と検証のパネル](docs/screenshots/testing.png)

*試験と検証のパネル*

![リンクタイプ編集：船舶から貨物運送状への「承运」（carries）、基数は1対多](docs/screenshots/link-types.png)

*リンクタイプ編集：船舶から貨物運送状への「承运」（carries）、基数は1対多*

## 機能

- 6 種のオントロジー要素の視覚編集器：オブジェクト型、リンク型、アクション型、値型、指標、ルール。
- サンプルインスタンス管理（JSON で編集）。ルールと指標の試験に使います。
- 「試験と検証」パネル：オントロジー検証、ルール試験、指標評価、インスタンスタイプ確認。上部バーにライブの検証エラー件数を表示します。
- 内蔵の物流サンプルオントロジー（「サンプルを読み込む」）とワンクリックの「消去」。
- JSON の入出力。デスクトップモードはユーザーデータディレクトリに自動保存し、ブラウザモードは localStorage に保存します。

## 動作環境

| 層 | 技術 |
|---|---|
| デスクトップシェル | Electron 33（`electron/main.cjs`、`preload.cjs`。ファイル I/O は IPC 経由） |
| UI | React 18 + TypeScript（strict）、Vite 5 で構築 |
| 中核 | 素の TypeScript：式エンジン、検証器、試験エンジン、リデューサベースの状態 |
| 試験 / 品質 | Vitest 2、ESLint 9 + typescript-eslint |
| パッケージング | electron-builder（Linux AppImage） |

## インストール

Node.js 20 以上と pnpm が必要です。

```sh
pnpm install
pnpm run dev:desktop   # Vite の開発サーバー + Electron ウィンドウ
pnpm run dev           # ブラウザのみ（localStorage に保存）
```

デスクトップモードでは、オントロジーはユーザーデータディレクトリの `ontology.json` に自動保存されます。JSON ファイルの取り込みと書き出しができます。

> pnpm 10 以降は、既定で依存関係の導入スクリプトを実行しません（pnpm 12 は `Ignored build scripts: electron, esbuild` で直ちに失敗します）。そのため Electron のバイナリが欠けます。`pnpm approve-builds` を実行して `electron` と `esbuild` を許可するか、pnpm 9（`corepack pnpm@9 install`）を使ってください。

## 設定

環境変数や設定ファイルは不要です。データの場所：

| モード | 保存先 |
|---|---|
| デスクトップ（Electron） | `app.getPath('userData')/ontology.json` |
| ブラウザ（`pnpm run dev`） | localStorage キー `ontology-studio-document` |

組み込みのサンプルオントロジーは、初回起動時、または保存された文書を解析できないときに読み込まれます。

## 貢献

Issue とプルリクエストを歓迎します。詳細は [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。 [SECURITY.md](SECURITY.md) がある場合は、その手順に従ってセキュリティ問題を非公開で報告し、参加時は [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) を守ってください。

## ライセンス

このリポジトリには LICENSE ファイルがなく、ライセンスは未指定です。

## 版本检查与更新

- **当前版本**：见本仓库 `package.json` / `VERSION` / 应用关于对话框中的版本号。
- **检查最新版**：打开 [GitHub Releases](https://github.com/gatesenman/ontology-studio/releases/latest)，或在桌面应用中使用 **帮助 → 检查更新…**（若提供）。
- **在线更新**：桌面安装版可从关于/帮助入口下载最新 Release 安装包并打开安装；库与 CLI 请使用对应包管理器或 `git pull` 后按文档重新安装。
- **命令行检查（可选）**：

```bash
curl -s https://api.github.com/repos/gatesenman/ontology-studio/releases/latest | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('tag_name'), d.get('html_url'))"
```

## 版权说明

Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）

