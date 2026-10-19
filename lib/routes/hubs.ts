import { builtHubs, hubGate } from "@/lib/hubs";
import { hubIndexPath, hubPageKinds, isHubIndexIndexable } from "@/lib/hub-pages";
import type { RouteEntry } from "@/lib/routes/tools";

/**
 * Routes the data hubs add, in the shape the route manifest (lib/routes.ts) registers: one index
 * per hub kind (/camping/, /huts/, /freedom-camping/) and every built hub. English only for now.
 *
 * A built hub that fails the quality gate (lib/hubs.ts) is still exported for visitors but is
 * noindex, out of the sitemap and out of the index listings. An index page is indexable once it
 * lists at least one indexable hub. Unlike every other English page, these can be noindex, so the
 * manifest must take `indexable` from here rather than assume English is always indexable.
 */
export const hubRoutes: RouteEntry[] = [
  ...hubPageKinds.map((kind) => ({ path: hubIndexPath(kind), locale: "en", kind: "hub", indexable: isHubIndexIndexable(kind) })),
  ...builtHubs.filter((hub) => (hubPageKinds as readonly string[]).includes(hub.kind)).map((hub) => ({ path: hub.path, locale: "en", kind: "hub", indexable: hubGate(hub).indexable })),
];

/**
 * Whether the static export writes these pages yet. Until the route manifest feeds the exporter,
 * nothing exported may link to them (the exporter fails on a link to a page it did not write) and
 * the sitemap must not list them. Flip this when hubs.ts is registered in lib/routes.ts.
 */
export const HUB_PAGES_EXPORTED = false;
