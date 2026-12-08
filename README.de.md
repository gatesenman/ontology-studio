# Ontology Studio

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt.md) · [Русский](README.ru.md)

Eine Desktop-App zur ontologischen semantischen Modellierung im Palantir-Stil (Electron + React + TypeScript).

**Aktuelle Version:** [v0.1.0](https://github.com/gatesenman/ontology-studio/releases/tag/v0.1.0)

Eine Desktop-App zur ontologischen semantischen Modellierung im Palantir-Stil (Electron + React + TypeScript). Modellieren Sie einen Geschäftsbereich in einer semantischen Schicht, mit eingebauten Konsistenzprüfungen und Tests für die Ontologie.

[简体中文](README.md) · **English**

- Visuelle Editoren für sechs Arten von Ontologieelementen: Objekttypen, Verknüpfungstypen, Aktionstypen, Werttypen, Kennzahlen und Regeln.
- Verwaltung von Beispielinstanzen (als JSON bearbeitet), verwendet zum Prüfen von Regeln und Kennzahlen.
- Eine Leiste „Prüfung und Validierung“: Ontologieprüfung, Regeltests, Kennzahlenauswertung und Instanztyprüfungen. Die obere Leiste zeigt die live Anzahl der Validierungsfehler.
- Eine eingebaute Logistik-Beispielontologie („Beispiel laden“) und ein Ein-Klick-„Leeren“.
- JSON-Import / -Export. Der Desktop-Modus speichert automatisch im Benutzerdatenverzeichnis; der Browser-Modus speichert in localStorage.

> Die Oberfläche ist derzeit nur auf Chinesisch. Die Bildschirmfotos stammen von der echten App (erstellt mit `pnpm run build`, bereitgestellt durch `vite preview`, geöffnet in Chromium ohne Oberfläche) mit der eingebauten Logistik-Beispielontologie.

Objekttyp-Editor:

Leiste Prüfung und Validierung (Ontologieprüfung, Regeltests, Kennzahlenauswertung, Instanztyprüfungen):

## Screenshots

![Objekttyp-Editor](docs/screenshots/object-types.png)

*Objekttyp-Editor*

![Prüf- und Validierungsbereich](docs/screenshots/testing.png)

*Prüf- und Validierungsbereich*

![Linktyp-Editor: 承运 (carries) von 船舶 nach 货运单, Kardinalität eins-zu-viele](docs/screenshots/link-types.png)

*Linktyp-Editor: 承运 (carries) von 船舶 nach 货运单, Kardinalität eins-zu-viele*

## Funktionen

- Visuelle Editoren für sechs Arten von Ontologieelementen: Objekttypen, Verknüpfungstypen, Aktionstypen, Werttypen, Kennzahlen und Regeln.
- Verwaltung von Beispielinstanzen (als JSON bearbeitet), zum Prüfen von Regeln und Kennzahlen.
- Ein Bereich „Prüfung und Validierung“: Ontologieprüfung, Regeltests, Kennzahlenauswertung und Instanztypprüfungen. Die obere Leiste zeigt die aktuelle Zahl der Validierungsfehler.
- Eine eingebaute Logistik-Beispielontologie („Beispiel laden“) und ein „Leeren“ mit einem Klick.
- JSON-Import / -Export. Der Desktop-Modus speichert automatisch im Benutzerdatenverzeichnis; der Browser-Modus speichert in localStorage.

## Voraussetzungen

| Schicht | Technik |
|---|---|
| Desktop-Hülle | Electron 33 (`electron/main.cjs`, `preload.cjs`; Datei-E/A über IPC) |
| Oberfläche | React 18 + TypeScript (strict), erstellt mit Vite 5 |
| Kern | Schlichtes TypeScript: Ausdrucks-Engine, Prüfer, Test-Engine, reducerbasiertes Zustand |
| Tests / Qualität | Vitest 2, ESLint 9 + typescript-eslint |
| Paketierung | electron-builder (Linux-AppImage) |

## Installation

Erfordert Node.js 20+ und pnpm.

```sh
pnpm install
pnpm run dev:desktop   # Vite-Entwicklungsserver + Electron-Fenster
pnpm run dev           # nur Browser (speichert in localStorage)
```

Im Desktop-Modus wird die Ontologie automatisch in `ontology.json` im Benutzerdatenverzeichnis gespeichert; JSON-Dateien können importiert und exportiert werden.

> pnpm 10 und später führen Installationsskripte von Abhängigkeiten standardmäßig nicht aus (pnpm 12 scheitert sofort mit `Ignored build scripts: electron, esbuild`), wodurch die Electron-Binärdatei fehlt. Führen Sie `pnpm approve-builds` aus und erlauben Sie `electron` und `esbuild`, oder verwenden Sie pnpm 9 (`corepack pnpm@9 install`).

## Konfiguration

Es werden keine Umgebungsvariablen oder Konfigurationsdateien benötigt. Datenorte:

| Modus | Speicherung |
|---|---|
| Desktop (Electron) | `app.getPath('userData')/ontology.json` |
| Browser (`pnpm run dev`) | localStorage-Schlüssel `ontology-studio-document` |

Die eingebaute Beispielontologie wird beim ersten Start geladen, oder wenn das gespeicherte Dokument nicht analysiert werden kann.

## Mitwirken

Issues und Pull Requests sind willkommen. Siehe [CONTRIBUTING.md](CONTRIBUTING.md). Falls [SECURITY.md](SECURITY.md) vorhanden ist, melden Sie Sicherheitsprobleme vertraulich gemäß dieser Datei, und halten Sie sich beim Mitwirken an [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Lizenz

Dieses Repository enthält keine LICENSE-Datei; die Lizenz ist daher nicht angegeben.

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

