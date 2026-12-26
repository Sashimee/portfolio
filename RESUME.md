# Resume

## Goal
Alex, 2026-12-26: new blog entries from the latest projects, a popup for the new browser add-on (Sofabuds), an updated site and a small design refresh.

## Status
- Done: popup, home band, "Lately" panel, latest articles, compact blog list, next-article link, three articles (EN/FR/DE) with images, project entry, `docs/plan.md` Lot 48.
- Shipped 2026-12-26: PR #39 merged (`1624afb`), production checked (routes, images, sitemap, bundle identical to the local build).
- Next: nothing pending for this request.

## State
- `main` holds everything. Open issue: #38 (demo links on `/projects` drop the language).
- Checks: `npm run lint`, `npm test`, `npm run build`, `npm run verify:api-url`, `cd service/mail && npm test`.

## Blockers
- None. R50 in `docs/plan.md` lists the figures to revisit.

## Files
- `src/data/addon.js`, `src/components/AddonPopup.vue`, `src/components/SyncTiles.vue`, `src/layouts/MainLayout.vue`
- `src/pages/Index.vue`, `src/pages/Blog.vue`, `src/composables/use-posts.js`
- `src/i18n/{en,fr,de}/index.js`, `src/data/posts.js`, `test/addon-popup.spec.js`
