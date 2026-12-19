# Measurement: KiwiCamping (campingapp.nz)

## Google Analytics 4
- **Account:** CristianRus4 (a44324492).
- **Property:** "KiwiCamping website (campingapp.nz)", property ID **559523367**. Web stream ID 16156406232, measurement ID **G-4SC3HZDXGS**.
- **Settings:**
  - Google signals off; ad personalisation off. Set in code with `allow_google_signals:false` and `allow_ad_personalization_signals:false`.
  - Event and user data retention: 14 months.
  - Linked to Search Console (sc-domain:campingapp.nz) on 2026-10-19.
  - Enhanced measurement on: page views, scrolls, outbound clicks and more.
- **Code:** `lib/analytics.ts` renders an inline `data-static-keep` script, which the exporter keeps.
  - Consent Mode v2 defaults: `analytics_storage` is denied for EEA, UK and CH plus the EU outermost regions, Crown dependencies, Gibraltar and the European microstates. It is granted elsewhere. Ad storage and ad signals are denied everywhere.
  - If the visitor's time zone is in Europe and no choice is stored, the consent bar shows and analytics stays denied until they accept.
  - Cookies expire after 13 months (`cookie_expires` = 34,128,000 seconds).
- **Events:**
  - `page_view` carries `content_group`, `page_kind`, `site_locale`, `guide_slug` and `guide_category`.
  - `app_store_click` fires on every App Store link. Parameters: `placement` (from `data-cta`), `campaign_token` (`ct`), `link_url`, plus the page context. **This is the download-intent event: mark it as a key event in GA4 once it first appears (Admin, Events).**
  - `tool_used` fires from the calculators via `window.acTrack`.
- **GA4 admin (done 2026-10-21, Linear CNTXT-869):**
  - Event-scoped custom dimensions: `placement` (CTA placement), `site_locale` (Site locale), `page_kind` (Page kind), `guide_slug` (Guide slug), `guide_category` (Guide category), `campaign_token` (App Store campaign token), `tool` (Calculator). Values fill in 24 to 48 hours after creation; before that they read "(not set)".
  - Google signals off; event and user data retention 14 months.
  - Exploration "Download clicks by page and placement": rows Page path and screen class plus CTA placement, columns Site locale, value Event count, filter event name exactly `app_store_click`.
  - `app_store_click` is marked as a key event.
- **Social links:** `social_open` (parameters `platform` ig, tt or fb, `action` overlay) fires when the open-in-browser overlay shows. Redirects to the App Store leave before GA4 loads, so App Store Connect Campaigns (`w_ig_en`, `w_tt_en`, `w_fb_en`) is the source of truth for social downloads. See docs/growth/social-links.md.

## Bot traffic, and how to judge traffic (19 Dec 2026)
- **What it was:** until 19 Dec about 45% of GA4 sessions were automated browsers, reported as Direct with 2 to 8% engaged and 0 to 5 seconds on the page. In 8 to 18 Dec, mainland China was 60% of Direct users (Windows 11, Chrome, 1920 × 1080, Chinese, under 1% engaged, no App Store clicks; China sends no real search traffic). The rest: US data-centre cities (Santa Clara, San Jose, Ashburn, Council Bluffs, The Dalles, Columbus), headless Chrome window sizes (800 × 600, 1600 × 1200) and the phones Chrome's device emulation pretends to be (Android 6.0, iOS 13.2.3). Direct swings with them: it fell 56 to 66% on 15 Dec and made total sessions look like a 35% crash when real visitors from Google fell 10 to 19%.
- **The filter (site side, from the 19 Dec deploy):** the analytics script in `lib/analytics.ts` loads no tag and sends nothing when the browser says it is automated (`navigator.webdriver`), reports a screen no real display has (square from 1000 px, 1280 × 1200, 1280 × 1600, 800 × 600, 1600 × 1200), sends a HeadlessChrome, Android 6.0 or iOS 13.2.3 user agent, or is in a mainland China time zone (Asia/Shanghai, Chongqing, Harbin, Urumqi, Kashgar). Hong Kong, Taipei and Chinese speakers elsewhere still count. GA4 cannot exclude by country or user agent itself (its data filters only match internal and developer traffic), which is why this lives in the page.
- **History is not rewritten:** sessions before 19 Dec still include the bots. Compare across 19 Dec only with the measures below.
- **How to judge traffic (weekly reviews, Amply, any report):** real visitors are **Organic Search engaged sessions** (Reports, Acquisition, Traffic acquisition, Session default channel group = Organic Search, column Engaged sessions) and **`app_store_click`** (the key event). Never judge by total sessions, total users or Direct. Data-centre bots from the US can still slip through; they are unengaged, so they do not move these two measures.
- **Check after a week:** in property 559523367, Direct users from China for 20 to 26 Dec should be near zero (they were about 60 a day). If they are not, the bots run on another time zone: look at Direct by screen resolution, OS with version and browser, and add the new signature to the script and its test.

## App Store campaign links
- **Provider token:** pt=127436485 (Cntxt Limited). App ID: 6746952595.
- **Link format:** `https://apps.apple.com/app/id6746952595?pt=127436485&ct=w_<placement>_<locale>&mt=8`, built by `appStoreUrl()` in `lib/app-store.ts`.
- **Token limit:** App Store Connect allows campaign tokens up to 30 characters.
- **Placements:** hdr, hero, card, stick, foot, inl, tool, hub, sb (smart banner), qr, dl (/download page), llms, listicle (comparison guides), ig, tt and fb (social bio links, always `_en`), and ans (the download line right after the opening answer on the DOC bookings, fire ban, dump stations, freedom camping, where to camp, DOC huts, road rules and East Cape guides and the fuel and drive-time calculators, from 3 Nov 2026; `w_ans_<locale>`, longest `w_ans_zh-hans`), and intro (the linked app sentence at the end of the first paragraph of the top 21 guides by search clicks, best-nz-camping-apps included, `lib/intro-cta.ts`, from 12 Nov 2026; longest `w_intro_zh-hans`), and top (the App Store box right under the intro of the town freedom camping guides, sleep in your car, park on the street and dump stations, which there replaces the box in the first section, `components/guide-cta.tsx` `opensWithStore`, from 15 Dec 2026; longest `w_top_zh-hans`). Locale is `en` or the locale segment.
- **Where to read it:**
  - App Store Connect: Apps, then KiwiCamping, Analytics, Acquisition, Campaigns. Downloads per `ct`, with a 24 to 48 hour lag. Campaigns with fewer than 5 users are hidden.
  - Acquisition, then Sources, shows Web Referrer per domain.
  - Or use `asc analytics` reports.

## Search Console
- **Property:** sc-domain:campingapp.nz.
- **Sitemap:** https://campingapp.nz/sitemap.xml was submitted or resubmitted on 2026-10-19. Before that, the sitemap was either never submitted (aussiecamps) or last read on 20 Nov 2025 (campingapp).
- **Baselines:** `docs/growth/gsc/2026-10-19/`.
- **2026-10-21 (all 15 locales live):** sitemap index resubmitted; locale sitemaps Success (ja 89, ko 89, zh-hans 89, zh-hant 89, cs 66, pl 51, da 89, sv 89, nb 89). Validate fix started for "Excluded by 'noindex' tag" (266) and "Crawled - currently not indexed" (2); pages report: 391 indexed, 456 not indexed. Indexing requested for the 10 day-1 URLs (new language homes, best-nz-camping-apps, doc-campsites-huts-guide, self-contained-vehicles-nz, overseas-driver-licence). /de/guides/east-cape-road-trip/ inspected: on Google. Bing: sitemap resubmitted (379 URLs processing), 10 URLs submitted.

## Naver Search Advisor (Korean search)
- Ownership verified for https://campingapp.nz on 2026-10-21 with the HTML meta tag (`naver-site-verification` in the root layout's `metadata.other`; keep it).
- Sitemaps submitted 2026-10-21: /sitemap.xml and /sitemaps/ko.xml. Page collection requested for https://campingapp.nz/ko/.

## IndexNow (Bing, Yandex, Seznam, Naver)
IndexNow tells Bing, Yandex, Seznam (Czech) and Naver (Korean) the moment a URL changes, so they crawl it that day. Google does not use it.
- **Key file:** `public/907711e112cf45f859451bc3085a2368.txt`, served at https://campingapp.nz/907711e112cf45f859451bc3085a2368.txt. It holds only the key. Do not rename or delete it: engines check it on every submission.
- **Script:** `scripts/indexnow.mjs`, run through `npm run indexnow --`. It reads the host from `CNAME` and the key from that file.
  - `npm run indexnow -- --due YYYY-MM-DD` submits every guide whose `publishAt` is that day, in English and in every locale where it is indexable.
  - `npm run indexnow -- /guides/x/ /de/guides/x/` submits the URLs or paths you give it (this host only).
  - Add `--dry-run` to print the request instead of sending it.
- **When:** after the deploy is live, never before. The orchestrator runs `--due <today>` after each daily publish, and a URL list after any other change worth recrawling. The script stops if the key file is not live yet.
- **Answers:** 200 or 202 mean accepted. 403 means the key file does not match; 422 means a URL is not on this host. Bing Webmaster Tools shows IndexNow submissions under URL Submission.

## Weekly loop
Each week:
1. Pull GSC pages and queries, GA4 `app_store_click` by placement, locale and page, and App Store Connect campaigns and web referrer.
2. Save them to `docs/growth/data/<date>/`.
3. Rank pages into double down, fix or prune. See `docs/growth/PLAN.md`, "After today: measurement loop".
4. Refresh the tracked keywords: rewrite the reading columns of `docs/growth/keywords.csv` (position, impressions, clicks, evidence, day) from Search Console's last 28 days, and add any search with 30 or more impressions as a `watch` row. Then run `python3 scripts/seo/amply_export.py` and commit `docs/growth/amply/`: Amply reads `keywords.json` and `calendar.json` from there (its keyword map and content calendar settings) every day and keeps each week's readings as history. Added 15 Dec 2026.
