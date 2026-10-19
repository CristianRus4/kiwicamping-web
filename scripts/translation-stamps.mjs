#!/usr/bin/env node
/**
 * Stale-translation detection.
 *
 * The completeness gate in lib/localized.ts checks structure only: a German paragraph still counts
 * as done after the English paragraph it translates has been rewritten. Stamps close that gap.
 *
 *   npm run translations:stamp -- --locale de
 *     Writes lib/translations/meta/de.json: for every leaf de.json has translated, a hash of the
 *     English source it was translated from (lib/translations/en.json). Run it after translating.
 *
 *   npm run translations:invalidate -- --locale de
 *     Empties every translated leaf whose English has changed since it was stamped (array items
 *     become "", object keys are removed), and drops those stamps, so the translation engine lists
 *     them as missing again. The site meanwhile shows the English for any guide it makes incomplete.
 *
 * content:check prints, per locale, how many stamped leaves are stale and how many translated
 * leaves have never been stamped. Leaf keys use the translation engine's own format
 * ("articles.slug.sections[0].body[1]").
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
// TRANSLATIONS_DIR lets the tests work on a copy.
const translationsDir = process.env.TRANSLATIONS_DIR ?? resolve(root, "lib/translations");
const metaDir = resolve(translationsDir, "meta");

/** Every string leaf, keyed the way the translation engine keys them. */
export function leaves(value) {
  const out = new Map();
  const visit = (node, path) => {
    if (typeof node === "string") {
      const pointer = path.some((part) => typeof part === "string" && (!part || part === "$" || /[.[\]/~]/u.test(part)));
      const key = !path.length ? "$" : pointer
        ? "/" + path.map((part) => String(part).replace(/~/g, "~0").replace(/\//g, "~1")).join("/")
        : path.map((part, index) => (typeof part === "number" ? `[${part}]` : `${index ? "." : ""}${part}`)).join("");
      out.set(key, { path, value: node });
    } else if (Array.isArray(node)) node.forEach((child, index) => visit(child, [...path, index]));
    else if (node && typeof node === "object") for (const [key, child] of Object.entries(node)) visit(child, [...path, key]);
  };
  visit(value, []);
  return out;
}

export const hashOf = (text) => createHash("sha1").update(text).digest("hex").slice(0, 16);
const read = (path) => JSON.parse(readFileSync(path, "utf8"));
const english = () => leaves(read(resolve(translationsDir, "en.json")));
const metaPath = (locale) => resolve(metaDir, `${locale}.json`);

/** Translated leaves of a locale (non-empty strings that exist in the English source), less the `locale` field. */
function translatedLeaves(locale, source) {
  const target = leaves(read(resolve(translationsDir, `${locale}.json`)));
  return [...target].filter(([key, leaf]) => key !== "locale" && leaf.value.trim() && source.has(key));
}

/** { stale, unstamped, stamped } counts for content:check. */
export function staleness(locale) {
  const source = english();
  const stamps = existsSync(metaPath(locale)) ? read(metaPath(locale)).hashes ?? {} : {};
  let stale = 0, unstamped = 0, stamped = 0;
  for (const [key] of translatedLeaves(locale, source)) {
    if (!(key in stamps)) { unstamped += 1; continue; }
    stamped += 1;
    if (stamps[key] !== hashOf(source.get(key).value)) stale += 1;
  }
  for (const key of Object.keys(stamps)) if (!source.has(key)) stale += 1;
  return { stale, unstamped, stamped };
}

export function stamp(locale) {
  const source = english();
  const hashes = Object.fromEntries(translatedLeaves(locale, source).map(([key]) => [key, hashOf(source.get(key).value)]).sort(([a], [b]) => (a < b ? -1 : 1)));
  mkdirSync(metaDir, { recursive: true });
  writeFileSync(metaPath(locale), `${JSON.stringify({ locale, source: "lib/translations/en.json", hashes }, null, 2)}\n`);
  return Object.keys(hashes).length;
}

export function invalidate(locale) {
  const source = english();
  if (!existsSync(metaPath(locale))) return 0;
  const meta = read(metaPath(locale));
  const filePath = resolve(translationsDir, `${locale}.json`);
  const document = read(filePath);
  const target = leaves(document);
  let removed = 0;
  for (const [key, hash] of Object.entries(meta.hashes ?? {})) {
    const current = source.get(key);
    if (current && hashOf(current.value) === hash) continue;
    delete meta.hashes[key];
    const leaf = target.get(key);
    if (!leaf || !leaf.value) continue;
    const parent = leaf.path.slice(0, -1).reduce((node, part) => node[part], document);
    const last = leaf.path.at(-1);
    if (typeof last === "number") parent[last] = "";
    else delete parent[last];
    removed += 1;
  }
  writeFileSync(filePath, `${JSON.stringify(document, null, 2)}\n`);
  writeFileSync(metaPath(locale), `${JSON.stringify(meta, null, 2)}\n`);
  return removed;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [command] = process.argv.slice(2);
  const flag = process.argv.indexOf("--locale");
  const locale = flag > -1 ? process.argv[flag + 1] : undefined;
  const registry = read(resolve(root, "lib/locales.json")).map((entry) => entry.code);
  if (!["stamp", "invalidate"].includes(command) || !locale || !registry.includes(locale)) {
    console.error(`Usage: translation-stamps.mjs stamp|invalidate --locale <${registry.join("|")}>`);
    process.exit(1);
  }
  if (command === "stamp") console.log(`${locale}: stamped ${stamp(locale)} translated leaves against en.json`);
  else console.log(`${locale}: emptied ${invalidate(locale)} leaves whose English changed; translate them again`);
}
