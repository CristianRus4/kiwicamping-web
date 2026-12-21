import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Nelson as a camping base, written on 22 December 2026. Every rule, fee and date is from the pages in
 * `sources`, read that day; distances are OSRM routing on OpenStreetMap data computed that day;
 * climate figures are NIWA's 1991 to 2020 normals for Nelson.
 * docs/growth/seasonal/camping-in-nelson-facts.md records what each page said and what could not be confirmed.
 */
export const faq = [
  ["Where is the best place to camp in Nelson?", "For the beach, Tāhuna Beach Holiday Park, 4.5 km from the centre. To walk into town, Nelson City TOP 10 on Vanguard Street. For a river valley with a dog, Maitai Valley Camp, 6 km out. For bush and quiet without one, Brook Valley Holiday Reserve."],
  ["Is there free camping in Nelson?", "Only at the council's signed car parks, mostly for certified self-contained vehicles, for 2 nights in a row and no more than twice a calendar month. Buxton car park also has 10 spaces for vehicles that are not self-contained. Our freedom camping in Nelson guide has the detail."],
  ["Can you camp in Nelson with a dog?", "Yes at Maitai Valley Camp, which is dog friendly. Tāhuna Beach takes dogs in its Green Zone from 1 February to 19 December only. Brook Valley and DOC's Kerr Bay campsite do not allow dogs. Ask Nelson City TOP 10 and Cable Bay before you book."],
  ["How much does camping in Nelson cost?", "For two adults, about $40 to $80 a night: $40 to $60 at Brook Valley, $54 to $75 at Mapua Holiday Park in high season, $54 to $60 at DOC's Kerr Bay, and $74 in a tent or $80 powered at Tāhuna Beach for a night in early March. Maitai Valley's booking page starts at $20 unpowered and $30 powered."],
  ["How many days do you need in Nelson?", "Two or three nights is a good base: a day in town and at Tāhunanui Beach, a day for Abel Tasman and a spare one for the hills or Mapua. Stay longer if you want Nelson Lakes as well."],
] as const;

export const article = a({
  slug: "camping-in-nelson",
  publishAt: "2027-01-18",
  title: "Camping in Nelson 2027: Tāhuna Beach, Maitai Valley, Brook Valley and More",
  description: "Where to camp in Nelson in 2027: Tāhuna Beach 4.5 km from town, Maitai and Brook valleys, Nelson City TOP 10, Mapua and Nelson Lakes, with prices, dog rules and dump station.",
  category: "Camping guides",
  region: "Nelson Tasman",
  places: ["Nelson", "Tāhunanui", "Maitai Valley", "Brook Valley", "Cable Bay", "Mapua", "St Arnaud"],
  imageAlt: "The Maitai River running low over pale gravel through central Nelson, with a wooded hill, low buildings and a blue summer sky behind",
  related: ["freedom-camping-nelson", "nelson-abel-tasman-golden-bay", "picton-to-nelson-drive-guide", "christchurch-to-nelson-drive-guide", "abel-tasman-coast-track-campsites-2026-27", "freedom-camping-tasman-2026", "dogs-camping-new-zealand", "holiday-parks-new-zealand-guide"],
  hubs: ["camping/nelson-tasman"],
  intro:
    "Camp at Tāhuna Beach Holiday Park if you want the sand at your door, at Nelson City TOP 10 if you want to walk into town, and at Maitai Valley or Brook Valley if you want trees and a river valley within 10 minutes of the centre. All four are close enough to use Nelson as a base for Abel Tasman, Mapua and Nelson Lakes. For two adults, expect about $40 to $80 a night, and less at Maitai Valley, where prices start at $20.",
  sections: [
    s("Which Nelson camp to choose", [
      "Choose by what you want next to you. Tāhunanui is for the beach and families, Vanguard Street is for supermarkets and cafes on foot, the two valleys are for quiet, and Cable Bay or Mapua suit you if you would rather sleep by the water away from the city.",
      "Prices are for two adults a night as each camp's own site showed them on 22 December 2026, and peak rates and minimum stays can change what you pay. To estimate each journey from the middle of Nelson city, we ran the OSRM route planner over OpenStreetMap roads that day and rounded its result. Allow longer in a campervan.",
    ], ["Tāhunanui: beach and families", "Vanguard Street: walk to town", "Maitai and Brook: valley quiet"], {
      caption: "Camps at and near Nelson. Prices are from each camp's own site, read on 22 December 2026, and drive times are from central Nelson.",
      head: ["Camp", "Two adults a night", "Drive from the centre", "Dogs"],
      rows: [
        ["Tāhuna Beach Holiday Park", "Powered $80, tent $74 (3 March 2027)", "About 5 km, 8 min", "1 February to 19 December"],
        ["Nelson City TOP 10", "Powered $70, small tent site $55 (February)", "About 2 km, 4 min", "Call first"],
        ["Maitai Valley Camp", "From $30 powered, $20 unpowered", "About 6 km, 10 min", "Welcome"],
        ["Brook Valley Holiday Reserve", "Powered $60, unpowered $40", "About 5 km, 8 min", "Not allowed"],
        ["Cable Bay Holiday Park", "Ask the park", "About 17 km, 17 min", "Check first"],
        ["Mapua Holiday Park", "Powered $73, tent $54 (high season)", "About 32 km, 35 min", "Ask the park"],
        ["DOC Kerr Bay, Nelson Lakes", "Powered $60, unpowered $54", "About 87 km, 1 h 20", "Not allowed"],
      ],
    }),
    s("Tāhuna Beach Holiday Park", [
      "Tāhuna Beach Holiday Park at 70 Beach Road is the big beachside one, with more than 500 campsites over 54 acres beside Tāhunanui Beach, 4.5 km from the city. The sites are split into five colour zones, most with their own kitchen, bathroom and laundry, and there are powered and unpowered sites, cabins and motels. Dump stations are free for guests.",
      "Book ahead for the holidays. The park's peak season runs from 26 December to 9 January, minimum stays can apply then and on public holiday weekends, and campsite stays are capped at 30 days unless management agrees otherwise. Check-in is from 2 pm and check-out is by 10 am. For Wednesday 3 March 2027, its booking page showed $80 for a powered site and $74 for an unpowered one for two adults. Rates differ by season, so price your own dates.",
      "The dog rule catches people out. Pets are allowed in the Green Zone (camping only) and a few units from 1 February to 19 December, with a two dog limit, and there are no pets at all from 20 December to 31 January. Pet bookings have to be made with the park directly.",
    ], ["500 plus sites by the beach", "Peak 26 December to 9 January", "No pets 20 December to 31 January"]),
    s("Nelson City TOP 10 and the two valleys", [
      "Nelson City TOP 10 at 230 Vanguard Street is the closest holiday park to the city, within easy walking distance of shops, supermarkets and Nelson Hospital. It has powered and unpowered sites, cabins and motel units, a communal kitchen, laundry, a playground and a dump station. You can arrive from 2 pm, and departures are due by 10 am. Pets are by arrangement, so ring before booking. For two nights in mid-February 2027 a powered site worked out at $70 a night for two, and a small tent site with no car parking at $55.",
      "Maitai Valley Camp is 6 km from the centre in a bush-like setting by the river, with a natural swimming hole and a sauna run by a separate business on site. It is dog friendly and has a dump station, and showers cost $2 for 6 minutes. It runs on Penny, so you book online and your vehicle registration opens the gate. Its booking page started at $30 a night for powered sites and $20 for unpowered ones.",
      "Brook Valley Holiday Reserve at 600 Brook Street is about 5 km and 10 minutes from town, next to the Brook Waimārama Sanctuary, and the number 4 eBus stops there. Camping is $30 an adult powered or $20 unpowered, $10 a child aged 6 to 14, with showers at $2 for 8 minutes. No dogs are allowed.",
    ], ["TOP 10: walk to the shops", "Maitai: dogs, swimming hole", "Brook: sanctuary next door"]),
    s("Further out: Cable Bay, Mapua and Nelson Lakes", [
      "Cable Bay Holiday Park is 17 km north of Nelson, with powered and non-powered sites in a sheltered spot backed by native bush, a full kitchen, hot showers and laundry. Ask for current rates when you ring, and check with the owners before you bring a dog.",
      "Mapua Holiday Park, about 35 minutes west, is the choice for a beachfront site with a village nearby. Its high season rates for two are $75 for a waterfront powered site, $73 for other powered sites and $54 for a tent site, with a two night minimum on camping. Mapua is in Tasman District, so its freedom camping rules differ from Nelson's.",
      "For a lake and beech forest, DOC's Kerr Bay Campsite at St Arnaud sits on Lake Rotoiti, 500 m from the village shop. It has 15 unpowered and 10 powered sites, takes campervans and is open all year, but bookings are required all year. From 19 October to 30 April adults pay $27 unpowered or $30 powered, and children half. No dogs and no fires. There is a sewage dump station by the cooking shelter.",
    ], ["Cable Bay: 17 km north", "Mapua: 2 night minimum", "Kerr Bay: book, no dogs"]),
    s("Freedom camping for self-contained vehicles", [
      "Nelson City Council lets certified self-contained vehicles stay at signed car parks: Wakapuaka Reserve (3 spaces), Buxton (20), Montgomery (31, not on Friday or Saturday nights), QEII Drive Gardens (sealed area only) and Wakatu (19). Buxton also has 10 spaces for vehicles that are not self-contained. The limit everywhere is 2 nights in a row, and no more than twice in a calendar month, on a first come, first served basis.",
      "Breaking the rules can cost a $400 fine. Our freedom camping in Nelson guide covers what is off limits. Montgomery car park's toilet block also has cheap showers, lockers and laundry, which is handy if you are in the middle of town without a site.",
    ], ["2 nights, twice a month", "Montgomery: not Friday or Saturday", "$400 fine"]),
    s("Dump stations and getting here", [
      "Nelson's free public dump station is at the NPD service station on St Vincent Street, and it takes grey and black water. The Pascoe Street Transfer Station takes recycling for free, and Tasman District has more free dump stations.",
      "From the Cook Strait ferry, Picton to Nelson is about 107 km and 1 h 55 by Queen Charlotte Drive or 143 km and 2 h 10 through Blenheim by car, as our Picton to Nelson drive guide sets out. From the south, the Christchurch to Nelson drive guide covers the roads. West of town, our Nelson, Abel Tasman and Golden Bay guide takes you on past Motueka to the national park.",
    ], ["Dump station: St Vincent Street", "Recycling at Pascoe Street", "Picton is about 2 hours"]),
    s("When to camp in Nelson", [
      "Summer is the time for tents, with January and February the warmest months. NIWA's averages give daily highs of 22.5 and 22.7 degrees and lows of 13.7. Winter nights drop to about 3 degrees, so a powered site and a heater earn their price then. Rain is spread fairly evenly through the year, about 980 mm in all, and Nelson averages around 2,500 hours of sunshine.",
      "Over Christmas and New Year, book Tāhuna Beach, Nelson City TOP 10 and Kerr Bay as early as you can. Outside the holidays you can often decide closer to the day, but keep a second choice for weekends and events.",
    ], ["Warmest in January and February", "Cold winter nights", "Book early for the holidays"], {
      caption: "NIWA climate normals for Nelson, 1991 to 2020, rounded.",
      head: ["Month", "Average high", "Average low", "Rain"],
      rows: [
        ["December", "20.9 °C", "12.5 °C", "93 mm"],
        ["January", "22.5 °C", "13.7 °C", "73 mm"],
        ["February", "22.7 °C", "13.7 °C", "63 mm"],
        ["March", "21.2 °C", "11.7 °C", "71 mm"],
        ["June", "13.4 °C", "3.5 °C", "100 mm"],
        ["July", "12.7 °C", "2.6 °C", "79 mm"],
      ],
    }),
    s("Planning Nelson camping in KiwiCamping", [
      "KiwiCamping maps holiday parks, DOC campsites and dump stations around Nelson and Tasman. Put your Nelson, Mapua and St Arnaud nights into one trip to compare how far apart they are and what weather is due at all three.",
      "The app does not take bookings, so book with the park or DOC, and read the council's page before you park. It is an iPhone app.",
    ], ["Stops in driving order", "Forecast at each stop", "Book with the park or DOC"], undefined, true),
  ],
  faq,
  sources: [
    { label: "OSRM routing on OpenStreetMap data (computed 22 December 2026)", url: "https://project-osrm.org/" },
    { label: "Nelson City Council: responsible freedom camping", url: "https://www.nelson.govt.nz/5community/2recreation/responsible-camping" },
    { label: "Tāhuna Beach Holiday Park: terms and conditions", url: "https://tahuna.nz/terms-conditions/" },
    { label: "Tāhuna Beach Holiday Park: pet policy", url: "https://tahuna.nz/pet-policy/" },
    { label: "Nelson City TOP 10 Holiday Park", url: "https://top10.co.nz/park/nelson-tasman/nelson-city-top-10-holiday-park/" },
    { label: "Maitai Valley Camp", url: "https://maitaivalley.co.nz/" },
    { label: "Brook Valley Holiday Reserve: accommodation and rates", url: "https://www.brookvalleyholidayreserve.nz/accommodation" },
    { label: "Cable Bay Holiday Park", url: "https://www.cablebayfarm.co.nz/campground.html" },
    { label: "Mapua Holiday Park: rates", url: "https://nelsonholiday.co.nz/accommodation-2/" },
    { label: "DOC: Kerr Bay Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/nelson-tasman/places/nelson-lakes-national-park/things-to-do/campsites/kerr-bay-campsite/" },
    { label: "NIWA: climate data, Nelson normals 1991 to 2020", url: "https://niwa.co.nz/climate-and-weather/climate-data-and-activities" },
  ],
});

export default article;
