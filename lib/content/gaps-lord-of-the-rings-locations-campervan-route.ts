import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Lord of the Rings locations by campervan, written on 23 December 2026. Locations are from DOC's and
 * Tourism New Zealand's film location pages; prices and rules are from the pages in `sources`, read
 * that day; distances are OSRM routing on OpenStreetMap data computed that day.
 * docs/growth/seasonal/lord-of-the-rings-locations-campervan-route-facts.md records what each page said.
 */
export const faq = [
  ["Can you visit Hobbiton without a tour?", "No. The Hobbiton Movie Set near Matamata is only open to guided tours. The Signature Tour is $130 an adult for about 2.5 hours, so book before you drive there."],
  ["Where is Edoras in New Zealand?", "Mount Sunday, in the Rangitata valley in the Canterbury high country. Park on Hakatere Potts Road, about 48 km west of Mount Somers, and walk the track, about 30 minutes each way. No dogs."],
  ["Can you see Lord of the Rings locations from Queenstown?", "Yes. The Argonath site at the Kawarau Suspension Bridge, the Ford of Bruinen at Arrowtown, Twelve Mile Delta and the Glenorchy end of Lake Wakatipu are all within a day of town."],
  ["Which Lord of the Rings locations are near Wellington?", "Mount Victoria for the Hobbiton woods, Harcourt Park for Isengard's gardens, the Hutt River for the Anduin and Kaitoke Regional Park for Rivendell. Putangirua Pinnacles in the Wairarapa was the Dimholt Road."],
  ["How many days do you need for a Lord of the Rings road trip?", "About two weeks for both islands, with around 1,830 km of driving plus side trips and a Cook Strait ferry. With one week, choose one island."],
] as const;

export const article = a({
  slug: "lord-of-the-rings-locations-campervan-route",
  publishAt: "2027-02-06",
  title: "Lord of the Rings Locations by Campervan 2027: Route and Camps",
  description: "Lord of the Rings locations in New Zealand by campervan: Hobbiton, Mordor, Rivendell, Edoras and Glenorchy, the driving legs, DOC camps from $10 an adult and what to book.",
  category: "Road trips",
  region: "New Zealand",
  places: ["Matamata", "Tongariro National Park", "Wellington", "Mount Sunday", "Twizel", "Queenstown", "Glenorchy", "Mavora Lakes"],
  imageAlt: "Mount Sunday, a rocky golden hill in the Rangitata valley used as Edoras, with a long bare mountain range behind it",
  related: ["auckland-to-waitomo-hobbiton-drive-guide", "queenstown-glenorchy-camping", "cook-strait-ferry-campervan-guide", "camping-in-twizel", "camping-in-te-anau", "camping-in-queenstown", "camping-in-wellington"],
  hubs: ["camping/canterbury", "camping/otago", "camping/fiordland"],
  intro:
    "You can reach the best known Lord of the Rings locations in one campervan trip of about two weeks: Hobbiton near Matamata, Mordor around Mount Ruapehu, Rivendell and Isengard near Wellington, Edoras at Mount Sunday, and the Queenstown, Glenorchy and Mavora Lakes scenery. Hobbiton and the Pelennor Fields need a tour. Most of the rest are on public conservation land, parks or roadside viewpoints, with cheap DOC campsites close by.",
  sections: [
    s("The route: Lord of the Rings locations north to south", [
      "Drive it north to south, from Auckland to Te Anau, and take the ferry from Wellington to Picton in the middle. It is about 1,830 km of driving by car before side trips, which is almost 25 hours behind the wheel, so allow two weeks and longer if you want to walk. In a campervan, add time to every leg.",
      "Short on days? Do one island. The North Island gives you Hobbiton, Mordor and the Wellington sites in about five days, and the South Island gives you Edoras and the mountain scenery most people picture, in about a week. Our Cook Strait ferry campervan guide covers booking the crossing, which you should do early in summer.",
    ], ["About 1,830 km plus side trips", "Two weeks for both islands", "Book the ferry early"], {
      caption: "Main driving legs by car without stops, from OSRM routing on OpenStreetMap data computed on 23 December 2026, rounded. The ferry crossing is not included.",
      head: ["Leg", "Distance", "Driving time", "What you see"],
      rows: [
        ["Auckland to Hobbiton", "165 km", "2 h", "The Shire"],
        ["Hobbiton to Ohakune", "242 km", "3 h 15", "Mordor and Ithilien"],
        ["Ohakune to Kaitoke", "287 km", "3 h 55", "Rivendell"],
        ["Kaitoke to Wellington", "42 km", "40 min", "Isengard, Mount Victoria"],
        ["Picton to Mount Sunday", "488 km", "6 h 45", "Edoras"],
        ["Mount Sunday to Twizel", "236 km", "3 h 20", "Pelennor Fields"],
        ["Twizel to Queenstown", "199 km", "2 h 35", "Argonath, Arrowtown"],
        ["Queenstown to Te Anau", "171 km", "2 h 15", "Fangorn, the Anduin"],
      ],
    }),
    s("Hobbiton and the Shire", [
      "Start at Hobbiton, a permanent set you can walk through, and book it first. It is only open by guided tour, which leaves from The Shire's Rest at 501 Buckland Road, Matamata, takes about 2.5 hours and includes the bus to the set. Arrive 20 minutes early.",
      "The Signature Tour is $130 for an adult, $65 for ages 11 to 17 and $332 for a family of two adults and two youth, with under 11s free but still needing a ticket. Two adults pay $260. Book before you plan the days around it, especially over summer. For the drive from Auckland with Waitomo added, see our Auckland to Waitomo and Hobbiton drive guide.",
    ], ["Guided tours only", "$130 an adult", "Arrive 20 minutes early"]),
    s("Mordor and Ithilien around Mount Ruapehu", [
      "Head to Tongariro National Park for Mordor: Mount Ngāuruhoe was altered digitally to make Mount Doom, and the Whakapapa and Tūkino ski fields on Ruapehu stood in for the Emyn Muil and the Gates of Mordor. Tawhai Falls, the Forbidden Pool, is about a 10 minute walk from a car park roughly 4 km from Whakapapa Village. Near Ohakune, the Mangawhero River was used for Gollum's fishing in Ithilien, reached from the Ohakune Mountain Road.",
      "Two DOC campsites make good bases, both $18 an adult, $9 a child, booking required, and no dogs. Mangawhero is 2 km from Ohakune on the Mountain Road, with 12 sites and 6 that take campervans. Mangahuia is off State Highway 47, 6 km east of National Park village, with 21 sites and 15 that take campervans. Small sites go quickly, so book before you arrive.",
      "Read your hire agreement before you drive up a ski field road: Britz, for one, does not allow its campervans on ski field access roads from 1 June to 31 October.",
    ], ["Ngāuruhoe is Mount Doom", "Book Mangawhero or Mangahuia", "No dogs in the national park"]),
    s("Rivendell, Isengard and the Wellington sites", [
      "Wellington is the densest stop on the route, so give it two nights. Kaitoke Regional Park, about 45 minutes north of the city, was Rivendell, and the filming site is just over the bridge from the car park. Harcourt Park in Upper Hutt became the gardens of Isengard, the Hutt River between Moonshine and Tōtara Park was the Anduin, and the forest on Mount Victoria, walking distance from the city centre, was where the hobbits hid from the Black Riders.",
      "Kaitoke also has a campground, with unpowered sites at $12 an adult a night and six powered sites at $24, paid at the machines on arrival with no bookings. Dogs are welcome under control, and there is no dump station. Film fans also visit Wētā Workshop in Miramar, where the 90 minute tour costs from $63 online.",
      "Add a day for Putangirua Pinnacles in the Wairarapa, the eerie spires that were the Dimholt Road to the Paths of the Dead. It is about two hours' drive from Wellington, and DOC's campsite beside the reserve costs $10 an adult, booked in advance, with 50 non-powered sites. The tap water there is not safe to drink and is not always on, so carry your own.",
    ], ["Kaitoke is Rivendell", "Wētā Workshop from $63", "Putangirua needs your own water"]),
    s("Edoras, the Pelennor Fields and the South Island", [
      "Mount Sunday is the highlight of the South Island leg: it was Edoras, and nothing built remains, only the hill in a wide valley with mountains around it. The track starts on Hakatere Potts Road, about 48 km west of Mount Somers, and is 1.5 km and about 30 minutes each way. It is graded moderate, and dogs are not allowed. Lake Clearwater, nearby, has a camping ground near the boat ramp with toilets, an honesty box, and water that must be boiled, also with no dogs.",
      "Near Twizel, the Pelennor Fields battle was filmed on private land, so go with a tour booked in Twizel rather than looking for a gate. Our camping in Twizel guide has the places to sleep.",
      "If you have extra days at the top of the island, Tākaka Hill west of Nelson was Chetwood Forest, and Jens Hansen in Nelson, the goldsmith who made the rings for the films, displays one of the originals.",
    ], ["Park and walk at Mount Sunday", "Pelennor is private: take a tour", "Boil the water at Lake Clearwater"]),
    s("Queenstown, Glenorchy and Mavora Lakes", [
      "Base at Twelve Mile Delta, 12 km west of Queenstown: it was the Ithilien camp where Sam cooks rabbit, it has 100 non-powered sites at $18 an adult and $9 a child, and it takes no bookings. Dogs stay on a leash. From Queenstown, the Kawarau Suspension Bridge off Chard Road was the Argonath, with the pillars added by computer, and Arrowtown has a walk to the Ford of Bruinen on the Arrow River.",
      "Drive to Glenorchy for the slopes of Mount Earnslaw and, on the road to Paradise, the beech forest that stood for Lothlórien, with Isengard filmed at Dan's Paddock nearby. Our Queenstown to Glenorchy camping guide covers the camps along that road. The flood at the ford was filmed in Skippers Canyon, a road that hire campervans such as Britz's may not use, so leave it or take a tour.",
      "South of Queenstown, the Mavora Lakes were Nen Hithoel and part of the Fellowship's leaving of Lothlórien. The DOC campsite has 60 tent and non-powered sites at $10 an adult, booked ahead, and it is 39 km of gravel from State Highway 94. Ask your hire company first, because some need permission for long unsealed roads. Around Te Anau, Takaro Road was Fangorn Forest and the Waiau River played the Anduin. Our camping in Te Anau guide covers where to sleep at the end of the route.",
    ], ["Twelve Mile Delta: no bookings", "Skip Skippers in a hire van", "Ask before the Mavora gravel"]),
    s("Camps and costs for two", [
      "Budget a few hundred dollars for the tours and very little for DOC camps. Two adults pay from $386 for Hobbiton and Wētā Workshop together. A night at most of the sites above costs $20 to $48 for two, and Lake Clearwater is by honesty box.",
      "Most of these camps are basic, so plan showers, dumping waste and filling water around holiday parks on the way. Summer nights can fill at DOC sites that take bookings, and Twelve Mile Delta takes no bookings, so arrive by mid afternoon.",
    ], ["From $386 for the two tours", "DOC nights from $20 for two", "Mix in holiday parks for showers"], {
      caption: "Nightly price for two adults in an unpowered site unless noted, from DOC, Greater Wellington and Ashburton District pages read on 23 December 2026.",
      head: ["Camp", "Near", "Cost for two", "Booking"],
      rows: [
        ["Mangawhero", "Ohakune", "$36", "Required"],
        ["Mangahuia", "National Park", "$36", "Required"],
        ["Kaitoke", "Rivendell", "$24, powered $48", "None"],
        ["Putangirua Pinnacles", "Dimholt Road", "$20", "Required"],
        ["Lake Clearwater", "Edoras", "Honesty box", "None stated"],
        ["Twelve Mile Delta", "Queenstown", "$36", "None"],
        ["Mavora Lakes", "Nen Hithoel", "$20", "Required"],
      ],
    }),
    s("Planning your Lord of the Rings trip in KiwiCamping", [
      "KiwiCamping maps DOC campsites, holiday parks, huts and dump stations on both islands. Save each location's nearest camp, add them to a trip in driving order, and it shows the distance between each pair and a forecast for each, which helps before the walk at Mount Sunday.",
      "The app does not mark film sites, take bookings or track closures, so keep the DOC location list and NZTA's Journey Planner open too. It is an iPhone app.",
    ], ["Save the camps in order", "Forecast at each stop", "Check closures on the day"], undefined, true),
  ],
  faq,
  sources: [
    { label: "DOC: Lord of the Rings locations", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/lord-of-the-rings-locations/" },
    { label: "Tourism New Zealand: The Lord of the Rings filming locations", url: "https://www.newzealand.com/nz/feature/the-lord-of-the-rings-trilogy-filming-locations/" },
    { label: "DOC: history of Tongariro National Park", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/central-north-island/places/tongariro-national-park/history-of-tongariro-national-park/" },
    { label: "Hobbiton Movie Set: Signature Tour", url: "https://www.hobbitontours.com/experiences/hobbiton-movie-set-tour/" },
    { label: "Wētā Workshop: Wellington tour", url: "https://www.wetaworkshop.com/tours/wellington/experiences/tour" },
    { label: "DOC: Mangawhero Campsite", url: "https://www.doc.govt.nz/mangawhero-campsite" },
    { label: "DOC: Mangahuia Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/central-north-island/places/tongariro-national-park/things-to-do/campsites/mangahuia-campsite/" },
    { label: "Greater Wellington: Kaitoke Regional Park", url: "https://www.gw.govt.nz/parks/kaitoke-regional-park/" },
    { label: "DOC: Putangirua Pinnacles Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/wairarapa/places/putangirua-pinnacles-scenic-reserve/things-to-do/putangirua-pinnacles-campsite/" },
    { label: "DOC: Mount Sunday Track", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/hakatere-conservation-park/things-to-do/tracks/mount-sunday-track/" },
    { label: "Ashburton District Council: Lake Camp and Clearwater", url: "https://www.ashburtondc.govt.nz/community-facilities/ashburton-district/lakes-camp-and-clearwater" },
    { label: "DOC: Twelve Mile Delta Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/otago/places/queenstown-area/things-to-do/twelve-mile-delta-campsite/" },
    { label: "DOC: Mavora Lakes Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/southland/places/mavora-lakes-conservation-park/things-to-do/mavora-lakes-campsite/" },
    { label: "Britz: road restrictions in New Zealand", url: "https://britz.com/nz/en/travel-info/road-restrictions" },
    { label: "OSRM routing on OpenStreetMap data (computed 23 December 2026)", url: "https://project-osrm.org/" },
  ],
});

export default article;
