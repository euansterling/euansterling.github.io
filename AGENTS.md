# Repository Agent Rules

## Project

- This is an Astro 7 / AstroPaper 7.2.1 site.
- Use `pnpm`; do not replace the lockfile or package manager without a clear migration reason.
- Require Node.js `>=22.23.4`. Deployment currently uses Node.js `24`.
- Keep user content and customizations separate from upstream/theme changes.

## Source Layout

- Site configuration: `astro-paper.config.ts`
- Astro and Markdown integration: `astro.config.ts`
- Posts: `src/content/posts/`
- General pages: `src/content/pages/`
- Theme tokens: `src/styles/theme.css`
- Typography overrides: `src/styles/typography.css`
- Shared or layout-wide CSS: `src/styles/global.css`
- User extension slots:
  - `<head>`: `src/custom/Head.astro`
  - Before `</body>`: `src/custom/BodyEnd.astro`
  - After post share links: `src/custom/PostEnd.astro`

Do not move custom behavior into upstream component files unless the component is intentionally being replaced.

## Content and Configuration

- Preserve public URLs unless a redirect is intentionally added.
- Keep frontmatter compatible with `src/content.config.ts`.
- Use the built-in v7 table of contents. Do not add manual `## Table of contents` headings.
- Use the v7/rehype callout syntax. Do not retain the old Remark callout or TOC plugins.
- Keep the Korean and Korean-font behavior unless explicitly changing localization or design.
- Use `astro-paper.config.ts` for site, social, post, feature, and Google verification settings.

## Editing and Git Safety

- 커스텀 스타일이나 비표준 스타일 오버라이드 위에는 간결한 한국어 주석을 반드시 추가한다. 원인/문제와 수정 목적 또는 트레이드오프를 함께 설명한다.
- 주석은 영향받는 클래스나 블록 범위에만 달고, 변경하지 않은 upstream 스타일에는 주석을 추가하지 않는다.
- Inspect `git status` and `git diff` before editing.
- Preserve pre-existing working-tree changes; never reset or restore files merely to clean unrelated work.
- Use surgical diffs and avoid renaming or deleting files outside the stated task.
- Never commit secrets. The Google verification value belongs in the public config, not in `.env`.
- Add migration decisions to `docs/migration-notes.md` and inventory material to `docs/customizations.md` when applicable.

## Validation

Run the smallest relevant check first, then repository checks for behavior-changing work:

```bash
pnpm run build
pnpm run lint
pnpm run format:check
git diff --check
```

For upgrades or visual changes, also validate URLs, TOC/callouts, dark mode, comments, search, RSS, sitemap, and responsive layout as described by the project skills.
