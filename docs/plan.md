

## Astro-paper Migration

*ref. [https://github.com/satnaing/astro-paper/wiki/Upgrading](https://github.com/satnaing/astro-paper/wiki/Upgrading)*

5.4.3 + 컨텐츠 + 스타일,댓글라이브러리 추가된 것을 → 7.2.1 + Skills (Upgrade, Style) 으로 변경하는 작업

목표

- Astro-paper 5.4.3에 커스터마이징한 것을 추출 [1차 Diff] : 기존 코드 비교, 추가한 기능•스타일 추출
- Astro-paper 최신버전 업데이트 : ~~순차?~~, 마이그레이션 (KEEP/ADAPT/RELOCATE/DROP), 오류 수정
- 재사용 가능한 Skills 제작 : 커스터마이징 추출, 버전 업데이트, 디자인 변경 스킬

Astro-paper major breaking changes (호환되지 않는 주요 변경) (ft. *Astro 7*) → 병합이 아닌 수동으로 추가하는 방식

- 사용자 설정 파일이 `src/config.ts`에서 `astro-paper.config.ts`로 이동
- 블로그 글 위치가 `src/data/blog/`에서 `src/content/posts/`로 이동
- 일반 페이지 위치가 `src/content/pages/`로 이동
- 콘텐츠 컬렉션 방식도 기존 방식에서 `glob()` Loader 중심으로 변경
- 커스터마이징 부분 사용자 확장 영역 `src/custom/`으로 이동
- Google 사이트 인증값은 `astro-paper.config.ts` 의 `site.googleVerification` 에 넣음 (`.env` 불필요)
- 목차기능 추가되어 `remark-toc`, `remark-collapse`, 컨텐츠내 `## Table of contents` 제목 제거
- *Node.js 22.23.4 이상 요구*
- *인라인 요소 사이 공백 처리 방식 변경*
- *Vite 8 및 Markdown 처리 파이프라인 변경*

예상 결과물

```
astro-paper/
├── AGENTS.md                 # 공통 프로젝트 규칙
├── .agents/skills/
│   ├── astro-paper-upgrade/
│   │   └── SKILL.md          # 버전 조사, 마이그레이션, 검증 절차
│   │   └── references/       # 업그레이드 참고 자료
│   ├── astro-paper-style/
│   │   └── SKILL.md          # 디자인 개선, 스타일 수정, QA 절차
│   │   └── references/       # 디자인 가이드와 커스텀 규칙
├── docs/
│   ├── CUSTOMIZATIONS.md     # 기존 포크의 커스텀 변경 기록
│   ├── MIGRATION-NOTES.md    # 작업하며 발생한 문제와 해결 기록
...
```

*astro-paper-upgrade/SKILL.md*

- *현재 버전과 목표 버전의 변경 이력을 확인한다.*
- *업스트림 원본 변경과 개인 수정 사항을 구분한다.*
- *개인 콘텐츠와 설정을 함부로 덮어쓰지 않는다.*
- *Major 버전 업데이트는 단계별로 진행한다.*
- *각 단계마다 빌드와 테스트를 실시한다.*
- *완료 후 변경 사항과 잔여 문제를 보고한다.*

*astro-paper-style/SKILL.md*

- *기존 디자인과 커스텀 CSS를 분석한다.*
- *색상, 타이포그래피, 간격, 레이아웃을 디자인 토큰으로 정리한다.*
- *기존 기능과 접근성을 유지한다.*
- *PC, 태블릿, 모바일, 다크 모드를 확인한다.*
- *스타일을 변경한 뒤 실제 화면을 비교한다.*

작업순서

1. 1차 Diff: 원본 5.4.3 vs 내 저장소

```bash
# 기존 프로젝트 Clone
git clone https://github.com/*euansterling*/*euansterling*.github.io.git
cd *euansterling*.github.io

git status
git branch --show-current
git remote -v   # origin
# 지금 버전 백업 태그
git tag *backup-v5* main

# 공식 AstroPaper 원본 저장소를 *upstream* 이라는 별칭으로 등록
git remote add <u>*upstream*</u> https://github.com/satnaing/astro-paper.git
# v5.4.3 태그가 존재하는지 확인
git tag --list "v5.4.3"
# 해당 태그의 커밋 정보 확인 (코드빼고)
git show --no-patch v5.4.3
# 태그 정보 가져오기
git fetch *upstream* --tags

# 커스터마이징 비교용 브랜치 생성
git switch -c *audit/customizations*

# 변경된 파일 목록 확인 (M수정,A추가,D삭제,R변경)
git diff --name-status --find-renames v5.4.3 main
# 전체 변경량 요약
git diff --stat v5.4.3 main
# 실제 변경 내용 확인 
git diff --find-renames v5.4.3 main
# 원본과 개인 코드의 차이를 파일로 저장
git diff v5.4.3 main -- . \
  ':!src/data' \
  ':!pnpm-lock.yaml' \
  ':!.env' \
  > docs/custom.diff

~~`customizations.patch`는 바이너리 이미지를 포함해 context가 지나치게 커지고 이 마이그레이션에서는 필요하지 않다고 판단하여 생성하지 않는다.~~
> 최종 결정: 텍스트 기반 `docs/custom.diff`만 저장하고 바이너리 Patch는 생성하지 않는다.
```

2. Diff 결과 파일을 5가지로 분류해 커스터마이징 추출 → `docs/CUSTOMIZATIONS.md`, `docs/MIGRATION-NOTES.md`

| ID | 분류 | 내용 | 기존 파일 | 처리 방향 |
| --- | --- | --- | --- | --- |
| C01 | Config | SITE 설정, SEO, 플러그인 | `config.ts` | 최신 설정 구조에 맞춰 이전 |
| C02 | Content | 블로그 글, 이미지, About |  | 그대로 보존하고 데이터 마이그레이션 |
| C03 | Component | Astro/React 컴포넌트 수정 |  | 최신 컴포넌트와 비교 후 적용 |
| C04 | Style | CSS, 폰트, 컬러, 간격 | `global.css`
`typography.css`
`PostDetails.astro`
`AboutLayout.astro` | 최신 CSS 구조에 이식 |
| C05 | Feature | Giscus, 외부 링크 등 기능 추가 | `Comments.ts`
`Layout.astro` | 최신 확장 영역으로 이전 |

```bash
# 작성한 문서를 Git에 등록
git add docs/
git commit -m "docs: record customizations on v5.4.3"
```

3. 2차 Diff: 추출한 코드 vs AstroPaper 7.2.1 → `.agents/skills/astro-paper-upgrade`, `.agents/skills/astro-paper-style`

| 기존 커스터마이징 | 기존 파일 | 최신 버전의 적용 후보 | 예상 작업
(유지/수정/이동/삭제) |
| --- | --- | --- | --- |
| 설정 | `config.ts`
`constants.ts` | `astro-paper.config.ts`
`astro.config.ts` | ADAPT |
| deploy.yml | node-version: 22 | node-version: 24 | ADAPT |
| 컨텐츠 | `src/data/blog/`  | `src/content/posts/` | RELOCATE |
| Callout |  | 최신 Callout 기능 (이름충돌) | ~~ADAPT / DROP~~ -> 최신 표준 문법으로 변환 |
| Google 인증 및 추가 Head 코드 |  | `src/custom/Head.astro` | RELOCATE |
| 목차 열기 스크립트 | (details 없는 글에서 오류) | 자체 목차 기능
(`## Table of contents` 제거) | DROP |
| Giscus | `Comments.tsx` | `src/custom/PostEnd.astro` 순수 스크립트 | RELOCATE (React 제거) |
| 외부 링크 처리 스크립트 | `Layout.astro` | `src/custom/BodyEnd.astro` | RELOCATE |
| CSS 컬러, --unimportant,
한글폰트 (Noto Serif KR) | `global.css`
`PostDetails.astro`  | `astro.config.ts`
`src/styles/theme.css` | KEEP / ADAPT |
| Typography | `typography.css`
`AboutLayout.astro` | `src/styles/typography.css` | ADAPT |

```bash
# ~~공식 AstroPaper 7.2.1을 상위폴더에서 별도 폴더에 복제 (depth 1: 해당버전의 최신 스냅샷만 가져옴)~~
git clone --depth 1 --branch v7.2.1 \
  https://github.com/satnaing/astro-paper.git \
  ../astro-paper-7.2.1
# 공식 AstroPaper 7.2.1에서 새 브랜치 시작 (두 저장소가 Git이력이 연결되어 있으므로,)
git switch -c *upgrade/v7* v7.2.1
# 0. 복원할 경로가 모두 있는지 먼저 확인
git ls-tree -r --name-only audit/customizations | grep -E 'src/data/blog|public/(favicon|og)|deploy.yml|Comments.tsx|useThemeFromHtml|^docs|^\.agents|^\.claude'

# 원본의 예제 글 삭제
git rm -r src/content/posts

# 기존 블로그 글과 사용자 리소스 복원
git restore --source=audit/customizations --staged --worktree -- \
  src/data/blog/_github-pages \
  ~~src/pages/about.md \~~
  public/favicon.svg \
  public/og.jpg \
  .github/workflows/deploy.yml \
  ~~src/components/Comments.tsx \~~
  ~~src/hooks/useThemeFromHtml.ts \~~
  ~~.env \~~
  docs \
  .agents

# 새 콘텐츠 디렉터리 생성
mkdir -p src/content/posts
# 블로그 글 이동
git mv src/data/blog/_github-pages \
  src/content/posts/_github-pages
# About 페이지 이동 (내용없음) -> 직접 수정 후, 삭제
~~git mv src/pages/about.md src/content/pages/about.md~~
git rm -f src/pages/about.md .env
# 이동 결과 확인
git ls-files src/content/posts
# 전체 변경 사항 확인
git status --short

# 최종 결정: 최신 v7의 src/pages/about.astro와 src/content/pages/about.md 라우팅은 유지하고,
# 기존에 본문이 없었던 소개 페이지는 예제 본문을 제거한 빈 상태로 둔다.
# 본문 작성은 마이그레이션 후 별도 작업으로 진행한다.

# 원본이 스타일을 어떻게 바꿨는지 확인
git diff v5.4.3 v7.2.1 -- src/styles
# 나는 어떻게 바꿜는지 확인
git diff v5.4.3 audit/customizations -- src/styles
# 이후 스타일 직접 수정
# theme.css, typography.css, global.css
```

```bash
# 분석 문서와 1차 스킬은 분석 브랜치에서 가져오기
git restore --source=audit/customizations \
  --staged --worktree -- \
  docs/CUSTOMIZATIONS.md \
  .agents/skills/astro-paper-customization-audit/
```

4. 검증

- 기존 블로그 글과 URL이 유지되는가?
- 기존 디자인, 폰트, 간격 등이 유지되거나 개선되었는가?
- 다크 모드가 정상 작동하는가?
- Giscus 댓글이 정상 작동하는가?
- 검색, RSS, Sitemap이 정상 작동하는가?
- 모바일과 PC에서 레이아웃이 정상인가?

```bash
# 변경된 파일 확인
git status
# 변경 사항 확인
git diff
# 공백 및 패치 오류 검사
git diff --check

# 빌드
pnpm install
pnpm run build
pnpm run lint
pnpm run format:check
pnpm run preview

# 변경 사항 등록
git add .
# 커밋
git commit -m "chore: migrate to AstroPaper v7.2.1"

# 기존 main 이력은 잇되, 현재 v7 브랜치의 코드 내용은 유지
git merge -s ours main -m "chore: preserve pre-migration history"
# main으로 이동
git switch main
# 업그레이드 브랜치로 Fast-forward
git merge --ff-only upgrade/v7
# 최종 검증 후 GitHub 반영
git push origin main
```
