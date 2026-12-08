# Ontology Studio

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

类 Palantir 的本体语义建模桌面程序（Electron + React + TypeScript）。用统一的语义层建模业务领域，并内置对本体的一致性校验与测试。

**最新发行版:** [v0.1.0](https://github.com/gatesenman/ontology-studio/releases/tag/v0.1.0)

类 Palantir 的本体语义建模桌面程序（Electron + React + TypeScript）。用统一的语义层建模业务领域，并内置对本体的一致性校验与测试。

English: a Palantir-style ontology semantic modeling desktop app with built-in ontology testing.

对象类型编辑器（物流示例本体）：

测试与校验面板（本体校验、规则测试、指标计算、实例类型检查）：

| 概念 | 说明 |
|---|---|
| 对象类型 Object Type | 领域实体类，含类型化的**对象属性**、主键与标题属性 |
| 链接类型 Link Type | 两个对象类型之间的关系（一对一 / 一对多 / 多对多） |
| 动作类型 Action Type | 用户可发起的修改（参数、修改目标、提交条件规则） |
| 值类型 Value Type | 可复用的受约束语义类型（正则 / 数值范围 / 枚举） |
| 指标 Metric | 对某对象类型实例集的聚合（count / sum / avg / min / max，支持过滤表达式） |
| 规则 Rule | 对实例的布尔不变量（error / warning），可作为动作的提交条件 |

「测试与校验」面板提供：

- **本体校验** — API 名称规范与唯一性、跨实体引用完整性、表达式语法检查。
- **规则测试** — 对样本实例逐条运行规则，报告通过 / 失败 / 违反实例。
- **指标计算** — 按过滤与聚合定义即时计算指标值。
- **实例类型检查** — 样本实例与对象类型属性模式的逐属性核对。

表达式语言支持字面量、属性标识符、四则运算、比较与布尔逻辑（`&&`/`||`/`!` 或 `and`/`or`/`not`），在沙箱内求值，无宿主逃逸。

```sh
pnpm install
pnpm run dev:desktop   # Vite 开发服务 + Electron 窗口
pnpm run dev           # 仅浏览器（localStorage 持久化）
```

桌面模式下本体自动保存到用户数据目录的 `ontology.json`，支持导入 / 导出 JSON 文件。

## 界面截图

![对象类型编辑器](docs/screenshots/object-types.png)

*对象类型编辑器*

![测试与校验面板](docs/screenshots/testing.png)

*测试与校验面板*

![链接类型编辑器：「承运」（carries），源对象船舶、目标对象货运单，基数一对多](docs/screenshots/link-types.png)

*链接类型编辑器：「承运」（carries），源对象船舶、目标对象货运单，基数一对多*

## 功能特性

- Visual editors for six kinds of ontology elements: object types, link types, action types, value types, metrics, and rules.
- Sample instance management (edited as JSON), used to test rules and metrics.
- A "Testing & Validation" panel: ontology validation, rule tests, metric evaluation, and instance type checks. The top bar shows the live validation error count.
- A built-in logistics sample ontology ("Load sample") and a one-click "Clear".
- JSON import / export. Desktop mode auto-saves to the user data directory; browser mode saves to localStorage.

## 运行环境

| Layer | Technology |
|---|---|
| Desktop shell | Electron 33 (`electron/main.cjs`, `preload.cjs`; file I/O over IPC) |
| UI | React 18 + TypeScript (strict), built with Vite 5 |
| Core | Plain TypeScript: expression engine, validator, test engine, reducer-based state |
| Tests / quality | Vitest 2, ESLint 9 + typescript-eslint |
| Packaging | electron-builder (Linux AppImage) |

## 安装

```sh
pnpm install
pnpm run dev:desktop   # Vite 开发服务 + Electron 窗口
pnpm run dev           # 仅浏览器（localStorage 持久化）
```

桌面模式下本体自动保存到用户数据目录的 `ontology.json`，支持导入 / 导出 JSON 文件。

## 配置

No environment variables or config files are needed. Data locations:

| Mode | Storage |
|---|---|
| Desktop (Electron) | `app.getPath('userData')/ontology.json` |
| Browser (`pnpm run dev`) | localStorage key `ontology-studio-document` |

The built-in sample ontology is loaded on first launch, or when the stored document can't be parsed.

## 贡献

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全

请通过 [GitHub Security Advisories](https://github.com/gatesenman/ontology-studio/security/advisories/new) 私下报告安全漏洞，不要在公开 Issue 中报告。详见 [SECURITY.md](SECURITY.md)。

## 许可证

本项目使用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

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

