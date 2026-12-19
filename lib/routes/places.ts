import type { ExportRoute } from "@/lib/routes";
import { FACTS_DATE, isIndexablePlace } from "@/lib/place-facts";
import { directoryAsOf, indexedWorkerPaths, listingPaths, placePath, places, placesAsOf, placesPath, placeStatePath, placeStates } from "@/lib/places";

/**
 * The places directory, one page per state and one per place, in English. A place page is indexable
 * when it has enough facts of its own (lib/place-facts.ts, 19 Dec 2026); the rest are built but noindex
 * and out of the sitemap. Nothing is routed when the build has no place data.
 */
export function placeRoutes(): ExportRoute[] {
  if (places.length === 0) return [];
  // The pages gained their price, distance and pros and cons sections on FACTS_DATE.
  const lastmod = placesAsOf && placesAsOf > FACTS_DATE ? placesAsOf : FACTS_DATE;
  return [
    { path: placesPath(), locale: "en", kind: "places", indexable: true, pageKey: "places", lastmod },
    ...placeStates.map((state) => ({ path: placeStatePath(state), locale: "en" as const, kind: "places" as const, indexable: true, pageKey: `places:${state.slug}`, lastmod })),
    ...places.map((place) => ({ path: placePath(place), locale: "en" as const, kind: "place" as const, indexable: isIndexablePlace(place), pageKey: `place:${place.stateSlug}/${place.slug}`, lastmod })),
  ];
}

/**
 * The Worker's indexable pages (lib/place-directory.ts: the listings that are on and their place pages with
 * enough facts), for the English sitemap only. They are not in the Pages export, so they are not routes.
 * None are on in New Zealand yet.
 */
export function workerSitemapRoutes(): ExportRoute[] {
  if (places.length === 0) return [];
  return indexedWorkerPaths.map((path) => ({ path, locale: "en" as const, kind: listingPaths.includes(path) ? "places" as const : "place" as const, indexable: true, pageKey: `worker:${path}`, lastmod: directoryAsOf ?? undefined }));
}
