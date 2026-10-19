#!/usr/bin/env node
/**
 * SEO audit of the exported site (pages-dist), run by `npm run check` after the export.
 *
 * It reads the files GitHub Pages will serve, not the source, and fails on:
 * - a canonical that does not end in "/" or ".html", or an indexable page that is not self-canonical;
 * - hreflang that is not reciprocal: every page an alternate set names must exist, be indexable and
 *   self-canonical, and carry exactly the same set; x-default must be the English page;
 * - alternates on a noindex page, or hreflang values that are not in the locale registry;
 * - a sitemap that differs from the set of indexable, self-canonical exported pages, or that lists
 *   a draft locale;
 * - an <html lang> that does not match the registry for the page's edition.
 */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const dist = resolve(root, process.argv[2] ?? "pages-dist");
const SITE_URL = "https://campingapp.nz";
const registry = JSON.parse(readFileSync(resolve(root, "lib/locales.json"), "utf8"));
const live = registry.filter((entry) => entry.status === "live");
const bySegment = new Map(registry.map((entry) => [entry.segment, entry]));
const allowedTags = new Set(["en", "x-default", ...live.flatMap((entry) => entry.hreflang)]);
const ENGLISH_LANG = "en-NZ";

if (!existsSync(dist)) { console.error(`audit-seo: ${dist} does not exist; run npm run export first`); process.exit(1); }

const errors = [];
const fail = (message) => errors.push(message);

/** Served URL for an exported file. */
function urlOf(file) {
  const path = relative(dist, file).split("\\").join("/");
  if (path === "index.html") return `${SITE_URL}/`;
  if (path.endsWith("/index.html")) return `${SITE_URL}/${path.slice(0, -"index.html".length)}`;
  return `${SITE_URL}/${path}`;
}

function htmlFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) return entry.name === "assets" || entry.name === "images" ? [] : htmlFiles(path);
    return entry.name.endsWith(".html") ? [path] : [];
  });
}

const decode = (value) => value.replace(/&amp;/g, "&");
const pages = new Map();
for (const file of htmlFiles(dist)) {
  const url = urlOf(file);
  // Hand-written files: the GitHub Pages 404 and the /download/ redirect to the App Store.
  if (url === `${SITE_URL}/404.html` || url === `${SITE_URL}/download/`) continue;
  const html = readFileSync(file, "utf8");
  const head = html.slice(0, html.indexOf("</head>"));
  const alternates = new Map([...head.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"\/?>/g)].map((match) => [match[1], decode(match[2])]));
  pages.set(url, {
    lang: /<html lang="([^"]*)"/.exec(html)?.[1],
    canonical: decode(/<link rel="canonical" href="([^"]+)"/.exec(head)?.[1] ?? ""),
    robots: /<meta name="robots" content="([^"]+)"/.exec(head)?.[1] ?? "",
    alternates,
  });
}

const indexable = (page) => page.robots.startsWith("index");
for (const [url, page] of pages) {
  const path = url.slice(SITE_URL.length);
  const segment = path.split("/")[1];
  const entry = bySegment.get(segment);
  const expectedLang = entry ? entry.htmlLang : ENGLISH_LANG;
  if (entry && entry.status !== "live") fail(`${path}: draft locale "${entry.code}" was exported`);
  if (page.lang !== expectedLang) fail(`${path}: <html lang="${page.lang}">, registry says "${expectedLang}"`);
  if (!page.canonical) { fail(`${path}: no canonical`); continue; }
  if (!/(\/|\.html)$/.test(page.canonical)) fail(`${path}: canonical ${page.canonical} must end in / or .html`);
  if (!page.robots) fail(`${path}: no robots meta`);
  if (indexable(page) && page.canonical !== url) fail(`${path}: indexable but canonical is ${page.canonical}`);
  if (!indexable(page) && page.alternates.size) fail(`${path}: noindex page carries ${page.alternates.size} hreflang alternates`);
  if (!page.alternates.size) continue;

  if ([...page.alternates.values()].indexOf(url) < 0) fail(`${path}: alternate set does not include the page itself`);
  for (const [tag, target] of page.alternates) {
    if (!allowedTags.has(tag)) fail(`${path}: hreflang "${tag}" is not a live registry tag`);
    const other = pages.get(target);
    if (!other) { fail(`${path}: hreflang ${tag} points at ${target}, which is not exported`); continue; }
    if (!indexable(other)) fail(`${path}: hreflang ${tag} points at noindex ${target}`);
    if (other.canonical !== target) fail(`${path}: hreflang ${tag} points at ${target}, whose canonical is ${other.canonical}`);
    const same = other.alternates.size === page.alternates.size && [...page.alternates].every(([key, value]) => other.alternates.get(key) === value);
    if (!same) fail(`${path}: hreflang is not reciprocal with ${target}`);
  }
  const fallback = page.alternates.get("x-default");
  if (!fallback) fail(`${path}: alternates without x-default`);
  else if (fallback !== page.alternates.get("en")) fail(`${path}: x-default ${fallback} is not the English page`);
}

// The sitemap index, its files, and the indexable pages must be the same set.
const listed = new Set();
const index = readFileSync(resolve(dist, "sitemap.xml"), "utf8");
if (!/<sitemapindex/.test(index)) fail("sitemap.xml is not a sitemap index");
for (const [, loc] of index.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const file = resolve(dist, loc.slice(SITE_URL.length + 1));
  if (!existsSync(file)) { fail(`sitemap index lists ${loc}, which is not exported`); continue; }
  const name = loc.split("/").at(-1).replace(/\.xml$/, "");
  if (name !== "en" && bySegment.get(name)?.status !== "live") fail(`sitemap index lists a non-live edition: ${loc}`);
  for (const [, url] of readFileSync(file, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const decoded = decode(url);
    if (listed.has(decoded)) fail(`${decoded} is listed twice in the sitemaps`);
    listed.add(decoded);
    const segment = decoded.slice(SITE_URL.length).split("/")[1];
    if ((bySegment.get(segment)?.segment ?? "en") !== name) fail(`${decoded} is listed in ${name}.xml`);
  }
}
for (const url of listed) {
  const page = pages.get(url);
  if (!page) fail(`sitemap lists ${url}, which is not exported`);
  else if (!indexable(page) || page.canonical !== url) fail(`sitemap lists ${url}, which is noindex or not self-canonical`);
}
for (const [url, page] of pages) if (indexable(page) && page.canonical === url && !listed.has(url)) fail(`${url} is indexable but missing from the sitemaps`);

if (errors.length) {
  console.error(`SEO audit failed: ${errors.length} problem(s)\n  ${errors.slice(0, 60).join("\n  ")}${errors.length > 60 ? `\n  … and ${errors.length - 60} more` : ""}`);
  process.exit(1);
}
const withAlternates = [...pages.values()].filter((page) => page.alternates.size).length;
console.log(`SEO audit passed: ${pages.size} pages, ${listed.size} in the sitemaps, ${withAlternates} with reciprocal hreflang, every <html lang> matches the registry.`);
