# Ontology Studio

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

A Palantir-style ontology semantic modeling desktop app (Electron + React + TypeScript).

**Latest release:** [v0.1.0](https://github.com/gatesenman/ontology-studio/releases/tag/v0.1.0)

A Palantir-style ontology semantic modeling desktop app (Electron + React + TypeScript). Model a business domain in one semantic layer, with built-in consistency checks and tests for the ontology.

[简体中文](README.md) · **English**

- Visual editors for six kinds of ontology elements: object types, link types, action types, value types, metrics, and rules.
- Sample instance management (edited as JSON), used to test rules and metrics.
- A "Testing & Validation" panel: ontology validation, rule tests, metric evaluation, and instance type checks. The top bar shows the live validation error count.
- A built-in logistics sample ontology ("Load sample") and a one-click "Clear".
- JSON import / export. Desktop mode auto-saves to the user data directory; browser mode saves to localStorage.

> The UI is currently Chinese only. Screenshots are of the real app (built with `pnpm run build`, served by `vite preview`, opened in headless Chromium) with the built-in logistics sample ontology.

Object type editor:

Testing & Validation panel (ontology validation, rule tests, metric evaluation, instance type checks):

## Screenshots

![Object type editor](docs/screenshots/object-types.png)

*Object type editor*

![Testing and validation panel](docs/screenshots/testing.png)

*Testing and validation panel*

![Link type editor: 承运 (carries) from 船舶 to 货运单, cardinality one-to-many](docs/screenshots/link-types.png)

*Link type editor: 承运 (carries) from 船舶 to 货运单, cardinality one-to-many*

## Features

- Visual editors for six kinds of ontology elements: object types, link types, action types, value types, metrics, and rules.
- Sample instance management (edited as JSON), used to test rules and metrics.
- A "Testing & Validation" panel: ontology validation, rule tests, metric evaluation, and instance type checks. The top bar shows the live validation error count.
- A built-in logistics sample ontology ("Load sample") and a one-click "Clear".
- JSON import / export. Desktop mode auto-saves to the user data directory; browser mode saves to localStorage.

## Requirements

| Layer | Technology |
|---|---|
| Desktop shell | Electron 33 (`electron/main.cjs`, `preload.cjs`; file I/O over IPC) |
| UI | React 18 + TypeScript (strict), built with Vite 5 |
| Core | Plain TypeScript: expression engine, validator, test engine, reducer-based state |
| Tests / quality | Vitest 2, ESLint 9 + typescript-eslint |
| Packaging | electron-builder (Linux AppImage) |

## Installation

Requires Node.js 20+ and pnpm.

```sh
pnpm install
pnpm run dev:desktop   # Vite dev server + Electron window
pnpm run dev           # browser only (persists to localStorage)
```

In desktop mode the ontology is auto-saved to `ontology.json` in the user data directory; JSON files can be imported and exported.

> pnpm 10 and later do not run dependency install scripts by default (pnpm 12 fails outright with `Ignored build scripts: electron, esbuild`), which leaves the Electron binary missing. Run `pnpm approve-builds` and allow `electron` and `esbuild`, or use pnpm 9 (`corepack pnpm@9 install`).

## Configuration

No environment variables or config files are needed. Data locations:

| Mode | Storage |
|---|---|
| Desktop (Electron) | `app.getPath('userData')/ontology.json` |
| Browser (`pnpm run dev`) | localStorage key `ontology-studio-document` |

The built-in sample ontology is loaded on first launch, or when the stored document can't be parsed.

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report security issues privately as described in [SECURITY.md](SECURITY.md), and follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) when participating.

## Security

Please report vulnerabilities privately via [GitHub Security Advisories](https://github.com/gatesenman/ontology-studio/security/advisories/new). Do not open public issues for security reports. See [SECURITY.md](SECURITY.md).

## License

This project is licensed under the MIT license. See the [LICENSE](LICENSE) file for details.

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

