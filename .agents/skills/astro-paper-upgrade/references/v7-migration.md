# AstroPaper 5.x to 7.x Migration Reference

## Structural changes

| Area | 5.x / prior | 7.x |
|---|---|---|
| Site configuration | `src/config.ts`, `src/constants.ts` | `astro-paper.config.ts` |
| Astro config | `astro.config.ts` | Keep integrations and Markdown pipeline in `astro.config.ts` |
| Blog posts | `src/data/blog/` | `src/content/posts/` with a `glob()` loader |
| General pages | `src/pages/*.md` or other layouts | `src/content/pages/` |
| User extension areas | Distributed layouts/components | `src/custom/Head.astro`, `BodyEnd.astro`, `PostEnd.astro` |
| Google verification | `.env` or custom `<head>` code | `site.googleVerification` in `astro-paper.config.ts` |

## Compatibility checks

- Remove manual `## Table of contents` headings and rely on `features.toc`.
- Convert old callout HTML to blockquote callout syntax (`[!note]`, `[!warning]`, and applicable v7 types).
- Update inline Markdown spacing where the v7 Markdown pipeline differs.
- Verify frontmatter fields against `src/content.config.ts`.
- Replace React-only widgets with framework-free scripts when the widget does not need React state.
- Remove obsolete Remark TOC/collapse dependencies after confirming built-in TOC behavior.

## Important project decisions

- Deployment Node version is `24`.
- The package engine is `>=22.23.4`.
- The website app font is the existing generic `font-serif` stack; do not apply `Noto Serif KR` to the UI without explicit approval.
- Dynamic OG images use `Noto Serif KR` for Korean glyph coverage.
- Giscus is implemented in `src/custom/PostEnd.astro` and follows `<html data-theme>`.
- External-link behavior is implemented in `src/custom/BodyEnd.astro` and reruns on View Transitions.

## Verification matrix

| Surface | Check |
|---|---|
| Posts | Existing paths, frontmatter, images, TOC, callouts |
| About | Route and content in `src/content/pages/about.md` |
| Theme | Light/dark token values and Giscus theme sync |
| Search | Pagefind index and search page |
| Discovery | RSS, sitemap, robots, canonical URL |
| Layout | Desktop, tablet, mobile, and reduced interactions |
| Build | Astro check/build, Pagefind generation, lockfile consistency |
