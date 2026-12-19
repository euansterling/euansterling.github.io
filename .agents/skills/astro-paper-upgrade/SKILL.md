---
name: astro-paper-upgrade
description: Safely upgrade or migrate an AstroPaper fork while preserving personal content and customizations.
---

# AstroPaper Upgrade

Use this skill for AstroPaper major or minor upgrades and for migrations between Astro versions or content/layout structures.

## Required inputs

- Current branch and working-tree status.
- Source and target AstroPaper versions or tags.
- Existing migration documents, especially `docs/CUSTOMIZATIONS.md` and `docs/MIGRATION-NOTES.md`.
- Any upstream repository remote and tag availability.

## Procedure

1. **Protect the worktree**
   - Run `git status --short --branch` and summarize every existing change.
   - Do not restore, reset, stash, or overwrite an existing modification unless the user explicitly approves it.
   - Confirm the current branch and create or switch branches only after stating the purpose and impact.

2. **Identify versions and breaking changes**
   - Verify the source tag and target tag with `git tag --list` and `git show --no-patch`.
   - Compare upstream tag-to-tag and upstream-vs-fork diffs.
   - Read Astro's required Node and integration changes from package manifests and config.
   - Record all plan deviations in `docs/MIGRATION-NOTES.md`.

3. **Audit customizations**
   - Separate `KEEP`, `ADAPT`, `RELOCATE`, and `DROP` items.
   - Preserve content, static assets, deployment workflows, and documents.
   - Confirm every restore path with `git ls-tree` or the filesystem before restoring it.
   - Update `docs/CUSTOMIZATIONS.md` only with evidence from the diff or source files.

4. **Apply in phases**
   - Start from the target upstream tag or migration branch.
   - Restore personal files first; do not replace already-existing work with broad patch operations.
   - Move content to the target structure and update frontmatter/config imports.
   - Prefer `astro-paper.config.ts` and `src/custom/` for user-owned behavior.
   - Remove obsolete dependencies and plugins only after verifying that replacement behavior exists.

5. **Validate incrementally**
   - Install with `pnpm install`.
   - Run `pnpm run build`, `pnpm run lint`, `pnpm run format:check`, and `git diff --check`.
   - Inspect route output and content when the build succeeds.
   - Repeat the smallest failing check after a fix rather than restoring a broad area.

6. **Close the migration**
   - Update `docs/MIGRATION-NOTES.md` with decisions, fixes, and remaining risks.
   - Update `docs/task-list.md` checkboxes only for verified work.
   - Report changed files and checks; do not claim a browser check was performed unless it was.

## Safety rules

- Preserve public paths and generated assets unless migration requires a redirect.
- Do not invent Giscus, analytics, Google verification, social, or deployment values.
- Do not delete source directories recursively. Remove only exact obsolete files after inspection.
- Do not commit generated `dist/`, `.astro/`, or dependency directories unless the repository convention requires them.

## References

- `references/v7-migration.md`
