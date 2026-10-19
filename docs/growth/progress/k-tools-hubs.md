# K-tools-hubs progress

Thread: K-tools-hubs (Ava). Branch: `growth/k-tools-hubs-2` (replaces `growth/k-tools-hubs`). Worktree: `~/.t3/worktrees/kiwicamping-web/growth-k-tools-hubs-2`.

## Status
- M1 App data export: done, merged (export script, lib/data/*.json, lib/hubs.ts gate, scripts/audit-hubs.mjs in content:check, credits Data sources)
- M2 Tools split: done, handed off again after the takeover (rebased on d1e857b). Five pages at /tools/<slug>/ (English + every locale, locale noindex until `tools` strings translated), `tools` namespace in lib/source-strings.ts, lib/tools.ts, lib/routes/tools.ts. Not exported or linked until the route manifest lands (`TOOL_PAGES_EXPORTED = false`).
- M3 Data hubs: done, handed off. Pages at /camping/, /huts/, /freedom-camping/ and /<kind>/<slug>/ (components/hub-page.tsx, hub-index.tsx, hub-map.tsx; lib/hub-pages.ts, lib/hub-map.ts, lib/routes/hubs.ts). 52 hubs built, 30 indexable (11 camping, 13 huts, 6 freedom-camping), 22 noindex, 20 not built. Not exported or linked until the route manifest lands (`HUB_PAGES_EXPORTED = false`).

## Decisions
- **Source licences** (`scripts/export-app-data.mjs`, fails closed):
  - DOC campsites, huts, tracks, freedom-camping notices (`freedom.json`, `freedomgeo.geojson`): `cc-by-4.0`, "Source: Department of Conservation" (wording from doc.govt.nz/footer-links/copyright/).
  - `dumps.json`, `dayusenorth.json`, `dayusesouth.json`: every record links to wikicamps.co.nz, so these are scraped from WikiCamps NZ, a competing commercial directory. Classed `exclude`: no record is republished. Only inventory counts (a fact about the app) reach product-facts.json. The `/dump-stations/<region>/` hubs are therefore not built. Flip `wikicamps` to `facts-only` in the allowlist if the owner decides otherwise.
  - `bookit.json`, `bookit_full.csv`: partner feed, `exclude`, never opened.
- **freedom.json**: 354 records = 266 prohibited, 85 restricted, 3 permitted, but 67 of them have `status: historic`. Hubs list current notices only (287).
- **Possible app bug (read-only, report only)**: `freedom.json` rows carry no latitude/longitude, and `KiwiPlacesRepository.makeRecord` drops rows without a coordinate, so the notices may not appear in the app at all. CTAs must not promise them until confirmed on a device (the freedom-camping CTA talks about campsites and huts only).
- `/camping/<region>/` lists DOC campsites; the region's hut count is a fact row linking to `/huts/<region>/`, so the two hub types never overlap.
- Freedom notices: `city`/`address`/`contact_phone` are the issuing DOC office, not the place, so hubs use the DOC district as locality.
- All 3 "permitted" notices are historic; current data has 224 prohibited and 63 restricted.
- NaPALIS ids are land parcels and repeat (354 notices, 200 ids); notices join to `freedomgeo.geojson` by OBJECTID.
- Tool pages: the framework renders each inline script twice, so the tool script binds once per tool (`data-bound`); `tool_used` fires once per tool per page view.
- The old /tools/ defaults showed stale outputs (drive "4 h 32 min", tank grey "4.5", currency "US$58.72"); they are now computed from the same defaults the script uses.
- **Maps**: lib/data/nz-outline.json from Natural Earth 1:10m Admin 0 + 1:10m lakes (public domain), built once by `scripts/build-nz-outline.mjs <countries> <lakes>` (downloads kept outside the repo). Each hub map is inline SVG cropped to the hub's points with a whole-country locator; no script, no tiles.
- **Prose**: lib/hub-prose/<kind>.ts, written from each hub's record. audit-hubs.mjs checks grounding (numbers and proper nouns), fingerprints against DOC description text, em dashes, "offline map", a cross-hub sentence-shape check (no templates), and for freedom-camping hubs the "council bylaw" statement plus at least one cited council page. `HUBS_ONLY=<kind> HUBS_VERBOSE=1 npx tsx scripts/audit-hubs.mjs` reports one kind.
- Index pages list indexable hubs only; an index is indexable once it lists one.

## Waiting on foundation M2
- Register `toolRoutes` (lib/routes/tools.ts) and `hubRoutes` (lib/routes/hubs.ts) in lib/routes.ts, set `TOOL_PAGES_EXPORTED` and `HUB_PAGES_EXPORTED` to true, link locale /<locale>/tools/ to the tool pages, link the hub indexes from the site (footer or guides). Hub routes can be noindex in English, so the manifest must take `indexable` from the route entry.

## Next
- After foundation M2: wire routes, sitemap, links; then localized hubs once English hubs index.

## Blockers
- None.
