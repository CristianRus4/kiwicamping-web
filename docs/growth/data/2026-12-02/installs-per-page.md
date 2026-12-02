# KiwiCamping: installs per page, 2026-12-02 (job 7, first table and baseline)

Windows: Search Console 3 to 30 Nov; GA4 4 Nov to 1 Dec; App Store 3 to 30 Nov. All 28 days.

**Installs from the website, 3 to 30 Nov:** 111 first-time downloads with the website as referrer (App Store Connect, App Downloads Standard report, read with the asc command line). A further 86 came through an app referrer; on 9 to 15 Nov Apple named one of those rows: Chrome on iPhone with the `w_hdr_en` link, so some of them are site visitors using Chrome. They are not counted here.

**How installs are split by page.** Apple does not report downloads per page. Our links carry a token per link position and language (`ct=w_<placement>_<locale>`), not per page, and Apple hides any token below 5 downloads. So the installs column is an estimate: the site's web downloads split by each page's share of GA4 `app_store_click` events. GA4 misses most European visitors (consent), so translated pages are undercounted.

## By page type

| Page type | Search clicks | Views (GA4) | App Store clicks (GA4) | Clicks per 100 views | Installs, estimated |
|---|---|---|---|---|---|
| Home, English | 241 | 572 | 146 | 25.5 | 38.2 |
| Guides, English | 1413 | 2838 | 105 | 3.7 | 27.5 |
| Place pages | 298 | 1035 | 63 | 6.1 | 16.5 |
| Guides, other languages | 1573 | 5966 | 55 | 0.9 | 14.4 |
| Home, other languages | 78 | 129 | 21 | 16.3 | 5.5 |
| Hubs and other, English | 245 | 946 | 18 | 1.9 | 4.7 |
| Tools, English | 127 | 206 | 6 | 2.9 | 1.6 |
| Places directory and listings | 13 | 209 | 4 | 1.9 | 1.0 |
| Hubs and other, other languages | 14 | 392 | 2 | 0.5 | 0.5 |
| Tools, other languages | 43 | 124 | 1 | 0.8 | 0.3 |
| Shared trips and collections | 0 | 11 | 0 | 0.0 | 0.0 |
| Shared pins | 0 | 2 | 0 | 0.0 | 0.0 |

Search clicks by type come from the top 1,000 pages in Search Console (4045 of 4.23k clicks).

## Top pages (all languages of a page added together)

The top 20 pages by search clicks and the top 15 by App Store clicks.

| Page (all languages) | Search clicks | Views (GA4) | App Store clicks (GA4) | Installs, estimated |
|---|---|---|---|---|
| campingapp.nz/ | 319 | 701 | 167 | 43.7 |
| campingapp.nz/dump-stations-nz.html | 133 | 179 | 21 | 5.5 |
| campingapp.nz/guides/free-camping-apps-new-zealand/ | under 22 | 56 | 8 | 2.1 |
| campingapp.nz/guides/freedom-camping-raglan/ | 30 | 63 | 7 | 1.8 |
| campingapp.nz/guides/can-i-sleep-in-my-car-in-new-zealand/ | 73 | 123 | 6 | 1.6 |
| campingapp.nz/freedom-camping-rules-nz.html | under 22 | 25 | 5 | 1.3 |
| campingapp.nz/tools/fuel-cost-calculator/ | 89 | 132 | 4 | 1.0 |
| campingapp.nz/guides/holiday-parks-new-zealand-guide/ | under 22 | 30 | 4 | 1.0 |
| campingapp.nz/guides/fuel-price-apps-new-zealand/ | 44 | 89 | 3 | 0.8 |
| campingapp.nz/guides/freedom-camping-new-zealand-guide/ | 31 | 52 | 3 | 0.8 |
| campingapp.nz/guides/self-contained-campervan-green-warrant/ | 25 | 41 | 3 | 0.8 |
| campingapp.nz/places/ | under 22 | 81 | 3 | 0.8 |
| campingapp.nz/guides/ | under 22 | 119 | 3 | 0.8 |
| campingapp.nz/guides/freedom-camping-north-island/ | under 22 | 43 | 3 | 0.8 |
| campingapp.nz/guides/doc-campsite-rules/ | under 22 | 26 | 3 | 0.8 |
| campingapp.nz/best-nz-camping-apps.html | 52 | 106 | 2 | 0.5 |
| campingapp.nz/tools/drive-time-calculator/ | 51 | 85 | 2 | 0.5 |
| campingapp.nz/guides/best-travel-apps-new-zealand/ | 47 | 63 | 2 | 0.5 |
| campingapp.nz/guides/best-time-camping-new-zealand/ | 42 | 60 | 2 | 0.5 |
| campingapp.nz/guides/smoking-vaping-rules-new-zealand/ | 86 | 106 | 1 | 0.3 |
| campingapp.nz/guides/new-zealand-road-signs-visitors/ | 79 | 107 | 1 | 0.3 |
| campingapp.nz/nz-camping-seasons-weather-sandflies.html | 61 | 54 | 1 | 0.3 |
| campingapp.nz/guides/freedom-camping-picton/ | 43 | 69 | 1 | 0.3 |
| campingapp.nz/guides/new-zealand-biosecurity-camping-gear/ | 146 | 146 | 0 | 0.0 |
| campingapp.nz/guides/cigarette-prices-new-zealand/ | 141 | 159 | 0 | 0.0 |
| campingapp.nz/guides/sandflies-new-zealand-camping/ | 70 | 90 | 0 | 0.0 |
| campingapp.nz/guides/new-zealand-grocery-prices-2026/ | 64 | 77 | 0 | 0.0 |
| campingapp.nz/guides/alcohol-fatigue-driving-new-zealand/ | 59 | 75 | 0 | 0.0 |
| campingapp.nz/guides/overseas-driver-licence-new-zealand/ | 50 | 54 | 0 | 0.0 |
| campingapp.nz/guides/eating-out-new-zealand-prices-2026/ | 43 | 69 | 0 | 0.0 |

Search clicks marked "under N" are pages outside the top 40 by search clicks.
