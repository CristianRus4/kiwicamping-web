# KiwiCamping scorecard (campingapp.nz)

The score is App Store installs that come from the website, not traffic. Search numbers are here because they feed installs.

Sources, all read only: Search Console (sc-domain:campingapp.nz, Web), GA4 property 559523367 (`app_store_click`), App Store Connect through the asc command line (App Downloads Standard, first-time downloads, "Web referrer" source). Every number is a 28-day window unless it says otherwise. Raw data for each row: `docs/growth/data/<date>/`. Weekly notes: `docs/growth/weekly/<date>.md`.

## Starting point: 6 Dec 2026

| Measure | Value | Window |
|---|---|---|
| Indexed pages | 6.8k (Search Console rounds it) | 7 Dec reading |
| Discovered, not indexed | 2,791 | 7 Dec reading |
| Search clicks | 4,903 | 7 Nov to 4 Dec |
| Search impressions | 413k | 7 Nov to 4 Dec |
| CTR / average position | 1.2% / 9.5 | 7 Nov to 4 Dec |
| Installs from the site (Web referrer) | 115 | 8 Nov to 5 Dec |
| Installs from the site, last 7 days | 31 | 29 Nov to 5 Dec |
| Installs per 1,000 search clicks | 23 | 115 / 4,903 |
| App Store clicks on the site (GA4) | 448 by 383 users | 9 Nov to 6 Dec |

For reference, the earlier 2-weekly checks: 2 Dec, 4.23k clicks, 339k impressions, 6.61k indexed, 111 installs from the site (3 to 30 Nov); 18 Nov, 2,358 clicks, 154k impressions, 4.87k indexed, 63 installs (16 Oct to 12 Nov). The 15 Dec target from the Linear plan is 120 installs from the site in 28 days.

## Targets

Set on 6 Dec. New Zealand's camping peak runs from late December to February, so the 30-day targets lean on the season and the 90-day ones assume it holds into February.

| Measure | Start (6 Dec) | 30 days: 5 Jan 2027 | 90 days: 6 Mar 2027 |
|---|---|---|---|
| Indexed pages | 6.8k | 9.5k (was 7.5k) | 10.5k (was 8.5k) |
| Search clicks, 28 days | 4,903 | 7,000 | 9,000 |
| Search impressions, 28 days | 413k | 550k | 700k |
| Installs from the site, 28 days | 115 | 130 (was 160) | 220 |
| Installs per 1,000 search clicks | 23 | 23 | 25 |

Proposed on 13 Dec, for Cristian to decide: indexed pages 9.5k by 5 Jan and 10.5k by 6 Mar (8.82k already beats both); installs from the site 130 by 5 Jan instead of 160 (the last three weeks ran 38, 31, 24, so 160 would be missed by more than a quarter unless the summer peak turns it around).

Approved by Cristian on 15 Dec 2026: indexed pages 9.5k by 5 Jan and 10.5k by 6 Mar; installs from the site 130 by 5 Jan. The other targets stay. In Amply the clicks and impressions goals for 5 Jan are set; indexed pages and installs from the site stay in this file, because Amply's indexed count is its own inspections and its downloads count only rows Apple names campingapp.nz.

Rules for changing a target: propose a new one when a measure beats its target two weeks running, or when the trend says it will miss by more than a quarter. Cristian decides.

## Weekly rows

Clicks and impressions are the latest 28 days Search Console has (it lags about 2 days); installs are the latest 28 days Apple has (it lags 1 to 3 days). AI impressions and clicks come from Search Console's Generative AI features report (AI Overviews and AI Mode together), added from 13 Dec; for reference it showed 83.9k and 1,950 in the one-off check of 11 Dec (13 Nov to 10 Dec).

| Week of | Indexed | Clicks, 28d | Impressions, 28d | CTR | Position | Installs from site, 28d | Installs from site, last 7d | GA4 App Store clicks, 28d | AI impressions, 28d | AI clicks, 28d | Notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 6 Dec 2026 | 6.8k | 4,903 | 413k | 1.2% | 9.5 | 115 | 31 | 448 | not read | not read | Starting point. 8 pages reverted to their 2026 titles; 2 quick-win titles. |
| 13 Dec 2026 | 8.82k | 5,787 | 508k | 1.1% | 10.1 | 122 | 24 | 476 | 87.5k | 2,022 | Indexed beat both its targets. Installs per 1,000 clicks 21. Web installs fell for a second week (38, 31, 24) while App Store search installs rose. Wānaka and Taupō freedom camping titles and descriptions shortened in all 29 languages. Nothing reverted. |
| 15 Dec 2026 | 70 inspected by Amply (not comparable) | 5,920 | 517.5k | 1.1% | 10.2 | 114 | 22 | 469 | 89.7k | 2,128 | First run from Amply's numbers: Search Console 17 Nov to 14 Dec, App Store 16 Nov to 13 Dec, GA4 18 Nov to 15 Dec. Clicks -7% and impressions -4% week on week. Installs from the site fell for a fourth week (38, 31, 24, 22); last week's 122 was read with asc for a window one day earlier. Installs per 1,000 clicks 19. AI answers 2.8x the 28 days before, CTR 2.4% flat. Nothing reverted. |
| 21 Dec 2026 | 95 of 95 inspected by Amply (not comparable) | 5,944 | 526.4k | 1.1% | 10.3 | 105 | 12 | 464 | 90.0k | 2,061 | Search Console 21 Nov to 18 Dec, App Store 21 Nov to 18 Dec, GA4 21 Nov to 18 Dec. Clicks -19% and impressions -21% week on week (1,316 and 118,986 in the week to 18 Dec), at the end of the December core update. Installs from the site by week to 18 Dec: 34, 31, 28, 12; App Store search installs fell too that week (294 to 180). Installs per 1,000 clicks 18 (19). Organic Search engaged sessions 3,497 in 28 days, 873 in the week (-8%); App Store clicks from search 101 in the week (94). AI answers 2x the 28 days before, CTR 2.3% flat. Nothing reverted (core update pause). |
| 28 Dec 2026 | 148 of 148 inspected by Amply (not comparable) | 5,612 | 513.5k | 1.1% | 10.7 | 86 | 18 | 417 | 91.2k | 1,969 | Search Console 28 Nov to 25 Dec, App Store 29 Nov to 26 Dec, GA4 28 Nov to 25 Dec, AI 30 Nov to 27 Dec. Clicks -17% and impressions -16% week on week (1,092 and 100,147 in the week to 25 Dec). The fall came in one step on 15 Dec, in the December core update; daily clicks have held at 120 to 195 since and reached 232 on 26 Dec. Place pages lost most (English: 158 clicks in the week to 13 Dec, 46 in the week to 25 Dec). Installs by week to 26 Dec: 31, 24, 13, 18; App Store search installs 324 in the last week. Installs per 1,000 clicks 15 (18). Organic Search engaged sessions 3,383 in 28 days, 653 in the week (-25%); App Store clicks 71 in the week (-35%). Held losses judged, nothing reverted. Four shorter titles approved on 15 Dec. |
