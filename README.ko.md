# Ontology Studio

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Palantir 스타일 온톨로지 의미 모델링 데스크톱 앱(Electron + React + TypeScript).

**최신 릴리스:** [v0.1.0](https://github.com/gatesenman/ontology-studio/releases/tag/v0.1.0)

Palantir 스타일 온톨로지 의미 모델링 데스크톱 앱(Electron + React + TypeScript). 하나의 의미 계층에서 사업 영역을 모델링하며, 온톨로지의 일관성 검사와 테스트가 내장되어 있습니다.

[简体中文](README.md) · **English**

- 온톨로지 요소 여섯 종류의 시각 편집기: 객체 유형, 링크 유형, 동작 유형, 값 유형, 지표, 규칙.
- 샘플 인스턴스 관리(JSON으로 편집). 규칙과 지표를 시험하는 데 씁니다.
- "테스트 및 검증" 패널: 온톨로지 검증, 규칙 테스트, 지표 평가, 인스턴스 유형 검사. 상단 바는 실시간 검증 오류 수를 보여 줍니다.
- 내장 물류 샘플 온톨로지("샘플 불러오기")와 한 번의 클릭 "지우기".
- JSON 가져오기 / 내보내기. 데스크톱 모드는 사용자 데이터 디렉터리에 자동 저장하고, 브라우저 모드는 localStorage에 저장합니다.

> UI는 현재 중국어만 지원합니다. 스크린샷은 실제 앱(`pnpm run build`로 빌드하고 `vite preview`로 제공한 뒤 헤드리스 Chromium에서 연 것)이며 내장 물류 샘플 온톨로지를 씁니다.

객체 유형 편집기:

테스트 및 검증 패널(온톨로지 검증, 규칙 테스트, 지표 평가, 인스턴스 유형 검사):

## 스크린샷

![객체 유형 편집기](docs/screenshots/object-types.png)

*객체 유형 편집기*

![시험과 검증 패널](docs/screenshots/testing.png)

*시험과 검증 패널*

![링크 유형 편집기: 船舶에서 货运单으로의 「承运」(carries), 카디널리티 일대다](docs/screenshots/link-types.png)

*링크 유형 편집기: 船舶에서 货运单으로의 「承运」(carries), 카디널리티 일대다*

## 기능

- 온톨로지 요소 여섯 종류의 시각 편집기: 객체 유형, 링크 유형, 동작 유형, 값 유형, 지표, 규칙.
- 샘플 인스턴스 관리(JSON으로 편집). 규칙과 지표를 시험하는 데 씁니다.
- '시험과 검증' 패널: 온톨로지 검증, 규칙 시험, 지표 평가, 인스턴스 유형 확인. 위쪽 막대에 실시간 검증 오류 건수가 표시됩니다.
- 내장 물류 샘플 온톨로지('샘플 불러오기')와 한 번의 '지우기'.
- JSON 가져오기 / 내보내기. 데스크톱 모드는 사용자 데이터 디렉터리에 자동 저장하고, 브라우저 모드는 localStorage에 저장합니다.

## 요구 사항

| 계층 | 기술 |
|---|---|
| 데스크톱 셸 | Electron 33(`electron/main.cjs`, `preload.cjs`. 파일 I/O는 IPC를 통해) |
| UI | React 18 + TypeScript(strict), Vite 5로 빌드 |
| 핵심 | 순수 TypeScript: 식 엔진, 검증기, 테스트 엔진, 리듀서 기반 상태 |
| 테스트 / 품질 | Vitest 2, ESLint 9 + typescript-eslint |
| 패키징 | electron-builder(Linux AppImage) |

## 설치

Node.js 20 이상과 pnpm이 필요합니다.

```sh
pnpm install
pnpm run dev:desktop   # Vite 개발 서버 + Electron 창
pnpm run dev           # 브라우저만(localStorage에 저장)
```

데스크톱 모드에서는 온톨로지가 사용자 데이터 디렉터리의 `ontology.json`에 자동 저장됩니다. JSON 파일을 가져오고 내보낼 수 있습니다.

> pnpm 10 이상은 기본적으로 의존성 설치 스크립트를 실행하지 않습니다(pnpm 12는 `Ignored build scripts: electron, esbuild`로 바로 실패합니다). 그래서 Electron 바이너리가 빠집니다. `pnpm approve-builds`를 실행하여 `electron`과 `esbuild`를 허용하거나, pnpm 9(`corepack pnpm@9 install`)를 쓰세요.

## 구성

환경 변수나 구성 파일이 필요하지 않습니다. 데이터 위치:

| 모드 | 저장소 |
|---|---|
| 데스크톱(Electron) | `app.getPath('userData')/ontology.json` |
| 브라우저(`pnpm run dev`) | localStorage 키 `ontology-studio-document` |

내장 샘플 온톨로지는 처음 실행할 때, 또는 저장된 문서를 구문 분석할 수 없을 때 불러옵니다.

## 기여

이슈와 풀 리퀘스트를 환영합니다. 자세한 내용은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요. [SECURITY.md](SECURITY.md)가 있으면 그 안내에 따라 보안 문제를 비공개로 보고하고, 참여 시 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)를 지켜 주세요.

## 라이선스

이 저장소에는 LICENSE 파일이 없어 라이선스가 지정되지 않았습니다.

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

