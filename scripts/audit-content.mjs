import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const contentFiles = (await readdir(resolve(root, "lib/content"))).filter((name) => name.endsWith(".ts")).map((name) => `lib/content/${name}`);
const publicFiles = [...contentFiles, "lib/article-model.ts", "lib/site.ts", "app/page.tsx", "app/guides/page.tsx", "app/tools/page.tsx", "app/support/page.tsx", "app/privacy/page.tsx", "app/terms/page.tsx", "components/footer.tsx", "components/guide-article.tsx"];
const content = (await Promise.all(publicFiles.map((file) => readFile(resolve(root, file), "utf8")))).join("\n");

const entries = [...content.matchAll(/slug:\s*"([^"]+)"(?:,\s*legacyPath:\s*"([^"]+)")?/g)].map((match) => ({ slug: match[1], legacyPath: match[2] }));
const slugs = entries.map((entry) => entry.slug);
assert.ok(slugs.length >= 78, `Expected at least 78 articles, found ${slugs.length}`);
assert.equal(new Set(slugs).size, slugs.length, "Article slugs must be unique");

/**
 * These URLs are published and ranking on campingapp.nz today. Losing one is an SEO regression, not
 * a refactor, so the set is asserted explicitly rather than derived from whatever the content
 * currently happens to declare.
 */
const rankingUrls = [
  "/best-nz-camping-apps.html", "/campfire-rules-nz.html", "/camping-costs-nz.html", "/camping-packing-list-nz.html",
  "/doc-campsites-huts-guide.html", "/dump-stations-nz.html", "/free-camping-nz-legal.html", "/freedom-camping-rules-nz.html",
  "/holiday-parks-nz-booking-guide.html", "/nz-camping-seasons-weather-sandflies.html", "/responsible-camping-nz.html",
  "/self-contained-vehicles-nz.html", "/top-scenic-campsites-nz.html", "/two-week-camper-itinerary-nz.html",
  "/where-to-camp-in-new-zealand.html",
];
const declared = new Set(entries.filter((entry) => entry.legacyPath).map((entry) => entry.legacyPath));
for (const url of rankingUrls) assert.ok(declared.has(url), `Ranking URL ${url} is no longer published by any article`);
assert.equal(declared.size, rankingUrls.length, `Unexpected legacy path declared: ${[...declared].filter((url) => !rankingUrls.includes(url)).join(", ")}`);

assert.doesNotMatch(content, /—/, "Em dashes are prohibited in public English content");
// An escaped \u2014 renders as an em dash just the same, so the literal escape is banned too.
assert.doesNotMatch(content, /\\u2014/, "Escaped em dashes are prohibited");
// Guards against AussieCamps copy leaking into the New Zealand site. A bare country name is fine
// (travellers do come from Australia); Australian-specific phrasing and branding is not.
assert.doesNotMatch(content, /AussieCamps|Australian|Traditional Owners|(?:across|around|throughout|in) Australia\b|Australia's|not available yet|these names are intentionally|the website does not|editorial landscape image|realistic itinerary/i, "Foreign, internal or generic copy found");
assert.doesNotMatch(content, /https:\/\/images\.unsplash\.com/i, "Remote article images are prohibited");
// Copy must address travellers, not the developer building the page.
assert.doesNotMatch(content, /this (section|page|guide|article) (explains|describes|shows|covers|will)|here goes|lorem ipsum|placeholder text|TODO|FIXME|coming soon|sample text/i, "Developer-facing or placeholder copy found");

/**
 * Translation contract.
 *
 * Every guide is published in every built locale, road trips and the legacy .html guides included;
 * ones a locale has not translated are served whole in English, noindex.
 *
 * What this enforces is that a locale file never contains a translation the site cannot use: if an
 * article is in the file, it must be complete and structurally identical to the English it
 * translates, or the site quietly falls back to English and the work looks done when it is not.
 * That is the check that would have caught the guides being rewritten from three sections to seven
 * underneath their translations.
 *
 * It also enforces the locale registry (lib/locales.json): generated files in step, a file for
 * every locale, a complete interface for every live one, no testimonials translated into an edition
 * that does not show them, and money amounts and brand names carried over unchanged.
 */
const { staleFiles } = await import("./sync-locales.mjs");
const stale = staleFiles();
assert.equal(stale.length, 0, `Generated locale files are stale (run npm run locales:sync): ${stale.join(", ")}`);

const { locales } = await import("../lib/locales.ts");
const { fullyTranslatedSlugs, isStaticPageTranslated, isTranslated, translationProgress } = await import("../lib/localized.ts");
const { leaves, staleness } = await import("./translation-stamps.mjs");
const english = leaves(JSON.parse(await readFile(resolve(root, "lib/translations/en.json"), "utf8")));

/**
 * Number parity: every money amount in the English ($, A$, NZ$, AUD, NZD followed by a number) must
 * appear with the same value in the translation, whatever the local number format (25,50 · 1.200 ·
 * 1 200). A zero may be written as "free". Brand parity: each brand name appears as often as in the
 * English. Only units the site actually shows are compared: the interface, and complete pages and
 * guides (an incomplete one renders English).
 */
const MONEY = /(?:NZ\$|A\$|\$|NZD|AUD)\s?(\d[\d,]*(?:\.\d+)?)/g;
const BRANDS = ["KiwiCamping", "AussieCamps", "BookIt", "CamperMate", "Rankers", "WikiCamps", "AllTrails", "NZMCA"];
const amounts = (text) => [...text.matchAll(MONEY)].map((match) => Number(match[1].replace(/,/g, ""))).filter((value) => value !== 0);
function numbersIn(text) {
  const found = new Set();
  for (const [token] of text.matchAll(/\d+(?:[.,\u00a0\u202f\u2009 '’]\d+)*/g)) {
    const groups = token.split(/[.,\u00a0\u202f\u2009 '’]/);
    found.add(Number(groups.join("")));
    if (groups.length > 1) found.add(Number(`${groups.slice(0, -1).join("")}.${groups.at(-1)}`));
    for (const group of groups) found.add(Number(group));
  }
  return found;
}
const occurrences = (text, term) => text.split(term).length - 1;

const summary = [];
const staleSummary = [];
const parityErrors = [];
for (const { code: locale, status, reviews } of locales) {
  const path = resolve(root, `lib/translations/${locale}.json`);
  const translated = JSON.parse(await readFile(path, "utf8").catch(() => assert.fail(`lib/translations/${locale}.json is missing for registry locale ${locale}`)));
  assert.doesNotMatch(JSON.stringify(translated), /—/, `${locale} contains an em dash`);
  if (status === "live") assert.ok(isTranslated(locale), `${locale} is live in lib/locales.json but its interface is not completely translated`);
  if (!reviews) {
    const reviewKeys = Object.entries(translated.ui ?? {}).filter(([key, value]) => /^review/.test(key) && String(value).trim()).map(([key]) => key);
    assert.equal(reviewKeys.length, 0, `${locale} translates testimonials (${reviewKeys.slice(0, 3).join(", ")}…), which are never translated into a new language`);
  }

  const complete = new Set(fullyTranslatedSlugs(locale));
  for (const slug of Object.keys(translated.articles ?? {})) {
    assert.ok(complete.has(slug), `${locale}/${slug} is in the translation file but is incomplete or structurally stale, so the site falls back to English for it. Finish it, or remove it (npm run translations:invalidate empties changed leaves; translate them again).`);
  }

  for (const [key, { value }] of leaves(translated)) {
    const source = english.get(key);
    if (!source || !value.trim()) continue;
    const unit = key.split(/[.[]/);
    if (unit[0] === "articles" && !complete.has(unit[1])) continue;
    if (unit[0] === "pages" && !isStaticPageTranslated(locale, unit[1])) continue;
    const have = numbersIn(value);
    const missing = amounts(source.value).filter((amount) => ![...have].some((number) => Math.abs(number - amount) < 1e-9));
    if (missing.length) parityErrors.push(`${locale} ${key}: amount ${missing.join(", ")} from the English is missing`);
    for (const brand of BRANDS) {
      if (occurrences(source.value, brand) !== occurrences(value, brand)) parityErrors.push(`${locale} ${key}: "${brand}" appears ${occurrences(value, brand)} times, ${occurrences(source.value, brand)} in the English`);
    }
  }

  const progress = translationProgress(locale);
  summary.push(`${locale}${status === "draft" ? " (draft)" : ""} ${progress.ui}/${progress.uiTotal} ui, ${progress.articles}/${progress.articlesTotal} guides, ${progress.pages}/3 pages`);
  const { stale: staleLeaves, unstamped } = staleness(locale);
  if (staleLeaves || unstamped) staleSummary.push(`${locale} ${staleLeaves} stale, ${unstamped} unstamped`);
}
assert.equal(parityErrors.length, 0, `Number or brand parity broken in ${parityErrors.length} translated unit(s):\n  ${parityErrors.slice(0, 40).join("\n  ")}`);

console.log(`Content audit passed: ${slugs.length} unique articles, all ${rankingUrls.length} ranking URLs preserved.`);
console.log(`Translations: ${summary.join(" · ")}`);
console.log(`Stale translations (English changed since stamped; npm run translations:stamp after translating): ${staleSummary.join(" · ") || "none"}`);
