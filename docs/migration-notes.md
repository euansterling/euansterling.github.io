# AstroPaper 마이그레이션 노트

- 조사 일시: 2026-12-19
- 비교 기준: AstroPaper `v5.4.3` 대비 `main`
- 조사 브랜치: `audit/customizations`
- 비교 결과 저장:
  - `docs/custom.diff`

## 1차 Diff 결과

- 비교 대상 간 변경 파일 수: 60개
- 커스텀 제외 비교에서는 설정, 콘텐츠, 컴포넌트, 레이아웃, 스타일, 배포 워크플로 변경이 확인됨
- 개인 포스트는 `src/data/blog/_github-pages/` 아래 2개 파일로 확인됨
- 기본 예제 글은 기존 `_releases/` 또는 루트에서 `src/data/blog/examples/`로 이름 이동된 것으로 확인됨
- Giscus 관련 컴포넌트와 테마 연동 훅이 추가됨
- 외부 링크 처리와 목차 관련 스크립트는 레이아웃 및 설정에 포함됨
- Google 소유권 확인 값은 `.env`에 있으며 최신 설정 구조로 이관 필요

## 계획 대비 변경점

- 텍스트 기반 Diff 파일은 저장소 내 `docs/custom.diff`에 보관함
- 개인정보 노출 방지를 위해 실제 이메일 주소를 Diff 문서로 가져오기 전에 마스킹함
- 바이너리 Patch는 생성하지 않으며, 바이너리 리소스는 별도 이름 목록과 Git 상태에서 확인함
- Diff 범위는 계획과 동일하게 `src/data`, `pnpm-lock.yaml`, `.env`를 제외한 커스텀 비교용 파일로 저장함

## Phase 2 결과

- `upgrade/v7` 브랜치를 `v7.2.1` 태그에서 생성함
- 개인 포스트 2개를 `src/content/posts/_github-pages/`로 이동함
- v7 기본 예제 글을 제거함
- 최신 v7의 About 라우팅 파일을 유지하고, 개인 본문이 없어 예제 본문은 제거함
- `.env`는 복원하지 않고 Google 인증값의 설정 파일 이관을 다음 Phase로 넘김
- 배포 워크플로의 Node 버전을 `24`로 명시함
- v7.2.1 태그에는 `deploy.yml`이 없으며, 개인 워크플로의 액션 버전은 v7 계열로 별도 선택 적용함: `actions/checkout@v7`, `withastro/action@v6`, `actions/deploy-pages@v5`
- 패키지 요구 Node.js는 `>=22.23.4`이며, CI/배포 워크플로의 실행 Node는 `24`로 명시함
- `ci.yml`은 v7.2.1 원본과 내용이 동일함 (`checkout@v7`, pnpm `11.3.0`, Node `24`, lint/format/build 단계 포함)

## Phase 3 설정 이관

- 기존 `src/config.ts`의 개인 사이트 메타데이터를 `astro-paper.config.ts`로 이관함
- 기존 `postPerPage=10`을 최신 `posts.perPage=10`으로 반영함
- 기존 언어·시간대·텍스트 방향을 각각 `ko`, `Asia/Seoul`, `auto`로 반영함
- 기존 OG 이미지를 `og.jpg`로 반영함
- 기존 GitHub, X, Mail 소셜 링크를 최신 소셜 설정으로 이관함
- LinkedIn과 비공개 예시 소셜 링크는 이관하지 않음
- Google 소유권 확인값을 `astro-paper.config.ts`의 `site.googleVerification`으로 이관함
- `.env` 복원은 하지 않음
- `astro.config.ts`의 기본 locale을 기존 언어 설정에 맞춰 `ko`로 변경함
- 검증: 의존성을 v7 잠금파일 기준으로 재설치한 뒤 `pnpm run build` 성공
- 빌드에서 개인 포스트 2개에 남은 `## Table of contents` 제목 2건이 다음 콘텐츠 호환성 작업 대상임을 경고로 확인함
- 예제 이미지 `public/default-og.jpg` 삭제함
- 개인 포스트 2개에서 수동 `## Table of contents` 제목을 제거함
- 최신 빌트인 목차를 사용하도록 전환함
- 기존 `<aside class='callout'>`를 v7 표준 blockquote 문법으로 변환함
- 변환 매핑: 기존 `📖`는 `[!note]`, 기존 `❗`는 `[!warning]`
- 구버전 목차 라이브러리 `remark-toc`, `remark-collapse` 의존성을 제거함
- Giscus 및 React 통합을 순수 스크립트로 대체하면서 `@astrojs/react`, `@giscus/react` 의존성을 제거함
- Giscus 댓글을 React 컴포넌트가 아닌 v7 `src/custom/PostEnd.astro` 슬롯의 순수 스크립트로 이식함
- Giscus 테마는 `<html data-theme>`을 기준으로 라이트는 `light_protanopia`, 다크는 `dark`로 동기화함
- Giscus 댓글 UI의 기존 언어는 영어(`lang: "en"`)였으며, 마이그레이션 중 임시로 `ko`로 설정된 값을 원래 설정으로 복원함
- Astro View Transitions의 페이지 이동 후 재실행을 위해 `data-astro-rerun`을 사용함
- 외부 링크 처리를 `src/custom/BodyEnd.astro`로 이식함
- 링크는 `hostname`을 비교하며 내부 호스트와 빈 호스트 및 `#` 앵커를 제외함
- 기존 Head의 RSS 자동 발견과 Google 인증은 v7 Layout이 각각 기본 제공하고 설정으로 처리하여 `src/custom/Head.astro`에는 중복 코드를 넣지 않음
- 기존 본문 폰트인 일반 `font-serif` 계열을 v7의 `font-app`에 복원함
- 동적 OG 이미지는 기존 커스터마이징과 같은 `Noto Serif KR`을 사용함
- 라이트/다크 `--unimportant` 색상 토큰을 최신 `theme.css`로 이관함
- 제목·문단·목록 간격과 불필요한 블록 흐림 스타일을 v7의 `typography.css` 구조로 이식함

## Phase 4 프로젝트 규칙 및 Skills

- 루트 `AGENTS.md`에 Node/pnpm 버전, 소스 위치, 커스텀 영역, Git 안전성, 검증 명령을 기록함
- `.agents/skills/astro-paper-upgrade/`에 업그레이드 조사·커스터마이징 감사·단계별 이관·검증 절차를 작성함
- 업그레이드 Skill의 참조 문서에는 5.x → 7.x 구조 차이와 검증 매트릭스를 기록함
- `.agents/skills/astro-paper-style/`에 디자인 토큰 분석·반응형·다크모드 QA 절차를 작성함
- 스타일 Skill의 참조 문서에는 현재 한글 폰트, 커스텀 컬러 토큰, QA 최소 범위를 기록함
- Phase 4 작업은 기존 작업 트리에 있던 설정·콘텐츠·스타일 변경을 덮어쓰지 않고 문서와 신규 `.agents/` 경로에만 적용함

## Phase 3/5 통합 검증

- `pnpm install --frozen-lockfile`로 기존 잠금파일 기준 의존성 설치를 완료함
- 초기 포맷 검사에서 Phase 3 변경 파일 4개가 Prettier 규칙에 걸려 해당 파일만 포맷 적용함
- 최종 `pnpm run build` 성공: Astro 64개 파일 검사에서 오류/경고 0건, 정적 페이지 14개 빌드 및 Pagefind 인덱싱 성공
- 최종 `pnpm run lint` 성공
- 최종 `pnpm run format:check` 성공
- 로컬 프리뷰에서 홈 및 개인 포스트 경로를 확인함
- 기존 개인 포스트 2개 경로가 각각 v7 라우트로 생성됨
- 포스트 페이지에서 내장 목차 버튼, 3개 Callout, Giscus iframe을 확인함
- 외부 링크 32개가 `target="_blank"`와 `noopener noreferrer`로 처리되는 것을 확인함
- 라이트/다크 테마 전환과 Giscus 테마 동기화 대상 로드가 정상 동작함
- 검색 페이지 입력 요소, RSS 응답, Sitemap XML 응답을 확인함
- 390px 모바일과 768px 태블릿 폭에서 가로 오버플로우가 없음을 확인함
- 데스크톱, 태블릿, 모바일 스크린 폭에서 레이아웃 확인을 완료함

## 폰트 적용 방향 수정

- 기존 웹 본문은 Noto Serif KR 전용 폰트가 아니라 Tailwind의 일반 `font-serif` 계열로 렌더링됨
- 헤딩/볼드가 얇아 보인 원인은 웹 레이아웃에 `Noto Serif KR`을 새로 주입했기 때문임
- `src/layouts/Layout.astro`에서 자동 폰트 주입을 제거하고 `font-app`을 일반 `ui-serif` 계열로 복원함
- 동적 OG 이미지의 한글 깨짐 방지를 위해 OG 생성 폰트를 기존 커스터마이징과 일치하는 `Noto Serif KR`로 복원함
- `Google Sans Code`는 본문과 OG 모두에서 사용하지 않음

## 인라인 SVG 및 Typography 상속 수정

- Astro 로고의 투명도는 SVG 자체 opacity가 아니라 Tailwind Typography의 기본 본문색 상속 때문임
- 기존 포스트와 소개 영역은 `text-inherit`로 사이트 `--foreground`를 상속하도록 커스터마이징됨
- v7 이식 시 포스트와 소개 페이지의 `app-prose` 영역에 `text-inherit`가 누락되어 인라인 SVG가 회색 계열로 표시됨
- 포스트 본문과 소개 본문에 `text-inherit`를 복원하여 인라인 SVG가 라이트 테마의 실제 전경색을 상속하도록 함

## Callout 스타일 커스터마이징

- rehype-callouts의 Obsidian 테마는 `.callout`과 `[data-callout="type"]`으로 렌더링함
- 기본 Callout은 테두리 없음, 4px radius, 1.3 line-height, 배경 알파 0.1을 사용했으며, 이를 사이트 스타일에 맞게 재정의함
- 커스터마이징은 [src/styles/global.css](/Users/kayason/_/euansterling.github.io/src/styles/global.css)에 둠
- 공통 규칙: 테두리 1px, radius 8px, line-height 1.7, 제목 line-height 1.4, 본문 단락 간격 8px
- 다크 모드에서 타입별 형광 배경이 본문과 코드 블록을 함께 눈에 띄게 만드는 문제가 있어 Callout 배경을 공통 본문 surface와 타입별 색을 96:4로 혼합한 중립 투명색으로 조정함
- 라이트 테두리 알파는 24%, 다크 테두리 알파는 30%로 낮춰 Callout 경계가 과하게 튀지 않도록 함
- Callout 종류별 타입은 `[data-callout]`과 `--rc-color-light`/`--rc-color-dark`를 그대로 사용하므로 note, warning 등 개별 규칙을 반복할 필요가 없음
- Obsidian 테마에서 제공하는 종류별 색상은 별도 매핑 없이 라이트/다크 테두리와 배경에 재사용함

## 코드 블록 파일명 라벨

- 파일명 라벨은 기본 Shiki 기능이 아니라 `src/utils/transformers/fileName.js`의 커스텀 Shiki Transformer로 렌더링함
- `astro.config.ts`의 `markdown.shikiConfig.transformers`에서 등록하며, `style="v2"` 배지형 라벨을 사용함
- 기본 구현에는 `before:bg-green-500` 녹색 점과 점 전용 좌측 패딩(`pl-4`)이 포함되어 있었음
- 현재는 녹색 점 분기와 점 전용 패딩을 커스텀 Transformer에서 완전히 제거함
- 양쪽 여백을 `px-3`로 통일하여 라벨이 너무 좁아 보이지 않도록 조정함
- 파일명 라벨 자체와 `file="..."` 메타정보 기반 렌더링은 유지됨

## 홈 히어로 콘텐츠 복원

- 기존 포크의 홈 히어로 h1은 `세상에나!`였으며 upstream 기본값 `Mingalaba`로 대체되어 있었음
- 기존 본문은 `세상을 벗어난 마음으로(出世之心) 세상에 얽매인 일을 하라(入世之事)니. / 참으로 쉽지만은 않네요.`였음
- v7 이식 과정에서 업스트림 예제 본문과 README 안내 문구가 남았으므로 `src/pages/index.astro`의 hero 섹션을 개인 문구로 복원함
- RSS 링크와 최신 포스트 목록은 v7 구조를 유지함

## 커스텀 스타일 주석 보강

- 폰트 마이그레이션의 원인과 기존 serif UI 복원 이유를 `src/styles/theme.css`에 기록함
- 인라인 SVG의 회색 상속 원인과 `text-inherit` 수정 이유를 포스트/소개 레이아웃에 기록함
- OG의 한글 글리프 깨짐 원인과 `Noto Serif KR` 제한 적용 이유를 두 OG 라우트에 기록함
- Callout의 기본 테두리 부재, 좁은 줄간격, 높은 배경 불투명도 원인과 공통 재정의 값을 `src/styles/global.css`에 기록함
- 앞으로 모든 커스텀 스타일에는 원인과 수정 내용을 함께 남기도록 `AGENTS.md`와 스타일 Skill에 규칙을 추가함

## 최종 스타일 상태 및 문서 점검 (2026-12-20)

- 앱 본문 폰트:
  - 기존 포크의 일반 `font-serif` 계열을 v7의 `font-app`에 복원함
  - 업스트림 기본값인 Google Sans Code와 새로 이식한 Noto Serif KR을 웹 본문에 적용하지 않음
  - 한글 OG 이미지에만 `Noto Serif KR`을 사용하여 한글 글리프 깨짐을 방지함
- 인라인 SVG:
  - Tailwind Typography의 기본 prose foreground 상속 때문에 `fill="currentColor"` Astro 로고가 회색으로 보였음
  - 포스트와 소개 레이아웃의 `app-prose`에 `text-inherit`를 복원하여 라이트/다크 전경색을 상속함
- Callout:
  - rehype-callouts 기본 테두리 없음, 4px radius, 1.3 line-height, 10% 배경을 재정의함
  - 테두리 1px, radius 8px, line-height 1.7, 제목 line-height 1.4, 본문 단락 간격 8px 적용함
  - 다크 모드에서 형광 배경이 과하게 보이지 않도록 배경을 `--background`와 타입별 색을 96:4로 혼합함
  - 라이트 테두리 알파 24%, 다크 테두리 알파 30%로 조정함
- 코드 블록 파일명 라벨:
  - 기본 Shiki가 아닌 `src/utils/transformers/fileName.js` 커스텀 Transformer를 사용함
  - 녹색 점 pseudo-element와 점 전용 좌측 패딩을 제거함
  - 파일명 라벨 좌우 여백을 `px-3`으로 통일함
- 홈 히어로:
  - h1을 upstream 기본값 `Mingalaba`에서 원래 문구 `세상에나!`로 복원함
  - 원래 본문과 줄바꿈 및 RSS 링크 구조를 복원함
- Giscus:
  - 기존 커스터마이징의 영어 UI 설정인 `lang: "en"`으로 복원함
  - 테마 동기화는 라이트 `light_protanopia`, 다크 `dark`를 유지함
- 코드 주석:
  - 모든 커스텀 스타일과 비표준 오버라이드에 한국어로 원인과 수정 내용을 기록함

## 커스터마이징 구역 지도

다음 업그레이드에서는 전체 코드가 아닌 아래 구역을 우선 검토한다.

### 경로 지도

```text
[UPSTREAM] 업스트림 원본 전용
├── src/components/
├── src/layouts/ 중 Layout.astro 제외
├── src/pages/ 중 개인 문구와 레이아웃을 재정의한 파일 제외
├── src/utils/ 중 transformers/fileName.js 제외
└── src/content/posts/의 기본 예제는 개인 글로 교체됨

[CUSTOM] 커스터마이징 안전 영역
├── src/custom/Head.astro
├── src/custom/BodyEnd.astro
└── src/custom/PostEnd.astro

[OVERRIDE] 의도적으로 재정의한 upstream 파일
├── astro-paper.config.ts
├── astro.config.ts
├── src/layouts/Layout.astro
├── src/pages/index.astro
├── src/pages/about.astro
├── src/pages/posts/[...slug]/index.astro
├── src/pages/posts/[...slug]/index.png.ts
├── src/pages/og.png.ts
├── src/styles/theme.css
├── src/styles/global.css
├── src/styles/typography.css
└── src/utils/transformers/fileName.js

[PERSONAL] 개인 콘텐츠 및 자산
├── src/content/posts/_github-pages/
├── public/og.jpg
├── public/favicon.svg
└── .github/workflows/deploy.yml
```

### 커스터마이징 상세 표

| 마커 | 경로 | 커스터마이징 내용 | 다음 업그레이드 검증 |
| --- | --- | --- | --- |
| `[PERSONAL]` | `astro-paper.config.ts` | 사이트 메타데이터, 소셜, Giscus 식별자, OG, Google 인증 | 설정 스키마와 공개 URL |
| `[OVERRIDE]` | `astro.config.ts` | 한국어 locale, rehype 플러그인, 폰트, Shiki Transformer | Astro/Vite/Markdown/Shiki API |
| `[CUSTOM]` | `src/custom/Head.astro` | 사용자 `<head>` 확장 슬롯 | 중복 Head/RSS/Google 인증 |
| `[CUSTOM]` | `src/custom/BodyEnd.astro` | 외부 링크 새 탭과 View Transitions 재실행 | 호스트 비교와 `data-astro-rerun` |
| `[CUSTOM]` | `src/custom/PostEnd.astro` | 영어 Giscus UI와 라이트/다크 테마 동기화 | iframe 테마 전환과 페이지 이동 |
| `[OVERRIDE]` | `src/layouts/Layout.astro` | 커스텀 슬롯 import와 본문 폰트 구조 | upstream Layout 변경 |
| `[OVERRIDE]` | `src/pages/index.astro` | `세상에나!`와 개인 히어로 본문 | upstream 예제 문구 덮어쓰기 방지 |
| `[OVERRIDE]` | `src/pages/about.astro` | 소개 라우팅과 `.app-prose text-inherit` | upstream About 구조 |
| `[OVERRIDE]` | `src/pages/posts/[...slug]/index.astro` | 본문 `text-inherit`와 PostEnd 댓글 슬롯 | 포스트 레이아웃과 댓글 슬롯 |
| `[OVERRIDE]` | `src/pages/posts/[...slug]/index.png.ts` | 포스트 OG의 `Noto Serif KR` | Satori/API와 한글 글리프 |
| `[OVERRIDE]` | `src/pages/og.png.ts` | 사이트 OG의 `Noto Serif KR` | Satori/API와 한글 글리프 |
| `[OVERRIDE]` | `src/styles/theme.css` | 일반 serif 앱 폰트와 라이트/다크 토큰 | 폰트 주입과 색상 토큰 |
| `[OVERRIDE]` | `src/styles/global.css` | 전역 primitive와 중립 Callout surface | 다크 모드 가독성과 import 순서 |
| `[OVERRIDE]` | `src/styles/typography.css` | 제목/본문/목록 간격과 코드/Callout 스타일 | Tailwind Typography 버전 |
| `[OVERRIDE]` | `src/utils/transformers/fileName.js` | 파일명 라벨, 녹색 점 없음, `px-3` | Shiki Transformer API |
| `[PERSONAL]` | `src/content/posts/_github-pages/` | 개인 포스트와 인라인 SVG/본문 | 경로와 frontmatter 호환성 |
| `[PERSONAL]` | `public/og.jpg`, `public/favicon.svg` | 개인 OG와 파비콘 | 기본 예제 자산 덮어쓰기 방지 |
| `[PERSONAL]` | `.github/workflows/deploy.yml` | GitHub Pages 배포와 Node `24` | 액션 버전과 워크플로 권한 |
