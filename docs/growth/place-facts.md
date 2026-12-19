# Place pages: facts of their own and the noindex rule (19 Dec 2026)

Why: from 15 Dec (the December 2026 core update) the holiday park and campsite pages lost about half their
impressions. Most repeated the park's or DOC's own description, which Google treats as thin. Approved by
Cristian on 19 Dec ("give holiday park and campsite pages unique info ... and noindex the ones that have none").

What every place page now shows (lib/place-facts.ts, components/places/place-page.tsx):
- **Price**: DOC's listed fee for the place (adult and child a night, whole-hut, per-stay, donation or club hut,
  Great Walk flagged), the pass that covers it and how to pay, read from DOC's fee text by
  scripts/export-places.mjs (`price`, `source`). Holiday parks: Book now for live prices, plus the price guide.
- **Nearest town** of over 1,000 people (lib/data/towns.json: GeoNames via the all-the-cities package) and the
  **nearest dump station** (lib/data/place-points.json, written by scripts/build-place-directory.ts), straight-line.
  Offshore islands (Great Barrier, Stewart Island, Waiheke…) get neither, since the line crosses the sea.
- **Free or cheaper DOC campsite** you can drive to within 40 km, for a paid place.
- **Pros and cons** read from the facts (facilities, dogs, water, toilets, access, booking, distances).
- BookIt's placeholder rating of 1 is no longer shown as one star (75 parks).

The noindex rule: a full place page stays indexable when it has 3 or more facts of its own (its price, and pros
and cons from its own data; distances do not count). The rest are built, noindex, out of the sitemap.
On 19 Dec 2026 that was 650 of 723 indexable (68 holiday parks, 4 huts and 1 campsite noindex, before the
re-export that adds DOC fees). The list is in place-facts-noindex-2026-12-19.tsv (path, type, facts).

Judge on or after 28 Jan 2027 with complete days, against 8-14 Dec: place page impressions and clicks, and
whether the noindexed pages' searches moved to the region pages. To bring a page back, add facts (facilities from
the park, a price) rather than lowering the bar.
