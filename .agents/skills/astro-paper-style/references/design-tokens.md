# AstroPaper Style Reference

## Token ownership

| File | Purpose |
|---|---|
| `src/styles/theme.css` | Tailwind theme registration and light/dark design tokens |
| `src/styles/typography.css` | `.app-prose` headings, prose, tables, code, and callout spacing |
| `src/styles/global.css` | Tailwind imports, global primitives, layout utilities, and base behavior |
| `src/custom/*.astro` | Slot-specific scripts or markup that is intentionally user-owned |

## Current project tokens

- App font: `--font-noto-serif-kr`
- Dynamic OG code font: `--font-google-sans-code`
- Light `--unimportant`: `darkgray`
- Dark `--unimportant`: `gray`
- Light accent: `#006cac`
- Dark accent: `#ff6b01`

Preserve these values unless a requested design change is explicitly documented.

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
