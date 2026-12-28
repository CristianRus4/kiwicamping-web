import { allArticles, articleHref, isScheduled, sitePath } from "@/lib/site";
import { currentGuide } from "@/lib/merged-guides";
import { isPickedLink, pickedSpan } from "@/lib/picked-links";
import { isHiddenTranslation } from "@/lib/hidden-translations";
import { routedLocaleForSegment } from "@/lib/locales";
import { routeAt } from "@/lib/routes";
import { isSisterLink, sisterLinks } from "@/lib/sister-links";

/**
 * Contextual links inside a guide's own prose.
 *
 * The site had none. Seventy-eight guides covering overlapping subjects were connected only by a
 * three-card "Related guides" strip under the article, which gives Google almost nothing: no anchor
 * text, no sense of which guide is authoritative on a topic, and no path from a paragraph about
 * self-contained certification to the guide that explains it.
 *
 * Rather than rewriting seventy-eight articles to insert links by hand, the phrases below are the
 * ones already being written naturally in the prose. Where one appears, its first occurrence in the
 * article becomes a link to the guide that covers that subject properly. The anchor text is
 * therefore the writer's own wording in its own sentence, which is what makes it worth anything.
 *
 * Rules the implementation enforces: never link a guide to itself, never link the same target twice
 * in one section, at most one link per paragraph, and a budget per section, so a guide reads as
 * prose and not as a link farm.
 */
type LinkTarget = { pattern: RegExp; slug: string };

const targets: LinkTarget[] = [
  // Twins on the sister site (lib/sister-links.ts): each phrase names AussieCamps, so it wins its paragraph.
  ...Object.entries(sisterLinks).map(([slug, { pattern }]) => ({ pattern, slug })),
  // Town, rest area and drive guides (Jan and Feb 2027): phrases only their own prose uses.
  { pattern: /\bguide to camping in Whang[aā]rei\b/i, slug: "camping-in-whangarei" },
  { pattern: /\bguide to camping on the rail trail\b/i, slug: "otago-central-rail-trail-camping" },
  // Insurance, accident and medical cost guides (Feb and Mar 2027): phrases only their own prose uses.
  { pattern: /\bworking holiday insurance guide\b/i, slug: "health-insurance-working-holiday-visa-new-zealand" },
  { pattern: /\bhospital costs and ambulance guides\b/i, slug: "hospital-doctor-costs-visitors-new-zealand" },
  { pattern: /\bemergency numbers guide\b/i, slug: "emergency-numbers-new-zealand" },
  { pattern: /\bhospital and doctor costs guide\b/i, slug: "hospital-doctor-costs-visitors-new-zealand" },
  { pattern: /\bbreakdown and roadside guide\b/i, slug: "campervan-breakdown-roadside-assistance-new-zealand" },
  { pattern: /\bmotorhome and caravan insurance guide\b/i, slug: "caravan-motorhome-insurance-new-zealand" },
  { pattern: /\bWOF and registration guide\b/i, slug: "wof-registration-campervan-new-zealand" },
  { pattern: /\bphone coverage guide\b/i, slug: "esim-sim-card-phone-coverage-new-zealand-camping" },
  { pattern: /\broad safety guide on wildlife and livestock\b/i, slug: "wildlife-livestock-road-safety-new-zealand" },
  { pattern: /\bACC cover guide\b/i, slug: "acc-cover-visitors-new-zealand" },
  { pattern: /\bambulance and rescue guide\b/i, slug: "ambulance-helicopter-rescue-cost-new-zealand" },
  { pattern: /\baccident guide\b/i, slug: "car-accident-new-zealand-visitors" },
  // Coromandel guides (22 and 23 Dec 2026): phrases written for the link sentences, so they win their paragraph.
  { pattern: /\bguide to camping in the Coromandel\b/i, slug: "camping-in-coromandel" },
  { pattern: /\bH[aā]hei and Hot Water Beach camping guide\b/i, slug: "hahei-hot-water-beach-camping" },
  { pattern: /\bDOC cancellation and refund guide\b/i, slug: "doc-booking-cancellation-refund-policy-new-zealand" },
  { pattern: /\bguide to dangerous animals in New Zealand\b/i, slug: "dangerous-animals-new-zealand-camping" },
  { pattern: /\b4 to 6 week itinerary\b/i, slug: "new-zealand-campervan-4-to-6-weeks-itinerary" },
  { pattern: /\bWikiCamps alternatives\b/i, slug: "wikicamps-alternatives" },
  { pattern: /\bwhether WikiCamps NZ is worth it\b/i, slug: "is-wikicamps-nz-worth-it" },
  { pattern: /\bWikiCamps NZ vs KiwiCamping\b/i, slug: "wikicamps-nz-vs-kiwicamping" },
  // WikiCamps switcher guides (lib/content/wiki-k2.ts): narrow phrases, ahead of the broad app targets below.
  { pattern: /\bWikiCamps (?:New Zealand |NZ )?(?:is )?not working\b/i, slug: "wikicamps-not-working-new-zealand" },
  { pattern: /\bWikiCamps (?:NZ )?(?:login|sign-in)\b/i, slug: "wikicamps-nz-account-login" },
  { pattern: /\bWikiCamps(?: NZ)?(?:['’]s?)? Offline Mode\b/i, slug: "does-wikicamps-nz-work-offline" },
  { pattern: /\bswitch(?:ing)? from WikiCamps\b/i, slug: "switch-from-wikicamps-nz" },
  { pattern: /\bwhat WikiCamps NZ costs\b/i, slug: "is-wikicamps-nz-free" },
  { pattern: /\bshare (?:the|your) (?:trip|itinerary)\b/i, slug: "share-nz-trip-plan-kiwicamping" },
  { pattern: /\bWikiCamps(?: NZ)?(?:['’]s?)? trip planner\b/i, slug: "wikicamps-nz-trip-planner-alternative" },
  { pattern: /\bCamperMate vs WikiCamps\b/i, slug: "campermate-vs-wikicamps-nz" },
  { pattern: /\ba DOC app for huts and campsites\b/i, slug: "doc-huts-campsites-app-wikicamps-kiwicamping" },
  // Seasonal guides first: their anchor phrases are specific, so they win a paragraph over the broader topics below.
  { pattern: /\bcamping over Christmas\b/i, slug: "christmas-summer-camping-new-zealand-2026-27" },
  // The two Coromandel guides and the guides they lean on: narrow phrases, so only guides that use these words link.
  { pattern: /\bguide to camping in the Coromandel\b/i, slug: "camping-in-coromandel" },
  { pattern: /\bguide to camping at Hahei and Hot Water Beach\b/i, slug: "hahei-hot-water-beach-camping" },
  { pattern: /\bguide to DOC campsites that sell out in summer\b/i, slug: "doc-campsites-sell-out-summer-new-zealand" },
  { pattern: /\bour guide to wet-weather camping\b/i, slug: "wet-weather-camping-new-zealand" },
  // Gaps guides (Jan 2027): phrases written for their link sentences, narrow so only guides that use these words link.
  { pattern: /\bguide to wet-weather camping\b/i, slug: "wet-weather-camping-new-zealand" },
  { pattern: /\bfreedom camping in Taup[oō]\b/i, slug: "freedom-camping-taupo" },
  { pattern: /\bChristchurch to Hanmer Springs drive guide\b/i, slug: "christchurch-to-hanmer-springs-drive-guide" },
  { pattern: /\bfreedom camping in Tauranga\b/i, slug: "freedom-camping-tauranga-2026" },
  { pattern: /\bfreedom camping in W[aā]naka\b/i, slug: "freedom-camping-wanaka" },
  { pattern: /\bQueenstown to W[aā]naka guide\b/i, slug: "queenstown-to-wanaka-drive-guide" },
  { pattern: /\bfreedom camping in Rotorua\b/i, slug: "freedom-camping-rotorua-2026" },
  { pattern: /\bfreedom camping in Raglan\b/i, slug: "freedom-camping-raglan" },
  { pattern: /\bHalloween and Guy Fawkes guide\b/i, slug: "halloween-guy-fawkes-camping-new-zealand" },
  { pattern: /\blupins and Southern Lights guide\b/i, slug: "lupins-and-southern-lights-camping-new-zealand" },
  { pattern: /\bOur guide to New Zealand in January, February and March\b/i, slug: "new-zealand-in-january-february-march-camping" },
  { pattern: /\bAuckland to Waitomo and Hobbiton road trip\b/i, slug: "auckland-to-waitomo-hobbiton-drive-guide" },
  { pattern: /\bcamping in Raglan guide\b/i, slug: "camping-in-raglan" },
  { pattern: /\bour freedom camping in Auckland guide\b/i, slug: "freedom-camping-auckland-2026" },
  { pattern: /\bguide to freedom camping in a tent\b/i, slug: "freedom-camping-tent-new-zealand" },
  { pattern: /\bgravel road guide\b/i, slug: "one-lane-bridges-gravel-roads-new-zealand" },
  { pattern: /\bguide to camping on a farm or private land\b/i, slug: "can-i-camp-on-a-farm-or-private-land-in-nz" },
  { pattern: /\bfreedom camping in Waitaki guide\b/i, slug: "freedom-camping-waitaki-2026" },
  { pattern: /\bdomestic flights guide\b/i, slug: "domestic-flight-costs-new-zealand-2026" },
  { pattern: /\bbus, ferry and train costs guide\b/i, slug: "bus-ferry-train-costs-new-zealand" },
  { pattern: /\bcar hire guide\b/i, slug: "car-hire-new-zealand" },
  { pattern: /\bNew Zealand travel cost guide\b/i, slug: "new-zealand-travel-cost-2026" },
  { pattern: /\b1 week itinerary\b/i, slug: "one-week-campervan-itinerary-new-zealand" },
  { pattern: /\bCook Strait ferry campervan guide\b/i, slug: "cook-strait-ferry-campervan-guide" },
  { pattern: /\bRakiura Stewart Island camping guide\b/i, slug: "rakiura-stewart-island-camping-guide" },
  { pattern: /\bfreedom camping in Southland\b/i, slug: "freedom-camping-southland-2026" },
  { pattern: /\bChristchurch to Invercargill drive guide\b/i, slug: "christchurch-to-invercargill-drive-guide" },
  { pattern: /\bSouthern Scenic Route camping guide\b/i, slug: "southern-scenic-route-camping" },
  { pattern: /\bQueenstown to Te Anau drive guide\b/i, slug: "queenstown-to-te-anau-drive-guide" },
  { pattern: /\bNew Zealand camping packing list\b/i, slug: "new-zealand-camping-packing-list" },
  { pattern: /\bguide to freedom camping with a tent\b/i, slug: "freedom-camping-tent-new-zealand" },
  { pattern: /\bguide to accommodation costs\b/i, slug: "accommodation-costs-new-zealand-2026" },
  { pattern: /\bholiday park prices guide\b/i, slug: "holiday-park-prices-new-zealand-2026" },
  { pattern: /\bfamily holiday parks guide\b/i, slug: "family-holiday-parks-new-zealand" },
  { pattern: /\bsleeping in the car\b/i, slug: "can-i-sleep-in-my-car-in-new-zealand" },
  { pattern: /\bdriving on the left\b/i, slug: "left-side-driving-new-zealand" },
  { pattern: /\bguide to fuel costs\b/i, slug: "new-zealand-road-trip-fuel-cost-2026" },
  { pattern: /\bcampervan vs car and tent\b/i, slug: "campervan-vs-car-and-tent-new-zealand" },
  { pattern: /\bbeach campsite guides\b/i, slug: "best-beach-campsites-new-zealand" },
  { pattern: /\blakeside camping in the South Island\b/i, slug: "lakeside-camping-south-island" },
  { pattern: /\bcamping in Taup[oō]\b/i, slug: "camping-in-taupo" },
  { pattern: /\bfreedom camping in Picton\b/i, slug: "freedom-camping-picton" },
  { pattern: /\bfreedom camping in Taup[oō] guide\b/i, slug: "freedom-camping-taupo" },
  { pattern: /\bManawat[uū] road trip guide\b/i, slug: "manawatu-road-trip-camping" },
  { pattern: /\bRotorua to Taup[oō] drive guide\b/i, slug: "rotorua-to-taupo-drive-guide" },
  { pattern: /\bfreedom camping in W[aā]naka guide\b/i, slug: "freedom-camping-wanaka" },
  { pattern: /\bcamping in W[aā]naka guide\b/i, slug: "camping-in-wanaka" },
  { pattern: /\bcamping in Twizel guide\b/i, slug: "camping-in-twizel" },
  { pattern: /\bfreedom camping in Twizel guide\b/i, slug: "freedom-camping-twizel" },
  { pattern: /\bTekapo to Queenstown drive guide\b/i, slug: "tekapo-to-queenstown-drive-guide" },
  { pattern: /\bChristchurch to Te Anau road trip\b/i, slug: "christchurch-to-te-anau-drive-guide" },
  { pattern: /\bfreedom camping in Lumsden\b/i, slug: "freedom-camping-lumsden" },
  { pattern: /\bTe Anau to Milford Sound drive\b/i, slug: "te-anau-to-milford-sound-drive-guide" },
  { pattern: /\bcamping in Rotorua guide\b/i, slug: "camping-in-rotorua" },
  { pattern: /\bDunedin to Queenstown guide\b/i, slug: "dunedin-to-queenstown-drive-guide" },
  { pattern: /\bDunedin in 3 days\b/i, slug: "dunedin-3-days-campervan" },
  { pattern: /\bfreedom camping in Dunedin\b/i, slug: "freedom-camping-dunedin-2026" },
  { pattern: /\bMilford Track guide\b/i, slug: "milford-track-2026-27-huts-booking-fees" },
  { pattern: /\bTekapo to Queenstown drive\b/i, slug: "tekapo-to-queenstown-drive-guide" },
  { pattern: /\bHooker Valley camping base\b/i, slug: "camping-base-hooker-valley-aoraki-mount-cook" },
  { pattern: /\bfreedom camping in Twizel\b/i, slug: "freedom-camping-twizel" },
  { pattern: /\bNorthland camping route guide\b/i, slug: "northland-cape-reinga-camping-route" },
  { pattern: /\bChristchurch to Nelson drive guide\b/i, slug: "christchurch-to-nelson-drive-guide" },
  { pattern: /\bguide to parking overnight at a beach\b/i, slug: "can-i-park-overnight-at-a-beach-in-new-zealand" },
  { pattern: /\bAuckland to Napier\b/i, slug: "auckland-to-napier-drive-guide" },
  { pattern: /\bTaup[oō] camping guide\b/i, slug: "camping-in-taupo" },
  { pattern: /\bguide to the Hawke's Bay and Wairarapa wine trail\b/i, slug: "hawkes-bay-wairarapa-wine-trail-campervan" },
  { pattern: /\bfreedom camping in Gisborne guide\b/i, slug: "freedom-camping-gisborne" },
  { pattern: /\bour Napier guide\b/i, slug: "camping-napier-hawkes-bay" },
  { pattern: /\bcamping without a self-contained vehicle\b/i, slug: "camping-without-self-contained-vehicle-new-zealand" },
  { pattern: /\bQueenstown camping guide\b/i, slug: "camping-in-queenstown" },
  { pattern: /\bhot pools and hot springs guide\b/i, slug: "hot-pools-hot-springs-camping-new-zealand" },
  { pattern: /\bRotorua in 3 days guide\b/i, slug: "rotorua-3-days-campervan" },
  { pattern: /\bThermal Explorer Highway camping guide\b/i, slug: "thermal-explorer-highway-camping-guide" },
  { pattern: /\bself-contained campervan guide\b/i, slug: "self-contained-campervan-green-warrant" },
  { pattern: /\bAuckland to Waitomo and Hobbiton drive guide\b/i, slug: "auckland-to-waitomo-hobbiton-drive-guide" },
  { pattern: /\bNew Year(?:'|’)s Eve (?:and summer event )?camping\b/i, slug: "new-years-eve-summer-event-camping-new-zealand" },
  { pattern: /\bfreedom camping rules\b/i, slug: "freedom-camping-rules-new-zealand" },
  { pattern: /\bfreedom camping\b/i, slug: "freedom-camping-new-zealand-guide" },
  { pattern: /\bcertified self-contained\b|\bself-contained certification\b|\bgreen warrant\b/i, slug: "self-contained-campervan-green-warrant" },
  { pattern: /\bDOC campsites?\b/, slug: "doc-campsites-new-zealand-guide" },
  { pattern: /\bbackcountry huts?\b|\bDOC huts?\b/, slug: "doc-huts-new-zealand-guide" },
  { pattern: /\bhut etiquette\b|\bhut rules\b/i, slug: "doc-hut-rules-etiquette" },
  // Never link the "Holiday Park(s)" inside a brand name (Tasman Holiday Parks, Mercury Bay Holiday Park): half a brand is not a link.
  { pattern: /(?<!\b(?:Tasman|Mercury Bay) )\bholiday parks?\b/i, slug: "holiday-parks-new-zealand-guide" },
  { pattern: /\bdump stations?\b|\bwastewater\b/i, slug: "camping-wastewater-rubbish-new-zealand" },
  { pattern: /\bsandflies\b/i, slug: "sandflies-new-zealand-camping" },
  { pattern: /\bfire seasons?\b|\bfire restrictions?\b|\bcampfires?\b/i, slug: "campfire-rules-new-zealand" },
  { pattern: /\bpacking list\b/i, slug: "new-zealand-camping-packing-list" },
  { pattern: /\bCook Strait ferry\b|\bCook Strait\b/, slug: "cook-strait-ferry-campervan-guide" },
  { pattern: /\bkauri dieback\b/i, slug: "kauri-dieback-camping-travel" },
  { pattern: /\bone-lane bridges?\b|\bgravel roads?\b/i, slug: "one-lane-bridges-gravel-roads-new-zealand" },
  { pattern: /\bWarrant of Fitness\b|\bWoF\b/, slug: "wof-registration-campervan-new-zealand" },
  { pattern: /\boverseas (?:driver )?licence\b/i, slug: "overseas-driver-licence-new-zealand" },
  { pattern: /\bdrive a campervan on a car licence\b/i, slug: "can-i-drive-a-campervan-on-a-car-licence-nz" },
  { pattern: /\bdriving on the left\b|\bleft-hand side\b/i, slug: "left-side-driving-new-zealand" },
  { pattern: /\bspeed limits?\b/i, slug: "speed-limits-new-zealand-visitors" },
  { pattern: /\btowing a caravan\b|\btow(?:ing)? a caravan\b/i, slug: "towing-caravan-new-zealand" },
  { pattern: /\briver crossings?\b/i, slug: "river-crossing-safety-new-zealand" },
  { pattern: /\bwinter camping\b/i, slug: "winter-camping-new-zealand" },
  { pattern: /\bwinter driving\b|\bsnow chains\b/i, slug: "winter-driving-new-zealand-campervan" },
  { pattern: /\bgrocery prices\b|\bsupermarket prices\b/i, slug: "new-zealand-grocery-prices-2026" },
  { pattern: /\bfuel costs?\b|\bpetrol prices\b/i, slug: "new-zealand-road-trip-fuel-cost-2026" },
  { pattern: /\bcamping fees\b/i, slug: "camping-fees-new-zealand-2026" },
  { pattern: /\bresponsible camping\b/i, slug: "responsible-camping-new-zealand" },
  { pattern: /\bbiosecurity\b/i, slug: "new-zealand-biosecurity-camping-gear" },
  { pattern: /\btsunami\b|\bearthquakes?\b/i, slug: "earthquake-tsunami-camping-new-zealand" },
  { pattern: /\bvolcanic (?:alert|activity|risk)\b|\bvolcanic\b/i, slug: "volcanic-safety-new-zealand-travel" },
  { pattern: /\bsevere weather\b|\bweather warnings?\b/i, slug: "new-zealand-severe-weather-camping" },
  { pattern: /\bcamping with a dog\b|\bdog-friendly\b/i, slug: "dogs-camping-new-zealand" },
  { pattern: /\broad signs?\b/i, slug: "new-zealand-road-signs-visitors" },
  { pattern: /\bdriving days?\b/i, slug: "new-zealand-driving-day-planner" },
  { pattern: /\bcouncil bylaws?\b|\bbylaws?\b/i, slug: "camping-rules-local-councils-new-zealand" },
  { pattern: /\bfatigue\b/i, slug: "alcohol-fatigue-driving-new-zealand" },
  { pattern: /\bDOC campsite rules\b/, slug: "doc-campsite-rules" },
  { pattern: /\bwhen to camp\b|\bbest time to camp\b/i, slug: "best-time-camping-new-zealand" },
  { pattern: /\bscenic campsites?\b/i, slug: "scenic-campsites-new-zealand" },
  { pattern: /\bwhere you can camp\b|\bplaces to camp\b/i, slug: "where-to-camp-in-new-zealand" },
  { pattern: /\bdaily budget\b|\btravel costs?\b/i, slug: "new-zealand-travel-cost-2026" },
  { pattern: /\bcampervan budget\b/i, slug: "campervan-budget-new-zealand" },
  { pattern: /\beating out\b|\btakeaway\b/i, slug: "eating-out-new-zealand-prices-2026" },
  { pattern: /\bcigarette prices\b|\bprice of cigarettes\b/i, slug: "cigarette-prices-new-zealand" },
  { pattern: /\bsmoking and vaping rules\b/i, slug: "smoking-vaping-rules-new-zealand" },
  { pattern: /\bwhere to buy cigarettes(?: and vapes)?\b/i, slug: "where-to-buy-cigarettes-vapes-new-zealand" },
  { pattern: /\bbeer prices\b|\bprice of a beer\b|\bflat white\b|\bcoffee prices\b/i, slug: "beer-wine-coffee-prices-new-zealand" },
  { pattern: /\baccommodation costs?\b|\bhostels?\b/i, slug: "accommodation-costs-new-zealand-2026" },
  { pattern: /\bpublic transport\b/i, slug: "public-transport-costs-new-zealand-2026" },
  { pattern: /\bdomestic flights?\b/i, slug: "domestic-flight-costs-new-zealand-2026" },
  { pattern: /\bInterCity\b|\bscenic trains?\b/i, slug: "bus-ferry-train-costs-new-zealand" },
  { pattern: /\bresupply\b|\bgroceries\b/i, slug: "food-fuel-resupply-new-zealand-road-trip" },
  { pattern: /\blivestock\b|\bstock on the road\b|\bwildlife on the road\b/i, slug: "wildlife-livestock-road-safety-new-zealand" },
  { pattern: /\bcampervan driving\b|\bcampervan rules\b/i, slug: "campervan-road-rules-new-zealand" },
  { pattern: /\bAbel Tasman\b/, slug: "nelson-abel-tasman-golden-bay" },
  { pattern: /\bStewart Island\b|\bRakiura\b/, slug: "rakiura-stewart-island-camping-guide" },
  { pattern: /\bcamping apps?\b/i, slug: "best-nz-camping-apps" },
  { pattern: /\bworks offline\b|\bwithout reception\b|\bno reception\b/i, slug: "kiwicamping-offline-data-guide" },
  { pattern: /\bLook Around\b|\bStreet View\b/, slug: "kiwicamping-weather-look-around" },
  { pattern: /\bfilters\b/i, slug: "kiwicamping-filters-guide" },
  { pattern: /\bcollections\b/i, slug: "save-places-kiwicamping" },
  { pattern: /\btrip planner\b/i, slug: "plan-trip-kiwicamping" },
  { pattern: /\byour own currency\b/i, slug: "kiwicamping-currency-place-costs" },
];

const bySlug = new Map(allArticles.map((article) => [article.slug, article]));

/** A place name as a pattern: words joined by spaces or hyphens, Māori macrons optional, apostrophes optional. */
const placePattern = (place: string) => place.trim().split(/[\s-]+/).map((word) => word
  .replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/['’]/g, "['’]?")
  .replace(/[aā]/gi, "[aā]").replace(/[eē]/gi, "[eē]").replace(/[iī]/gi, "[iī]").replace(/[oō]/gi, "[oō]").replace(/[uū]/gi, "[uū]")).join("[\\s-]+");

/** Gaps drive guides whose title link would change live guides' prose; remove once those guides are retranslated. */
const noTitleLink = new Set(["te-anau-to-milford-sound-drive-guide", "queenstown-to-te-anau-drive-guide", "auckland-to-hamilton-drive-guide"]);

/**
 * Links to the guides that had none (SEO audit, 15 Dec 2026): 217 of 283 guides had no link inside another
 * guide's prose, among them the town freedom camping guides (the guides that lead to App Store clicks) and the
 * drive guides, so "freedom camping" in a paragraph about Raglan always went to the national guide.
 * Built from the guides' own titles, so a new town or drive guide is linked without a new rule:
 *   - "Freedom Camping [in|at|on|Around] <Place>" links "freedom camping in|at|on|around|near <Place>";
 *   - "<From> to <To> Drive|Road Trip" links "<From> to <To>".
 * They come before the general topics, so the specific guide wins the paragraph.
 */
const derivedTargets: LinkTarget[] = allArticles.flatMap((article): LinkTarget[] => {
  if (noTitleLink.has(article.slug)) return [];
  const camping = /^Freedom Camping (?:(?:in|at|on|Around) )?(?:the )?(.+?)(?: and .+?)?(?: \d{4})?(?::|$)/.exec(article.title);
  if (camping && article.slug.startsWith("freedom-camping-") && !/with a tent|rules/i.test(article.title)) {
    return [{ pattern: new RegExp(`\\bfreedom camping (?:in|at|on|around|near) (?:the )?${placePattern(camping[1])}\\b`, "i"), slug: article.slug }];
  }
  const drive = /^(.+?) to (.+?)(?: and .+?)? (?:Drive|Road Trip)\b/.exec(article.title);
  if (drive && /-(?:drive-guide|road-trip)$/.test(article.slug)) {
    return [{ pattern: new RegExp(`\\b${placePattern(drive[1])} to ${placePattern(drive[2])}\\b`, "i"), slug: article.slug }];
  }
  return [];
});
targets.splice(targets.findIndex((target) => target.slug === "freedom-camping-rules-new-zealand"), 0, ...derivedTargets);

/**
 * A target only counts if the guide it points at actually exists. A scheduled guide counts too, so
 * the choice of links (and the markup in en.json) does not move on its publish day; until then the
 * renderers below write its link as plain text.
 */
const live = targets.filter((target) => bySlug.has(target.slug) || isSisterLink(target.slug));

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** One contextual link: the phrase at [start, end) of a paragraph links to the guide `slug`. */
export type LinkSpan = { start: number; end: number; slug: string };

/**
 * Which phrase, if any, becomes a link in each paragraph: at most one per paragraph, never the
 * guide itself, never the same target twice in one call, and at most `budget` links per call.
 * Callers pass one section's paragraphs at a time, so the budget is per section.
 *
 * This is the single selection used three ways: English rendering (`linkProse`), the link markup
 * written into en.json for translators (`markGuideLinks`), and therefore the links a translation
 * carries (`renderGuideLinks`).
 */
export function selectLinks(paragraphs: readonly string[], currentSlug: string, budget = 4, withPicked = true): (LinkSpan | null)[] {
  // Hand-picked links first (lib/picked-links.json): they keep their paragraph, their target and their part of the budget.
  const picked = paragraphs.map((paragraph) => (withPicked ? pickedSpan(currentSlug, paragraph) : null));
  const used = new Set<string>([currentSlug, ...picked.flatMap((span) => span?.slug ?? [])]);
  let remaining = budget - picked.filter(Boolean).length;
  return paragraphs.map((paragraph, index) => {
    if (picked[index]) return picked[index];
    if (remaining <= 0) return null;
    for (const target of live) {
      if (used.has(target.slug)) continue;
      const match = target.pattern.exec(paragraph);
      if (!match) continue;
      used.add(target.slug);
      remaining -= 1;
      return { start: match.index, end: match.index + match[0].length, slug: target.slug };
    }
    return null;
  });
}

/**
 * Where a guide is linked from an edition: /<segment>/guides/<slug>/ when that edition publishes it,
 * otherwise its English URL (.html for legacy guides).
 */
function guideHref(slug: string, prefix: string) {
  if (isSisterLink(slug)) return sisterLinks[slug].url;
  const root = prefix.replace(/\/$/, "");
  return root && routeAt(`${root}/guides/${slug}/`) ? `${root}/guides/${slug}/` : articleHref(bySlug.get(slug)!);
}

/**
 * Returns each paragraph as HTML, with at most one contextual link added per paragraph.
 *
 * The text is escaped and the anchor inserted around the escaped phrase, so article prose can never
 * inject markup: the only HTML in the result is the anchor this function wrote. `prefix` ("/de")
 * links that edition's guides where it publishes them, and English ones elsewhere.
 */
export function linkProse(paragraphs: readonly string[], currentSlug: string, prefix = "", budget = 4): string[] {
  const spans = selectLinks(paragraphs, currentSlug, budget);
  return paragraphs.map((paragraph, index) => {
    const span = spans[index];
    // A link to a merged guide goes to its replacement, unless this is that guide.
    const slug = span && currentGuide(span.slug);
    if (!span || !slug || slug === currentSlug || isScheduled(slug)) return escapeHtml(paragraph);
    return escapeHtml(paragraph.slice(0, span.start)) + `<a href="${guideHref(slug, prefix)}">${escapeHtml(paragraph.slice(span.start, span.end))}</a>` + escapeHtml(paragraph.slice(span.end));
  });
}

/**
 * The same links, as markup a translator carries across: `<a data-guide="slug">phrase</a>`.
 *
 * scripts/build-translation-source.mjs writes guide bodies into en.json this way, one section at a
 * time exactly as the English page selects them. A translator keeps the tag and its slug and moves
 * it onto the natural phrase in their language; `renderGuideLinks` turns it back into a link to that
 * language's edition of the guide.
 */
export function markGuideLinks(paragraphs: readonly string[], currentSlug: string, budget = 4): string[] {
  const spans = selectLinks(paragraphs, currentSlug, budget);
  return paragraphs.map((paragraph, index) => {
    const span = spans[index];
    if (!span) return paragraph;
    return `${paragraph.slice(0, span.start)}<a data-guide="${span.slug}">${paragraph.slice(span.start, span.end)}</a>${paragraph.slice(span.end)}`;
  });
}

const guideMarkup = /<a data-guide="([a-z0-9-]+)">([\s\S]*?)<\/a>/g;
/** True when translated prose carries link markup, rather than plain text from before the markup existed. */
export const hasGuideLinks = (paragraphs: readonly string[]) => paragraphs.some((paragraph) => /<a data-guide="/.test(paragraph));
/** Translated prose with its link markup removed, for structured data and plain-text uses. */
export const stripGuideLinks = (text: string) => text.replace(guideMarkup, "$2").replace(/<\/?a\b[^>]*>/g, "");

/**
 * Translated prose as HTML. Everything is escaped; the only markup let back in is
 * `<a data-guide="slug">` naming a guide that exists (or an AussieCamps twin, lib/sister-links.ts), rewritten to that guide's URL under `root`
 * (the edition's home path from `localeRoot`, e.g. `/de`; "" for English, where a legacy guide
 * links to its .html URL), or to its English URL when that edition has not translated it. Any other tag is shown as text, never interpreted; a stray or unknown
 * link, or one to a guide not yet published, is reduced to its text. A link to a merged guide goes to its
 * replacement (lib/merged-guides.ts), or is text when `currentSlug` is that guide.
 */
export function renderGuideLinks(text: string, root: string, currentSlug = ""): string {
  const clean = (part: string) => escapeHtml(part.replace(/<\/?a\b[^>]*>/g, ""));
  // A hand-picked link waits as plain text while this edition keeps its target out of search (lib/hidden-translations.ts).
  const locale = routedLocaleForSegment(root.replace(/^\/|\/$/g, ""));
  const keptOut = (slug: string) => locale !== undefined && isHiddenTranslation(locale, slug) && isPickedLink(currentSlug, slug);
  let html = "";
  let last = 0;
  for (const match of text.matchAll(guideMarkup)) {
    html += clean(text.slice(last, match.index));
    const inner = clean(match[2]);
    const slug = currentGuide(match[1]);
    html += isSisterLink(slug) ? `<a href="${guideHref(slug, root)}">${inner}</a>`
      : bySlug.has(slug) && slug !== currentSlug && !isScheduled(slug) && !keptOut(slug) ? `<a href="${sitePath(guideHref(slug, root))}">${inner}</a>` : inner;
    last = match.index! + match[0].length;
  }
  return html + clean(text.slice(last));
}
