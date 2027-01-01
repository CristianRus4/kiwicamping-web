# Publish schedule

**PAUSED since 2 January 2027 (the owner's call), until the owner says to resume.** No waiting guide opens, whatever
its date below, and no one requests Google indexing for any page. Live pages stay live and indexed. The switch is
`PUBLISHING_PAUSED_AFTER` in `lib/publish.ts`.

To resume, in this order: give every waiting guide a new `publishAt` (two a week, in the order of the table, summer and
dated guides moved to their next season), update the table, run `npm run translations:source` and
`python3 scripts/seo/amply_export.py`, then set `PUBLISHING_PAUSED_AFTER` to `null`. Lifting the pause without new dates
publishes every overdue guide in one day.

New guides publish themselves on a set day. Add `publishAt: "YYYY-MM-DD"` (a New Zealand date) to
the article in `lib/content/*.ts` (`makeArticle`), merge it, and add a row below. GitHub
Pages builds every day at 07:15 NZDT (06:15 NZST), and the first build on or after that day
publishes the guide (`lib/publish.ts`). Until then it exists nowhere on the site: no page in any
language, no sitemap entry, hreflang, listing, related card or llms.txt line, and links to it are
plain text.


From 2026-11-11 every guide is published (the owner's call): the dated rows after today are an indexing calendar, 10 guides per day in seasonal order (summer and the current season first, winter topics last). The daily task requests Search Console indexing for each day's rows; the guides are already live.

## Rules

- At most two new guides a week on this site (the owner's call, 28 December 2026): Tuesday and Friday, summer and dated guides first, then each guide before its own season. No new batches are written before February 2027.
- `publishAt` is only for new guides. Never set it on a guide that is already live (the SEO audit fails,
  because every live URL must stay; see `docs/growth/url-baseline.txt`) or on a legacy `.html` guide
  (the build throws: those are always published).
- Translations go live with their English guide or after it. A translation merged early waits for the
  English date; one merged later goes live with the next build.
- Updates to existing pages are not scheduled or throttled. Merge them when they are ready.
- The guide must pass `npm run check` when it is merged, not on its publish day: the content and
  similarity audits check scheduled guides too.

## How to

1. Pick the first free Tuesday or Friday in the table (two guides a week).
2. Set `publishAt` on the article, run `npm run translations:source`, and commit both.
3. Add a row here with status `scheduled`.
4. After the guide is live, change its status to `live`.
Whenever a date is added or moved, run `python3 scripts/seo/amply_export.py` and commit `docs/growth/amply/` in the same commit, so Amply's content calendar follows.

Fees and rules in a guide were checked when it was written. Before a guide opens on or after 1 July 2027, check its fees again on the official pages in its facts file, because most change on 1 July.

To preview a site as it will be on a given day: `BUILD_DATE=2026-11-05 npm run build:pages`.

| Date | Slug | Status |
|---|---|---|
| 2026-10-22 | rankers-alternatives | scheduled |
| 2026-10-23 | wikicamps-alternatives | scheduled |
| 2026-10-24 | campermate-alternatives | scheduled |
| 2026-10-25 | best-campervan-apps-new-zealand | scheduled |
| 2026-10-26 | free-camping-apps-new-zealand | scheduled |
| 2026-10-27 | best-weather-apps-new-zealand | scheduled |
| 2026-10-28 | road-trip-planner-apps-new-zealand | scheduled |
| 2026-10-29 | fuel-price-apps-new-zealand | scheduled |
| 2026-10-30 | best-travel-apps-new-zealand | scheduled |
| 2026-10-31 | working-holiday-apps-new-zealand | scheduled |
| 2026-11-01 | money-saving-travel-apps-new-zealand | scheduled |
| 2026-11-02 | christmas-summer-camping-new-zealand-2026-27 | scheduled |
| 2026-11-03 | new-years-eve-summer-event-camping-new-zealand | scheduled |
| 2026-11-04 | best-campsite-booking-apps-new-zealand | scheduled |
| 2026-11-05 | campable-alternatives | scheduled |
| 2026-11-06 | best-tramping-great-walks-apps-new-zealand | scheduled |
| 2026-11-07 | best-dump-station-apps-new-zealand | scheduled |
| 2026-11-08 | best-south-island-road-trip-apps-new-zealand | scheduled |
| 2026-11-09 | can-i-sleep-in-my-car-in-new-zealand | scheduled |
| 2026-11-09 | wikicamps-not-working-new-zealand | live (no publishAt, 9 Nov push) |
| 2026-11-09 | doc-campsite-pass-new-zealand | live (no publishAt, 9 Nov push) |
| 2026-11-09 | freedom-camping-tent-new-zealand | live (no publishAt, 9 Nov push) |
| 2026-11-09 | camping-without-self-contained-vehicle-new-zealand | live (no publishAt, 9 Nov push) |
| 2026-11-10 | can-i-camp-anywhere-on-doc-land | scheduled |
| 2026-11-11 | can-i-park-overnight-at-a-beach-in-new-zealand | scheduled |
| 2026-11-12 | wikicamps-not-working-new-zealand | index |
| 2026-11-12 | auckland-to-bay-of-islands-drive-guide | index |
| 2026-11-12 | 10-day-campervan-itinerary-new-zealand | index |
| 2026-11-12 | auckland-to-napier-drive-guide | index |
| 2026-11-12 | auckland-to-new-plymouth-drive-guide | index |
| 2026-11-12 | auckland-to-taupo-drive-guide | index |
| 2026-11-12 | auckland-to-tauranga-drive-guide | index |
| 2026-11-12 | auckland-to-waitomo-hobbiton-drive-guide | index |
| 2026-11-12 | auckland-to-wellington-drive-guide | index |
| 2026-11-12 | campervan-holiday-with-kids-new-zealand | index |
| 2026-11-13 | can-i-drive-a-campervan-on-a-car-licence-nz | index |
| 2026-11-13 | can-i-drive-on-the-beach-in-new-zealand | index |
| 2026-11-13 | christchurch-to-dunedin-drive-guide | index |
| 2026-11-13 | christchurch-to-franz-josef-drive-guide | index |
| 2026-11-13 | christchurch-to-hanmer-springs-drive-guide | index |
| 2026-11-13 | christchurch-to-hokitika-greymouth-road-trip | index |
| 2026-11-13 | christchurch-to-invercargill-drive-guide | index |
| 2026-11-13 | christchurch-to-kaikoura-drive-guide | index |
| 2026-11-13 | christchurch-to-marlborough-drive-guide | index |
| 2026-11-13 | christchurch-to-nelson-drive-guide | index |
| 2026-11-14 | christchurch-to-queenstown-drive-guide | index |
| 2026-11-14 | christchurch-to-te-anau-drive-guide | index |
| 2026-11-14 | christchurch-to-wanaka-drive-guide | index |
| 2026-11-14 | doc-campsites-sell-out-summer-new-zealand | index |
| 2026-11-14 | family-holiday-parks-new-zealand | index |
| 2026-11-14 | freedom-camping-north-island | index |
| 2026-11-14 | freedom-camping-queenstown-lakes-2026 | index |
| 2026-11-14 | freedom-camping-south-island | index |
| 2026-11-14 | freedom-camping-waihi-beach | index |
| 2026-11-14 | lakeside-camping-south-island | index |
| 2026-11-15 | is-wikicamps-nz-free | index |
| 2026-11-15 | campermate-vs-wikicamps-nz | index |
| 2026-11-15 | doc-huts-campsites-app-wikicamps-kiwicamping | index |
| 2026-11-15 | wikicamps-nz-account-login | index |
| 2026-11-15 | does-wikicamps-nz-work-offline | index |
| 2026-11-15 | switch-from-wikicamps-nz | index |
| 2026-11-15 | share-nz-trip-plan-kiwicamping | index |
| 2026-11-15 | wikicamps-nz-trip-planner-alternative | index |
| 2026-11-16 | north-island-vs-south-island-campervan | index |
| 2026-11-16 | one-week-campervan-itinerary-new-zealand | index |
| 2026-11-16 | queenstown-to-milford-sound-drive-guide | index |
| 2026-11-16 | waterfalls-lakes-campgrounds-new-zealand | index |
| 2026-11-16 | wellington-to-napier-drive-guide | index |
| 2026-11-16 | auckland-3-days-campervan | index |
| 2026-11-16 | buying-a-campervan-new-zealand-working-holiday | index |
| 2026-11-16 | campervan-hire-cost-new-zealand-2026 | index |
| 2026-11-16 | campervan-relocations-new-zealand | index |
| 2026-11-16 | campervan-vs-car-and-tent-new-zealand | index |
| 2026-11-16 | cigarette-prices-new-zealand | requested |
| 2026-11-17 | camping-in-paihia-bay-of-islands | index |
| 2026-11-17 | can-i-fly-a-drone-at-a-doc-campsite-nz | index |
| 2026-11-17 | can-i-go-to-the-toilet-outdoors-camping-nz | index |
| 2026-11-17 | can-i-park-a-campervan-on-the-street-overnight-nz | index |
| 2026-11-17 | christchurch-campervan-starting-point | index |
| 2026-11-17 | doc-campsite-pass-new-zealand | index |
| 2026-11-17 | doc-hut-great-walk-booked-out | index |
| 2026-11-17 | smoking-vaping-rules-new-zealand | scheduled |
| 2026-11-17 | where-to-buy-cigarettes-vapes-new-zealand | scheduled |
| 2026-11-17 | beer-wine-coffee-prices-new-zealand | index |
| 2026-11-18 | freedom-camping-akaroa | index |
| 2026-11-18 | freedom-camping-arrowtown | index |
| 2026-11-18 | freedom-camping-auckland-2026 | index |
| 2026-11-18 | freedom-camping-christchurch-2026 | index |
| 2026-11-18 | freedom-camping-colac-bay | index |
| 2026-11-18 | freedom-camping-dunedin-2026 | index |
| 2026-11-18 | freedom-camping-far-north-2026 | index |
| 2026-11-18 | freedom-camping-gisborne | index |
| 2026-11-18 | freedom-camping-haast | index |
| 2026-11-18 | freedom-camping-kaikoura | index |
| 2026-11-19 | freedom-camping-lumsden | index |
| 2026-11-19 | freedom-camping-mackenzie-2026 | index |
| 2026-11-19 | freedom-camping-marlborough-2026 | index |
| 2026-11-19 | freedom-camping-matakana | index |
| 2026-11-19 | freedom-camping-motueka | index |
| 2026-11-19 | freedom-camping-napier-hastings | index |
| 2026-11-19 | freedom-camping-nelson | index |
| 2026-11-19 | freedom-camping-new-plymouth-2026 | index |
| 2026-11-19 | freedom-camping-paihia | index |
| 2026-11-19 | freedom-camping-picton | index |
| 2026-11-20 | freedom-camping-raglan | index |
| 2026-11-20 | freedom-camping-rotorua-2026 | index |
| 2026-11-20 | freedom-camping-southland-2026 | index |
| 2026-11-20 | freedom-camping-tasman-2026 | index |
| 2026-11-20 | freedom-camping-taupo | index |
| 2026-11-20 | freedom-camping-tauranga-2026 | index |
| 2026-11-20 | freedom-camping-te-anau | index |
| 2026-11-20 | freedom-camping-tent-new-zealand | index |
| 2026-11-20 | freedom-camping-thames-coromandel-2026 | index |
| 2026-11-20 | freedom-camping-timaru | index |
| 2026-11-21 | freedom-camping-twizel | index |
| 2026-11-21 | freedom-camping-waitaki-2026 | index |
| 2026-11-21 | freedom-camping-wanaka | index |
| 2026-11-21 | freedom-camping-wellington-2026 | index |
| 2026-11-21 | freedom-camping-west-coast | index |
| 2026-11-21 | freedom-camping-westland-2026 | index |
| 2026-11-21 | freedom-camping-westport | index |
| 2026-11-21 | freedom-camping-whakatane-2026 | index |
| 2026-11-21 | freedom-camping-whangamata | index |
| 2026-11-21 | freedom-camping-whanganui | index |
| 2026-11-22 | freedom-camping-whangarei-2026 | index |
| 2026-11-22 | freedom-camping-whitianga | index |
| 2026-11-22 | glamping-new-zealand | index |
| 2026-11-22 | great-barrier-island-camping | index |
| 2026-11-22 | hawkes-bay-wairarapa-wine-trail-campervan | index |
| 2026-11-22 | holiday-park-prices-new-zealand-2026 | index |
| 2026-11-22 | lake-waikaremoana-great-walk-camping-2026-27 | index |
| 2026-11-22 | long-weekend-camping-new-zealand | index |
| 2026-11-22 | lupins-and-southern-lights-camping-new-zealand | index |
| 2026-11-22 | manawatu-road-trip-camping | index |
| 2026-11-23 | new-zealand-wine-regions-campervan | index |
| 2026-11-23 | pacific-coast-highway-auckland-to-napier-camping | index |
| 2026-11-23 | road-user-charges-campervan-new-zealand | index |
| 2026-11-23 | rotorua-3-days-campervan | index |
| 2026-11-23 | scenic-lookouts-new-zealand-drive-up | index |
| 2026-11-23 | selling-a-campervan-new-zealand-before-you-leave | index |
| 2026-11-23 | sunrise-spots-new-zealand-campervan | index |
| 2026-11-23 | top-of-the-south-itinerary-nelson-golden-bay-marlborough | index |
| 2026-11-23 | volcanic-loop-road-trip-new-zealand | index |
| 2026-11-23 | wellington-3-days-campervan | index |
| 2026-11-24 | working-holiday-road-trip-budget-new-zealand-2026 | index |
| 2026-11-24 | abel-tasman-coast-track-campsites-2026-27 | index |
| 2026-11-24 | banks-peninsula-campsites | index |
| 2026-11-24 | camping-base-hooker-valley-aoraki-mount-cook | index |
| 2026-11-24 | camping-base-roys-peak-wanaka | index |
| 2026-11-24 | camping-base-tongariro-alpine-crossing | index |
| 2026-11-24 | camping-bases-best-day-walks-new-zealand | index |
| 2026-11-24 | camping-in-auckland | index |
| 2026-11-24 | camping-in-christchurch | index |
| 2026-11-24 | camping-in-kaikoura | index |
| 2026-11-25 | camping-in-queenstown | index |
| 2026-11-25 | camping-in-taupo | index |
| 2026-11-25 | camping-in-tekapo | index |
| 2026-11-25 | camping-in-wellington | index |
| 2026-11-25 | camping-without-self-contained-vehicle-new-zealand | index |
| 2026-11-25 | can-i-camp-on-a-farm-or-private-land-in-nz | index |
| 2026-11-25 | can-i-drink-the-water-at-nz-campsites | index |
| 2026-11-25 | eco-stays-near-new-zealand-cities | index |
| 2026-11-25 | franz-josef-fox-glacier-camping | index |
| 2026-11-25 | great-taste-trail-by-bike | index |
| 2026-11-26 | great-walks-2027-28-bookings-new-zealand | index |
| 2026-11-26 | heaphy-track-by-bike | index |
| 2026-11-26 | heaphy-track-camping-2026-27 | index |
| 2026-11-26 | hipcamp-alternatives | index |
| 2026-11-26 | hump-ridge-track-huts-booking-2026-27 | index |
| 2026-11-26 | is-camping-in-new-zealand-safe | index |
| 2026-11-26 | kaikoura-wildlife-and-diving | index |
| 2026-11-26 | kea-and-wildlife-encounters-new-zealand | index |
| 2026-11-26 | kepler-track-camping-2026-27 | index |
| 2026-11-26 | milford-track-2026-27-huts-booking-fees | index |
| 2026-11-27 | new-zealand-experiences-under-100-dollars | index |
| 2026-11-27 | nz-great-walks-2026-27-huts-campsites-booking-fees | index |
| 2026-11-27 | paparoa-track-huts-booking-2026-27 | index |
| 2026-11-27 | punakaiki-oparara-basin-camping | index |
| 2026-11-27 | queenstown-walks-camping-base | index |
| 2026-11-27 | rakiura-track-camping-2026-27 | index |
| 2026-11-27 | roadtrippers-alternatives | index |
| 2026-11-27 | routeburn-track-camping-2026-27 | index |
| 2026-11-27 | school-public-holidays-new-zealand-2027 | index |
| 2026-11-27 | surf-highway-45-camping-guide | index |
| 2026-11-28 | thermal-explorer-highway-camping-guide | index |
| 2026-11-28 | tongariro-northern-circuit-camping-2026-27 | index |
| 2026-11-28 | two-week-new-zealand-trip-cost | index |
| 2026-11-28 | wellington-hikes-camping-base | index |
| 2026-11-28 | wet-weather-camping-new-zealand | index |
| 2026-11-28 | whanganui-journey-camping-2026-27 | index |
| 2026-11-28 | matariki-camping-new-zealand-2027 | index |
| 2026-11-28 | walks-closed-for-lambing-new-zealand | index |
| 2026-11-28 | halloween-guy-fawkes-camping-new-zealand | index |
| 2026-11-29 | dunedin-3-days-campervan | index |
| 2026-11-29 | easy-campervan-meals-new-zealand | index |
| 2026-11-29 | easy-doc-huts-families-first-timers | index |
| 2026-12-22 | camping-in-coromandel | scheduled |
| 2026-12-23 | hahei-hot-water-beach-camping | scheduled |
| 2026-12-24 | queenstown-to-franz-josef-drive-guide | scheduled |
| 2026-12-25 | camping-app-prices-new-zealand-2027 | scheduled |
| 2026-12-26 | auckland-to-rotorua-drive-guide | scheduled |
| 2026-12-27 | christchurch-to-aoraki-mount-cook-drive-guide | scheduled |
| 2026-12-28 | dunedin-to-queenstown-drive-guide | scheduled |
| 2026-12-29 | new-zealand-in-january-february-march-camping | scheduled (was 2027-01-09) |
| 2027-01-01 | camping-tauranga-mount-maunganui-papamoa | scheduled (was 2027-01-11) |
| 2027-01-05 | best-beach-campsites-new-zealand | scheduled (was 2027-01-15) |
| 2027-01-08 | camping-in-wanaka | scheduled (was 2027-01-12) |
| 2027-01-12 | easter-camping-new-zealand-2027 | scheduled (was 2027-01-20) |
| 2027-01-15 | camping-in-waihi-beach | scheduled (was 2027-01-07) |
| 2027-01-19 | camping-in-rotorua | scheduled (was 2027-01-13) |
| 2027-01-22 | camping-orewa-hibiscus-coast | scheduled (was 2027-01-05) |
| 2027-01-26 | camping-in-raglan | scheduled (was 2027-01-14) |
| 2027-01-29 | camping-in-nelson | scheduled (was 2027-01-18) |
| 2027-02-02 | camping-napier-hawkes-bay | scheduled (was 2027-01-16) |
| 2027-02-05 | camping-waipu-mangawhai | scheduled (was 2027-01-19) |
| 2027-02-09 | camping-in-new-plymouth | scheduled (was 2027-01-27) |
| 2027-02-12 | hot-pools-hot-springs-camping-new-zealand | scheduled (was 2027-01-10) |
| 2027-02-16 | best-offline-map-apps-new-zealand | scheduled (was 2026-12-29) |
| 2027-02-19 | camping-in-whangarei | scheduled (was 2027-01-21) |
| 2027-02-23 | camping-ohope-whakatane | scheduled (was 2027-01-25) |
| 2027-02-26 | camping-in-twizel | scheduled (was 2027-01-22) |
| 2027-03-02 | camping-in-te-anau | scheduled (was 2027-01-23) |
| 2027-03-05 | te-anau-to-milford-sound-drive-guide | scheduled (was 2027-01-26) |
| 2027-03-09 | camping-in-gisborne | scheduled (was 2027-01-17) |
| 2027-03-12 | best-campervan-hire-apps-new-zealand | scheduled (was 2027-01-04) |
| 2027-03-16 | camping-picton-blenheim | scheduled (was 2027-01-28) |
| 2027-03-19 | camping-in-dunedin | scheduled (was 2027-01-24) |
| 2027-03-23 | otago-central-rail-trail-camping | scheduled (was 2027-02-04) |
| 2027-03-26 | camping-cromwell-alexandra-clyde | scheduled (was 2027-02-01) |
| 2027-03-30 | kiwi-camp-new-zealand | scheduled (was 2027-01-01) |
| 2027-04-02 | camping-hokitika-greymouth | scheduled (was 2027-01-29) |
| 2027-04-06 | camping-oamaru-timaru-moeraki | scheduled (was 2027-01-31) |
| 2027-04-09 | queenstown-to-wanaka-drive-guide | scheduled (was 2027-02-26) |
| 2027-04-13 | camping-in-hanmer-springs | scheduled (was 2027-02-02) |
| 2027-04-16 | do-you-need-travel-insurance-new-zealand | scheduled (was 2027-01-02) |
| 2027-04-20 | hospital-doctor-costs-visitors-new-zealand | scheduled (was 2027-01-03) |
| 2027-04-23 | holiday-park-cabins-new-zealand | scheduled (was 2027-03-08) |
| 2027-04-27 | lord-of-the-rings-locations-campervan-route | scheduled (was 2027-02-06) |
| 2027-04-30 | queenstown-to-te-anau-drive-guide | scheduled (was 2027-03-02) |
| 2027-05-04 | tekapo-to-queenstown-drive-guide | scheduled (was 2027-02-28) |
| 2027-05-07 | car-hire-new-zealand | scheduled (was 2027-03-06) |
| 2027-05-11 | esim-sim-card-phone-coverage-new-zealand-camping | scheduled (was 2027-03-07) |
| 2027-05-14 | rotorua-to-taupo-drive-guide | scheduled (was 2027-03-01) |
| 2027-05-18 | auckland-to-hamilton-drive-guide | scheduled (was 2027-02-11) |
| 2027-05-21 | camping-palmerston-north-manawatu | scheduled (was 2027-02-08) |
| 2027-05-25 | camping-invercargill-bluff | scheduled (was 2027-02-03) |
| 2027-05-28 | queenstown-to-invercargill-drive-guide | scheduled (was 2027-02-05) |
| 2027-06-01 | doc-booking-cancellation-refund-policy-new-zealand | scheduled (was 2026-12-30) |
| 2027-06-04 | doc-hut-cancellation-alerts-new-zealand | scheduled (was 2026-12-31) |
| 2027-06-08 | tekapo-to-wanaka-drive-guide | scheduled (was 2027-03-03) |
| 2027-06-11 | rotorua-to-wellington-drive-guide | scheduled (was 2027-03-04) |
| 2027-06-15 | campervan-hire-insurance-excess-new-zealand | scheduled (was 2027-02-17) |
| 2027-06-18 | new-zealand-and-australia-one-trip | scheduled (was 2027-02-07) |
| 2027-06-22 | new-zealand-campervan-4-to-6-weeks-itinerary | scheduled (was 2027-02-16) |
| 2027-06-25 | acc-cover-visitors-new-zealand | scheduled (was 2027-02-14) |
| 2027-06-29 | ambulance-helicopter-rescue-cost-new-zealand | scheduled (was 2027-01-08) |
| 2027-07-02 | farm-stays-new-zealand | scheduled (was 2027-02-09) |
| 2027-07-06 | picton-to-nelson-drive-guide | scheduled (was 2027-01-06) |
| 2027-07-09 | new-zealand-in-october-november-camping | scheduled (was 2027-02-12) |
| 2027-07-13 | travel-new-zealand-without-a-car | scheduled (was 2027-03-09) |
| 2027-07-16 | health-insurance-working-holiday-visa-new-zealand | scheduled (was 2027-02-20) |
| 2027-07-20 | rankers-vs-campermate | scheduled (was 2027-02-13) |
| 2027-07-23 | do-australians-need-travel-insurance-new-zealand | scheduled (was 2027-02-18) |
| 2027-07-27 | car-accident-new-zealand-visitors | scheduled (was 2027-02-19) |
| 2027-07-30 | queen-charlotte-track-camping | scheduled (was 2027-01-30) |
| 2027-08-03 | hipcamp-vs-campable | scheduled (was 2027-02-15) |
| 2027-08-06 | rooftop-tents-new-zealand | scheduled (was 2027-02-10) |
| 2027-08-10 | caravan-motorhome-insurance-new-zealand | scheduled (was 2027-02-21) |
| 2027-08-13 | campervan-breakdown-roadside-assistance-new-zealand | scheduled (was 2027-02-22) |
| 2027-08-17 | bringing-medicines-new-zealand-pharmacy | scheduled (was 2027-02-23) |
| 2027-08-20 | fishing-licence-camping-new-zealand | scheduled (was 2027-03-05) |
| 2027-08-24 | lost-stolen-passport-theft-camping-new-zealand | scheduled (was 2027-02-24) |
| 2027-08-27 | emergency-numbers-new-zealand | scheduled (was 2027-02-25) |
| 2027-08-31 | dangerous-animals-new-zealand-camping | scheduled (was 2027-02-27) |
