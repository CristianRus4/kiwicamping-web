# campingapp.nz site health, 13 Dec 2026 (read from the cloud)

- **Sitemaps:** the index lists 29 language sitemaps, 9,790 URLs (English 1,061, most languages 317). Same as 6 Dec.
- **English sitemap pages:** all 1,061 return 200, none redirect, none carry noindex.
- **Internal links:** 9,926 distinct internal links on those pages were requested. One place page (/places/manawatu-whanganui/toka-bivvy/) timed out once and answered 200 on a retry. `/cdn-cgi/l/email-protection` answers 404 to crawlers; that is Cloudflare's email obfuscation link, expected, and not a page of ours. No broken links.
- **Page speed (Lighthouse 12, mobile, lab, run from the cloud):** home 90 on the first run (LCP 3.4 s), 99 and 98 on two reruns (2.1 s, 2.5 s; the LCP element is the hero screenshot), fuel calculator 100 (1.5 s), dump stations 100 (1.5 s), sleep in your car guide 99 (1.7 s), Great Walk booked-out guide 99 (2.1 s). CLS 0 everywhere. Google Tag Manager and Cloudflare analytics were blocked by the cloud's network, so real scores may be a point or two lower.
- **Search Console (Mac read):** 8.82k indexed; 1,367 not indexed: discovered, not indexed 928 (2,791 on 7 Dec), page with redirect 269, noindex 119 (validation failed), crawled, not indexed 31 (validation failed), alternative canonical 15, not found 5, server error 0.
- **Bing Webmaster Tools:** not read. It is signed out in the browser on the Mac, and the read does not sign in.
