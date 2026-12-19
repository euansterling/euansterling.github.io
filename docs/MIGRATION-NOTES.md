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
- Astro View Transitions의 페이지 이동 후 재실행을 위해 `data-astro-rerun`을 사용함
- 외부 링크 처리를 `src/custom/BodyEnd.astro`로 이식함
- 링크는 `hostname`을 비교하며 내부 호스트와 빈 호스트 및 `#` 앵커를 제외함
- 기존 Head의 RSS 자동 발견과 Google 인증은 v7 Layout이 각각 기본 제공하고 설정으로 처리하여 `src/custom/Head.astro`에는 중복 코드를 넣지 않음
- 본문 폰트를 v7의 `font-app`에 `Noto Serif KR`로 이식함
- 동적 OG 이미지는 기존 Google Sans Code 폰트를 유지함
- 라이트/다크 `--unimportant` 색상 토큰을 최신 `theme.css`로 이관함
- 제목·문단·목록 간격과 불필요한 블록 흐림 스타일을 v7의 `typography.css` 구조로 이식함

## Phase 4 프로젝트 규칙 및 Skills

- 루트 `AGENTS.md`에 Node/pnpm 버전, 소스 위치, 커스텀 영역, Git 안전성, 검증 명령을 기록함
- `.agents/skills/astro-paper-upgrade/`에 업그레이드 조사·커스터마이징 감사·단계별 이관·검증 절차를 작성함
- 업그레이드 Skill의 참조 문서에는 5.x → 7.x 구조 차이와 검증 매트릭스를 기록함
- `.agents/skills/astro-paper-style/`에 디자인 토큰 분석·반응형·다크모드 QA 절차를 작성함
- 스타일 Skill의 참조 문서에는 현재 한글 폰트, 커스텀 컬러 토큰, QA 최소 범위를 기록함
- Phase 4 작업은 기존 작업 트리에 있던 설정·콘텐츠·스타일 변경을 덮어쓰지 않고 문서와 신규 `.agents/` 경로에만 적용함
