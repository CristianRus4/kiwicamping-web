# Hand-picked internal links (KiwiCamping)

Links from guides that already mention a subject to the guide that covers it, for guides Google already
ranks about 4 to 20. The site owner asked for the first round on 28 December 2026.

## How it works

- `lib/picked-links.json` lists the links, per guide that carries them. `at` is a piece of that guide's
  English prose with the linked words in square brackets, `to` is the guide they link to. The prose itself
  is never changed.
- Translations carry the same link around their own words, as `<a data-guide="slug">` (docs/TRANSLATIONS.md).
- In a language where the target guide is hidden from Google (`lib/hidden-translations.json`), the link
  shows as plain text. It turns into a link by itself when that translation is brought back.
- `npm run content:check` fails when a listed sentence no longer exists, so a rewrite can't lose a link
  unnoticed.
- The Related guides cards ignore these links, so a round doesn't reshuffle the cards.

## Rules for a round

1. Targets: live guides with an average position of about 4 to 20 over the last 28 days (Search Console),
   with real impressions. Prefer those that no other guide's text links to.
2. At most five links per guide, one per paragraph, never in a heading or the first paragraph, never twice
   to the same guide.
3. Link words that are already there. Start with "see the ... guide" mentions that have no link. Let the
   wording vary; don't repeat the target's top search every time.
4. Leave out guides whose rewrite is being measured, merged guides and guides that are not open yet
   (those are in links-february-2027.md).
5. All languages in the same change.

## Undo

One link: delete its line from `lib/picked-links.json`, run `npm run translations:source`, and remove the
tag from that paragraph in each `lib/translations/<code>.json` (then stamp). The whole round: revert its commit.

## Round 1, 28 December 2026

114 links to 70 guides, from 81 guides, in English and 28 languages. 56 of the 70 had no link in any
other guide's text before. Numbers are Search Console, English page, 29 November to 26 December 2026.

Left out until the reading on 8 February 2027, as targets and as pages to edit: west-coast-south-island-road-trip, south-island-two-week-road-trip, bay-of-islands-camping-week, arthurs-pass-camping-route, christchurch-tekapo-aoraki-road-trip.

Read the result from about 8 February 2027: average position and clicks of the targets below against these
numbers. Google's December core update ended on 18 December, inside this window, so judge the
targets against the site's other guides over the same weeks, not on their own.

| Guide linked to | Position | Impressions | Clicks | Text links before | New links from |
|---|---|---|---|---|---|
| can-i-sleep-in-my-car-in-new-zealand | 4.9 | 3261 | 57 | 0 | campervan-vs-car-and-tent-new-zealand: "sleeping-in-your-car guide" |
| public-transport-costs-new-zealand-2026 | 10.2 | 2954 | 10 | 2 | money-saving-travel-apps-new-zealand: "Auckland Transport caps fares" |
| new-zealand-biosecurity-camping-gear | 6.8 | 2319 | 44 | 1 | new-zealand-camping-packing-list: "declared when you arrive in New Zealand" |
| can-i-drive-on-the-beach-in-new-zealand | 7.5 | 2223 | 19 | 0 | surf-highway-45-camping-guide: "guide to driving on the beach in New Zealand"<br>northland-cape-reinga-camping-route: "Ninety Mile Beach" |
| doc-campsite-pass-new-zealand | 9.3 | 2213 | 15 | 0 | waterfalls-lakes-campgrounds-new-zealand: "DOC's campsite pass"<br>campervan-vs-car-and-tent-new-zealand: "Campsite Pass"<br>christmas-summer-camping-new-zealand-2026-27: "Campsite Pass" |
| freedom-camping-picton | 8.3 | 1821 | 83 | 0 | picton-kaikoura-christchurch-route: "Picton for the first night"<br>new-zealand-three-week-campervan-route: "Picton" |
| freedom-camping-new-plymouth-2026 | 10.8 | 1726 | 15 | 1 | freedom-camping-north-island: "New Plymouth"<br>taranaki-forgotten-world-highway: "New Plymouth"<br>camping-without-self-contained-vehicle-new-zealand: "New Plymouth" |
| christchurch-to-nelson-drive-guide | 10.2 | 1662 | 13 | 1 | picton-kaikoura-christchurch-route: "inland route via the Lewis Pass" |
| freedom-camping-wanaka | 10.3 | 1597 | 17 | 2 | new-years-eve-summer-event-camping-new-zealand: "Wānaka" |
| freedom-camping-taupo | 11.3 | 1578 | 11 | 0 | freedom-camping-north-island: "Taupō guide" |
| freedom-camping-raglan | 10 | 1523 | 50 | 0 | freedom-camping-north-island: "Raglan" |
| doc-hut-great-walk-booked-out | 10.6 | 1428 | 9 | 0 | doc-campsites-sell-out-summer-new-zealand: "booked-out guide"<br>great-walks-2027-28-bookings-new-zealand: "booked-out guide"<br>easy-doc-huts-families-first-timers: "guide to booked-out huts and Great Walks" |
| freedom-camping-tauranga-2026 | 10.6 | 1407 | 6 | 0 | new-years-eve-summer-event-camping-new-zealand: "Mount Maunganui" |
| christchurch-to-hanmer-springs-drive-guide | 8.4 | 1375 | 9 | 0 | picton-kaikoura-christchurch-route: "Hanmer Springs"<br>christchurch-to-nelson-drive-guide: "Hanmer Springs" |
| holiday-park-prices-new-zealand-2026 | 11.5 | 1322 | 8 | 0 | camping-in-wellington: "what a Wellington holiday park costs" |
| christchurch-to-wanaka-drive-guide | 11.5 | 1208 | 10 | 1 | christchurch-to-te-anau-drive-guide: "Lindis Pass" |
| freedom-camping-waihi-beach | 13.6 | 1180 | 6 | 0 | pacific-coast-highway-auckland-to-napier-camping: "Waihi" |
| freedom-camping-far-north-2026 | 10 | 1145 | 24 | 0 | northland-cape-reinga-camping-route: "Kerikeri" |
| freedom-camping-dunedin-2026 | 10.6 | 1079 | 24 | 1 | southern-scenic-route-camping: "Dunedin" |
| banks-peninsula-campsites | 11.1 | 1039 | 21 | 0 | eco-stays-near-new-zealand-cities: "Banks Peninsula and Akaroa"<br>christchurch-campervan-starting-point: "Akaroa on Banks Peninsula" |
| kepler-track-camping-2026-27 | 14.1 | 1039 | 5 | 0 | christchurch-to-te-anau-drive-guide: "Kepler guide"<br>camping-bases-best-day-walks-new-zealand: "Kepler Track guide"<br>fiordland-camping-road-trip: "Kepler Track" |
| freedom-camping-te-anau | 9.6 | 998 | 17 | 0 | southern-scenic-route-camping: "Te Anau"<br>new-zealand-three-week-campervan-route: "Te Anau" |
| freedom-camping-kaikoura | 9.2 | 971 | 17 | 2 | new-zealand-three-week-campervan-route: "Kaikōura" |
| school-public-holidays-new-zealand-2027 | 11.1 | 962 | 0 | 0 | family-holiday-parks-new-zealand: "school and public holidays guide"<br>matariki-camping-new-zealand-2027: "school and public holidays guide"<br>glamping-new-zealand: "school and public holidays guide" |
| fuel-price-apps-new-zealand | 12.1 | 950 | 4 | 0 | money-saving-travel-apps-new-zealand: "guide to fuel price apps" |
| can-i-drink-the-water-at-nz-campsites | 5.2 | 933 | 6 | 0 | food-fuel-resupply-new-zealand-road-trip: "taps marked potable"<br>can-i-camp-on-a-farm-or-private-land-in-nz: "untreated water should be boiled" |
| freedom-camping-whangarei-2026 | 11.4 | 921 | 9 | 0 | northland-cape-reinga-camping-route: "Whangārei" |
| freedom-camping-twizel | 9.4 | 916 | 13 | 2 | 10-day-campervan-itinerary-new-zealand: "Twizel"<br>freedom-camping-south-island: "Twizel" |
| christchurch-to-kaikoura-drive-guide | 13.1 | 876 | 8 | 0 | christchurch-to-marlborough-drive-guide: "Kaikōura roughly 180 kilometres from Christchurch" |
| freedom-camping-motueka | 9.4 | 872 | 16 | 0 | nelson-abel-tasman-golden-bay: "Motueka"<br>top-of-the-south-itinerary-nelson-golden-bay-marlborough: "Motueka" |
| camping-in-taupo | 19 | 863 | 7 | 0 | family-holiday-parks-new-zealand: "Taupō"<br>rotorua-3-days-campervan: "Taupō guide"<br>camping-base-tongariro-alpine-crossing: "camping in Taupō guide" |
| abel-tasman-coast-track-campsites-2026-27 | 19.6 | 807 | 3 | 0 | nelson-abel-tasman-golden-bay: "coast track's 4 huts and 18 campsites" |
| tongariro-northern-circuit-camping-2026-27 | 9.7 | 786 | 5 | 0 | camping-in-taupo: "Tongariro Northern Circuit"<br>camping-base-tongariro-alpine-crossing: "Tongariro Northern Circuit guide" |
| christmas-summer-camping-new-zealand-2026-27 | 6 | 779 | 13 | 9 | new-years-eve-summer-event-camping-new-zealand: "Christmas and summer guide"<br>abel-tasman-coast-track-campsites-2026-27: "Christmas and summer guide" |
| freedom-camping-mackenzie-2026 | 8.4 | 779 | 17 | 3 | christchurch-to-te-anau-drive-guide: "Lake Tekapo" |
| milford-track-2026-27-huts-booking-fees | 11.7 | 754 | 5 | 0 | great-walks-2027-28-bookings-new-zealand: "Milford Track"<br>queenstown-to-milford-sound-drive-guide: "Milford Track" |
| dogs-camping-new-zealand | 13.5 | 729 | 7 | 0 | doc-campsite-rules: "no dogs on conservation land"<br>responsible-camping-new-zealand: "Dog restrictions" |
| can-i-fly-a-drone-at-a-doc-campsite-nz | 7.5 | 727 | 8 | 0 | rakiura-track-camping-2026-27: "unpermitted drones"<br>scenic-campsites-new-zealand: "fly a drone where it is prohibited" |
| can-i-camp-anywhere-on-doc-land | 9 | 726 | 22 | 0 | freedom-camping-tent-new-zealand: "whether you can camp anywhere on DOC land"<br>freedom-camping-far-north-2026: "DOC's conservation land"<br>freedom-camping-wanaka: "DOC land" |
| franz-josef-fox-glacier-camping | 19.6 | 722 | 3 | 0 | waterfalls-lakes-campgrounds-new-zealand: "Franz Josef and Fox Glacier camping guide"<br>queenstown-to-franz-josef-drive-guide: "Fox Glacier and Franz Josef" |
| nz-great-walks-2026-27-huts-campsites-booking-fees | 8.3 | 701 | 2 | 0 | great-walks-2027-28-bookings-new-zealand: "Great Walks 2026/27 guide"<br>rakiura-track-camping-2026-27: "Great Walks guide" |
| can-i-drive-a-campervan-on-a-car-licence-nz | 12.8 | 691 | 0 | 1 | christchurch-campervan-starting-point: "guide to driving a campervan on a car licence" |
| freedom-camping-paihia | 11.9 | 652 | 21 | 1 | auckland-to-bay-of-islands-drive-guide: "Paihia" |
| glamping-new-zealand | 15.3 | 652 | 6 | 0 | eco-stays-near-new-zealand-cities: "glamping guide" |
| freedom-camping-akaroa | 12.1 | 648 | 10 | 1 | freedom-camping-south-island: "Akaroa" |
| auckland-to-taupo-drive-guide | 9.3 | 639 | 8 | 0 | auckland-to-napier-drive-guide: "Auckland to Taupō guide"<br>one-week-campervan-itinerary-new-zealand: "Auckland to Taupō guide"<br>auckland-to-wellington-drive-guide: "3.5 hours from Auckland to Taupō" |
| freedom-camping-timaru | 8.6 | 624 | 10 | 0 | christchurch-to-invercargill-drive-guide: "Timaru" |
| freedom-camping-haast | 8.4 | 575 | 16 | 0 | wanaka-haast-pass-route: "Haast" |
| freedom-camping-waitaki-2026 | 8.1 | 567 | 5 | 0 | dunedin-3-days-campervan: "Oamaru" |
| best-weather-apps-new-zealand | 11.4 | 544 | 4 | 0 | best-south-island-road-trip-apps-new-zealand: "guide to weather apps" |
| freedom-camping-whanganui | 9.4 | 533 | 3 | 0 | auckland-to-new-plymouth-drive-guide: "Whanganui" |
| best-campsite-booking-apps-new-zealand | 11.3 | 485 | 10 | 0 | campable-alternatives: "booking guide"<br>hipcamp-alternatives: "booking guide" |
| road-user-charges-campervan-new-zealand | 10.3 | 478 | 2 | 0 | campervan-relocations-new-zealand: "road user charges guide"<br>buying-a-campervan-new-zealand-working-holiday: "road user charges"<br>two-week-new-zealand-trip-cost: "road user charges" |
| campervan-hire-cost-new-zealand-2026 | 12.4 | 460 | 4 | 0 | christchurch-campervan-starting-point: "campervan hire cost guide" |
| towing-caravan-new-zealand | 10.4 | 437 | 2 | 0 | holiday-parks-new-zealand-guide: "vehicle towing a trailer"<br>can-i-drive-a-campervan-on-a-car-licence-nz: "When you tow" |
| freedom-camping-whangamata | 9.4 | 430 | 8 | 0 | coromandel-rotorua-road-trip: "Whangamatā" |
| camping-base-tongariro-alpine-crossing | 14.3 | 416 | 8 | 0 | tongariro-northern-circuit-camping-2026-27: "Tongariro Alpine Crossing"<br>volcanic-loop-road-trip-new-zealand: "Tongariro Alpine Crossing" |
| camping-in-tekapo | 13.2 | 378 | 0 | 0 | camping-bases-best-day-walks-new-zealand: "Tekapo"<br>sunrise-spots-new-zealand-campervan: "camping in Tekapo guide" |
| routeburn-track-camping-2026-27 | 14.9 | 378 | 2 | 0 | queenstown-walks-camping-base: "Routeburn Flats walk"<br>queenstown-glenorchy-camping: "Routeburn" |
| lake-waikaremoana-great-walk-camping-2026-27 | 16.9 | 361 | 1 | 0 | waterfalls-lakes-campgrounds-new-zealand: "Lake Waikaremoana guide" |
| east-cape-road-trip | 15.7 | 358 | 12 | 0 | freedom-camping-gisborne: "East Cape road trip guide"<br>wellington-to-napier-drive-guide: "East Cape guide" |
| camping-base-hooker-valley-aoraki-mount-cook | 9 | 349 | 17 | 0 | christchurch-to-aoraki-mount-cook-drive-guide: "camping base guide" |
| freedom-camping-westport | 10.5 | 342 | 10 | 0 | punakaiki-oparara-basin-camping: "Westport" |
| southern-scenic-route-camping | 13.6 | 245 | 0 | 0 | christchurch-to-invercargill-drive-guide: "guide to the Southern Scenic Route camping"<br>sunrise-spots-new-zealand-campervan: "Southern Scenic Route guide"<br>christchurch-to-dunedin-drive-guide: "Southern Scenic Route guide" |
| picton-kaikoura-christchurch-route | 11.4 | 231 | 0 | 0 | christchurch-to-kaikoura-drive-guide: "Picton to Christchurch guide"<br>freedom-camping-marlborough-2026: "Picton to Christchurch route guide"<br>camping-in-kaikoura: "route guide from Picton to Christchurch" |
| coromandel-rotorua-road-trip | 8.6 | 211 | 4 | 0 | one-week-campervan-itinerary-new-zealand: "Coromandel to Rotorua guide" |
| heaphy-track-camping-2026-27 | 11.5 | 189 | 3 | 0 | heaphy-track-by-bike: "Heaphy Track camping guide" |
| whanganui-journey-camping-2026-27 | 9.7 | 168 | 2 | 0 | freedom-camping-whanganui: "guide to camping on the Whanganui Journey" |
| dunedin-3-days-campervan | 16 | 144 | 1 | 0 | christchurch-to-invercargill-drive-guide: "Dunedin in three days guide" |
| wanaka-haast-pass-route | 10 | 131 | 1 | 0 | 10-day-campervan-itinerary-new-zealand: "Wānaka to Haast Pass guide"<br>scenic-lookouts-new-zealand-drive-up: "Wānaka to Haast Pass guide" |
