# Ontology Studio

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Русский](README.ru.md)

Uma aplicação de ambiente de trabalho de modelação semântica de ontologia ao estilo Palantir (Electron + React + TypeScript).

**Última versão:** [v0.1.0](https://github.com/gatesenman/ontology-studio/releases/tag/v0.1.0)

Uma aplicação de ambiente de trabalho de modelação semântica de ontologia ao estilo Palantir (Electron + React + TypeScript). Modele um domínio de negócio numa só camada semântica, com verificações de coerência integradas e testes da ontologia.

[简体中文](README.md) · **English**

- Editores visuais para seis tipos de elementos de ontologia: tipos de objeto, tipos de ligação, tipos de ação, tipos de valor, indicadores e regras.
- Gestão de instâncias de exemplo (editadas como JSON), usadas para testar regras e indicadores.
- Um painel «Testes e validação»: validação da ontologia, testes de regras, avaliação de indicadores e verificações de tipo de instância. A barra superior mostra a contagem de erros de validação em direto.
- Uma ontologia de exemplo de logística integrada («Carregar exemplo») e um «Limpar» de um clique.
- Importação / exportação JSON. O modo ambiente de trabalho guarda automaticamente no diretório de dados do utilizador; o modo navegador guarda no localStorage.

> A IU está neste momento apenas em chinês. As capturas são da aplicação real (compilada com `pnpm run build`, servida por `vite preview`, aberta no Chromium sem interface) com a ontologia de exemplo de logística integrada.

Editor de tipos de objeto:

Painel de testes e validação (validação da ontologia, testes de regras, avaliação de indicadores, verificações de tipo de instância):

## Capturas de ecrã

![Editor de tipos de objeto](docs/screenshots/object-types.png)

*Editor de tipos de objeto*

![Painel de testes e validação](docs/screenshots/testing.png)

*Painel de testes e validação*

![Editor de tipos de ligação: 承运 (carries) de 船舶 para 货运单, cardinalidade um-para-muitos](docs/screenshots/link-types.png)

*Editor de tipos de ligação: 承运 (carries) de 船舶 para 货运单, cardinalidade um-para-muitos*

## Funcionalidades

- Editores visuais para seis tipos de elementos de ontologia: tipos de objeto, tipos de ligação, tipos de ação, tipos de valor, indicadores e regras.
- Gestão de instâncias de amostra (editadas como JSON), usada para testar regras e indicadores.
- Um painel «Testes e validação»: validação da ontologia, testes de regras, avaliação de indicadores e verificações de tipo de instância. A barra superior mostra a contagem ao vivo de erros de validação.
- Uma ontologia de amostra de logística incluída («Carregar amostra») e um «Limpar» com um clique.
- Importação / exportação JSON. O modo ambiente de trabalho guarda automaticamente no diretório de dados do utilizador; o modo navegador guarda no localStorage.

## Requisitos

| Camada | Técnica |
|---|---|
| Invólucro de ambiente de trabalho | Electron 33 (`electron/main.cjs`, `preload.cjs`; E/S de ficheiros por IPC) |
| IU | React 18 + TypeScript (strict), compilado com Vite 5 |
| Núcleo | TypeScript simples: motor de expressões, validador, motor de testes, estado baseado em redutores |
| Testes / qualidade | Vitest 2, ESLint 9 + typescript-eslint |
| Empacotamento | electron-builder (AppImage Linux) |

## Instalação

Requer Node.js 20+ e pnpm.

```sh
pnpm install
pnpm run dev:desktop   # servidor de desenvolvimento Vite + janela Electron
pnpm run dev           # apenas navegador (persiste no localStorage)
```

No modo de ambiente de trabalho a ontologia é guardada automaticamente em `ontology.json` no diretório de dados do utilizador; os ficheiros JSON podem ser importados e exportados.

> O pnpm 10 e posteriores não executam por predefinição os scripts de instalação de dependências (o pnpm 12 falha de imediato com `Ignored build scripts: electron, esbuild`), o que deixa o binário do Electron em falta. Execute `pnpm approve-builds` e permita `electron` e `esbuild`, ou use o pnpm 9 (`corepack pnpm@9 install`).

## Configuração

Não são necessárias variáveis de ambiente nem ficheiros de configuração. Localizações dos dados:

| Modo | Armazenamento |
|---|---|
| Ambiente de trabalho (Electron) | `app.getPath('userData')/ontology.json` |
| Navegador (`pnpm run dev`) | chave localStorage `ontology-studio-document` |

A ontologia de exemplo integrada é carregada na primeira arranque, ou quando o documento armazenado não pode ser analisado.

## Contribuir

Issues e pull requests são bem-vindos. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Se existir [SECURITY.md](SECURITY.md), reporte problemas de segurança em privado conforme esse ficheiro, e siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) ao participar.

## Licença

Este repositório não inclui um ficheiro LICENSE, pelo que a licença não está especificada.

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

