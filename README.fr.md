# Ontology Studio

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Une application de bureau de modélisation sémantique d'ontologie façon Palantir (Electron + React + TypeScript).

**Dernière version:** [v0.1.0](https://github.com/gatesenman/ontology-studio/releases/tag/v0.1.0)

Une application de bureau de modélisation sémantique d'ontologie façon Palantir (Electron + React + TypeScript). Modélisez un domaine métier dans une seule couche sémantique, avec des contrôles de cohérence intégrés et des tests de l'ontologie.

[简体中文](README.md) · **English**

- Éditeurs visuels pour six sortes d'éléments d'ontologie : types d'objet, types de lien, types d'action, types de valeur, indicateurs et règles.
- Gestion d'instances d'exemple (éditées en JSON), utilisées pour tester les règles et les indicateurs.
- Un panneau « Tests et validation » : validation de l'ontologie, tests de règles, évaluation des indicateurs et contrôles de type d'instance. La barre supérieure affiche le nombre d'erreurs de validation en direct.
- Une ontologie d'exemple logistique intégrée (« Charger l'exemple ») et un « Effacer » en un clic.
- Import / export JSON. Le mode bureau enregistre automatiquement dans le répertoire de données utilisateur ; le mode navigateur enregistre dans localStorage.

> L'IU est actuellement en chinois seulement. Les captures sont de l'application réelle (construite avec `pnpm run build`, servie par `vite preview`, ouverte dans Chromium sans interface) avec l'ontologie d'exemple logistique intégrée.

Éditeur de types d'objet :

Panneau de tests et validation (validation de l'ontologie, tests de règles, évaluation des indicateurs, contrôles de type d'instance) :

## Captures d'écran

![Éditeur de types d'objet](docs/screenshots/object-types.png)

*Éditeur de types d'objet*

![Panneau de tests et de validation](docs/screenshots/testing.png)

*Panneau de tests et de validation*

![Éditeur de types de lien : 承运 (carries) de 船舶 vers 货运单, cardinalité un-à-plusieurs](docs/screenshots/link-types.png)

*Éditeur de types de lien : 承运 (carries) de 船舶 vers 货运单, cardinalité un-à-plusieurs*

## Fonctionnalités

- Éditeurs visuels pour six sortes d'éléments d'ontologie : types d'objet, types de lien, types d'action, types de valeur, indicateurs et règles.
- Gestion d'instances d'exemple (éditées en JSON), utilisée pour tester des règles et des indicateurs.
- Un panneau « Tests et validation » : validation de l'ontologie, tests de règles, évaluation des indicateurs et contrôles de type d'instance. La barre supérieure affiche le nombre d'erreurs de validation en direct.
- Une ontologie d'exemple logistique intégrée (« Charger l'exemple ») et un « Effacer » en un clic.
- Import / export JSON. Le mode bureau enregistre automatiquement dans le répertoire de données utilisateur ; le mode navigateur enregistre dans localStorage.

## Prérequis

| Couche | Technique |
|---|---|
| Coque de bureau | Electron 33 (`electron/main.cjs`, `preload.cjs` ; E/S de fichiers via IPC) |
| IU | React 18 + TypeScript (strict), construit avec Vite 5 |
| Cœur | TypeScript simple : moteur d'expressions, validateur, moteur de tests, état basé sur des réducteurs |
| Tests / qualité | Vitest 2, ESLint 9 + typescript-eslint |
| Empaquetage | electron-builder (AppImage Linux) |

## Installation

Nécessite Node.js 20+ et pnpm.

```sh
pnpm install
pnpm run dev:desktop   # serveur de développement Vite + fenêtre Electron
pnpm run dev           # navigateur seulement (persiste dans localStorage)
```

En mode bureau, l'ontologie est enregistrée automatiquement dans `ontology.json` dans le répertoire de données utilisateur ; les fichiers JSON peuvent être importés et exportés.

> pnpm 10 et versions ultérieures n'exécutent pas par défaut les scripts d'installation des dépendances (pnpm 12 échoue d'emblée avec `Ignored build scripts: electron, esbuild`), ce qui laisse le binaire Electron manquant. Exécutez `pnpm approve-builds` et autorisez `electron` et `esbuild`, ou utilisez pnpm 9 (`corepack pnpm@9 install`).

## Configuration

Aucune variable d'environnement ni fichier de configuration n'est nécessaire. Emplacements des données :

| Mode | Stockage |
|---|---|
| Bureau (Electron) | `app.getPath('userData')/ontology.json` |
| Navigateur (`pnpm run dev`) | clé localStorage `ontology-studio-document` |

L'ontologie d'exemple intégrée est chargée au premier lancement, ou lorsque le document stocké ne peut pas être analysé.

## Contribution

Les issues et les pull requests sont les bienvenues. Voir [CONTRIBUTING.md](CONTRIBUTING.md). Si [SECURITY.md](SECURITY.md) existe, signalez les problèmes de sécurité en privé selon ce document, et respectez [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) lorsque vous participez.

## Licence

Ce dépôt n'inclut pas de fichier LICENSE ; la licence n'est donc pas spécifiée.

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

