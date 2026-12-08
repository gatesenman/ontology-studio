# Ontology Studio

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Una aplicación de escritorio de modelado semántico de ontología al estilo Palantir (Electron + React + TypeScript).

**Última versión:** [v0.1.0](https://github.com/gatesenman/ontology-studio/releases/tag/v0.1.0)

Una aplicación de escritorio de modelado semántico de ontología al estilo Palantir (Electron + React + TypeScript). Modele un dominio de negocio en una sola capa semántica, con comprobaciones de coherencia integradas y pruebas de la ontología.

[简体中文](README.md) · **English**

- Editores visuales para seis tipos de elementos de ontología: tipos de objeto, tipos de enlace, tipos de acción, tipos de valor, indicadores y reglas.
- Gestión de instancias de ejemplo (editadas como JSON), usadas para probar reglas e indicadores.
- Un panel «Pruebas y validación»: validación de la ontología, pruebas de reglas, evaluación de indicadores y comprobaciones de tipo de instancia. La barra superior muestra el recuento de errores de validación en vivo.
- Una ontología de ejemplo de logística integrada («Cargar ejemplo») y un «Borrar» de un clic.
- Importación / exportación JSON. El modo escritorio guarda automáticamente en el directorio de datos del usuario; el modo navegador guarda en localStorage.

> La IU está actualmente solo en chino. Las capturas son de la aplicación real (construida con `pnpm run build`, servida por `vite preview`, abierta en Chromium sin interfaz) con la ontología de ejemplo de logística integrada.

Editor de tipos de objeto:

Panel de pruebas y validación (validación de la ontología, pruebas de reglas, evaluación de indicadores, comprobaciones de tipo de instancia):

## Capturas de pantalla

![Editor de tipos de objeto](docs/screenshots/object-types.png)

*Editor de tipos de objeto*

![Panel de pruebas y validación](docs/screenshots/testing.png)

*Panel de pruebas y validación*

![Editor de tipos de enlace: 承运 (carries) de 船舶 a 货运单, cardinalidad uno a muchos](docs/screenshots/link-types.png)

*Editor de tipos de enlace: 承运 (carries) de 船舶 a 货运单, cardinalidad uno a muchos*

## Funciones

- Editores visuales para seis tipos de elementos de ontología: tipos de objeto, tipos de enlace, tipos de acción, tipos de valor, indicadores y reglas.
- Gestión de instancias de muestra (editadas como JSON), usada para probar reglas e indicadores.
- Un panel «Pruebas y validación»: validación de la ontología, pruebas de reglas, evaluación de indicadores y comprobaciones de tipo de instancia. La barra superior muestra el recuento en vivo de errores de validación.
- Una ontología de muestra de logística integrada («Cargar muestra») y un «Borrar» de un clic.
- Importación / exportación JSON. El modo escritorio guarda automáticamente en el directorio de datos del usuario; el modo navegador guarda en localStorage.

## Requisitos

| Capa | Tecnología |
|---|---|
| Cáscara de escritorio | Electron 33 (`electron/main.cjs`, `preload.cjs`; E/S de archivos por IPC) |
| IU | React 18 + TypeScript (strict), compilado con Vite 5 |
| Núcleo | TypeScript sencillo: motor de expresiones, validador, motor de pruebas, estado basado en reductores |
| Pruebas / calidad | Vitest 2, ESLint 9 + typescript-eslint |
| Empaquetado | electron-builder (AppImage de Linux) |

## Instalación

Requiere Node.js 20+ y pnpm.

```sh
pnpm install
pnpm run dev:desktop   # servidor de desarrollo Vite + ventana Electron
pnpm run dev           # solo navegador (persiste en localStorage)
```

En modo escritorio, la ontología se guarda automáticamente en `ontology.json` en el directorio de datos del usuario; se pueden importar y exportar archivos JSON.

> pnpm 10 y posteriores no ejecutan por defecto los scripts de instalación de dependencias (pnpm 12 falla de inmediato con `Ignored build scripts: electron, esbuild`), lo que deja ausente el binario de Electron. Ejecute `pnpm approve-builds` y permita `electron` y `esbuild`, o use pnpm 9 (`corepack pnpm@9 install`).

## Configuración

No se necesitan variables de entorno ni archivos de configuración. Ubicaciones de los datos:

| Modo | Almacenamiento |
|---|---|
| Escritorio (Electron) | `app.getPath('userData')/ontology.json` |
| Navegador (`pnpm run dev`) | clave de localStorage `ontology-studio-document` |

La ontología de ejemplo integrada se carga en el primer arranque, o cuando el documento almacenado no se puede analizar.

## Contribuir

Se aceptan incidencias y solicitudes de incorporación. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Si existe [SECURITY.md](SECURITY.md), informe los problemas de seguridad en privado según ese documento, y siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) al participar.

## Licencia

Este repositorio no incluye un archivo LICENSE, por lo que la licencia no está especificada.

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

