import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import townsFile from "./data/towns.json";
import { distanceKm, isListingType, placePath, places, placesAsOf, type Place } from "@/lib/places";
import { sitePath } from "@/lib/site";

/**
 * What a place page adds to the operator's or DOC's own words (19 Dec 2026, after the December core update
 * halved the place pages' impressions): the price as DOC lists it, how far the nearest town and dump station
 * are, a cheaper or free place nearby, and pros and cons read from the facts. Every line comes from a fact in
 * the data or a distance worked out from it; a fact that is missing produces no line.
 *
 * A page with too few facts of its own is noindex (`isIndexablePlace`): Google treats thin directory pages
 * that repeat the park's own description as low value, and they drag the rest of the site down.
 */
type TownRow = [name: string, lat: number, lng: number, population: number];
type DumpRow = [path: string, name: string, locality: string | null, lat: number, lng: number];
const towns = (townsFile as unknown as { towns: TownRow[] }).towns.map(([name, lat, lng, population]) => ({ name, lat, lng, population }));
// Read, not imported: the file is written by the prebuild step (scripts/build-place-directory.ts) and is not in
// the repository, and the content checks load this module before any build.
const pointsPath = resolve(process.cwd(), "lib/data/place-points.json");
const pointsFile: { dumpPoints?: DumpRow[] } = existsSync(pointsPath) ? JSON.parse(readFileSync(pointsPath, "utf8")) : {};
const dumps = pointsFile.dumpPoints?.map(([path, name, locality, lat, lng]) => ({ path, name, locality, lat, lng })) ?? [];

/** The day the facts sections went live: the place pages' sitemap date is at least this. */
export const FACTS_DATE = "2026-12-19";

export const kmText = (km: number) => `${km < 1 ? "under 1" : Math.round(km)} km`;
const money = (value: number) => `$${Number.isInteger(value) ? value : value.toFixed(2)}`;

export type Nearby = { name: string; km: number; href?: string; note?: string };

/**
 * Islands with no town of 1,000 people and no dump station in the data: a straight line from them crosses the
 * sea, so their pages give no town or dump station distance. [south, north, west, east].
 */
const OFFSHORE: [number, number, number, number][] = [
  [-36.47, -35.95, 175.25, 175.6], // Great Barrier Island / Aotea
  [-47.4, -46.65, 167.3, 168.4], // Stewart Island / Rakiura
  [-36.45, -36.37, 174.78, 174.9], // Kawau Island
  [-36.83, -36.72, 174.82, 174.93], // Rangitoto and Motutapu
  [-36.88, -36.75, 174.93, 175.2], // Waiheke and the inner Gulf islands
  [-40.98, -40.72, 173.7, 174.0], // D'Urville Island
  [-40.92, -40.8, 174.87, 174.98], // Kapiti Island
];
const offshore = (place: Pick<Place, "lat" | "lng">) => place.lng < 0 || place.lng > 176.2 && place.lat < -43 || OFFSHORE.some(([south, north, west, east]) => place.lat >= south && place.lat <= north && place.lng >= west && place.lng <= east);

/** The nearest town of 1,000 people or more (GeoNames): where the supermarket and fuel usually are. */
export function nearestTown(place: Pick<Place, "lat" | "lng">): (Nearby & { population: number }) | undefined {
  if (offshore(place)) return undefined;
  let best: (Nearby & { population: number }) | undefined;
  for (const town of towns) {
    const km = distanceKm(place, town);
    if (!best || km < best.km) best = { name: town.name, km, population: town.population };
  }
  return best;
}

/** The nearest open dump station in the app, within 150 km. */
export function nearestDump(place: Pick<Place, "lat" | "lng">): Nearby | undefined {
  if (offshore(place)) return undefined;
  let best: Nearby | undefined;
  for (const dump of dumps) {
    // A name that places it somewhere else ("… In Akaroa …" at Te Anau) is an app data slip: left out.
    if (/ in [A-Z]/.test(dump.name)) continue;
    const km = distanceKm(place, dump);
    if (km <= 150 && (!best || km < best.km)) {
      const name = /dump|waste/i.test(dump.name) ? dump.name : `${dump.name} dump station`;
      // The locality is often a street address ("61 Marine Parade, Raglan", "2 Alpine Drive, Te Anau 9672, Neuseeland"): its town only.
      const town = dump.locality?.split(",").map((part) => part.replace(/\b\d{4}\b/g, "").trim()).filter((part) => part && !/^(new zealand|neuseeland|nz)$/i.test(part) && !/\d/.test(part)).at(-1);
      best = { name: town && !name.includes(town) ? `${name}, ${town}` : name, km, href: sitePath(dump.path) };
    }
  }
  return best;
}

const drivable = (place: Place) => place.type === "holiday_park" || place.access.some((mode) => ["car", "campervan", "caravan"].includes(mode));
const isFree = (place: Place) => place.price?.free === true || /^free$/i.test(place.fee ?? "");

/** A free or cheaper DOC campsite you can drive to within 40 km, for a paid place you can drive to. */
export function cheaperNearby(place: Place): Nearby | undefined {
  if (!drivable(place) || isFree(place) || place.type === "doc_hut") return undefined;
  const own = place.price?.adult ?? Infinity;
  const options = places.filter((other) => other !== place && other.type === "doc_campsite" && drivable(other) && (isFree(other) || (other.price?.adult ?? Infinity) < own))
    .map((other) => ({ other, km: distanceKm(place, other) })).filter((entry) => entry.km <= 40).sort((a, b) => a.km - b.km);
  const hit = options[0];
  if (!hit) return undefined;
  return { name: hit.other.name, km: hit.km, href: placePath(hit.other), note: isFree(hit.other) ? "free" : `${money(hit.other.price!.adult!)} per adult` };
}

/** The place's price as DOC lists it, in plain sentences, or what we know about a holiday park's. */
export function priceLines(place: Place): string[] {
  const price = place.price;
  if (place.type === "holiday_park") return [place.booking ? "Prices change with the date and the site: Book now shows the live price for your nights." : "The park sets its own prices; ask the park for your dates."];
  if (!price) return isFree(place) ? ["Free."] : [];
  const lines: string[] = [];
  if (price.free) lines.push(`Free.${place.bookingRequired ? " You still need to book." : ""}`);
  else if (price.greatWalk) lines.push("Great Walk rates: New Zealanders and international visitors pay different prices, which change with the season. Book ahead with DOC.");
  else if (price.wholeHut) lines.push(`Booked as a whole hut for up to ${price.wholeHut.people} people${price.wholeHut.offPeak ? `: ${money(price.wholeHut.offPeak)} a night off-peak` : ""}${price.wholeHut.peak ? `, ${money(price.wholeHut.peak)} in the peak season (26 December to 8 February)` : ""}.`);
  else if (price.perStay) lines.push(`${money(price.perStay)} per person for the whole stay, up to 10 days.`);
  else if (price.donation) lines.push(`No set fee: ${typeof price.donation === "number" ? `a donation of ${money(price.donation)} per person a night is asked` : "a donation is asked"}.`);
  else if (price.club) lines.push("A club hut: the club sets the fees, and DOC hut tickets and passes are not accepted.");
  else if (price.adult) lines.push(`${money(price.adult)} per adult a night${price.child ? `, ${money(price.child)} per child` : ""}; children under 5 stay free.`);
  if (price.pass) lines.push(`The ${price.pass} covers it.`);
  if (price.pay) lines.push(`Pay with ${price.pay}.`);
  return lines;
}

/** When and from where the price was read, for the line under it. */
export function priceSource(place: Place): { text: string; href?: string } | undefined {
  if (place.type === "holiday_park" || !place.price) return undefined;
  const date = placesAsOf ? new Date(`${placesAsOf}T00:00:00Z`).toLocaleDateString("en-NZ", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : undefined;
  return { text: `DOC's listed fee${date ? `, as read on ${date}` : ""}. Fees change each July, so check DOC before you go.`, href: place.source ?? undefined };
}

const vehicleWords = (place: Place) => place.access.filter((mode) => ["car", "campervan", "caravan"].includes(mode));

export type ProCon = { text: string; own: boolean };

/** Pros and cons read from the facts. `own` marks a line from the place's own data rather than a distance. */
export function prosAndCons(place: Place): { pros: ProCon[]; cons: ProCon[] } {
  const amenities = place.amenities;
  const has = (pattern: RegExp) => amenities.some((amenity) => pattern.test(amenity));
  const full = amenities.length === place.amenityCount;
  const hut = place.type === "doc_hut", park = place.type === "holiday_park", campsite = place.type === "doc_campsite";
  const pros: ProCon[] = [], cons: ProCon[] = [];
  const pro = (text: string, own = true) => pros.push({ text, own });
  const con = (text: string, own = true) => cons.push({ text, own });
  const price = place.price;

  if (isFree(place)) pro("Free to stay");
  else if (price?.adult && price.adult <= 10) pro(`Cheap at ${money(price.adult)} per adult a night`);
  if (price?.pass) pro(`The ${price.pass} covers it`);
  if (place.stars && place.stars >= 4) pro(`Rated ${place.stars} stars`);
  if (has(/hot shower|^shower facilities/i)) pro("Hot showers");
  if (has(/^powered sites/i)) pro("Powered sites");
  if (has(/dump station|waste station/i)) pro("Dump station on site");
  if (has(/kitchen|^cooking facilities/i)) pro(hut ? "Gas cookers in the hut" : "Kitchen");
  if (has(/laundry|washing machine/i)) pro("Laundry");
  if (has(/wifi|wireless|internet/i)) pro("WiFi");
  if (has(/pool/i) && !has(/pool table/i) || has(/swimming pool|heated pool/i)) pro("Swimming pool");
  if (has(/^spa\b|spa pool/i)) pro("Spa pool");
  if (has(/playground/i)) pro("Playground for kids");
  if (place.dogs === "yes" || place.dogs === "leash" || has(/pet friendly/i)) pro(place.dogs === "leash" ? "Dogs allowed on a leash" : "Dogs welcome");
  else if (has(/pets by arrangement/i)) pro("Pets by arrangement");
  if (has(/treated tap water/i) && !has(/untreated/i)) pro("Treated drinking water");
  if (has(/^flush toilets/i)) pro("Flush toilets");
  if (has(/campfires/i)) pro("Campfires allowed");
  if (hut && has(/heating/i)) pro("Heated hut");
  if (hut && has(/mattresses/i)) pro("Mattresses on the bunks");
  if (has(/boat launching|jetty/i)) pro("Boat launching");
  if (!hut && vehicleWords(place).some((mode) => mode !== "car")) pro("Campervans and caravans can drive in");
  if (place.booking) pro("Book online with live prices");
  if (place.sites && place.sites >= 50 && !hut) pro(`Room for many: ${place.sites} sites`);

  if (place.dogs === "no" || has(/^no pets/i)) con("No dogs");
  if (has(/untreated|from a stream/i) && !has(/treated tap water/i)) con("Water is untreated: boil, filter or treat it");
  if (has(/non-flush/i) && !has(/^flush toilets/i)) con("Long-drop toilets, not flush");
  if (has(/cold showers/i) && !has(/hot shower/i)) con("Cold showers only");
  if (campsite && full && !has(/shower/i)) con("No showers");
  if (campsite && full && !has(/powered/i)) con("No powered sites");
  if (place.walk) con(`A walk of ${place.walk} from the road end`);
  else if (!park && place.access.length && vehicleWords(place).length === 0) con(place.access.includes("foot") ? "No road access: you walk in" : "Reached by boat only");
  if (place.bookingRequired) con(hut ? "Bunks must be booked ahead" : "Sites must be booked ahead");
  if (campsite && place.sites && place.sites <= 10) con(`Only ${place.sites} sites, so it can fill up in summer`);
  if (hut && place.sites && place.sites <= 6) con(`Only ${place.sites} bunks`);
  if (price?.greatWalk) con("International visitors pay more in the Great Walk season");

  const town = nearestTown(place);
  if (town && town.km <= 15) pro(`Shops close by: ${town.name} is ${kmText(town.km)} away`, false);
  if (town && town.km > 40 && !hut) con(`Remote: the nearest town of over 1,000 people, ${town.name}, is ${kmText(town.km)} away`, false);
  if (drivable(place) && !offshore(place) && !has(/dump station|waste station/i)) {
    const dump = nearestDump(place);
    if (dump && dump.km <= 15) pro(`Dump station ${kmText(dump.km)} away`, false);
    if (!dump || dump.km > 50) con("No dump station within 50 km", false);
  }
  return { pros, cons };
}

/**
 * Whether the page has enough of its own to be worth indexing: three facts of its own among its price and
 * pros and cons (a distance does not count, since every page has one). Thinner pages stay up for the app's
 * links and readers, noindex and out of the sitemap.
 */
export function ownFactCount(place: Place): number {
  const { pros, cons } = prosAndCons(place);
  return [...pros, ...cons].filter((entry) => entry.own).length + (place.price && !place.price.club ? 1 : 0);
}
export const MIN_OWN_FACTS = 3;
export const isIndexablePlace = (place: Place) => isListingType(place.type) && ownFactCount(place) >= MIN_OWN_FACTS;

/** Whether a page is indexable: a page from the extra places carries its own flag (lib/place-directory.ts). */
export const pageIndexable = (place: Place) => place.indexable ?? isIndexablePlace(place);
