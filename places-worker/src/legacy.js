/**
 * The 15 legacy guides keep their English .html address (lib/content/legacy.ts `legacyPath`), which ranks.
 * GitHub Pages also answers the same page without .html (/best-nz-camping-apps), a second address with the
 * same content that Search Console and Amply count apart (SEO audit, 15 Dec 2026). The Worker runs on those
 * exact paths (wrangler.jsonc routes) and sends them to the .html address with a 301. The list must match
 * the legacy guides: tests/legacy-redirects.test.mjs checks it and the routes.
 */
export const LEGACY_PAGES = [
  "best-nz-camping-apps",
  "campfire-rules-nz",
  "camping-costs-nz",
  "camping-packing-list-nz",
  "doc-campsites-huts-guide",
  "dump-stations-nz",
  "free-camping-nz-legal",
  "freedom-camping-rules-nz",
  "holiday-parks-nz-booking-guide",
  "nz-camping-seasons-weather-sandflies",
  "responsible-camping-nz",
  "self-contained-vehicles-nz",
  "top-scenic-campsites-nz",
  "two-week-camper-itinerary-nz",
  "where-to-camp-in-new-zealand",
];

const LEGACY = new Set(LEGACY_PAGES);

/** A 301 from a legacy guide's address without .html to its .html address, keeping the query; else null. */
export function legacyRedirect(url) {
  const slug = url.pathname.slice(1);
  if (!LEGACY.has(slug)) return null;
  return Response.redirect(`${url.origin}/${slug}.html${url.search}`, 301);
}
