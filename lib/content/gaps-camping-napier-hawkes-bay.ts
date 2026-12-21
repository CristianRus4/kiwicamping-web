import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Napier and Hawke's Bay camping guide, written on 22 December 2026. Rules and site details are from the
 * pages in `sources`, read that day; distances and times are OSRM routing on OpenStreetMap data computed
 * the same day. docs/growth/seasonal/camping-napier-hawkes-bay-facts.md records what each page said.
 * Holiday park prices are for two adults on 3 March 2027, from each park's rates or booking page.
 */
export const faq = [
  ["Where can I camp in Napier?", "In a holiday park, or in a certified self-contained vehicle at one of the four council car parks. Kennedy Park Resort is the closest park to the centre, about 3 km by car, and two adults pay from $60 a night with a tent. Napier City Council allows freedom camping at the Pump Track, Te Karaka, Marine Parade north and National Aquarium car parks."],
  ["Is there free camping near Napier?", "Yes. Certified self-contained vehicles can use the four signed Napier car parks and, in Hastings district, reserves such as Clifton Road at Te Awanga and Haumoana Domain for two nights a month. With a tent, the free options are DOC camps such as Lake Tūtira, north of Bay View."],
  ["Which is the best holiday park in Napier?", "Kennedy Park Resort for a big park near town with a heated pool. Westshore Holiday Park for a walk to Westshore Beach. Napier Beach TOP 10 for sites on the beach, about 12 km north."],
  ["Can I take my dog camping in Napier?", "Not to every park. Kennedy Park and Waipatiki take no pets. Napier Beach TOP 10 takes no dogs from 20 December to 15 February, and Havelock North Holiday Park from 20 December to 31 January. Westshore takes pets by prior arrangement, and Waimārama Holiday Park is dog friendly."],
  ["Can I walk to Cape Kidnappers from a campsite?", "Check before you plan on it. The council closed Clifton beach, the walking route, after a slip on 11 December 2026, until further notice. Clifton Motor Camp at the start of the walk has closed for good. The nearest places to stay are Clifton Road Reserve for self-contained vehicles and Te Awanga Point Holiday Park."],
  ["How many days do you need in Napier?", "Two nights covers the Art Deco centre, Marine Parade and a day out to Te Mata Peak or the wineries. Add a night if you want a beach camp at Waipatiki or Waimārama."],
] as const;

const article = a({
  slug: "camping-napier-hawkes-bay",
  publishAt: "2027-01-16",
  title: "Camping in Napier and Hawke's Bay 2027: Holiday Parks, Free Sites and Beach Camps",
  description: "Where to camp in Napier and Hawke's Bay: holiday parks from $40 a night for two, free self-contained sites, beach camps at Waipatiki and Waimārama, and what is closed at Cape Kidnappers.",
  category: "Camping guides",
  region: "Hawke's Bay",
  places: ["Napier", "Westshore", "Bay View", "Waipatiki", "Haumoana", "Te Awanga", "Waimārama", "Hastings", "Havelock North", "Cape Kidnappers"],
  imageAlt: "Napier seen from Bluff Hill, with the town's low buildings and trees below and the blue Pacific curving away toward the distant headland of Cape Kidnappers",
  related: ["freedom-camping-napier-hastings", "wellington-to-napier-drive-guide", "auckland-to-napier-drive-guide", "hawkes-bay-wairarapa-wine-trail-campervan", "pacific-coast-highway-auckland-to-napier-camping", "holiday-parks-new-zealand-guide", "holiday-park-prices-new-zealand-2026", "camping-in-taupo"],
  hubs: ["camping/hawkes-bay", "freedom-camping/hawkes-bay"],
  intro:
    "For camping in Napier, stay at Kennedy Park Resort to be near town, at Napier Beach TOP 10 or Waipatiki to have the sand at your door, and use a council car park only if your campervan is certified self-contained. Holiday park sites cost about $40 to $72 a night for two adults in early March. Below is which park suits whom, the free sites near Te Awanga, the free DOC camps, and where Cape Kidnappers stands.",
  sections: [
    s("Where to camp in Napier: pick by vehicle", [
      "Take a holiday park if you have a tent, a car, or a campervan without a green sticker, and a council car park only if you have the sticker and want a night or two near the water. Napier City Council says vehicles that are not certified self-contained must use other accommodation, and it names Kennedy Park Resort, Westshore Holiday Park, Bay View Hotel and Holiday Park, Napier Beach TOP 10 and the NZMCA park at Meeanee, which is for NZMCA members only.",
      "Prices rise in the summer holidays and some parks set minimum stays then, so book early for late December and January.",
    ], ["Tent or car: holiday park", "Green sticker: council car park", "Book early for summer"]),
    s("Napier and Hawke's Bay holiday parks compared", [
      "Kennedy Park Resort is the practical choice for most people, Napier Beach TOP 10 is the one for the beach near town, and Waimārama or Waipatiki are for a quieter beach holiday. Tent means an unpowered site.",
      "Kennedy Park has 92 powered and 78 tent sites, a heated pool, a restaurant and a waste disposal station, and takes no pets. Westshore is a walk from Westshore Beach, patrolled in summer, with the Ahuriri Estuary boardwalk on its boundary. Napier Beach TOP 10 opens straight onto the beach, with shared showers at $1 for 5 minutes. Bay View Hotel and Holiday Park is the cheaper option beside it.",
    ], ["Town base: Kennedy Park", "Beach: Napier Beach TOP 10", "Cheapest near town: Bay View"], {
      caption: "Two adults for one night on Wednesday 3 March 2027, from each park's rates or booking page, checked in December 2026. Distances are by car from the Napier i-SITE on Marine Parade, from OSRM routing. Allow longer in a campervan.",
      head: ["Park", "From Napier", "Two adults a night", "Good for"],
      rows: [
        ["Kennedy Park Resort", "3 km", "$60 tent, $65 powered", "Town base, pool"],
        ["Westshore Holiday Park", "6 km", "From $50 powered", "Westshore Beach"],
        ["Napier Beach TOP 10", "12 km", "$69 tent, $71 powered", "Sites on the beach"],
        ["Bay View Hotel and Holiday Park", "13 km", "$40 tent, $50 powered", "Low price"],
        ["Waipatiki Beach Holiday Park", "37 km", "$60 tent, $68 powered", "Beach 150 m away"],
        ["Te Awanga Point Holiday Park", "21 km", "Ring the park", "Near Cape Kidnappers"],
        ["Waimārama Holiday Park", "44 km", "$50 tent, $60 powered", "Beach holiday, dogs"],
        ["Hastings TOP 10", "22 km", "$55 tent, $60 powered", "Pool, spa pools"],
        ["Havelock North Holiday Park", "23 km", "$70 tent or powered", "Heated pool, hydroslides"],
      ],
    }),
    s("Camping near Cape Kidnappers: Te Awanga, Haumoana and Clifton", [
      "Stay at Te Awanga or Haumoana to be near the Cape, because the Clifton Motor Camp at the start of the walk has permanently closed. Hastings District Council says the camp closed in July 2026 after the lease ended and a geotechnical report found a serious landslide risk, so do not rely on older listings.",
      "Te Awanga Point Holiday Park on Kuku Street has powered and tent sites, so ring ahead for a price and a space. For a certified self-contained vehicle, the council allows overnight parking at Clifton Road Reserve, a beachfront reserve with toilets between Haumoana and Te Awanga, and at Haumoana Domain beside the Tukituki River, for a maximum of two nights a month at each. It lists no fee. Tents and uncertified vans must use a holiday park.",
      "The beach walk from Clifton to the Cape is closed: the council shut it after a slip on 11 December 2026, until further notice, with a reassessment due in the week of 5 January 2027. Check the council's Clifton Beach page before you go. When the route is open, it can only be walked at low tide. The beach is exposed to landslides and rockfall, and DOC calls the risk real and significant. DOC says to leave Clifton at least 2 hours 30 minutes before low tide and to leave the Cape no later than 1 hour 30 minutes after it. An overland tour is the other way to see the gannets, and no dogs are allowed on the route.",
    ], ["Clifton Motor Camp: closed", "Clifton beach: closed until further notice", "Reserves: self-contained only"]),
    s("Beach camps: Bay View, Waipatiki and Waimārama", [
      "Take Napier Beach TOP 10 for a beach camp a quarter of an hour from town, Waipatiki for a beachfront park 37 km and about 55 minutes north, and Waimārama for a beach to the south. The outer two are on winding roads, so allow extra time with a caravan.",
      "Waipatiki Beach Holiday Park at Tangoio has powered and tent sites and cabins 150 m from the sand, charges per adult ($30 tent, $34 powered in early March) and takes no pets. Waimārama Holiday Park has powered and tent sites at $25 and $30 an adult and welcomes dogs on a lead. Showers are $1 for 5 minutes. Book ahead for Christmas and early January.",
    ], ["Bay View: 15 minutes", "Waipatiki: no pets", "Waimārama: dogs welcome"]),
    s("Freedom camping and DOC camps", [
      "Napier allows certified self-contained vehicles only, on a short list of car parks: the Pump Track on Ellison Street (three nights), Te Karaka at Perfume Point, the north end of Marine Parade and the National Aquarium car park (two nights each, the Aquarium from 5.30 pm to 7.30 am). Tents, fires and alcohol are banned, and nobody may freedom camp more than 10 nights in any 30 on council land. Our guide to freedom camping in Napier and Hastings has the full rules.",
      "With a tent, the free option is DOC. None of the three below takes bookings, and fires are banned at all of them. Napier's public dump stations are at 7 Domain Road in Westshore, the Pump Track car park and 104A Latham Street in Marewa.",
    ], ["Napier: four signed car parks", "Three public dump stations", "DOC camps are free"], {
      caption: "Free DOC camps within reach of Napier, from DOC's pages, checked in December 2026.",
      head: ["DOC camp", "Where", "Good to know"],
      rows: [
        ["Lake Tūtira", "About 31 km north of Bay View", "Swimming and kayaking, no dogs"],
        ["Waikari River Mouth", "About 1 hr 15 north", "10 tent sites, no large motorhomes"],
        ["Kuripapango (Ox Bow)", "60 km inland", "50 sites by the Ngaruroro River, gravel access"],
      ],
    }),
    s("Hastings and Havelock North", [
      "Stay in Hastings or Havelock North if your days are wineries, cycling and Te Mata Peak, not Napier's seafront. Both are about 25 minutes by car from Marine Parade.",
      "Hastings TOP 10 has powered and tent sites, an outdoor pool, two private spa pools and bike hire, with pets on camping sites only at certain times and by arrangement. Havelock North Holiday Park has a seasonal heated pool, hydroslides and bike hire near the village, and dogs cost $5 a night outside its summer ban. Our guide to the Hawke's Bay and Wairarapa wine trail covers the cellar doors and the drink-driving rules.",
    ], ["Hastings: spa pools", "Havelock North: hydroslides", "Wine and cycling base"]),
    s("Getting here and onward", [
      "Napier is about 145 km and 2 h 10 by car from Taupō, about 120 km and 1 h 40 from Wairoa and about 217 km and 2 h 55 from Gisborne. Allow longer in a campervan, and check NZTA's Journey Planner for the Napier-Taupō road.",
      "Our Wellington to Napier and Auckland to Napier drive guides cover the long ways in. If you come by the east coast, the Pacific Coast Highway guide covers the nights between Waihi and here, and our Taupō camping guide covers the other end of the inland road.",
    ], ["Taupō: about 2 h 10", "Wairoa: about 1 h 40", "Gisborne: about 2 h 55"]),
    s("Planning Napier and Hawke's Bay in KiwiCamping", [
      "KiwiCamping maps the holiday parks, dump stations and freedom camping areas around Napier, Hastings and the coast. Add your nights in order and the trip shows the distance between each stop and the weather at each.",
      "It does not take bookings or know about closures or your vehicle's certificate, so book with the park and check the council's pages. It is an iPhone app.",
    ], ["Stops in driving order", "Weather at each park", "Book with the park"], undefined, true),
  ],
  faq,
  sources: [
    { label: "Bay View Hotel and Holiday Park", url: "https://www.bayviewhotelnapier.co.nz/accommodation-napier.html" },
    { label: "Waimārama Holiday Park: prices", url: "https://www.waimaramaholidaypark.co.nz/prices-sites" },
    { label: "Hastings District Council: Clifton Beach closure and motor camp", url: "https://www.hastingsdc.govt.nz/hastings/beaches/clifton-beach/" },
    { label: "Hastings District Council: overnight parking for self-contained vehicles", url: "https://www.hastingsdc.govt.nz/services/parking/overnight-parking-for-self-contained-vehicles/" },
    { label: "DOC: Lake Tūtira campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/hawkes-bay/places/tutira-area/things-to-do/lake-tutira-campsite/" },
    { label: "DOC: Waikari River Mouth campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/hawkes-bay/places/waikare-river-area/things-to-do/waikare-river-mouth-campsite/" },
    { label: "DOC: Kuripapango (Ox Bow) campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/hawkes-bay/places/kaweka-forest-park/things-to-do/campsites/kuripapango-ox-bow-campsite/" },
    { label: "Napier City Council: freedom camping rules", url: "https://www.napier.govt.nz/napier/freedom-camping/information/" },
    { label: "Kennedy Park Resort", url: "https://www.kennedypark.co.nz" },
    { label: "Kennedy Park Resort: powered campsites", url: "https://www.kennedypark.co.nz/accommodation/powered-campsites/" },
    { label: "Kennedy Park Resort: non-powered campsites", url: "https://www.kennedypark.co.nz/accommodation/non-powered-campsites/" },
    { label: "Westshore Holiday Park", url: "https://www.westshoreholidaypark.co.nz" },
    { label: "Napier Beach TOP 10 Holiday Park", url: "https://napierbeach.co.nz" },
    { label: "Napier Beach TOP 10: powered sites", url: "https://napierbeach.co.nz/accommodation/powered-sites/" },
    { label: "Waipatiki Beach Holiday Park", url: "https://www.waipatikibeach.co.nz" },
    { label: "Hastings TOP 10 Holiday Park", url: "https://www.hastingstop10.co.nz" },
    { label: "Havelock North Holiday Park", url: "https://www.havelocknorthholidaypark.co.nz" },
    { label: "DOC: Cape Kidnappers/Te Kauwae-a-Māui route", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/hawkes-bay/places/cape-kidnappers-gannet-reserve/cape-kidnappers-walking-track/" },
    { label: "DOC: Cape Kidnappers/Te Kauwae-a-Māui Gannet Reserve", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/hawkes-bay/places/cape-kidnappers-gannet-reserve/" },
    { label: "OSRM routing on OpenStreetMap data (computed 22 December 2026)", url: "https://project-osrm.org/" },
  ],
});

export { article };
export default article;
