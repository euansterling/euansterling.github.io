# AstroPaper v5.4.3 커스터마이징 내역 (Customizations Inventory)

- **비교 대상**: AstroPaper `v5.4.3` (공식 태그) vs `main` (개인 저장소)
- **추출 파일**: [`custom.diff`](./custom.diff)
- **조사 일시**: 2026-12-19

---

## 1. 커스터마이징 항목 분류 및 이관 방향 (C01 ~ C05)

| ID | 분류 | 내용 요약 | 기존 파일 | 목표 위치 (v7.2.1) | 처리 방향 |
|---|---|---|---|---|---|
| **C01-1** | Config | 사이트 기본 정보 (website, author, desc, title, ogImage, lang="ko", dir="auto", timezone="Asia/Seoul", postPerPage=10) | `src/config.ts` | `astro-paper.config.ts` | **ADAPT** |
| **C01-2** | Config | Google 사이트 소유권 확인 메타 태그 값 | `.env` (`PUBLIC_GOOGLE_SITE_VERIFICATION`) | `astro-paper.config.ts` (`site.googleVerification`) | **ADAPT** (환경변수 제거) |
| **C01-3** | Config | 소셜 링크 (GitHub, X, Mail 링크 설정 및 LinkedIn 비활성화) | `src/constants.ts` | `astro-paper.config.ts` 또는 `src/constants.ts` | **ADAPT** |
| **C01-4** | Config | Giscus 설정 객체 (`repo`, `repoId`, `category`, `categoryId`, `mapping="pathname"`, 영어 UI `lang="en"` 등) | `src/constants.ts` | `src/custom/PostEnd.astro` 순수 스크립트 | **RELOCATE** |
| **C01-5** | Config | GitHub Pages 배포 워크플로 (`Node 22` 사용) | `.github/workflows/deploy.yml` | `.github/workflows/deploy.yml` | **ADAPT** (Node 24 적용, v7 계열 액션 적용) |
| **C02-1** | Content | 개인 블로그 포스트 (`_github-pages` 디렉터리 내 2개 글) | `src/data/blog/_github-pages/*.md` | `src/content/posts/_github-pages/*.md` | **RELOCATE** |
| **C02-2** | Content | 기본 예제 글 이동 내역 | `src/data/blog/examples/` | `src/content/posts/` (v7 기본 예제 글 삭제 후 개인 글로 교체) | **DROP** (개인 글만 보존) |
| **C02-3** | Content | 소개 페이지 라우팅 유지 및 본문 비우기 | `src/pages/about.md` | `src/pages/about.astro`, `src/content/pages/about.md` | **ADAPT** (다음 작업에서 본문 작성) |
| **C02-4** | Content | 홈 히어로 문구 ("세상에나!", 出世之心/入世之事 문구) | `src/pages/index.astro` | `src/pages/index.astro` | **ADAPT** |
| **C02-5** | Content | 정적 에셋 (파비콘, OG 이미지) | `public/favicon.svg`, `public/og.jpg` | `public/favicon.svg`, `public/og.jpg` | **KEEP** |
| **C03-1** | Component | Giscus 댓글 컴포넌트 (React 기반 및 아카이브 파일들) | `src/components/Comments.tsx`, `src/components/__archive__/*` | `src/custom/PostEnd.astro` 순수 스크립트 | **RELOCATE** (React 의존성 제거) |
| **C03-2** | Component | HTML 테마 변경 감지 훅 | `src/hooks/useThemeFromHtml.ts` | `PostEnd.astro`의 `MutationObserver` 테마 동기화로 통합 | **RELOCATE / ADAPT** |
| **C04-1** | Style | 본문은 일반 `font-serif`, 동적 OG는 한글 깨짐 방지를 위한 Noto Serif KR | `src/styles/global.css`, `src/utils/loadGoogleFont.ts` | `src/styles/theme.css` / `astro.config.ts` | **ADAPT** |
| **C04-2** | Style | 커스텀 CSS 변수 (`--unimportant: darkgray / gray`) | `src/styles/global.css` | `src/styles/theme.css` | **ADAPT** |
| **C04-3** | Style | 타이포그래피 미세 조정 (목록 간격 `!my-[0.3em]`, 제목 간격 `mt-[2.6em]`, `.unimportant`) | `src/styles/typography.css`, `src/layouts/PostDetails.astro`, `src/layouts/AboutLayout.astro` | `src/styles/typography.css` | **ADAPT** |
| **C04-4** | Style | 앱 본문은 일반 `font-serif` 계열 유지, 동적 OG만 `Noto Serif KR` 사용 | `src/styles/theme.css`, `astro.config.ts`, OG 라우트 | `src/styles/theme.css`, `astro.config.ts`, OG 라우트 | **ADAPT** |
| **C04-5** | Style | 인라인 SVG의 `currentColor` 상속을 위해 포스트/소개 `app-prose`에 `text-inherit` 적용 | `src/layouts/PostDetails.astro`, `src/layouts/AboutLayout.astro` | 포스트/소개 v7 페이지 | **RELOCATE / ADAPT** |
| **C04-6** | Style | Callout 테두리·radius·행간·투명 배경과 다크모드 중립 surface | `rehype-callouts` 기본 스타일 | `src/styles/global.css` | **ADAPT** |
| **C05-1** | Feature | 외부 링크 새창 열기 (`target="_blank"`, `rel="noopener noreferrer"`) | `src/layouts/Layout.astro` | `src/custom/BodyEnd.astro` | **RELOCATE** |
| **C05-2** | Feature | React 통합 플러그인 (`@astrojs/react`, `@giscus/react`) | `astro.config.ts`, `package.json` | 순수 스크립트 구현으로 대체 | **DROP** |
| **C05-3** | Feature | 구 목차 스크립트 / Remark 플러그인 | `astro.config.ts` (`remarkToc`, `remarkCollapse`) | v7 내장 목차 기능 사용으로 대체 | **DROP** |
| **C05-4** | Feature | 코드 블록 파일명 라벨의 녹색 점 제거와 `px-3` 좌우 여백 | `src/utils/transformers/fileName.js` | `src/utils/transformers/fileName.js`, `astro.config.ts` | **ADAPT** |

---

## 2. 필수 보존 파일 목록 (Preservation Checklist)

- [x] `src/data/blog/_github-pages/github-pages-with-astro.md`
- [x] `src/data/blog/_github-pages/github-pages-with-jekyll.md`
- [x] `public/favicon.svg`
- [x] `public/og.jpg`
- [x] `.github/workflows/deploy.yml`
- [x] `.env`의 Google 인증 값 (`PUBLIC_GOOGLE_SITE_VERIFICATION`) -> `astro-paper.config.ts`로 이관
- [x] Giscus 설정 파라미터 (Repo ID, Category ID 등)
- [x] `docs/plan.md`, `docs/task-list.md`
