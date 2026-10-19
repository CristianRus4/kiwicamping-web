import type { Metadata } from "next";
import productFacts from "./data/product-facts.json";
import dataMeta from "./data/hubs.meta.json";
import { builtHubs, hubGate, hubsDataAsOf, proseFor, type Hub, type HubFact, type HubKind } from "./hubs";
import { SITE_URL, articles, articleHref } from "./site";
import { formatArticleDate } from "./article-dates";

/**
 * Page-level copy and structure for the data hubs (English only for now): titles, descriptions,
 * breadcrumbs, schema and the index page per hub kind. What a hub contains and whether it may be
 * indexed is decided in lib/hubs.ts; this file only presents it.
 */

/** The kinds that have pages. Dump stations are not built: the only data is excluded by licence. */
export const hubPageKinds = ["camping", "huts", "freedom-camping"] as const satisfies readonly HubKind[];
export type HubPageKind = (typeof hubPageKinds)[number];

const fact = (hub: Hub, key: string) => hub.facts.find((item) => item.key === key)?.value;
const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;
export const formatDataDate = (iso: string) => formatArticleDate(iso);

const DOC_BOOKINGS = { label: "Book DOC campsites and huts", url: "https://bookings.doc.govt.nz/" };
export const DOC_FREEDOM = { label: "Freedom camping on conservation land (DOC)", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-stay/freedom-camping/" };

type KindCopy = {
  /** Breadcrumb and index link text. */
  label: string;
  indexTitle: string;
  indexH1: string;
  indexDescription: string;
  indexIntro: string;
  /** What one place is called, for counts. */
  one: string;
  many: string;
  h1: (hub: Hub) => string;
  title: (hub: Hub) => string;
  description: (hub: Hub) => string;
  placesHeading: (hub: Hub, shown: number) => string;
  ctaTitle: (hub: Hub) => string;
  /** The national count shown on the index, from the app's own data. */
  nationalCount: number;
  booking?: { label: string; url: string };
};

const camping = productFacts.categories.docCampsites;
const huts = productFacts.categories.docHuts;
const notices = productFacts.categories.docFreedomCampingNotices;

export const kindCopy: Record<HubPageKind, KindCopy> = {
  camping: {
    label: "DOC campsites",
    indexTitle: "DOC campsites by region: maps, fees and facilities",
    indexH1: "DOC campsites by region",
    indexDescription: `The Department of Conservation's ${camping.total} campsites by DOC region: maps, fee ranges, facilities, access and links to each official DOC page.`,
    indexIntro: `The Department of Conservation runs ${camping.total} campsites across New Zealand, from free basic sites to serviced campgrounds with powered sites. Pick a region for a map of its campsites, what they charge, how you reach them and which ones you book through DOC.`,
    one: "campsite",
    many: "campsites",
    h1: (hub) => `DOC campsites in ${hub.name}`,
    title: (hub) => `DOC campsites in ${hub.name}: map, fees and facilities`,
    description: (hub) => {
      const free = Number(fact(hub, "free") ?? 0);
      const rate = fact(hub, "adultRate");
      return `${plural(hub.placeCount, "DOC campsite", "DOC campsites")} in ${hub.name}${free ? `, ${free} of them free` : ""}${rate ? `, adult rates ${rate} a night` : ""}. Map, facilities, access and the official DOC page for each.`;
    },
    placesHeading: (hub, shown) => shown < hub.placeCount ? `${shown} of the ${hub.placeCount} campsites` : `All ${hub.placeCount} campsites`,
    ctaTitle: (hub) => `See all ${hub.placeCount} ${hub.name} campsites on the map.`,
    nationalCount: camping.total,
    booking: DOC_BOOKINGS,
  },
  huts: {
    label: "DOC huts",
    indexTitle: "DOC huts by region: maps, bunks, fees and bookings",
    indexH1: "DOC huts by region",
    indexDescription: `The Department of Conservation's ${huts.total} backcountry huts by DOC region: maps, bunks, hut categories, fees, which huts need booking and links to each DOC page.`,
    indexIntro: `The Department of Conservation looks after ${huts.total} huts, from basic bivvies to serviced and Great Walk huts. Pick a region for a map of its huts, their bunks and fees, which ones you must book through DOC and what each one has inside.`,
    one: "hut",
    many: "huts",
    h1: (hub) => `DOC huts in ${hub.name}`,
    title: (hub) => `DOC huts in ${hub.name}: map, bunks, fees and bookings`,
    description: (hub) => {
      const bunks = fact(hub, "bunks");
      const bookable = Number(fact(hub, "bookable") ?? 0);
      return `${plural(hub.placeCount, "DOC hut", "DOC huts")} in ${hub.name}${bunks ? ` with ${Number(bunks).toLocaleString("en-NZ")} bunks between them` : ""}${bookable ? `; ${bookable} must be booked` : ""}. Map, hut categories, fees, facilities and the official DOC page for each.`;
    },
    placesHeading: (hub, shown) => shown < hub.placeCount ? `${shown} of the ${hub.placeCount} huts` : `All ${hub.placeCount} huts`,
    ctaTitle: (hub) => `See all ${hub.placeCount} ${hub.name} huts on the map.`,
    nationalCount: huts.total,
    booking: DOC_BOOKINGS,
  },
  "freedom-camping": {
    label: "Freedom camping on DOC land",
    indexTitle: "DOC freedom camping notices by district",
    indexH1: "Freedom camping notices on DOC land",
    indexDescription: `Where the Department of Conservation prohibits or restricts freedom camping on conservation land, by DOC district: ${notices.current} current notices, with conditions and areas. Not council bylaws.`,
    indexIntro: `The Department of Conservation has ${notices.current} current notices that prohibit or restrict freedom camping on parts of conservation land. They are not council bylaws: council land, including many roadside and town spots, follows the council's own freedom camping bylaw. Pick a DOC district to see its notices, what they allow and where they sit.`,
    one: "notice",
    many: "notices",
    h1: (hub) => `Freedom camping on DOC land in ${hub.name}`,
    title: (hub) => `Freedom camping on DOC land in ${hub.name}`,
    description: (hub) => {
      const prohibited = Number(fact(hub, "prohibited") ?? 0);
      const restricted = Number(fact(hub, "restricted") ?? 0);
      const parts = [prohibited && `${prohibited} prohibited`, restricted && `${restricted} restricted`].filter(Boolean).join(" and ");
      return `${plural(hub.placeCount, "current DOC freedom camping notice", "current DOC freedom camping notices")} for conservation land in the ${hub.name} district (${parts}), with conditions, areas and a map. Council bylaws are separate.`;
    },
    placesHeading: (hub, shown) => shown < hub.placeCount ? `${shown} of the ${hub.placeCount} current notices` : `All ${hub.placeCount} current notices`,
    ctaTitle: (hub) => `Find somewhere you can stay near ${hub.name}.`,
    nationalCount: notices.current,
  },
};

/**
 * The call to action. It says plainly what needs the Pass: DOC places are Pass content, only
 * bookable stays and tours are free. It never promises the freedom-camping notices themselves.
 */
export const hubCta = {
  eyebrow: "Plan it in KiwiCamping",
  text: "KiwiCamping is free to download for iPhone. DOC campsites, huts and dump stations open with the KiwiCamping Pass, with facility filters and trip planning. Bookable holiday parks, stays and tours are free in the app.",
  freedomText: "KiwiCamping is free to download for iPhone. DOC campsites, huts and dump stations open with the KiwiCamping Pass. Bookable holiday parks, stays and tours are free in the app. Signs at the site and the land manager's rules always come first.",
  button: "Download app",
};

export const hubIndexPath = (kind: HubPageKind) => `/${kind}/`;

/** Hubs that may be listed: built and indexable. Noindexed hubs stay out of index listings. */
export const listedHubs = (kind: HubPageKind) => builtHubs.filter((hub) => hub.kind === kind && hubGate(hub).indexable);
/** An index page is indexable only once it lists at least one indexable hub. */
export const isHubIndexIndexable = (kind: HubPageKind) => listedHubs(kind).length > 0;

/** Index groups: by island for regions, by DOC operations region for districts. */
export function hubIndexGroups(kind: HubPageKind): { heading: string; hubs: Hub[] }[] {
  const groups = new Map<string, Hub[]>();
  for (const hub of listedHubs(kind).sort((a, b) => a.name.localeCompare(b.name))) {
    const heading = (kind === "freedom-camping" ? hub.operationsRegion : hub.island) ?? "New Zealand";
    groups.set(heading, [...(groups.get(heading) ?? []), hub]);
  }
  return [...groups].sort(([a], [b]) => a.localeCompare(b)).map(([heading, list]) => ({ heading, hubs: list }));
}

/** The date of the data behind one kind of hub (the newest record date among its built hubs). */
export const kindAsOf = (kind: HubPageKind) => builtHubs.filter((hub) => hub.kind === kind).map((hub) => hub.asOf).sort().at(-1) ?? hubsDataAsOf;

/** The guide a hub links to as its rules reference. */
export function hubGuide(hub: Hub) {
  const article = articles.find((item) => item.slug === hub.guide.slug);
  return article ? { title: article.title, href: articleHref(article) } : undefined;
}

/** The sibling hub (campsites <-> huts in the same region), if it is built. */
export function relatedHub(hub: Hub) {
  return hub.related ? builtHubs.find((other) => other.path === hub.related) : undefined;
}

/** Council pages a freedom-camping hub's prose cites, for the scope note. */
export const councilLinks = (hub: Hub) => (proseFor(hub)?.sources ?? []).filter((source) => /council/i.test(source.label));

/** The attribution line, straight from the export's own record. */
export const docAttribution = {
  /** "Source: Department of Conservation", without the licence sentence the pages render as a link. */
  source: dataMeta.sources.doc.attribution.replace(/\.?\s*Licensed under CC BY 4\.0\.?$/, ""),
  licenceUrl: dataMeta.sources.doc.licenceUrl,
  changes: dataMeta.sources.doc.changes,
};
export { hubsDataAsOf };

export const factValue = (item: HubFact) => typeof item.value === "number" ? item.value.toLocaleString("en-NZ") : item.value;

export function hubSchema(hub: Hub) {
  const url = `${SITE_URL}${hub.path}`;
  const copy = kindCopy[hub.kind as HubPageKind];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: copy.label, item: `${SITE_URL}${hubIndexPath(hub.kind as HubPageKind)}` },
          { "@type": "ListItem", position: 3, name: hub.name, item: url },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${url}#places`,
        name: copy.h1(hub),
        numberOfItems: hub.places.length,
        itemListElement: hub.places.map((place, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: place.name,
          ...(place.url ? { url: place.url } : {}),
        })),
      },
    ],
  };
}

export function hubIndexSchema(kind: HubPageKind) {
  const url = `${SITE_URL}${hubIndexPath(kind)}`;
  const listed = listedHubs(kind).sort((a, b) => a.name.localeCompare(b.name));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: kindCopy[kind].label, item: url },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${url}#hubs`,
        name: kindCopy[kind].indexH1,
        numberOfItems: listed.length,
        itemListElement: listed.map((hub, index) => ({ "@type": "ListItem", position: index + 1, name: kindCopy[kind].h1(hub), url: `${SITE_URL}${hub.path}` })),
      },
    ],
  };
}

const OG_IMAGE = { url: "/images/kiwicamping-og.webp", width: 1200, height: 630, alt: "KiwiCamping" };
const robots = (indexable: boolean): Metadata["robots"] => ({ index: indexable, follow: true, googleBot: { index: indexable, follow: true } });

/** English only: no language alternates until localised hubs exist. */
export function hubMetadata(hub: Hub): Metadata {
  const copy = kindCopy[hub.kind as HubPageKind];
  const title = copy.title(hub);
  const description = copy.description(hub);
  return {
    title,
    description,
    alternates: { canonical: hub.path },
    openGraph: { type: "website", siteName: "KiwiCamping", locale: "en_NZ", title, description, url: `${SITE_URL}${hub.path}`, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
    robots: robots(hubGate(hub).indexable),
  };
}

export function hubIndexMetadata(kind: HubPageKind): Metadata {
  const copy = kindCopy[kind];
  const path = hubIndexPath(kind);
  return {
    title: copy.indexTitle,
    description: copy.indexDescription,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "KiwiCamping", locale: "en_NZ", title: copy.indexTitle, description: copy.indexDescription, url: `${SITE_URL}${path}`, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title: copy.indexTitle, description: copy.indexDescription, images: [OG_IMAGE.url] },
    robots: robots(isHubIndexIndexable(kind)),
  };
}
