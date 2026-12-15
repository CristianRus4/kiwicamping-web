import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { legacyArticles } from "../lib/site.ts";
import { LEGACY_PAGES, legacyRedirect } from "../places-worker/src/legacy.js";

const routes = readFileSync(new URL("../places-worker/wrangler.jsonc", import.meta.url), "utf8");

test("the Worker's legacy list is exactly the legacy guides, and each has its route", () => {
  const legacy = legacyArticles.map((article) => article.legacyPath.replace(/^\//, "").replace(/\.html$/, "")).sort();
  assert.deepEqual([...LEGACY_PAGES].sort(), legacy);
  for (const slug of LEGACY_PAGES) assert.ok(routes.includes(`"campingapp.nz/${slug}"`), `no route for /${slug}`);
});

test("a legacy address without .html gets a 301 to the .html address, keeping the query", () => {
  const response = legacyRedirect(new URL("https://campingapp.nz/best-nz-camping-apps?utm_source=x"));
  assert.equal(response.status, 301);
  assert.equal(response.headers.get("location"), "https://campingapp.nz/best-nz-camping-apps.html?utm_source=x");
});

test("other addresses are left alone", () => {
  for (const path of ["/best-nz-camping-apps.html", "/best-nz-camping-apps/", "/guides/best-nz-camping-apps/", "/places/otago/moke-lake-campsite/", "/"]) {
    assert.equal(legacyRedirect(new URL(`https://campingapp.nz${path}`)), null, path);
  }
});
