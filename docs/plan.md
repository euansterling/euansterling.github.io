# AstroPaper 마이그레이션 계획서

> 기준 업그레이드: AstroPaper `5.4.3` → `7.2.1`
>
> 기준 저장소: `euansterling/euansterling.github.io`
> 원본 작업형 초안은 유지하되, 실제 역추적 검증 결과와 확정 변경사항을 반영함

참조: [AstroPaper Upgrading Wiki](https://github.com/satnaing/astro-paper/wiki/Upgrading)

---

## 1. 목표

AstroPaper `5.4.3`에서 개인 커스터마이징을 추출한 뒤, 최신 AstroPaper `7.2.1` 환경으로 안전하게 이식한다.

- 기존 포크의 설정, 콘텐츠, 컴포넌트, 스타일, 기능을 분류한다.
- 커스터마이징은 원본 코드를 덮어쓰기보다 수동 이식한다.
- 기존 작업 트리를 보존하고 사용자의 미커밋 변경을 함부로 되돌리지 않는다.
- 재사용 가능한 Upgrade Skill과 Style Skill을 만든다.
- 기존 블로그 URL과 개인 콘텐츠를 가능한 한 유지한다.
- 최종 변경을 검증한 뒤에만 커밋, 병합, 푸시한다.

### 확정 처리 방향

| 분류 | 의미 |
| --- | --- |
| KEEP | 기존 기능이나 값을 그대로 유지 |
| ADAPT | 최신 구조에 맞게 변경하거나 재구성 |
| RELOCATE | 위치만 이동하거나 확장 영역으로 이전 |
| DROP | 버전 기능 또는 중복된 구 구현을 제거 |

---

## 2. 현재 확인된 마이그레이션 범위

### 주 버전 및 구조 변경

- Astro `5` 계열에서 Astro `7` 계열로 변경됨.
- Node.js 요구 버전은 `>=22.23.4`이며 배포는 Node `24`를 사용함.
- 설정 파일은 `src/config.ts`에서 `astro-paper.config.ts`로 이동함.
- 블로그 콘텐츠는 `src/data/blog/`에서 `src/content/posts/`로 이동함.
- 일반 페이지는 `src/content/pages/` 구조와 `src/pages/*.astro` 라우트 구조를 사용함.
- 콘텐츠 컬렉션은 `glob()` Loader 중심으로 변경됨.
- 사용자 커스텀 영역은 `src/custom/Head.astro`, `src/custom/BodyEnd.astro`, `src/custom/PostEnd.astro`로 정리함.
- Google 소유권 확인값은 `astro-paper.config.ts`의 `site.googleVerification`에 보관함.
- 내장 목차 기능을 사용하며 수동 `## Table of contents` 제목은 제거함.
- `remark-toc`와 `remark-collapse`는 제거함.
- Markdown Callout은 기존 HTML/블록 문법을 v7의 `[!note]`, `[!warning]` 형태로 변환함.
- Vite 8 계열과 Markdown 처리 파이프라인 변경을 고려해 빌드 검증을 수행함.
- 인라인 요소 사이 공백은 최신 Markdown 렌더링 결과에 맞춰 점검함.

### 개인 자산 및 기능

- 개인 포스트는 `_github-pages` 아래 두 개로 확인됨.
- 공개 정적 자산은 `favicon.svg`, `og.jpg`를 보존함.
- GitHub Pages 배포 워크플로를 보존하고 Node 버전을 `24`로 변경함.
- Giscus 설정은 React 컴포넌트가 아닌 순수 스크립트로 이식함.
- Giscus UI 언어는 기존 커스터마이징대로 영어 `en`을 사용함.
- Giscus 테마는 라이트 `light_protanopia`, 다크 `dark`로 동기화함.
- 외부 링크는 새 탭과 `noopener noreferrer`로 처리함.
- 홈 히어로 문구는 upstream `Mingalaba`가 아니라 원래 문구로 복원함.
- 본문은 기존 일반 `font-serif` 계열을 유지함.
- 동적 OG 이미지는 한글 깨짐 방지를 위해 `Noto Serif KR`만 사용함.
- 인라인 SVG는 포스트/소개의 `.app-prose`에 `text-inherit`를 적용함.
- Callout은 테두리, radius, 줄간격, 다크 모드 중립 배경을 커스터마이징함.
- 코드 블록 파일명 라벨은 녹색 점을 제거하고 좌우 여백을 `px-3`으로 설정함.

---

## 3. 예상 산출물

```text
astro-paper/
├── AGENTS.md
├── .agents/
│   └── skills/
│       ├── astro-paper-upgrade/
│       │   ├── SKILL.md
│       │   └── references/
│       └── astro-paper-style/
│           ├── SKILL.md
│           └── references/
├── docs/
│   ├── plan.md
│   ├── task-list.md
│   ├── customizations.md
│   ├── migration-notes.md
│   └── custom.diff
└── src/custom/
    ├── Head.astro
    ├── BodyEnd.astro
    └── PostEnd.astro
```

---

## 4. 작업 원칙

### 작업 전 확인

```bash
git status --short --branch
git branch --show-current
git remote -v
git diff --stat
git diff
```

- 작업 전에 작업 트리와 현재 브랜치를 확인한다.
- 기존 미커밋 변경을 덮어쓰거나 되돌리지 않는다.
- 모든 Git 명령은 목적, 대상, 영향 범위를 먼저 설명한다.
- 계획과 실제 절차가 달라진 경우 사유와 함께 기록한다.
- 비밀값과 실제 자격 증명은 저장소에 새로 추가하지 않는다.

### 커스터마이징 분류

- 설정 변경은 `astro-paper.config.ts`와 `astro.config.ts`에 이식한다.
- 사용자 콘텐츠는 원본 구조를 유지한 뒤 최신 컬렉션 구조로 이동한다.
- 레이아웃 전체를 복제하기보다 `src/custom/`과 직접 필요한 컴포넌트만 이식한다.
- 구 버전 의존성은 최신 기능을 검증한 뒤에만 제거한다.
- 디자인은 기존 기능과 접근성을 유지하도록 색상, 폰트, 간격, 반응형을 단계적으로 조정한다.

---

## 5. Phase 0. 사전 준비

1. 현재 작업 트리를 확인한다.
2. Node.js `>=22.23.4`와 pnpm 환경을 확인한다.
3. `main`에 백업 태그를 만든다.
4. 공식 저장소를 `upstream` 원격으로 등록한다.
5. 필요한 태그와 커밋 메타데이터를 확인한다.

```bash
git status --short --branch
node --version
pnpm --version

git show-ref --verify --quiet refs/tags/backup-v5 \
  || git tag backup-v5 main
git remote get-url upstream >/dev/null 2>&1 \
  || git remote add upstream https://github.com/satnaing/astro-paper.git

git fetch upstream --tags
git tag --list "v5.4.3"
git tag --list "v7.2.1"
git show --no-patch v5.4.3
git show --no-patch v7.2.1
```

주의:

- `git tag backup-v5 main`은 기존 태그가 없을 때만 생성한다.
- 태그를 덮어쓰는 `git tag -f`는 사용하지 않는다.
- 기존 작업 트리에 미커밋 변경이 있다면 태그 생성과 무관하게 별도로 보존한다.

---

## 6. Phase 1. 커스터마이징 추출

1. `audit/customizations` 브랜치를 만든다.
2. `v5.4.3`과 현재 `main`의 전체 차이를 확인한다.
3. 텍스트 Diff를 저장한다.
4. 설정·콘텐츠·컴포넌트·스타일·기능으로 분류한다.
5. `customizations.md`와 `migration-notes.md` 초안을 만든다.

```bash
git switch -c audit/customizations main

git diff --name-status --find-renames v5.4.3 main
git diff --stat --find-renames v5.4.3 main
git diff --find-renames v5.4.3 main

git diff v5.4.3 main -- . \
  ':(exclude)src/data' \
  ':(exclude)pnpm-lock.yaml' \
  ':(exclude).env' \
  > docs/custom.diff
```

검토 항목:

- 개인 포스트와 이미지
- 공개 정적 자산
- 배포 워크플로
- `astro.config.ts` 또는 구 버전 설정
- Giscus와 외부 링크
- 목차와 Callout
- Google 소유권 확인값
- 컬러, 폰트, 타이포그래피
- 코드 블록 Transformer
- 홈 히어로와 About 페이지

분류가 끝난 뒤 문서를 커밋한다.

```bash
git add docs/customizations.md docs/migration-notes.md docs/custom.diff
git diff --cached --stat
git diff --cached --check
git commit -m "docs: record AstroPaper v5 customizations"
```

---

## 7. Phase 2. v7 브랜치 구성과 파일 이관

### 가능한 실행 방법 A: 태그에서 새 브랜치 시작

현재 저장소가 원격 태그와 이력으로 연결되어 있으므로 별도 clone 없이 진행할 수 있다.

```bash
git switch -c upgrade/v7 v7.2.1
```

복원 전에 대상 경로가 실제로 존재하는지 확인한다.

```bash
git ls-tree -r --name-only audit/customizations \
  | grep -E '(^|/)(src/data/blog|public/(favicon|og)|deploy.yml|docs|\\.agents)'
```

### 업스트림 예제 제거

```bash
git rm -r -- src/content/posts
mkdir -p src/content/posts
```

### 개인 리소스 복원

```bash
git restore --source=audit/customizations --worktree -- \
  src/data/blog/_github-pages \
  public/favicon.svg \
  public/og.jpg \
  .github/workflows/deploy.yml \
  docs \
  .agents
```

개인 블로그 글을 최신 콘텐츠 구조로 이동한다.

```bash
git mv src/data/blog/_github-pages src/content/posts/_github-pages
git rm -f src/pages/about.md .env
```

최종 검토:

- `src/pages/about.astro`와 `src/content/pages/about.md`의 최신 라우팅을 유지한다.
- 기존 소개 페이지 본문이 없다면 예제 본문을 남기지 않는다.
- `.env`는 복원하지 않는다.
- Google 인증값은 설정 파일로 이관한다.
- 배포 워크플로의 Node 버전은 `24`로 유지한다.

### 가능한 실행 방법 B: 별도 upstream clone

정밀 비교가 필요한 경우 태그 스냅샷을 별도 디렉터리로 확인할 수 있다.

```bash
git clone --depth 1 --branch v7.2.1 \
  https://github.com/satnaing/astro-paper.git \
  ../astro-paper-7.2.1
```

이 방법은 마이그레이션 브랜치 생성의 필수 경로가 아니다.

---

## 8. Phase 3. 설정, 기능, 스타일 수동 이식

### 설정 이관

- `src/config.ts`와 `constants.ts`의 개인 값을 `astro-paper.config.ts`로 이관한다.
- `postPerPage=10`을 `posts.perPage=10`으로 반영한다.
- 언어는 `ko`, 시간대는 `Asia/Seoul`, 텍스트 방향은 `auto`로 반영한다.
- OG 이미지는 `og.jpg`를 사용한다.
- Google 소유권 확인값은 `site.googleVerification`에 설정한다.
- LinkedIn과 사용하지 않는 예시 소셜 링크는 이식하지 않는다.

### 콘텐츠 호환성

- 수동 목차 제목을 제거한다.
- 최신 내장 목차 기능을 사용한다.
- 기존 Callout HTML과 아이콘 문법을 v7 표준 blockquote 문법으로 변환한다.
- 현재 매핑은 `📖`를 `[!note]`, `❗`를 `[!warning]`으로 변환한다.
- `glob()` Loader 기준으로 frontmatter 스키마를 점검한다.
- 인라인 요소 사이 공백과 Markdown 렌더링 결과를 점검한다.

### 커스텀 영역

- Giscus는 React 컴포넌트가 아니라 `src/custom/PostEnd.astro`의 순수 스크립트로 이식한다.
- Giscus UI 언어는 기존 설정인 영어 `en`으로 유지한다.
- Giscus 테마는 라이트 `light_protanopia`, 다크 `dark`로 동기화한다.
- 외부 링크 처리는 `src/custom/BodyEnd.astro`에 둔다.
- RSS와 Google 소유권 확인은 최신 Layout과 설정 구조가 처리한다.
- 구 목차 열기 스크립트와 구 목차 라이브러리는 제거한다.

### 폰트와 OG

- 웹 본문은 기존 일반 `font-serif` 계열을 유지한다.
- 웹 본문에는 `Noto Serif KR`을 새로 주입하지 않고 기존 일반 `font-serif` 계열을 유지한다.
- 동적 OG 이미지는 한글 글리프 깨짐 방지를 위해 `Noto Serif KR`을 사용한다.
- OG와 웹 본문 폰트는 분리해서 관리한다.

### 스타일 구조

다음 두 비교를 실행하고 직접 수동 이식한다.

```bash
git diff v5.4.3 v7.2.1 -- src/styles
git diff v5.4.3 audit/customizations -- src/styles
```

이식 범위:

- 라이트/다크 `--unimportant` 색상 토큰
- 제목, 본문 단락, 목록 간격
- 인라인 SVG와 `text-inherit`
- Callout 테두리, radius, 줄간격, 투명 배경
- 코드 블록 파일명 라벨과 녹색 점 제거

### Callout 최종 규칙

- Obsidian 테마의 `.callout`과 `[data-callout="type"]` 구조를 사용한다.
- 공통 테두리는 `1px`, radius는 `8px`로 둔다.
- 공통 줄간격은 `1.7`, 제목 줄간격은 `1.4`로 둔다.
- 본문 단락 간격은 `8px`로 둔다.
- 배경은 `--background`와 타입별 색을 `96:4`로 혼합한다.
- 라이트 테두리 투명도는 `24%`, 다크 테두리 투명도는 `30%`로 둔다.
- 타입별 반복 규칙 대신 `--rc-color-light`와 `--rc-color-dark`를 재사용한다.

추가 이유:

- 다크 모드에서 각 Callout의 형광 배경이 본문과 코드 블록과 함께 강하게 보이는 문제를 줄인다.
- 타입별 제목과 아이콘의 종류는 유지하고 표면은 중립적으로 만든다.

### 코드 블록 파일명 라벨

- 파일명 라벨은 기본 Shiki 기능이 아니라 커스텀 `Shiki Transformer`로 구현한다.
- 구현 위치는 `src/utils/transformers/fileName.js`다.
- 설정 위치는 `astro.config.ts`의 `markdown.shikiConfig.transformers`다.
- 녹색 점과 점 전용 좌측 패딩은 제거한다.
- 라벨 좌우 여백은 `px-3`으로 통일한다.
- 한글 주석에는 문제 원인과 수정 목적을 기록한다.

---

## 9. Phase 4. 재사용 규칙과 Skills

- 루트 `AGENTS.md`는 원래 초안 산출물에는 없었지만, 마이그레이션 과정에서 반복되는 프로젝트 규칙과 커스텀 영역을 한 곳에 고정하기 위해 추가했다.
- `AGENTS.md`의 목적은 작업 간 일관성 유지다.
- 공통 규칙에 Node/pnpm 버전, 소스 구조, 커스텀 슬롯 위치, 기존 작업 트리 보존 원칙, 검증 명령을 기록한다.
- 모든 커스텀 스타일에는 원인과 수정 목적을 한국어로 남기도록 규정한다.
- 업그레이드 또는 스타일 작업 중 새 임시 지침을 만들기보다 이 문서를 공통 기준으로 사용한다.
- `astro-paper-upgrade` Skill에 조사, 감사, 이관, 검증 절차를 기록한다.
- `astro-paper-style` Skill에 디자인 토큰, 반응형, 다크모드 QA 절차를 기록한다.
- 모든 커스텀 스타일 주석에는 원인과 수정 내용을 한국어로 기록한다.
- 문서와 코드를 역추적할 수 있도록 결정사항을 마이그레이션 노트에 남긴다.

---

## 10. Phase 5. 검증

### 정적 검증

```bash
pnpm install
pnpm run build
pnpm run lint
pnpm run format:check
git diff --check
```

확인 항목:

- Astro 64개 파일 이상의 오류·경고 없음
- 정적 라우트 생성
- Pagefind 인덱스 생성
- RSS와 Sitemap 생성
- 기존 포스트 URL 유지
- 인라인 요소 공백
- Callout과 목차 렌더링
- 코드 블록 파일명 라벨과 녹색 점 제거
- Giscus iframe과 테마 동기화
- 외부 링크 속성

### 로컬 화면 검증

```bash
pnpm run preview
pnpm run dev
```

직접 확인:

- 홈의 `세상에나!`와 원래 본문
- 기존 포스트 2개
- 라이트/다크 모드
- 헤딩과 볼드의 굵기
- 폰트 크기와 행간
- Callout 배경과 테두리
- 코드 블록 파일명 라벨
- 인라인 SVG의 전경색
- 검색, RSS, Sitemap
- 외부 링크 새 탭 동작
- PC, 태블릿, 모바일 가로 오버플로우

### 현재 검증 상태

- 의존성 설치 완료
- 빌드 성공
- 린트 성공
- 포맷 검사 성공
- 로컬 화면 검증 성공
- 문서 최종 정리 완료

---

## 11. Git 커밋과 병합

작업 트리의 기존 변경을 보존하면서 Phase별로 커밋한다.

```bash
git status --short --branch
git diff --stat
git diff --check

git add AGENTS.md \
  .agents/skills/astro-paper-upgrade \
  .agents/skills/astro-paper-style \
  docs

git diff --cached --stat
git diff --cached --check
git commit -m "docs: add AstroPaper upgrade skills"
```

소스 마이그레이션 커밋은 별도로 검증한 후 한 번에 만든다.

```bash
git add \
  astro-paper.config.ts \
  astro.config.ts \
  public/favicon.svg \
  public/og.jpg \
  src

git diff --cached --stat
git diff --cached --check
git commit -m "chore: migrate to AstroPaper v7.2.1"
```

주의:

- `git add .`보다 필요한 경로를 명시한다.
- `dist/`, `.astro/`, `node_modules/`는 커밋하지 않는다.
- 기존 미커밋 변경이 있으면 커밋 범위를 반드시 분리한다.
- 커밋 전에 변경 내역을 다시 확인한다.

### 기존 이력 연결

`upgrade/v7`의 코드 내용은 유지하고 `main` 이력을 두 번째 부모로 합친다.

```bash
git switch upgrade/v7
git merge --no-ff -s ours main \
  -m "chore: preserve pre-migration history"
```

주의:

- `-s ours`는 충돌 해결용 병합이 아니라 이력 연결용이다.
- 병합 후 커밋 트리에는 `upgrade/v7`의 최신 코드가 유지된다.
- 병합 직후 `git status`와 `git log --graph --oneline --decorate -10`으로 확인한다.

그 다음 `main`으로 이동해 Fast-forward 병합한다.

```bash
git switch main
git merge --ff-only upgrade/v7
git log --graph --oneline --decorate -10
git status --short --branch
```

최종 푸시와 배포는 사용자의 확인 뒤에만 수행한다.

```bash
git push origin main
```

---

## 12. 복구와 안전 장치

마이그레이션 중 문제가 생기면 전체 파일을 되돌리지 않고 대상 파일만 복구한다.

```bash
git restore --source=HEAD --worktree -- <target-file>
```

브랜치 미리보기:

```bash
git switch -
git switch upgrade/v7
```

커밋 취소가 필요하면 기본적으로 새 복구 커밋을 사용한다.

```bash
git revert <commit>
```

하지 말아야 할 명령:

- 작업 트리 확인 없이 `git reset --hard`
- 사용자 변경을 확인 없이 `git checkout --`
- 계획 문서만 임의 삭제
- 커밋 검증 전에 `git push --force`
- 병합 충돌을 무시한 강제 푸시

---

## 13. 최종 확인 목록

- 기존 개인 포스트와 URL 유지
- 홈 히어로 원문 복원
- About 라우팅 유지
- Giscus 언어와 테마 복원
- 외부 링크 동작 유지
- 목차와 Callout 정상 렌더링
- 코드 블록 파일명 라벨 정상 렌더링
- 라이트/다크 모드 가독성
- PC/태블릿/모바일 레이아웃
- RSS, Sitemap, 검색 정상
- 빌드, 린트, 포맷 검사 통과
- 작업 트리와 커밋 범위 확인
- `main` 병합과 푸시가 의도한 이력으로만 진행

---

## 14. 커스터마이징 구역 지도

다음 업그레이드 때는 전체 저장소를 다시 비교하지 않고 아래 지도와 표를 기준으로 변경 범위를 좁힌다.

### 경로 지도

```text
[UPSTREAM] 업스트림 원본 전용
├── src/components/
├── src/layouts/ 중 Layout.astro 제외
├── src/pages/ 중 아래 재정의 목록 제외
├── src/utils/ 중 transformers/fileName.js 제외
└── src/content/posts/의 기본 예제는 개인 글로 교체되었으므로 주의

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

### 마커 범례

| 마커 | 의미 | 다음 업그레이드 기본 동작 |
| --- | --- | --- |
| `[UPSTREAM]` | upstream 원본과 달리 의도적으로 변경하지 않은 영역 | 업그레이드 시 upstream 변경을 그대로 확인 |
| `[CUSTOM]` | 사용자 소유 커스텀 슬롯 | 다른 upstream 파일과 병합하지 않고 유지 |
| `[OVERRIDE]` | upstream 파일 중 일부 동작을 의도적으로 재정의한 영역 | upstream diff와 커스텀 이유를 비교 후 수동 이식 |
| `[PERSONAL]` | 개인 콘텐츠와 자산 | 새 예제로 덮어쓰지 않고 보존 |

### 커스터마이징 상세 표

| 마커 | 경로 | 커스터마이징 내용 | 검증 포인트 |
| --- | --- | --- | --- |
| `[PERSONAL]` | `astro-paper.config.ts` | 사이트 메타데이터, 소셜, Giscus 식별자, OG, Google 인증 | 설정 스키마 변경, 공개 URL |
| `[OVERRIDE]` | `astro.config.ts` | 한국어 locale, Markdown 플러그인, 폰트, Shiki Transformer | Vite/Astro/Markdown API 변경 |
| `[CUSTOM]` | `src/custom/Head.astro` | 사용자 `<head>` 확장 슬롯 | 중복 Head/RSS/Google 인증 여부 |
| `[CUSTOM]` | `src/custom/BodyEnd.astro` | 외부 링크 새 탭과 View Transitions 재실행 | 링크 호스트 비교와 `data-astro-rerun` |
| `[CUSTOM]` | `src/custom/PostEnd.astro` | 영어 Giscus UI와 라이트/다크 테마 동기화 | iframe 테마 전환과 페이지 이동 |
| `[OVERRIDE]` | `src/layouts/Layout.astro` | 커스텀 Head/BodyEnd import와 본문 폰트 구조 | upstream Layout 변경과 충돌 |
| `[OVERRIDE]` | `src/pages/index.astro` | 홈 히어로의 `세상에나!`와 개인 본문 | upstream 예제 문구 덮어쓰기 방지 |
| `[OVERRIDE]` | `src/pages/about.astro` | 사용자 소개 라우팅과 `.app-prose text-inherit` | 업스트림 About 구조와 인라인 SVG |
| `[OVERRIDE]` | `src/pages/posts/[...slug]/index.astro` | PostEnd 슬롯과 본문 `text-inherit` | 댓글 슬롯과 현재 포스트 레이아웃 |
| `[OVERRIDE]` | `src/pages/posts/[...slug]/index.png.ts` | 포스트 OG의 `Noto Serif KR` regular/bold 폰트 | 한국어 글리프와 Satori API |
| `[OVERRIDE]` | `src/pages/og.png.ts` | 사이트 OG의 `Noto Serif KR` regular/bold 폰트 | 한국어 글리프와 Satori API |
| `[OVERRIDE]` | `src/styles/theme.css` | 일반 serif 앱 폰트와 라이트/다크 토큰 | 폰트 웹 주입과 색상 토큰 |
| `[OVERRIDE]` | `src/styles/global.css` | 전역 primitive와 Callout 중립 surface | 다크 모드 가독성과 import 순서 |
| `[OVERRIDE]` | `src/styles/typography.css` | 제목/본문/목록 간격과 코드/Callout 스타일 | Tailwind Typography 버전 변화 |
| `[OVERRIDE]` | `src/utils/transformers/fileName.js` | 파일명 라벨, 녹색 점 없음, `px-3` | Shiki Transformer API 변화 |
| `[PERSONAL]` | `src/content/posts/_github-pages/` | 개인 두 포스트와 인라인 SVG/본문 | 경로와 frontmatter 호환성 |
| `[PERSONAL]` | `public/og.jpg`, `public/favicon.svg` | 개인 OG와 파비콘 | 정적 자산 덮어쓰기 방지 |
| `[PERSONAL]` | `.github/workflows/deploy.yml` | GitHub Pages 배포와 Node `24` | 액션 버전과 워크플로 권한 |

### 다음 업그레이드 비교 순서

1. `[CUSTOM]`과 `[PERSONAL]` 자산을 먼저 목록화한다.
2. `[OVERRIDE]` 파일만 upstream 태그와 비교한다.
3. `[UPSTREAM]` 영역은 기본 변경을 그대로 가져온다.
4. `astro.config.ts`, 스타일, OG, Giscus, Shiki Transformer 순으로 충돌을 검증한다.
5. 각 결정의 결과를 `migration-notes.md`와 해당 커스터마이징 표에 갱신한다.

---

## 15. 향후 업데이트와 업그레이드에 Skills와 문서 적용

향후 작업은 변경 범위에 따라 소규모 업데이트와 대규모 업그레이드로 나눈다.

### 소규모 패키지 업데이트 또는 사이트 수정

대상 예시:

- 패키지 의존성의 patch/minor 업데이트
- 한 페이지의 문구 또는 레이아웃 수정
- 색상 토큰이나 한두 컴포넌트의 스타일 수정
- Giscus 또는 외부 링크 동작의 작은 수정

기본 순서:

1. 작업 트리와 현재 브랜치를 확인한다.
2. 디자인 변경이면 `astro-paper-style` Skill을 사용한다.
3. 패키지 또는 Astro major/minor 업그레이드가 있으면 `astro-paper-upgrade` Skill을 사용한다.
4. `customizations.md`의 해당 항목과 커스터마이징 지도에서 영향 범위를 찾는다.
5. `[CUSTOM]` 영역은 먼저 직접 수정하고, `[OVERRIDE]` 영역은 upstream 변경 여부를 확인한 뒤 수동 이식한다.
6. 최소 검증으로 빌드와 관련 화면을 확인한다.
7. 패키지 변경이면 lockfile과 Node 요구 버전을 확인한다.
8. 변경 결정은 `migration-notes.md`에 짧은 추가 항목으로 누적한다.

권장 검증 범위:

- `pnpm run build`
- `pnpm run lint`
- `pnpm run format:check`
- 영향받은 라우트와 다크 모드
- 시각 변경이면 라이트/다크 및 모바일 폭
- 불필요한 전체 마이그레이션은 수행하지 않는다.

### 대규모 AstroPaper 업그레이드

대상 예시:

- Astro major 또는 Vite/Markdown 파이프라인 변경
- 설정 파일 구조 변경
- 콘텐츠 컬렉션 Loader 변경
- 레이아웃 또는 커스텀 슬롯 구조 변경
- 다수 컴포넌트와 스타일의 동시 변경

기본 순서:

1. `astro-paper-upgrade` Skill을 기준으로 작업 트리를 보호한다.
2. 기존 `customizations.md`를 변경 전 기준으로 읽는다.
3. 기존 `migration-notes.md`의 과거 문제와 확정 결정은 폐기하지 않고 참고한다.
4. 새 source/target 태그와 changelog를 확인한다.
5. 새 `[OVERRIDE]` 후보를 기존 커스터마이징 표와 비교한다.
6. 새 업그레이드 브랜치를 만들고 단계별로 이식한다.
7. 주요 마이그레이션 단계마다 빌드와 라이트/다크 화면을 확인한다.
8. 시각·폰트·Callout 변경이 있으면 `astro-paper-style` Skill을 병행한다.
9. 새 결정과 실패 경험을 `migration-notes.md`에 새 날짜 섹션으로 누적한다.
10. 변경된 항목을 `customizations.md`와 커스터마이징 지도에 갱신한다.
11. 검증이 끝나면 `task-list.md`의 다음 버전 항목을 갱신한다.
12. 커밋 범위를 문서, 설정, 스타일, 콘텐츠로 분리한다.

권장 브랜치 구조:

```text
main
upgrade/v<major>
audit/customizations-<target-version>
```

브랜치 이름은 실제 목적에 맞게 조정할 수 있다.

### docs 문서 재사용 규칙

| 문서 | 재사용 방법 |
| --- | --- |
| `plan.md` | 다음 버전의 절차와 구역 지도를 갱신하되 원래 계획과 후보 방향은 삭제하지 않는다 |
| `customizations.md` | 현재 유지 상태를 갱신한다. 항목을 덮어쓰지 않고 KEEP/ADAPT/RELOCATE/DROP 상태와 근거를 최신으로 바꾼다 |
| `migration-notes.md` | 과거 기록을 보존하고 새 날짜로 문제·원인·해결·미해결 위험을 누적한다 |
| `task-list.md` | 다음 버전의 작업 항목을 추가하고 검증된 항목만 체크한다 |
| `custom.diff` | 당시 업그레이드 기준의 분석 스냅샷으로 보존한다. 새 버전 비교에는 새 Diff를 별도로 추가한다 |
| `AGENTS.md` | 프로젝트 공통 규칙을 갱신한다. 사용자 작업 트리 보호와 커스텀 스타일 주석 규칙은 유지한다 |

문서 갱신 원칙:

- 과거 문제가 해결되어도 기존 노트를 삭제하지 않는다.
- 확정 결정은 최신 상태와 별도 이력 두 곳에 남긴다.
- 같은 항목을 재이식할 때는 기존 값과 새 target 값을 한 줄로 비교한다.
- 새 문서를 임의로 만들기보다 기존 네 문서를 갱신한다.
- 새 버전의 기본 예제와 개인 콘텐츠를 혼동하지 않도록 Diff를 별도 보관한다.

### 검증과 문서 마감

소규모 작업 후:

- 변경된 라우트와 스타일만 검증한다.
- `migration-notes.md`에 짧은 변경 이력을 남긴다.
- `customizations.md` 상태가 바뀐 경우만 갱신한다.

대규모 업그레이드 후:

- 전체 빌드, 린트, 포맷 검사를 수행한다.
- PC/태블릿/모바일과 라이트/다크를 확인한다.
- 검색, RSS, Sitemap, Giscus, 외부 링크, OG를 확인한다.
- 커스터마이징 지도와 상세 표를 새 버전에 맞게 갱신한다.
- 최종 검증만 체크리스트에 반영한다.
- 커밋, 병합, 푸시 전에 문서와 소스가 같은 상태인지 확인한다.

---

## 16. Notion 붙여넣기 형식

이 문서는 일반 Markdown으로 작성되어 있다.

Notion에 붙여넣기 전에 다음 기준을 사용한다.

- 제목은 `#`, `##`, `###`로 유지한다.
- 표는 그대로 붙여넣는다.
- 체크리스트는 `[ ]`와 `[x]` 형식을 유지한다.
- Git 명령과 코드 예시는 코드 블록을 유지한다.
- 일반 텍스트와 볼드는 그대로 붙여넣는다.
- 긴 줄과 내부 링크는 필요하면 Notion에서 재포맷한다.
- 계획의 취소선과 방향성 후보는 삭제하지 않고 최종 결정과 분리해 기록한다.

권장 붙여넣기 순서:

1. Notion 페이지에 `docs/plan.md` 전체 내용을 붙여넣는다.
2. 자동 변환된 제목과 표를 확인한다.
3. 코드 블록의 언어를 필요 시 `bash`, `text`, `markdown`으로 지정한다.
4. 확정 상태와 미완료 항목을 체크리스트로 유지한다.
