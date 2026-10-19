# K-content progress (Ava)

Branch `growth/k-content-2` (replaces `growth/k-content` after the account-limit takeover). Owner of `docs/growth/changelog.csv` in this repo.

## Takeover (2026-10-19)
- Previous thread's WIP checkpoint 6383c65 rebased cleanly onto origin/main (d1e857b). content:check green after rebase.
- Fixed in the inherited copy: no app promise about DOC freedom-camping notices (tools-hubs found the rows carry no coordinates, so they may not show in the app); Pass described as a one-week or one-year pass with no subscription (app paywall strings); non-bookable campsite counts split by type from the app data.

## Done (batch A, awaiting fact-check verdicts, then hand-off)
- Batch 0: blue-warrant fix in every English occurrence (freedom-camping-rules, free-camping-nz-legal, where-to-camp, faqs.ts) and full 2026 rewrite of /self-contained-vehicles-nz.html.
- Batch 1: /doc-campsites-huts-guide.html rewritten as the DOC bookings page; doc-huts-new-zealand-guide retitled as huts by region; doc-campsite-rules retitled as rules-only.
- Batch 2: home title/meta to map/app intent plus a map-intent section with counts from product-facts.json.
- Batch 3: /best-nz-camping-apps.html refreshed with a dated comparison table (new optional `comparison` field on Article, English-only legacy page).

## Next
- Apply fact-check findings, commit, run `npm run check`, regenerate legacy-body fixtures, hand off batch A.
- Batch B: retitles (dump stations, campfire, seasons, freedom cluster) and cost retitles.
- ContextCta component; where-to-camp national hub; map lander; new pages; road trips.

## Notes and constraints found
- Translated guides (43 slugs in every locale file) must keep identical structure (section/paragraph/tip/FAQ/source/priceTable row counts) or content:check fails, and locale JSON is off limits. Legacy (.html) pages are not translated, so they can be restructured.
- Counts come from lib/data/product-facts.json; finer splits (non-bookable huts by type) from the read-only app JSON with the same dataAsOf (24 Aug 2026).
- Dump station data is WikiCamps-sourced: counts only, never named places.
- No locale JSON carries the "2027" blue-warrant claim (checked).
- The `comparison` table is not part of the translation contract; when foundation M2 translates legacy pages, best-nz-camping-apps needs it added there.
