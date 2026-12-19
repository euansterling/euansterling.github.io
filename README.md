# Euan Ster. Lee Blog

[![Figma](https://img.shields.io/badge/Figma-F24E1E?style=for-the-badge&logo=figma&logoColor=white)](https://www.figma.com/community/file/1356898632249991861)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Astro](https://img.shields.io/badge/Astro-BC52EE?style=for-the-badge&logo=astro&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=github&logoColor=white)

Astro와 [AstroPaper](https://github.com/satnaing/astro-paper)를 기반으로 만든 개인 블로그입니다.

웹사이트: <https://euansterling.github.io/>

## 감사의 말

AstroPaper를 설계하고 공개해 온 [Sat Naing](https://satnaing.dev)과 [AstroPaper contributors](https://github.com/satnaing/astro-paper/graphs/contributors)에게 감사드립니다.

이 저장소의 기본 구조와 기능은 AstroPaper의 MIT 라이선스에 따라 재사용했습니다. 이 저장소의 개인 콘텐츠와 커스터마이징은 별도로 관리합니다.

## 주요 커스터마이징

- Giscus 댓글을 React가 아닌 순수 스크립트로 구현
- 다크 모드에서 Callout 배경과 테두리의 가독성 조정
- 인라인 SVG의 전경색 상속 수정
- 코드 블록 파일명 라벨의 녹색 점 제거
- 외부 링크 새 탭과 보안 속성 처리

세부 설정과 커스터마이징 이력은 [docs/customizations.md](docs/customizations.md)와 [docs/migration-notes.md](docs/migration-notes.md)에 기록되어 있습니다.

## 프로젝트 구조

```text
astro-paper/
├── astro-paper.config.ts
├── astro.config.ts
├── AGENTS.md
├── .agents/
│   └── skills/
│       ├── astro-paper-upgrade/
│       └── astro-paper-style/
├── docs/
│   ├── plan.md
│   ├── task-list.md
│   ├── customizations.md
│   ├── migration-notes.md
│   └── custom.diff
├── src/
│   ├── content/
│   ├── custom/
│   ├── pages/
│   ├── styles/
│   └── utils/
└── package.json
```

## 실행

Node.js `>=22.23.4`와 pnpm이 필요합니다.

```bash
pnpm install
pnpm dev
pnpm build
pnpm preview
```

## 검증

```bash
pnpm run build
pnpm run lint
pnpm run format:check
git diff --check
```

## 라이선스

MIT License

Copyright © 2023 Sat Naing
