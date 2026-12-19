# AstroPaper Style Reference

## Token ownership

| File | Purpose |
|---|---|
| `src/styles/theme.css` | Tailwind theme registration and light/dark design tokens |
| `src/styles/typography.css` | `.app-prose` headings, prose, tables, code, and text spacing |
| `src/styles/global.css` | Tailwind imports, global primitives, layout utilities, callout overrides |
| `src/custom/*.astro` | Slot-specific scripts or markup that is intentionally user-owned |
| `src/utils/transformers/fileName.js` | Custom Shiki transformer for code-block filename labels without the dot |

## Current project tokens

- App font: generic `font-serif` / `ui-serif` stack
- Dynamic OG font: `Noto Serif KR`
- Light `--unimportant`: `darkgray`
- Dark `--unimportant`: `gray`
- Light accent: `#006cac`
- Dark accent: `#ff6b01`

Preserve these values unless a requested design change is explicitly documented.

## Callout customization

- rehype-callouts uses `.callout` plus `[data-callout="type"]`.
- The theme already provides `--rc-color-light` and `--rc-color-dark` for each default type.
- Put common Callout shape and transparency overrides in `src/styles/global.css` after the rehype-callouts import.
- Keep border, radius, line-height, title spacing, and content paragraph spacing common across types.
- Mix each Callout with the common `--background` at 96:4 so the type accent stays subtle.
- Use 24% light / 30% dark border alpha; keep title/icon accent colors for type identity.
- Do not repeat note/warning/tip rules unless a type needs genuinely unique behavior.

## Code-block filename labels

- Implemented by the project-owned `src/utils/transformers/fileName.js`, not by upstream Shiki.
- Registered from `astro.config.ts` under `markdown.shikiConfig.transformers`.
- The label keeps `file="..."` metadata behavior and uses the `v2` badge style.
- The previous green pseudo-element dot and `pl-4` dot padding are removed.
- The label uses `px-3` on both sides for balanced horizontal spacing.

## Korean typography considerations

- Check mixed Korean/Latin text and long headings.
- Preserve line-height and spacing for Korean paragraphs and lists.
- Verify fallback serif behavior if Google font loading fails.
- Keep heading/list spacing customizations scoped to `.app-prose`.

## Responsive QA

Minimum checks:

1. Desktop: wide article width, TOC, navigation, tables, code blocks.
2. Tablet: menu/header behavior, text wrapping, image sizing.
3. Mobile: no horizontal page overflow, readable line length, focus targets, callouts.
4. Dark mode: token contrast and code/table borders.
5. Keyboard: skip link, links, details/TOC, theme control, search.

## Change checklist

- [ ] Affected component identified.
- [ ] Shared vs. page-specific style location chosen.
- [ ] Light/dark values verified.
- [ ] Mobile/tablet/desktop layout verified.
- [ ] Focus and interaction states preserved.
- [ ] Build/lint/format checks passed.
