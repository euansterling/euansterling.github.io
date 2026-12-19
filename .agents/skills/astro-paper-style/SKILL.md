---
name: astro-paper-style
description: Analyze, adapt, and validate AstroPaper design tokens and responsive styles.
---

# AstroPaper Style

Use this skill for visual, typography, color, spacing, dark-mode, or responsive-layout changes.

## Required inputs

- Target design or screenshot if one exists.
- Existing custom styles and fork inventory.
- Scope: specific component/page or all themes and breakpoints.

## Procedure

1. **Establish the baseline**
   - Inspect `src/styles/theme.css`, `src/styles/typography.css`, and `src/styles/global.css`.
   - Inspect affected components/layouts before changing shared styles.
   - Identify existing Tailwind theme tokens and any hard-coded overrides.
   - Compare upstream behavior when a design change should differ from the official theme.

2. **Extract design decisions**
   - Record colors, typography, spacing, borders, radii, breakpoints, and interaction states.
   - 커스텀 CSS나 비표준 컴포넌트 클래스에는 원인/문제와 오버라이드가 필요한 이유를 설명하는 한국어 주석을 추가한다.
   - Preserve light/dark values as CSS variables in `theme.css`.
   - Keep prose-specific overrides in `typography.css`.
   - Keep global primitives and utilities in `global.css`.

3. **Implement surgically**
   - Prefer existing Tailwind utilities and CSS variables over arbitrary duplicate values.
   - Preserve the existing generic `font-serif` application font unless the user explicitly requests a Korean web font.
   - Use `Noto Serif KR` only for dynamic OG image generation where Korean glyph coverage is required.
   - Preserve accessible contrast and focus-visible styles.
   - Keep custom behavior in `src/custom/` only when it is document/layout injected behavior.

4. **Validate behavior and appearance**
   - Run `pnpm run build`, `pnpm run lint`, and `pnpm run format:check`.
   - Compare affected pages in light and dark modes.
   - Check desktop, tablet, and mobile widths.
   - Check headings, paragraphs, lists, tables, code blocks, blockquotes/callouts, images, TOC, and navigation.
   - Verify View Transitions, external-link behavior, Giscus theme synchronization, and keyboard focus where affected.

5. **Document deviations**
   - Update `docs/migration-notes.md` for migration-wide style decisions.
   - Update `docs/customizations.md` when a style customization is added or reclassified.

## Safety rules

- Do not globally remove upstream focus, contrast, or responsive behavior.
- Do not add fixed heights or viewport assumptions without checking content overflow.
- Do not introduce external font assets without documenting loading and fallback behavior.
- Do not claim visual parity from build output alone; require browser or screenshot inspection.

## References

- `references/design-tokens.md`
