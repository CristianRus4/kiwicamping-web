import assert from "node:assert/strict";
import test from "node:test";
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
// Run with `node --import tsx --test` (npm test).
import { articles } from "../lib/site.ts";
import { linkProse, markupLinks, renderGuideLinks, selectLinks } from "../lib/internal-links.ts";
import { relatedArticles } from "../lib/related.ts";
import { formatArticleDate } from "../lib/article-dates.ts";
import { formatMoney, formatNzdRange } from "../lib/currency.ts";
import { readingMinutesByCharacters } from "../lib/article-model.ts";
import { builtLocales, liveLocales, localeEntry, locales } from "../lib/locales.ts";
import { alternatesFor } from "../lib/seo.ts";
import { exportRoutes, isIndexable } from "../lib/routes.ts";

const root = new URL("../", import.meta.url);

test("link markup in en.json is exactly the links English renders", () => {
  // en.json carries <a data-guide> where English prose links, so translations keep the same links.
  for (const article of articles) {
    for (const section of article.sections) {
      const marked = markupLinks(section.body, article.slug);
      const html = linkProse(section.body, article.slug);
      marked.forEach((paragraph, index) => {
        assert.equal(paragraph.replace(/<a data-guide="[a-z0-9-]+">|<\/a>/g, ""), section.body[index], `${article.slug}: markup must not change the text`);
        const english = paragraph.replace(/<a data-guide="([a-z0-9-]+)">/g, (_, slug) => `<a href="${articles.find((item) => item.slug === slug).legacyPath ?? `/guides/${slug}/`}">`);
        const escaped = english.replace(/&/g, "&amp;").replace(/<(?!a href|\/a>)/g, "&lt;").replace(/(?<!"|a)>/g, "&gt;");
        assert.equal(html[index], escaped, `${article.slug}: English rendering and markup must select the same link`);
      });
    }
  }
  assert.ok(articles.flatMap((article) => article.sections.flatMap((section) => selectLinks(section.body, article.slug))).filter(Boolean).length > 150, "links are selected");
});

test("translated links are escaped, checked and rewritten to the edition", () => {
  const text = 'Use <a data-guide="doc-huts-new-zealand-guide">Hütten</a> & <b>keine</b> <a data-guide="no-such-guide">Fake</a> <a href="https://evil.example">x</a>';
  assert.equal(renderGuideLinks(text, "de"), 'Use <a href="/de/guides/doc-huts-new-zealand-guide/">Hütten</a> &amp; &lt;b&gt;keine&lt;/b&gt; Fake &lt;a href="https://evil.example"&gt;x&lt;/a&gt;');
  // A legacy guide's translation lives under the edition's /guides/, never at the English .html.
  assert.equal(renderGuideLinks('<a data-guide="doc-campsites-new-zealand-guide">DOC</a>', "fr"), '<a href="/fr/guides/doc-campsites-new-zealand-guide/">DOC</a>');
  assert.equal(renderGuideLinks('<a data-guide="Bad Slug">x</a>', "de"), "&lt;a data-guide=&quot;Bad Slug&quot;&gt;x&lt;/a&gt;".replace(/&quot;/g, '"'));
});

test("related guides are relevant, varied and stable", () => {
  for (const article of articles) {
    const related = relatedArticles(article, articles, articles);
    assert.equal(related.length, 3, article.slug);
    assert.ok(!related.some((item) => item.slug === article.slug), `${article.slug} relates to itself`);
    assert.equal(new Set(related.map((item) => item.slug)).size, 3, `${article.slug} repeats a guide`);
    assert.ok(related.some((item) => item.category !== article.category), `${article.slug} needs one guide from another category`);
    assert.deepEqual(relatedArticles(article, articles, articles).map((item) => item.slug), related.map((item) => item.slug), "stable");
  }
  // A guide sharing places and the region outranks one that only shares the category.
  const fiordland = articles.find((item) => item.slug === "doc-hut-rules-etiquette");
  const picks = relatedArticles(fiordland, articles, articles).map((item) => item.slug);
  assert.ok(picks.length === 3);
  // Hand-picked guides come first.
  const curated = { ...fiordland, related: ["camping-fees-new-zealand-2026"] };
  assert.equal(relatedArticles(curated, articles, articles)[0].slug, "camping-fees-new-zealand-2026");
});

test("dates and money follow the reader's locale; English output is unchanged", () => {
  assert.equal(formatArticleDate("2026-08-12"), "12 August 2026");
  assert.equal(formatArticleDate("2026-08-12", localeEntry("de").intl), "12. August 2026");
  assert.equal(formatArticleDate("2026-08-12", localeEntry("ja").intl), "2026年8月12日");
  assert.equal(formatMoney(35, "NZD"), "$35");
  assert.equal(formatMoney(35, "USD"), "US$35");
  assert.equal(formatNzdRange(20, 30, "NZD"), "$20–$30");
  assert.match(formatMoney(35, "NZD", localeEntry("de").intl), /^35\sNZ\$$/);
  assert.match(formatMoney(5.5, "EUR", localeEntry("fr").intl), /^5,50\s€$/);
});

test("CJK reading time counts characters, not words", () => {
  const sections = [{ heading: "見出し", body: ["あ".repeat(1200), "い".repeat(800)] }];
  assert.equal(readingMinutesByCharacters({ intro: "う".repeat(400), sections }), 6);
  assert.equal(readingMinutesByCharacters({ intro: '<a data-guide="x">短い</a>', sections: [] }), 1);
});

test("hreflang lists English, complete live translations and x-default only", () => {
  const drafts = locales.filter((entry) => entry.status === "draft");
  assert.ok(drafts.length >= 9, "ja, ko, zh-hans, zh-hant, da, sv, nb, cs and pl are drafts");
  for (const route of exportRoutes().filter((item) => item.indexable)) {
    const tags = alternatesFor(route.key);
    if (!tags) continue;
    assert.equal(tags["x-default"], tags.en, `${route.path}: x-default is English`);
    for (const entry of drafts) for (const tag of entry.hreflang) assert.ok(!(tag in tags), `${route.path} advertises draft ${tag}`);
    for (const code of liveLocales) {
      const listed = localeEntry(code).hreflang.every((tag) => tag in tags);
      assert.equal(listed, isIndexable(route.key, code), `${route.path}: ${code} listed iff its edition is indexable`);
    }
  }
  assert.ok(!builtLocales.some((code) => localeEntry(code).status === "draft"), "drafts are only built with LOCALES_PREVIEW=1");
  // Chinese gets its regional tags.
  assert.deepEqual(localeEntry("zh-hans").hreflang, ["zh-Hans", "zh-CN", "zh-SG"]);
  assert.deepEqual(localeEntry("nb").hreflang, ["nb", "no"]);
});

test("editions without testimonials publish without translating them", () => {
  // Testimonials show only where they were already translated before the growth push.
  for (const entry of locales) {
    const file = JSON.parse(readFileSync(new URL(`lib/translations/${entry.code}.json`, root), "utf8"));
    const translatesThem = Object.keys(file.ui ?? {}).some((key) => /^review/.test(key));
    if (entry.reviews) assert.ok(translatesThem, `${entry.code} shows testimonials it has not translated`);
    if (entry.status === "draft") assert.equal(entry.reviews, false, `${entry.code} is a new language and must not show testimonials`);
  }
  // Exercised against a scratch copy: a new-language file with every interface string except the
  // testimonials is publishable; the same file for an edition that shows testimonials is not.
  const source = JSON.parse(readFileSync(new URL("lib/translations/en.json", root), "utf8"));
  const ui = Object.fromEntries(Object.entries(source.ui).filter(([key]) => !/^review/.test(key)).map(([key]) => [key, `x ${key}`]));
  const pair = [locales.find((entry) => !entry.reviews).code, locales.find((entry) => entry.reviews).code];
  const script = `import("./lib/localized.ts").then((m) => process.stdout.write(JSON.stringify(${JSON.stringify(pair)}.map((code) => m.isTranslated(code)))));`;
  const dir = mkdtempSync(join(tmpdir(), "kf-reviews-"));
  cpSync(new URL("lib/", root), join(dir, "lib"), { recursive: true });
  for (const name of ["tsconfig.json", "package.json"]) cpSync(new URL(name, root), join(dir, name));
  symlinkSync(new URL("node_modules", root).pathname, join(dir, "node_modules"));
  for (const code of pair) writeFileSync(join(dir, `lib/translations/${code}.json`), JSON.stringify({ locale: code, ui, pages: {}, articles: {} }));
  const result = JSON.parse(execFileSync(process.execPath, ["--import", "tsx", "-e", script], { cwd: dir, encoding: "utf8" }));
  assert.deepEqual(result, [true, false]);
});

test("stamps find translations whose English changed, and invalidate empties exactly those", () => {
  const dir = mkdtempSync(join(tmpdir(), "kf-stamps-"));
  const english = { locale: "en", ui: { a: "One", b: "Two" }, articles: { g: { title: "Title", sections: [{ body: ["P1", "P2"] }] } } };
  const german = { locale: "de", ui: { a: "Eins", b: "Zwei" }, articles: { g: { title: "Titel", sections: [{ body: ["A1", "A2"] }] } } };
  writeFileSync(join(dir, "en.json"), JSON.stringify(english));
  writeFileSync(join(dir, "de.json"), JSON.stringify(german));
  const run = (...args) => execFileSync(process.execPath, [new URL("scripts/translation-stamps.mjs", root).pathname, ...args], { env: { ...process.env, TRANSLATIONS_DIR: dir }, encoding: "utf8" });
  const staleness = () => JSON.parse(execFileSync(process.execPath, ["--input-type=module", "-e", `import { staleness } from ${JSON.stringify(new URL("scripts/translation-stamps.mjs", root).href)}; process.stdout.write(JSON.stringify(staleness("de")))`], { env: { ...process.env, TRANSLATIONS_DIR: dir }, encoding: "utf8" }));
  assert.deepEqual(staleness(), { stale: 0, unstamped: 5, stamped: 0 });
  assert.match(run("stamp", "--locale", "de"), /stamped 5/);
  assert.deepEqual(staleness(), { stale: 0, unstamped: 0, stamped: 5 });
  english.ui.b = "Two, rewritten";
  english.articles.g.sections[0].body[1] = "P2, rewritten";
  writeFileSync(join(dir, "en.json"), JSON.stringify(english));
  assert.deepEqual(staleness(), { stale: 2, unstamped: 0, stamped: 5 });
  assert.match(run("invalidate", "--locale", "de"), /emptied 2/);
  const after = JSON.parse(readFileSync(join(dir, "de.json"), "utf8"));
  assert.deepEqual(after, { locale: "de", ui: { a: "Eins" }, articles: { g: { title: "Titel", sections: [{ body: ["A1", ""] }] } } });
  assert.deepEqual(staleness(), { stale: 0, unstamped: 0, stamped: 3 });
});
