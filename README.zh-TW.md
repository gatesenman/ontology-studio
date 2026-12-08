# Ontology Studio

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

類 Palantir 的本體語義建模桌面程序（Electron + React + TypeScript）。用統一的語義層建模業務領域，並內建對本體的一致性校驗與測試。

**最新發行版:** [v0.1.0](https://github.com/gatesenman/ontology-studio/releases/tag/v0.1.0)

類 Palantir 的本體語義建模桌面程序（Electron + React + TypeScript）。用統一的語義層建模業務領域，並內建對本體的一致性校驗與測試。

English: a Palantir-style ontology semantic modeling desktop app with built-in ontology testing.

對象類型編輯器（物流示例本體）：

測試與校驗面板（本體校驗、規則測試、指標計算、實例類型檢查）：

| 概念 | 說明 |
|---|---|
| 對象類型 Object Type | 領域實體類，含類型化的**對象屬性**、主鍵與標題屬性 |
| 連結類型 Link Type | 兩個對象類型之間的關係（一對一 / 一對多 / 多對多） |
| 動作類型 Action Type | 使用者可發起的修改（參數、修改目標、提交條件規則） |
| 值類型 Value Type | 可復用的受約束語義類型（正則 / 數值範圍 / 枚舉） |
| 指標 Metric | 對某對象類型實例集的聚合（count / sum / avg / min / max，支持過濾表達式） |
| 規則 Rule | 對實例的布林不變量（error / warning），可作爲動作的提交條件 |

「測試與校驗」面板提供：

- **本體校驗** — API 名稱規範與唯一性、跨實體引用完整性、表達式語法檢查。
- **規則測試** — 對樣本實例逐條運行規則，報告通過 / 失敗 / 違反實例。
- **指標計算** — 按過濾與聚合定義即時計算指標值。
- **實例類型檢查** — 樣本實例與對象類型屬性模式的逐屬性核對。

表達式語言支持字面量、屬性標識符、四則運算、比較與布林邏輯（`&&`/`||`/`!` 或 `and`/`or`/`not`），在沙箱內求值，無宿主逃逸。

```sh
pnpm install
pnpm run dev:desktop   # Vite 開發服務 + Electron 窗口
pnpm run dev           # 僅瀏覽器（localStorage 持久化）
```

桌面模式下本體自動保存到使用者資料目錄的 `ontology.json`，支持匯入 / 匯出 JSON 文件。

## 介面截圖

![對象類型編輯器](docs/screenshots/object-types.png)

*對象類型編輯器*

![測試與校驗面板](docs/screenshots/testing.png)

*測試與校驗面板*

![連結類型編輯器：「承運」（carries），源對象船舶、目標對象貨運單，基數一對多](docs/screenshots/link-types.png)

*連結類型編輯器：「承運」（carries），源對象船舶、目標對象貨運單，基數一對多*

## 功能特色

- Visual editors for six kinds of ontology elements: object types, link types, action types, value types, metrics, and rules.
- Sample instance management (edited as JSON), used to test rules and metrics.
- A "Testing & Validation" panel: ontology validation, rule tests, metric evaluation, and instance type checks. The top bar shows the live validation error count.
- A built-in logistics sample ontology ("Load sample") and a one-click "Clear".
- JSON import / export. Desktop mode auto-saves to the user data directory; browser mode saves to localStorage.

## 執行環境

| Layer | Technology |
|---|---|
| Desktop shell | Electron 33 (`electron/main.cjs`, `preload.cjs`; file I/O over IPC) |
| UI | React 18 + TypeScript (strict), built with Vite 5 |
| Core | Plain TypeScript: expression engine, validator, test engine, reducer-based state |
| Tests / quality | Vitest 2, ESLint 9 + typescript-eslint |
| Packaging | electron-builder (Linux AppImage) |

## 安裝

```sh
pnpm install
pnpm run dev:desktop   # Vite 開發服務 + Electron 窗口
pnpm run dev           # 僅瀏覽器（localStorage 持久化）
```

桌面模式下本體自動保存到使用者資料目錄的 `ontology.json`，支持匯入 / 匯出 JSON 文件。

## 設定

No environment variables or config files are needed. Data locations:

| Mode | Storage |
|---|---|
| Desktop (Electron) | `app.getPath('userData')/ontology.json` |
| Browser (`pnpm run dev`) | localStorage key `ontology-studio-document` |

The built-in sample ontology is loaded on first launch, or when the stored document can't be parsed.

## 貢獻

歡迎透過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下回報。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全性

請透過 [GitHub Security Advisories](https://github.com/gatesenman/ontology-studio/security/advisories/new) 私下回報安全漏洞，不要在公開 Issue 中回報。詳見 [SECURITY.md](SECURITY.md)。

## 授權條款

本專案使用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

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

