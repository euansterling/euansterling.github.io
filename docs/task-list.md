# AstroPaper 마이그레이션 세부 작업 목록

> 기준 계획서: [`docs/plan.md`](./plan.md)

## 기본 합의 사항

- **현재 버전 → 목표 버전**: AstroPaper `v5.4.3` → `v7.2.1`
- **산출 문서 (2종)**:
  - `docs/CUSTOMIZATIONS.md` (커스터마이징 추출 및 분류: KEEP / ADAPT / RELOCATE / DROP)
  - `docs/MIGRATION-NOTES.md` (마이그레이션 중 발생한 문제, 해결 방법, 계획 대비 변경점 기록)
- **산출 스킬 (2종)** 및 공통 규칙:
  - `AGENTS.md` (공통 프로젝트 규칙)
  - `.agents/skills/astro-paper-upgrade/` (`SKILL.md`, `references/` — 커스터마이징 감사/추출 절차 포함)
  - `.agents/skills/astro-paper-style/` (`SKILL.md`, `references/`)
- **저장 위치**: `docs/task-list.md`

## 작업 수행 원칙

1. **Git 명령 사전 설명**: 모든 `git` 명령(태그 생성, 브랜치 전환, fetch, restore, merge, push 등)은 실행 전 목적, 대상 브랜치/파일, 영향 범위를 충분히 설명한 뒤 진행한다.
2. **계획 대비 변경점 고지**: `docs/plan.md`의 명령어나 절차와 달라지는 부분(생략, 수정, 추가 등)이 생기면 빠짐없이 사유와 함께 언급하고 `docs/MIGRATION-NOTES.md`에도 기록한다.

---

## Phase 0. 사전 준비 및 백업

- [ ] 현재 작업 트리 상태 확인 (`docs/plan.md`, `docs/task-list.md` 등 미추적 파일 처리 방향 결정)
- [ ] Node.js (`v22.23.4` 이상) 및 `pnpm` 실행 환경 확인
- [ ] 현재 `main` 브랜치에 백업 태그(`backup-v5`) 생성
- [ ] `upstream` 원격 저장소(`https://github.com/satnaing/astro-paper.git`) 등록 및 태그 fetch
- [ ] `v5.4.3` 및 `v7.2.1` 태그 존재 여부와 커밋 메타데이터 확인

---

## Phase 1. 1차 Diff 및 커스터마이징 추출 (`audit/customizations`)

- [ ] `audit/customizations` 브랜치 생성
- [ ] `v5.4.3` vs `main` 전체 diff 확인 (`--name-status`, `--stat`, 전체 diff)
- [ ] diff 결과를 외부 비교용 파일(`../custom.diff`, 필요 시 `../customizations.patch`)로 저장 (저장소 외부 경로 여부 확인)
- [ ] 커스터마이징 항목을 5개 분류(C01 Config, C02 Content, C03 Component, C04 Style, C05 Feature)로 정리
- [ ] `src/data/` 내부 전체 글·이미지 및 `public/`, `.github/workflows/deploy.yml`, `.env` 등 보존 대상 목록 확정
- [ ] `docs/CUSTOMIZATIONS.md` 작성 (각 항목별 KEEP / ADAPT / RELOCATE / DROP 방향 포함)
- [ ] `docs/MIGRATION-NOTES.md` 초안 생성 (1차 분석 중 발견한 특이사항 및 계획 대비 변경점 기록)
- [ ] `audit/customizations` 브랜치에 `docs/` 커밋

---

## Phase 2. `upgrade/v7` 브랜치 구성 및 파일 이관

- [ ] `v7.2.1` 태그 기준으로 `upgrade/v7` 브랜치 생성
- [ ] `audit/customizations` 브랜치 내 복원 대상 경로 사전 검증 (`git ls-tree`로 실제 존재 경로 확인)
- [ ] `v7.2.1` 기본 예제 글(`src/content/posts`) 제거
- [ ] `audit/customizations`에서 개인 리소스 복원:
  - 블로그 콘텐츠 (`src/data/blog/` 내 실제 보유 전체 글·이미지)
  - 정적 리소스 (`public/favicon.svg`, `public/og.jpg` 등)
  - 배포 워크플로 (`.github/workflows/deploy.yml`)
  - 문서 (`docs/`)
- [ ] 콘텐츠 경로 이동 (`src/data/blog/` → `src/content/posts/`)
- [ ] `about.md` 처리 (`src/content/pages/about.md` 확인 후 유지/수정 또는 불필요 시 제거)
- [ ] 불필요해진 `.env` 제거 (Google 인증값 등은 설정 파일로 이관)
- [ ] `.github/workflows/deploy.yml`의 `node-version`을 `24`(v7 권장 버전)로 업데이트

---

## Phase 3. 2차 Diff 및 설정·기능·스타일 수동 이식

- [ ] **설정(Config) 이관**:
  - 기존 `src/config.ts`, `constants.ts` → `astro-paper.config.ts`, `astro.config.ts`에 수동 반영
  - Google 사이트 인증값을 `astro-paper.config.ts`의 `site.googleVerification`에 설정
- [ ] **콘텐츠 호환성 점검**:
  - 글 본문 내 `## Table of contents` 제목 제거 (자체 목차 기능 사용)
  - Callout 문법 충돌 여부 확인 및 변환/조정
  - `glob()` Loader 기준 frontmatter 스키마 및 인라인 요소 공백 처리 점검
- [ ] **커스텀 확장 영역(`src/custom/`) 이식**:
  - 추가 Head 코드 → `src/custom/Head.astro`
  - Giscus 댓글(`Comments.tsx` 기반 설정 확인) → `src/custom/PostEnd.astro`
  - 외부 링크 처리 스크립트 → `src/custom/BodyEnd.astro`
  - 기존 목차 열기 스크립트 → 제거(DROP)
- [ ] **스타일(Style) 이식**:
  - `git diff v5.4.3 v7.2.1 -- src/styles` 및 `git diff v5.4.3 audit/customizations -- src/styles` 비교
  - 커스텀 컬러 토큰(`--unimportant` 등), 한글 폰트(`Noto Serif KR`) 반영
  - `src/styles/theme.css`, `src/styles/typography.css`, `src/styles/global.css` 업데이트

---

## Phase 4. 재사용 가능한 Skills 및 `AGENTS.md` 작성

- [ ] 루트 `AGENTS.md` 작성 (공통 프로젝트 규칙, 컨벤션, 커스텀 영역 안내)
- [ ] `.agents/skills/astro-paper-upgrade/` 작성:
  - `SKILL.md` (버전 조사, 커스터마이징 감사/추출, 단계별 마이그레이션, 빌드·검증 절차)
  - `references/` (업그레이드 참고 자료, 5.x → 7.x 주요 변경점)
- [ ] `.agents/skills/astro-paper-style/` 작성:
  - `SKILL.md` (기존 디자인/토큰 분석, 반응형·다크모드 QA 절차)
  - `references/` (디자인 가이드, 컬러/타이포그래피 커스텀 규칙)

---

## Phase 5. 검증 및 `main` 브랜치 반영

- [ ] 의존성 설치 및 정적 검증 실행:
  - `pnpm install`
  - `pnpm run build`
  - `pnpm run lint`
  - `pnpm run format:check`
- [ ] `pnpm run preview`로 로컬 화면 및 기능 검증:
  - 기존 블로그 글 및 URL 경로 유지 여부
  - 디자인, 폰트(`Noto Serif KR`), 간격, 목차(TOC), Callout 렌더링 확인
  - 다크 모드 전환 및 Giscus 댓글 동작 확인
  - 검색, RSS, Sitemap, 외부 링크 동작 확인
  - PC, 태블릿, 모바일 반응형 레이아웃 확인
- [ ] `docs/MIGRATION-NOTES.md` 최종 정리 (트러블슈팅 내역 및 계획 대비 변경점 마감)
- [ ] `git status`, `git diff`, `git diff --check`로 공백·패치 오류 최종 점검
- [ ] `upgrade/v7` 브랜치 커밋 (`chore: migrate to AstroPaper v7.2.1`)
- [ ] `git merge -s ours main`으로 기존 이력 연결 후 `main` 브랜치로 fast-forward 병합
- [ ] 최종 확인 후 `origin main` 푸시 및 GitHub Pages 배포 결과 확인
