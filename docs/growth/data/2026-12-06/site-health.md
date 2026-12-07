# campingapp.nz site health, 6 Dec 2026 (read from the cloud)

- **Sitemaps:** index lists 29 language sitemaps, 9,790 URLs (English 1,061, most languages 317). Same as 18 Nov.
- **English sitemap pages:** all 1,061 return 200, none redirect, none carry noindex.
- **Internal links:** 8,867 linked URLs found on those pages were requested. 5 translated guides answered 503 once and 200 on a second request (a passing hiccup at the host, not broken pages). `/cdn-cgi/l/email-protection` answers 404 to crawlers; that is Cloudflare's email obfuscation link, expected, and not a page of ours.
- **Page speed (Lighthouse 12, mobile, lab, run from the cloud):** home 96 (LCP 2.6 s), fuel calculator 100 (1.3 s), dump stations 100 (1.9 s), sleep in your car guide 100 (1.6 s), places directory 100 (1.5 s). CLS 0 everywhere. The PageSpeed Insights API was over its daily free quota, so there is no field (CrUX) reading this week.
- **Search Console errors:** 0 server errors, 1 not found (404), from the Mac read.
- **Bing Webmaster Tools:** not read. It is signed out in the browser on the Mac.
