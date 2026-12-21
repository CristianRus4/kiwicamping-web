# Summer regions and routes: search research and plan (22 Dec 2026)

Research and planning only. No page was changed. Written so that a worker can pick up any one piece without this conversation.

## Sources and their limits

- Search Console through Amply (project `camping`, website `web_6v1vjddzgw`), read only. Query data: 28 days is 23 Nov to 20 Dec 2026, 90 days is 22 Sep to 20 Dec 2026. Page data: 28 days is 22 Nov to 19 Dec, 90 days is 21 Sep to 19 Dec. China and Singapore are not excluded in the page and query figures below, so totals differ slightly from the weekly report. Amply caps a query list at 1,000 rows and Search Console hides rare queries, so group totals below are a floor, not a total.
- Position is Search Console's average position. Impressions and clicks are for the window named. "28d" and "90d" mean those windows.
- Live results: I used the web search tool, which is US-only. I did not see New Zealand results, rank order, maps, snippets or "People also ask" boxes. What I can say about competitors is who the tool lists for each query, not where they sit for a New Zealand searcher. Treat the competitor notes as indicative and re-check in a New Zealand browser.
- The Search Console numbers below are real. Anything marked "judgement" has no Search Console number behind it, because Search Console only shows searches where we already appear. I never state a search volume.
- Fees, closures and booking rules quoted from the web search tool are search extracts, not pages I read in full. The writing workers must re-read every one on the primary page and record the date read (the convention is a `-facts.md` file, see `docs/growth/seasonal/nz-christmas-facts.md` and `docs/growth/walks-drives/*-facts.md`). `nz-christmas-facts.md` already holds DOC rows read on 21 Oct 2026 for Coromandel, Waikawau Bay, Tōtaranui and Uretiti, which is a good starting point but is two months old.

## What to do first, and why

1. Fix the region pages before writing anything. `/camping/coromandel/`, `/camping/northland/` and `/camping/nelson-tasman/` show about 260 words to a visitor, and the 4 to 5 paragraphs of Coromandel, Northland and Nelson Tasman facts the site already owns are written, checked, translated into all 28 languages and not shown on the page. Putting them back is a code change with no new translation (piece 1). It helps the one page that is already gaining (Coromandel) and the two that are not.
2. Then publish two new Coromandel guides (pieces 2 and 3). Coromandel is the only region where Search Console shows clicks (22 clicks in 90d on Coromandel campsite queries against 6 to 12 elsewhere), its hub is the page gaining, DOC's own pages are the main competition, and there is no Coromandel camping guide on the site at all. This is the strongest evidence in the set.
3. Improve three existing pages instead of writing new ones for Northland and Nelson Tasman (pieces 4 and 5). Both already have guides that rank on page 2 to 5 for the right searches. A new page would split them.
4. Bay of Plenty is the weakest case. Write one regional guide last (piece 6), after the Coromandel guides show whether this kind of page works, and say plainly that its demand is a judgement.
5. Do not write new drive guides for these four regions. The data does not support them (see "Considered and rejected").

Timing: New Zealand school holidays run to early February, so Coromandel and Nelson content is worth most if live this week. To free the 23 and 25 Dec slots, move the Easter guide and the camping app prices guide later (details in "Publish order").

## What a visitor sees on a region page today

Checked on the live site on 22 Dec 2026 (`curl`, `/camping/coromandel/` and `/de/camping/coromandel/`) and in the code.

English `/camping/coromandel/`, built by `components/hub-page.tsx`:

- Title "DOC Campsites in Coromandel: 20 Sites, Fees, Facilities | KiwiCamping". Meta description "DOC campsites and holiday parks in Coromandel: which are free, fees, campervan or walk-in access, facilities and a map." (both from `hubCopy.camping`, `components/hub-page.tsx` lines 42 and 43).
- H1, then a two sentence intro from `lib/region-intros.ts` ("The Coromandel Peninsula has beaches on both coasts ... book ahead for the holidays."), then a dot map, then five place cards (DOC campsites first, then by photo count), an "Explore all places in Coromandel" link, a fixed "Bookings and fire season" block (the same two sentences on every camping hub, `lib/hub-strings.ts` lines 97 to 99), "Guides for Coromandel" (4 links), "Before you go", and the app download box. About 260 words in all, and the same shell on every region.
- No fees, no list of the 20 campsites, no booking dates, no peak season rules, no summer capacity notes.
- Guides list: `lib/hub-regions.ts` `regionGuides.coromandel` has only `coromandel-rotorua-road-trip` and `freedom-camping-thames-coromandel-2026`. `hubGuides()` adds three kind guides (`doc-campsites-new-zealand-guide`, `doc-campsite-rules`, `nz-great-walks-2026-27-huts-campsites-booking-fees`) and cuts to 6, so at most 4 region guides can show. Northland has 5 listed, Nelson Tasman 3.
- The long hand-written prose for each hub (`lib/hub-prose/camping.ts`, `camping/coromandel`, 4 paragraphs, 2026 data as of 24 Aug 2026 per `lib/data/hubs.json`) is not rendered. It was removed from the page on 12 Nov 2026 in commit a347d0f6 ("Same layout as AussieCamps on every listing page, short region intros") and cb3a72c9. It still counts: `lib/hubs.ts` `hubGate` needs 250 words of prose for a hub to be indexable, and translators still translate it. So the site pays for it twice and shows it nowhere.
- Region intro text (`regionIntros`) is also used by `/places/<region>/` (`components/places/places-index.tsx`, `lib/places-metadata.ts`).

What is missing compared with the pages above us. For "doc campsites coromandel" and "doc campsites northland" the pages the search tool lists are DOC's own campsite PDFs and DOC place pages. They give booking required or not, access (gravel from Colville), capacity caps (Port Jackson 185, Fletcher Bay 200, Fantail Bay 60 in a 2023 DOC release, to be re-checked for 2026/27), fire and fireworks bans, maximum stays, and "pack in, pack out". Our page gives none of that. Our advantage over the DOC PDF is one page with fees, a map and links to guides; the page needs to say so in words a searcher and Google can read.

Click-through is the visible symptom. `/camping/coromandel/` ranks about position 8.6 for "doc campsites coromandel" (233 impressions in 28d, 1 click) and 8 to 9 for four close variants, yet the whole page makes 28 clicks on 1,406 impressions in 28d (22 Nov to 19 Dec; 15 clicks on 670 impressions the 28 days before). Position is fine, the snippet and the content are thin.

### How the region page text reaches the 28 translated locales

- Region (hub) pages are translated. `LOCALIZED_HUBS_LIVE` is `true` in `lib/hubs-localized.ts`. `/de/camping/coromandel/`, `/fr/...`, `/es/...` and `/ja/...` return 200 with `index, follow`, carry hreflang, and the sitemaps for `de` and `ja` list 12 `/camping/` URLs each (the index plus 11 regions). Rule: a localised hub is indexable only if its English hub is indexable, its locale is published and `isHubTranslated(locale, hub)` is true (shared strings, own labels, terms and links, and the prose paragraphs all complete). Otherwise the locale page does not exist and links go to English.
- The source is `lib/hub-strings.ts` (UI strings, the `kinds` block, labels from the data) and `lib/hub-prose/*.ts` (paragraphs). `npm run hubs:source` (`scripts/build-hub-translation-source.mjs`) writes `lib/translations/hubs/en.json` and `docs/translation.hubs.config.json`. Each of the 28 other languages has `lib/translations/hubs/<code>.json` with `common`, `kinds`, `index`, `facts`, `terms`, `links` and `prose` (the prose keyed by hub id, for example `camping/coromandel`, 32 hubs in `de` and `ja`). Stamps and `translations:invalidate` are in `docs/TRANSLATIONS.md`.
- Important consequences:
  - The localised hub page (`components/localized-hub-page.tsx`) does not render the prose or the region intro either. It renders the shared template only. The prose is translated and unused in every language.
  - `lib/region-intros.ts` is English only and is not part of the translation catalogue (no key in `lib/translations/hubs/en.json`, no use in `localized-hub-page.tsx`). Changing a region intro stales no translation, but it also changes only the English pages (`/camping/<region>/` and `/places/<region>/`). `/places/` pages have no translations (`/de/places/coromandel/` is 404).
  - Any new shared string (`common`, `kinds`) makes `isHubCommonComplete` false for a language until it is translated, and then every localised hub page in that language drops out (links fall back to English). So: reuse the strings that already exist (`kinds.camping.proseTitle` is already translated everywhere: "Camping with DOC in {name}"), or add new strings and translate all 28 languages in the same release.
  - Changing the number of paragraphs of a hub's prose, or any figure in it, makes `isProseComplete` false and that hub drops out of every language that has not been redone. Edit prose only together with its translations, and keep figures the same unless you also redo them.
  - `/camping/bay-of-plenty/` is built but `noindex` and has no prose (8 campsites, below `minPlacesToIndex` 12; it is also missing 250 prose words). It is not in any sitemap. BoP's indexable region page is `/places/bay-of-plenty/` (position 30 for 741 impressions in 90d, 4 clicks).

## Piece 1. IMPROVE: show the region prose on the camping region pages (Coromandel, Northland, Nelson Tasman, and the rest by the same change)

Type: improve existing pages. Do first. Not throttled (updates are not scheduled, `docs/growth/publish-schedule.md`).

Pages: `/camping/coromandel/` (main), `/camping/northland/`, `/camping/nelson-tasman/`. The same code also lifts the other 8 camping hubs that have prose (canterbury, central-north-island, east-coast, fiordland, manawatu-whanganui, marlborough, otago, west-coast).

Searches and numbers (Search Console via Amply, 28d 23 Nov to 20 Dec and 90d 22 Sep to 20 Dec; page ids `wpg_zbt9vr8ggc`, `wpg_r6hncrrqxk`, `wpg_ezbq429fma`):

- `/camping/coromandel/`: 28d 28 clicks on 1,406 impressions, position 12.2, against 15 on 670 the 28 days before (22 Nov to 19 Dec vs 25 Oct to 21 Nov). 90d 43 clicks, 2,076 impressions. Daily, 30 Nov to 20 Dec: 27 to 89 impressions a day, 0 to 3 clicks. Main query "doc campsites coromandel": 28d 1 click, 233 impressions, position 8.6; 90d 2 clicks, 303 impressions, position 8.2. Close variants, 28d: "doc campsite coromandel" 32 at 8.5; "doc sites coromandel" 2 clicks on 30 at 8.9; "doc camping coromandel" 1 on 26 at 6.5; "coromandel doc campsites" 23 at 7.5; "doc camps coromandel" 2 on 17 at 6.2; "doc campgrounds coromandel" 16 at 6.3. Broad: "doc campsites" 46 at 18.5.
- `/camping/northland/`: 28d 17 clicks on 1,286 impressions, position 18.5 (8 on 979 before). 90d 25 clicks, 2,265 impressions. Queries 28d: "doc campsites" 180 at 25.5 (2 clicks), "doc campsites northland" 125 at 8.1 (1 click), "camping northland" 38 at 65.8.
- `/camping/nelson-tasman/`: 28d 14 clicks on 1,024 impressions, position 18.9 (15 on 695 before: flat). 90d 29 clicks, 1,719. Queries 28d: "doc campsites" 83 at 5.4 (0 clicks), "doc abel tasman" 51 at 9.8, "abel tasman doc" 46 at 9.3, "campsites abel tasman" 48 at 50, "doc nelson" 48 at 10.5 (1 click), "doc campsites golden bay" 7 at 7.9 (2 clicks).
- Weekly report of 21 Dec called Coromandel the gainer; it was 42 to 118 impressions a day, 2 to 5 clicks, which matches the 14-day rows above (these rows end 20 Dec).

What already exists and how this stays distinct: the guides cover routes, bylaws and booking calendars. This page is the only place that lists all the region's DOC campsites with DOC's own fees. The prose is data-derived (counts, fee bands, facilities from `lib/data/hubs.json`), so it is not a copy of any guide.

What the pages above us cover: DOC's own campsite PDFs and place pages (booking, access, caps, fire rules). We do not need to be longer, we need to answer the same questions the searcher has, on the page.

Change, exactly:

1. `components/hub-page.tsx`: after the place cards `<section>` (line 141 to 144) and before the "Bookings and fire season" block (line 151), render `prose.paragraphs` for `kind !== "freedom-camping"` (and also for freedom camping if the owner wants, it has the same unused prose) under an `<h2>` using `copy.proseTitle` equivalent. English `hubCopy` (lines 39 to 80) has no `proseTitle`; `hubSource().kinds` in `lib/hub-strings.ts` already has `proseTitle: "Camping with DOC in {name}"` for camping, so add `proseTitle` to the English `KindCopy` type and use the same strings. Do not invent new headings.
2. `components/localized-hub-page.tsx`: render `t.prose[hub.id]` (already complete in all 28 languages, or the English fallback in `hubStrings`) under `copy.proseTitle` filled with the name. Strings already exist (`kinds.<kind>.proseTitle`).
3. `lib/hub-regions.ts` `regionGuides`: add the new guides when they publish: `coromandel: ["camping-in-coromandel", "hahei-hot-water-beach-camping", "coromandel-rotorua-road-trip", "freedom-camping-thames-coromandel-2026"]` (only the first 4 show), `northland` keep `northland-cape-reinga-camping-route` first, `nelson-tasman: ["abel-tasman-coast-track-campsites-2026-27", "nelson-abel-tasman-golden-bay", "freedom-camping-tasman-2026", "christchurch-to-nelson-drive-guide"]` (put the Coast Track guide first because it is the owner of "abel tasman camping" in `docs/growth/keywords.csv`). Guide lists read live guides only, so a scheduled guide appears on its publish day. No translation: link titles come from the guides themselves.
4. Do not change `metaTitle` or `metaDescription` now. The Coromandel page is the one gainer, a title change on 18 hubs at once is an experiment Amply's weekly limit of 5 cannot hold, and the 24 Dec core update check is two days away. Revisit the description after 4 Jan.
5. Before merging, re-check every figure in the prose for the three hubs against DOC for 2026/27 (the data is 24 Aug 2026). Known to differ: Waikawau Bay is $18 non-powered 9 Feb to 25 Dec and $20 from 26 Dec to 8 Feb per DOC (`nz-christmas-facts.md` section 1), while the prose says "$18 to $23" for northern Coromandel; Tōtaranui is $18 to $20 in the prose and DOC lists a $40 per night minimum from 26 Dec to 8 Feb. Fees in a page that now shows them prominently must be right. If a figure changes, that language's `prose` entry goes stale (`isProseComplete` compares the numbers), so either keep the figure as DOC's band or redo the prose in all 28 languages in the same release.
6. Run `npm run hubs:check` only on the worker's own Mac budget after the owner agrees (not in this research task; the build and tests were not run here).

Translations that go stale: none if steps 1 to 4 are as above (no English string or number changes). If step 5 changes any prose number: that hub's `prose` in all 28 `lib/translations/hubs/<code>.json` files, and nothing else.

Risks to say plainly: the owner chose the short layout on 12 Nov ("same layout as AussieCamps"). Rendering the prose is a reversal of that choice, so it needs his yes. The page gained after the change, so there is no proof that thin pages are the problem; the case is that the page asks to rank for "doc campsites X" and answers with five cards. Measure from 5 Jan against 22 Dec to 4 Jan: clicks and impressions on the three pages, and clicks on "doc campsites coromandel".

## Piece 2. NEW GUIDE: Camping in the Coromandel (regional guide)

Proposed slug `camping-in-coromandel`. File: `lib/content/camping-bases.ts`, next to `camping-in-paihia-bay-of-islands` and `camping-in-taupo`. Title: "Camping in the Coromandel 2027: DOC Campsites, Holiday Parks and Where to Book". Description about "Where to camp on the Coromandel Peninsula this summer: DOC's northern campsites, Kauaeranga, holiday parks and the freedom camping rules, with booking dates and fees."

Main search and supporting searches (Search Console, 28d 23 Nov to 20 Dec unless stated):

- "coromandel camping" 51 impressions at 26.7 (0 clicks), 90d 64 at 25.7; "camping coromandel" 29 at 34 (28d), 90d 50 at 25.6, lands on `/places/coromandel/` ("camping coromandel" 12 at 30.7 there); "campgrounds coromandel" 18 at 39; "coromandel doc campsites" 30 at 21.6; "doc campsite coromandel" 45 at 21.3; "doc sites coromandel" 44 at 22.8 (2 clicks); "doc campgrounds coromandel" 23 at 18; "coromandel town campsite" 47 at 10.2; "where to freedom camp in coromandel" 23 at 29.7; "thames camping" 42 at 21; "port jackson campsite" 184 at 9.3 (place page); "doc camping coromandel" 30 at 6.3 (1 click, hub page).
- These are small numbers. Combined non-brand Coromandel queries are 1,248 impressions and 14 clicks in 28d, and 1,700 and 22 in 90d in the capped list, the best of the four regions. Judgement: summer demand for "camping coromandel" is far larger than we see because we rank at 25 to 35 for it.

What exists and how this stays distinct:

- `coromandel-rotorua-road-trip` is a five day loop from Auckland (90d 11 clicks, 539 impressions, position 8.2, for "coromandel to rotorua"). It is a route, it names Hahei, Hot Water Beach and Waikawau Bay in passing.
- `freedom-camping-thames-coromandel-2026` and `freedom-camping-whitianga` cover the council bylaw and sites, nothing about paid camping.
- `christmas-summer-camping-new-zealand-2026-27` and `doc-campsites-sell-out-summer-new-zealand` mention Waikawau Bay in two or three sentences.
- `/camping/coromandel/` lists DOC campsites with data. `/places/coromandel/` lists all places. Neither says which to choose.
- The new guide answers "where do I camp on the Coromandel" by area and by type: choose between DOC northern campsites, Kauaeranga and the Forest Park, east coast holiday parks and freedom camping, with the booking rules that decide it. It does not repeat the bylaw table, and it links to the other guides instead of copying them.
- Hahei, Hot Water Beach and Cathedral Cove sit in piece 3. Link to it from the east coast section and keep to a paragraph here.

What ranks above us (web search tool, US only): DOC's northern Coromandel pages and campsite PDF; The Urban List "camping coromandel"; nzcamping.com; Rankers and CamperMate listings. Only DOC is hard to beat on facts, and DOC does not compare sites or say which suits a campervan. A small site can compete on a clear comparison with verified dates.

Outline (about 1,200 to 1,500 words, 6 to 7 sections, FAQ of 4):

1. The short answer: four ways to camp, what each needs, and the one rule that matters in summer (book).
2. Northern Coromandel DOC campsites: Waikawau Bay, Port Jackson, Fletcher Bay, Stony Bay, Fantail Bay. Facts to verify on DOC: booking required and how far ahead; peak dates and fee tiers (Waikawau $18 or $20 non-powered, 26 Dec to 8 Feb tier); capacity caps for 2026/27 (2023 caps were Port Jackson 185, Fletcher Bay 200, Fantail Bay 60); maximum stay (14 days, 21 days from 20 Dec to 8 Feb per `nz-christmas-facts.md`); gravel road from Colville and DOC's 4WD advice; fires and fireworks ban; gas only; pack in, pack out; no dogs at Waikawau. Source: DOC "Northern Coromandel campground rules" and each campsite page.
3. Kauaeranga Valley and Coromandel Forest Park: campsites by the river, booking, maximum stay 21 days, fire ban, dogs only at Booms Flat and Hotoritori, visitor centre hours (closed Christmas Day). Source: DOC "Kauaeranga and Broken Hills campground rules", Kauaeranga Visitor Centre page. Use the hub's own numbers (14 Forest Park campsites, $10 standard) and re-check them.
4. Holiday parks by area: Thames (Dickson Holiday Park), Coromandel Town (Coromandel Shelly Beach Top 10), Whitianga and Mercury Bay (Mercury Bay Holiday Park), Hahei and Hot Water Beach (link to piece 3), Whangamatā, Waihi Beach (Bay of Plenty side, link out). Facts: each park's own site for powered and unpowered rates for Jan 2027, minimum stays over New Year, cancellation terms. Do not give prices that are not on the park's own page.
5. Freedom camping in one paragraph and a link: certified self-contained vehicles only, two nights, 25 signed sites (verify against the council bylaw page as the existing guide does) and link `freedom-camping-thames-coromandel-2026` and `freedom-camping-whitianga`.
6. When to go and what to do if full: DOC booking system opened 14 May 2026 for North Island campsites (check; same day cancellations and same-day booking until 8 pm if spaces remain, per the Totaranui and Waikawau pages read 21 Oct); alternative holiday parks; link `doc-campsites-sell-out-summer-new-zealand`.
7. Getting there from Auckland, Hamilton and Tauranga in one short section (Thames coastal road vs SH25A, the 309 Road is partly unsealed) from NZTA and the council. Check for any NZTA road works or slips on SH25 and SH25A. This section also tests whether "auckland to coromandel" searches show in Search Console (see rejected drive guide).

Internal links in: `/camping/coromandel/` guides list (piece 1), `coromandel-rotorua-road-trip` (add one sentence and a link in "Booking the summer beaches"), `freedom-camping-thames-coromandel-2026` ("Council land and DOC land on the Coromandel"), `freedom-camping-whitianga`, `christmas-summer-camping-new-zealand-2026-27` (the Coromandel section), `doc-campsites-sell-out-summer-new-zealand`, `places/coromandel/` is not an article so use the hub link. Links out: DOC pages (as sources), the two freedom guides, `doc-campsite-rules`, `doc-campsite-pass-new-zealand`, `/camping/coromandel/` as "all 20 DOC campsites with fees", `coromandel-rotorua-road-trip`, `hahei-hot-water-beach-camping`.

Facts to verify (primary source): all DOC rows above (doc.govt.nz Coromandel pages), Thames-Coromandel District Council bylaw page, each holiday park's own page, NZTA for the roads. 2026/27 fees and caps must be read on the day of writing. The guide can use `nz-christmas-facts.md` rows 1.1 to 1.7 as a lead, not as proof.

Translations: new guide, so 28 languages needed (English goes live first; translations go live after it; `npm run translations:source`, then the translation run and stamp). Existing guides edited for links: see "Link edits" under piece 7 (pure sentence additions change paragraph counts only if a section is added, so add the sentence inside an existing paragraph).

## Piece 3. NEW GUIDE: Camping at Hahei and Hot Water Beach

Proposed slug `hahei-hot-water-beach-camping`. File `lib/content/camping-bases.ts`. Title: "Hahei and Hot Water Beach Camping 2027: Where to Stay, Tides and Cathedral Cove".

Searches (Search Console, 28d 23 Nov to 20 Dec): "hahei campground" 261 impressions at 12.8 (1 click), "hahei campsite" 152 at 13.6, "hahei camping" 136 at 14.5, "hahei campsite booking" 51 at 9.8, "hahei beach campground" 31 at 10.6, "hahei camping ground" 24 at 10.6, "hahei beach resort" 49 at 17, "hahei campground map" 18 at 12.9. Sum of the camping-intent Hahei group is about 700 impressions and 2 clicks in 28d. Cathedral Cove and Hot Water Beach (non-brand, from the capped list): "hot water beach campsite" lands on `/places/bay-of-plenty/hot-water-beach-campsite/` (28d 6 clicks on 660 impressions at 11.3; that is DOC's Lake Tarawera campsite in the Bay of Plenty, not the Coromandel beach, a mix up worth explaining in the guide). These queries today land on the Tasman Holiday Parks Hahei Beach place page (`/places/coromandel/tasman-holiday-parks-hahei-beach/`: 28d 2 clicks on 2,271 impressions at 11.8) and the Hot Water Beach Top 10 place page (28d 0 clicks on 1,503 at 12.7). I do not propose changing those titles. Demand for these searches is real but the clicks go to the park or the search result map, so a guide only wins if it answers the question the place page does not: which option, when to go, how the Cove works now.

What exists and distinctness: the road trip guide has two paragraphs on Hot Water Beach tides and Cathedral Cove. Nothing else on the site covers Hahei. The place pages are park listings. The guide is about choosing and timing: where to camp at Hahei, Hot Water Beach, Cooks Beach and Whitianga for each type of vehicle, how to do Hot Water Beach (tide window), how to see the Cove, and how booked the area is. It does not cover Northern Coromandel campsites (piece 2) or the bylaw.

What ranks above us: operator and park pages (Hahei Beach Resort, Tasman Holiday Parks, Hot Water Beach Top 10), DOC's Cathedral Cove and Hahei pages, Wikipedia, Lonely Planet, Campertunity. No single clear independent comparison appears in the search tool's list.

Outline (about 1,100 to 1,400 words, FAQ of 4):

1. Where to stay at a glance: Hahei, Hot Water Beach, Cooks Beach, Whitianga, with what each is close to.
2. The holiday parks and what they offer (Hahei Beach Resort, Tasman Holiday Parks Hahei Beach, Hot Water Beach Top 10, Cooks Beach Resort, Mercury Bay Holiday Park). Facts: each park's own page for site types, rates and Christmas minimum nights, and dog and campervan rules. No prices from third party listings.
3. Cathedral Cove: current status. Facts to verify: DOC Mautohe Cathedral Cove page and news (search extracts say the main track reopened in 2024, closed 30 Jan 2026 under DOC's trigger plan and reopened after inspection; the Hahei Beach Short Walk has been closed since 2023 and DOC proposed removing it, with a reroute announced August 2026; the Mautohe car park drop-off and pick-up only; car park closed Oct to Apr per Lonely Planet, which is a third party and must be checked). Primary source: doc.govt.nz/cathedralcove and `doc.govt.nz/news/issues/cathedral-cove-and-hahei-updates`. Say "check on the day".
4. Hot Water Beach and tides: about two hours either side of low tide (the road trip guide already says so; verify on DOC or a council or tourism page); where to read the tide table (LINZ or the council); parking; safety (strong rips, hot water burns).
5. If everything is full: Whitianga, Coromandel Town, DOC Kauaeranga (links), freedom camping rules (link).
6. Link to the Coromandel guide for the north.

Internal links in: piece 2, `coromandel-rotorua-road-trip` ("Cathedral Cove and Hot Water Beach need timing"), `freedom-camping-whitianga`, `/camping/coromandel/`. Links out: piece 2, the road trip, `freedom-camping-whitianga`, `sandflies-new-zealand-camping` only if sandflies are relevant (verify), `wet-weather-camping-new-zealand`.

Risk: the Hahei searches are mostly navigational (people looking for the park). If Search Console on 12 Jan shows the guide at over position 20 and the place page unchanged, stop making more guides of this kind. Translations: new guide, 28 languages.

## Piece 4. IMPROVE: the Northland Cape Reinga guide (and no new Northland guide)

Page: `/guides/northland-cape-reinga-camping-route/` (`lib/content/road-trips.ts`, `hubs:["camping/northland"]`). Title now "Auckland to Cape Reinga Road Trip: 7-Day Camping Route". Keep the title.

Searches (Search Console): page 90d 8 clicks on 518 impressions, position 21.4. Queries on this page 90d: "auckland to cape reinga" 31 at 49, "cape reinga to auckland" 23 at 35, "road trip auckland to cape reinga" 12 at 38, "cape reinga camping" 5 at 25.6, "camping cape reinga" 4 at 38. Bare "cape reinga": 229 impressions at 13 (28d, 0 clicks), served by the es-419 translation of this guide per `docs/growth/keywords.csv` row 172, so the Spanish page matters. Other Northland: "doc campsites northland" 125 at 8.1 on the hub (piece 1); "camping northland" 87 at 71 (28d) and 157 at 55 (90d); "auckland to bay of islands" 90 to 110 at 45 (the drive guide, see below); "freedom camping northland" 46 at 12; "freedom camping cape reinga" 36 at 17.4 (1 click). The camping-intent Northland group is 1,683 impressions and 12 clicks in 90d (capped list).

Why improve, not write: the existing guide already owns the searches, the title already matches "auckland to cape reinga", and `camping-in-paihia-bay-of-islands`, `bay-of-islands-camping-week`, `freedom-camping-far-north-2026` and `freedom-camping-whangarei-2026` cover the rest of Northland. A "Camping in Northland" page would compete with all four for "camping northland" (87 to 157 impressions, position 55 to 71, so the demand we can see is small). The weak part of the guide is that it contains a statement that may be wrong now: "DOC was not taking bookings for either [Tapotupotu or Kapowairua] in October 2026" while DOC's Northland pages and the hub data show 11 of 14 Northland campsites bookable online. The web search tool found no 2026/27 booking statement for Tapotupotu, and found that Uretiti requires booking all year with a 3 night minimum from 28 Dec to 1 Jan (to be read on DOC). A wrong booking line in the guide for the most searched campsite pair is the highest risk on the page.

What the pages above us cover (search tool, US): Tourism Northland "Camping in Northland: the ultimate guide", The Urban List, Travellers Autobarn and Camplify blogs, Wilderness and Spaceships itineraries, DOC's blog "ultimate Northland itinerary" (suggests Tapotupotu). They give itineraries of 3 to 13 days. Our 7-day route is in range.

Changes (all edits inside existing paragraphs; do not add or remove a section or a paragraph, see the translation note):

1. Section "Cape Reinga and the final night" (second sentence of paragraph 1): replace the October 2026 booking statement with what DOC says on the day of writing for Tapotupotu and Kapowairua for 26 Dec to 8 Feb 2027 (bookable or first come first served, fee tier, maximum stay, capacity). Primary source: the two DOC campsite pages already in `sources`. Add the Uretiti Beach Campsite and Otamure Bay bookings only if they fit in the same paragraph; the fee and minimum stay must come from DOC.
2. Fold one sentence into the first section ("Whangārei to the Bay of Islands") saying how long it takes to reach each stop from Auckland and linking `auckland-to-bay-of-islands-drive-guide`. Check that the link already exists in `lib/internal-links.ts` or in the guide's `related` before adding.
3. Add the short "if you only have 3 days" line into the last section's body (not a new section), with one line each for east coast out and back by the same road, since "road trip auckland to cape reinga" at position 35 to 49 is what the guide ranks for.
4. `lib/hub-regions.ts` `regionGuides.northland`: no change (the guide is already first).
5. Do not retitle. The title matches the main searches and a change adds a variable in a month that already has a core update in it.

Translations stale: this guide in all 28 languages. If no section or paragraph count changes the localised pages stay up (structure matches) and only the stale-hash count in `npm run content:check` rises; they would show the old booking sentence. For this guide that is wrong in the one place that matters, so run `translations:invalidate` for the changed strings and redo the booking sentence in at least `es-419` (the language that serves "cape reinga" today) in the same release. If a paragraph is added, the guide disappears in each language until redone (docs/TRANSLATIONS.md).

Also for Northland: leave `auckland-to-bay-of-islands-drive-guide` alone. It is a core update loser (28d 1 click on 832 impressions at 13.9, against 6 on 244), its title already carries "Auckland to Bay of Islands Drive 2027", and "auckland to bay of islands" at position 45 is a loose phrase. Recheck on 24 Dec when the update status is known (the weekly report schedules that check).

## Piece 5. IMPROVE: the two Abel Tasman guides and the Nelson Tasman region page

Pages: `/guides/abel-tasman-coast-track-campsites-2026-27/` (`lib/content/great-walks.ts`) and `/guides/nelson-abel-tasman-golden-bay/` (`lib/content/road-trips.ts`), plus the hub from piece 1.

Searches (Search Console): "abel tasman camping" 157 impressions at 56.9 (28d, 1 click), 198 at 58 (90d); "abel tasman campsites" 152 at 38.7; "campsites abel tasman" 150 at 52.7; "abel tasman camping grounds" 97 at 54.7; "abel tasman campsite booking" 32 at 11.6; "doc abel tasman" 76 at 9.9 and "abel tasman doc" 73 at 9.1 (hub); "abel tasman hut booking" 26 at 13.8; "anchorage hut abel tasman" 26 at 11.3; "marahau beach camp" 42 at 17.8; "kaiteriteri" queries are small ("freedom camping kaiteriteri" 21 at 5.9). On the Coast Track guide, 90d: 4 clicks on 953 impressions at 18.9; its main queries are "abel tasman campsites" 92 at 42.7, "campsites abel tasman" 67 at 45.3, "abel tasman camping" 66 at 42.9, "abel tasman campsite booking" 27 at 9.7. The Coast Track guide (28d 4 clicks, 842 impressions at 17.2, against 0 on 111 before) is a gainer. `nelson-abel-tasman-golden-bay` does not appear in the 1,000 highest page rows for 90d, so its impressions are low. `docs/growth/keywords.csv` makes the Coast Track guide the owner of "abel tasman camping" and the other guide a supporting page, but the other guide's title ("Abel Tasman Camping: Campsites, Bookings and Route") targets the same words. That is a conflict inside the site, not a gap.

What exists: `abel-tasman-coast-track-campsites-2026-27` (18 campsites south to north, booking, fees, tides, rules, what to do when full); `nelson-abel-tasman-golden-bay` (a Nelson to Golden Bay route); `top-of-the-south-itinerary-nelson-golden-bay-marlborough` (7 days; 90d 6 clicks on 422 at 8.0); `freedom-camping-tasman-2026`, `-motueka`, `-nelson`; `heaphy-track-camping-2026-27`; `christmas-summer-camping-new-zealand-2026-27` and `doc-campsites-sell-out-summer-new-zealand` (Tōtaranui). Everything is covered somewhere; no new guide is justified. The gap is the searcher who types "abel tasman camping" and is not walking the track: car and campervan campers (Tōtaranui, Marahau, Kaiteriteri, Pōhara) and tramper campers are treated as one audience.

What ranks above us (search tool, US): DOC's Abel Tasman Coast Track page and campsite pages (Tōtaranui, Whariwharangi, Anapai, Awaroa, Akersten, Onetahuti and others), then tourism and operator pages. DOC is first on every campsite name, so the aim is the generic "abel tasman camping" and "abel tasman campsites", where the searcher needs a choice.

Changes:

1. `abel-tasman-coast-track-campsites-2026-27`: put an answer-first paragraph at the top of the first section (inside the existing paragraph, no new section) that separates the three ways to camp: walk or kayak (Great Walk campsites, booked per night, DOC fee $21 for NZ residents, $21 to $31 international per the hub prose), drive in to Tōtaranui (269 non-powered sites, $18 adult, $40 per night minimum from 26 Dec to 8 Feb, 14 night maximum, per DOC; read the Tōtaranui page on the day), and stay at Marahau or Kaiteriteri holiday parks (each park's own page for rates and Christmas minimum nights). Verify fees, the "Great Walk Tōtaranui campsite can only be booked for one night all year" rule, and the booking opening date for the 2027/28 season. Primary sources: DOC Abel Tasman Coast Track page, Tōtaranui campground page, Kaiteriteri Recreation Reserve and Marahau park pages.
2. `nelson-abel-tasman-golden-bay`: retitle to "Nelson, Abel Tasman and Golden Bay by Campervan: Route and Camps" and change the description so it stops targeting "abel tasman camping". The page has almost no impressions, so the title change cannot lose much; record it in `docs/growth/changelog.csv` as a retitle to remove self-competition. This is a title change on a guide, not a holiday park place title.
3. `lib/hub-regions.ts` as in piece 1.
4. `christchurch-to-nelson-drive-guide` (`lib/content/city-trips.ts`): leave. It gained (28d 10 clicks on 1,933 impressions at 9.6, against 0 on 482) and "christchurch to nelson drive" is at position 8.8 to 10 with 0 clicks, which looks like a map or answer box taking the click. Add nothing now; if Search Console on 12 Jan still shows 0 clicks at position 9, move the answer (distance, time, the Lewis Pass or Kaikōura choice) into the first sentence of the description.

Translations stale: the Coast Track guide in 28 languages if the first paragraph changes (same structure, so the page stays up and shows the old text until redone; this is a booking and fees paragraph, so redo it). `nelson-abel-tasman-golden-bay` title and description in 28 languages (`title` and `description` are part of each guide's translation entry; check `lib/translations/<code>.json` `articles.<slug>`). The hub prose stays as is.

## Piece 6. NEW GUIDE: Camping in the Bay of Plenty (lowest confidence, publish last)

Proposed slug `camping-in-the-bay-of-plenty`. File `lib/content/camping-bases.ts`. Title: "Camping in the Bay of Plenty 2027: Waihī Beach to Rotorua, Holiday Parks, DOC and Freedom Rules".

Why this is the weakest case, in numbers. Bay of Plenty has no indexable DOC camping hub (`/camping/bay-of-plenty/` is noindex) and no regional guide, but the searches that exist are mostly for named parks, which a guide cannot win. 28d, 23 Nov to 20 Dec: "waihi beach campground" 329 at 17.8, "waihi beach holiday park" 332 at 17.6, "waihi beach camping" 139 at 29, "papamoa campground" 222 at 9.9, "papamoa holiday park" 176 at 12.3, "freedom camping tauranga" 180 at 18.6, "rotorua camping grounds" 66 at 61, "camping rotorua lakes" 34 at 46.7, "camping sites rotorua" 35 at 52.7, "campsites rotorua" 21 at 55.7, "caravan park rotorua" 41 at 62, "holiday park rotorua" 59 at 37.6, "doc campsites bay of plenty" 39 at 12.2 (1 click), "freedom camping bay of plenty" 29 at 21.8, "fire ban tauranga" 51 at 29. The camping-intent BoP group is about 2,980 impressions and 9 clicks in 90d, mostly brand and place. The place pages (`/places/bay-of-plenty/tasman-holiday-parks-waihi-beach/` 28d 1 click on 2,110, `-papamoa-beach/` 1 on 1,632, `bowentown-beach-holiday-park-waihi/` 1 on 1,266) own those, and the owner has not decided to change their titles, so this guide must not try to rank for them.

Value that is not a ranking: a regional page that ties together the Tauranga, Whakatāne, Waihī Beach and Rotorua freedom camping guides, `rotorua-3-days-campervan`, `auckland-to-tauranga-drive-guide` and `auckland-to-rotorua-drive-guide` (scheduled 26 Dec), and says what the region offers. Today the BoP region is split over six pages that do not point to each other as a set. Judgement: "camping bay of plenty" has no Search Console row in either window, so I cannot show demand.

Distinct from: `freedom-camping-*` (council rules), `rotorua-3-days-campervan` (an itinerary), `auckland-to-tauranga-drive-guide` (a drive). Rotorua alone does not justify a page, the three existing Rotorua pages cover it and the generic Rotorua camping queries sit at position 47 to 62.

Outline: choose a base by what you want (surf beach: Waihī Beach and Papamoa; harbour and Mount: Tauranga; geothermal and lakes: Rotorua; east: Whakatāne and Ōhope), DOC campsites in the region (hub data lists 8; the search tool found Matatā Campsite, Hot Water Beach on Lake Tarawera by boat or the Tarawera Trail, and Rerewhakaaitu Ash Pit Road and Brett Road campsites; verify each on DOC, and note Eastern BoP closures in older DOC releases that must be checked), holiday parks by area (park pages), freedom camping in one paragraph each and links, summer fire seasons (Fire and Emergency New Zealand fire danger for Bay of Plenty, "fire ban tauranga" is a live query; link to checkitsalright), volcanic note (Whakaari/White Island closed to landings: verify with GeoNet and DOC, `volcanic-safety-new-zealand-travel`), getting around.

Internal links in: from each BoP freedom guide ("Using KiwiCamping around ..." sections), `auckland-to-rotorua-drive-guide`, `auckland-to-tauranga-drive-guide`, `rotorua-3-days-campervan`, `coromandel-rotorua-road-trip`. And `lib/hub-regions.ts` `regionGuides["bay-of-plenty"]` (the BoP hub is noindex, so this affects the places page only if it lists guides; check `components/places/places-index.tsx`). Links out: the same set.

Publish after the two Coromandel guides have been up a week. If Coromandel guides do not pick up impressions, drop this piece.

## Piece 7. Small link edits (not a page of their own)

Not counted as a piece. After pieces 2 and 3 are live, add one sentence and link, inside an existing paragraph each, to: `coromandel-rotorua-road-trip` (Booking the summer beaches), `freedom-camping-thames-coromandel-2026`, `freedom-camping-whitianga`, `christmas-summer-camping-new-zealand-2026-27` and `doc-campsites-sell-out-summer-new-zealand` (Waikawau Bay passages). Each edit stales that guide's text in 28 languages (stale stamp count; same structure so the pages stay up). Batch them and run one translation pass.

## Recommended publish order

Rules in force: at most one new guide a day (`docs/growth/publish-schedule.md`), days 23 Dec to 3 Jan already taken, updates are not throttled, translations follow the English date.

Already scheduled: 23 Dec `easter-camping-new-zealand-2027`; 24 Dec `queenstown-to-franz-josef-drive-guide`; 25 Dec `camping-app-prices-new-zealand-2027`; 26 Dec `auckland-to-rotorua-drive-guide`; 27 Dec `christchurch-to-aoraki-mount-cook-drive-guide`; 28 Dec `dunedin-to-queenstown-drive-guide`; 29 Dec `best-offline-map-apps-new-zealand`; 30 Dec `best-campervan-hire-apps-new-zealand`; 31 Dec `doc-hut-cancellation-alerts-new-zealand`; 1 Jan `kiwi-camp-new-zealand`; 2 Jan `rankers-vs-campermate`; 3 Jan `hipcamp-vs-campable`.

Which can move later without harm:

- `easter-camping-new-zealand-2027` (23 Dec). Easter is 26 to 29 March 2027, so a guide published in mid January is early, not late. Move to 2027-01-20. It lost nothing by waiting; the weekly report notes 2027 holiday dates gained, so keep it live well before February.
- `camping-app-prices-new-zealand-2027` (25 Dec). Not seasonal, and Christmas Day is the worst day to start indexing a comparison page. Move to 2027-01-05.
- Not moved: the drive guides on 24, 26, 27 and 28 Dec (summer trips; `auckland-to-rotorua` supports piece 6) and the app lists (the owner asked for them; `kiwi-camp-new-zealand` has an intro sentence waiting in `docs/growth/intro-cta-pending.json` until it publishes on 1 Jan, so moving it means changing that file too).

Proposed order:

1. Now to 23 Dec (code, no slot): piece 1, after the owner agrees to show the prose again. Link lists for the new guides can wait for their publish day.
2. 23 Dec: `camping-in-coromandel` (piece 2), in the slot freed by Easter. If the guide cannot be written and checked in a day, put it on 25 Dec and leave Easter where it is for now. Quality over date.
3. 25 Dec: `hahei-hot-water-beach-camping` (piece 3), in the slot freed by the app prices guide. Or 29 Dec if the Cathedral Cove status needs a check with DOC.
4. 23 to 28 Dec (updates, no slot): pieces 4 and 5 as soon as the DOC rows are re-read, in this order: Abel Tasman Coast Track guide first (Tōtaranui peak rules apply now), then the Cape Reinga guide, then the title change on `nelson-abel-tasman-golden-bay`.
5. 4 Jan: `camping-in-the-bay-of-plenty` (piece 6), if the Coromandel guides show impressions by 31 Dec to 3 Jan. 3 Jan is the last taken slot.
6. 5 Jan: `camping-app-prices-new-zealand-2027`. 20 Jan: `easter-camping-new-zealand-2027`.
7. Remember to run `python3 scripts/seo/amply_export.py` and commit `docs/growth/amply/` whenever a `publishAt` moves, and update the rows in `docs/growth/publish-schedule.md` and `docs/growth/changelog.csv`.
8. Measure from 5 Jan (14 days after the hub change) and 12 Jan (guides): clicks, impressions and position on the three region pages, the Coromandel queries listed above, the two new guides, and "abel tasman camping" and "auckland to cape reinga".

## What I considered and rejected

- A new Northland camping guide ("Camping in Northland"). The visible demand is small ("camping northland" 87 to 157 impressions at position 55 to 71), and it would split `northland-cape-reinga-camping-route`, `camping-in-paihia-bay-of-islands`, `bay-of-islands-camping-week` and the two freedom guides. Improve the Cape Reinga guide instead.
- A new Abel Tasman or Nelson camping guide. Three pages already compete for "abel tasman camping"; the fix is to separate their jobs (piece 5), not to add a fourth.
- A new Auckland to Coromandel drive guide. No Search Console query contains "auckland to coromandel", "auckland to thames" or "auckland to hahei" in 90 days. It is a likely summer search but I cannot show it. Cover the route in a section of piece 2 and check for the query on 12 Jan. If it appears with 30 or more impressions a month, write it then. Sister site recovery was led by drive guides, but for these regions the drive searches that do appear are for guides we already have: "christchurch to nelson drive" (about 440 impressions across variants in 28d, guide already ranks 9), "auckland to bay of islands" (90 to 110 at 45), "coromandel to rotorua" (71 in 90d at 9, 11 clicks), "auckland to tauranga drive" (72 at 16, new guide gained: 7 clicks on 615 impressions at 7.9).
- Reverse drives ("nelson to christchurch", "cape reinga to auckland", "picton to christchurch"). Impressions are 10 to 30 a month and the existing guides already catch them.
- A separate Rotorua camping guide. Three pages (`rotorua-3-days-campervan`, `freedom-camping-rotorua-2026`, `auckland-to-rotorua-drive-guide`, scheduled) already cover Rotorua, and generic queries sit at position 47 to 62 with 20 to 60 impressions each.
- A Tauranga, Mount Maunganui and Papamoa camping guide. The searches are for named parks ("papamoa campground" 222, "papamoa holiday park" 176) that belong to the place pages, and "freedom camping tauranga" is covered by `freedom-camping-tauranga-2026` (28d 5 clicks, 1,313 impressions at 10.1).
- A Waihī Beach camping guide. 900 impressions in 28d across "waihi beach campground/holiday park/camping/caravan park", but all are park-name searches served by place pages whose titles the owner has not agreed to change; a guide on the same search would be a second page for the same intent. `freedom-camping-waihi-beach` already covers the rest.
- Changing the region page titles or descriptions now. Nothing in the data says the title is the problem, one region is gaining, and the 24 Dec core update check is pending.
- Re-enabling the `/camping/bay-of-plenty/` hub. It has 8 campsites against the gate of 12 and no prose. Not a content decision, the data does not clear the bar.
- Holiday park place page titles. Out of scope by instruction.
- Summer trip guides for Northland or Nelson ("Northland in summer", "Nelson Lakes in summer"). `christmas-summer-camping-new-zealand-2026-27` is already a gainer (90d 21 clicks, 1,017 impressions, position 5.4) and covers summer rules nationally; a regional copy would be thin and similar (the similarity audit in `scripts/audit-article-similarity.mjs` would flag it).
- Heaphy, Great Walk and hut pieces. Already have guides (`heaphy-track-camping-2026-27`, `nz-great-walks-2026-27-huts-campsites-booking-fees`); nothing in the region data points to a gap.

## Facts that must be checked before any of this is written

- DOC 2026/27 fees and peak tiers for Waikawau Bay, Port Jackson, Fletcher Bay, Stony Bay, Fantail Bay, Kauaeranga campsites, Tōtaranui and the Great Walk campsites; maximum stays; capacity caps (the search tool only returned 2023 caps); booking opening dates for 2027/28 (do not assume).
- Tapotupotu, Kapowairua, Uretiti, Otamure Bay, Puriri Bay booking status and Christmas minimum nights (the Cape Reinga guide currently says DOC was not taking bookings in October 2026, which looks wrong against the hub data).
- Mautohe Cathedral Cove track status and the Hahei Beach Short Walk reroute (DOC pages and news, read on the day, and say "as of" with the date).
- Fire and fireworks rules at each campsite and the current regional fire season (checkitsalright, Fire and Emergency New Zealand), given the El Niño summer noted in `nz-christmas-facts.md`.
- Council freedom camping bylaws (Thames-Coromandel, Western Bay of Plenty, Tauranga, Whakatāne, Far North, Whangārei, Tasman, Nelson), by their own pages. The existing guides cover these; copy only from them, not from the search extracts here.
- Holiday park rates and minimum stays: from each park's own page, never from CampMate or Rankers listings.
- Road status (NZTA Waka Kotahi) for SH25, SH25A, SH1 north and SH6 Nelson to Murchison on the day of publishing.

## Changed in this task

Only this file. Nothing built, exported or tested. No Amply write.
