import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Dunedin as a camping base, written on 23 December 2026. Every fee and rule is from the pages in
 * `sources`, read that day; distances are OSRM routing on OpenStreetMap data computed that day;
 * climate figures are NIWA's 1991 to 2020 normals for Dunedin (Musselburgh).
 * docs/growth/seasonal/camping-in-dunedin-facts.md records what each page said and what could not be confirmed.
 */
export const faq = [
  ["Where is the best place to camp in Dunedin?", "For the city and the beach, Dunedin Holiday Park at St Kilda. For wildlife and a quieter night, Portobello Village Tourist Park on the Otago Peninsula. For a cheaper beach stay with the city within reach, Waikouaiti Beach Motor Camp, about 40 minutes north."],
  ["How much does it cost to camp in Dunedin?", "For two adults, Dunedin Holiday Park was $57 unpowered and $69 powered for 16 February 2027. Portobello lists $50 unpowered and $56 powered, and Waikouaiti $35 and $37. DOC's Trotters Gorge is $30."],
  ["Can you freedom camp in Dunedin?", "Yes, with limits. Certified self-contained vehicles can stay up to two nights on most sealed or gravelled council parking land. Tents may only freedom camp in the marked area at Warrington Domain, and vehicles that are not self-contained have three council sites."],
  ["How many days do you need in Dunedin?", "Three nights suits most people: one day for the city, one for the Otago Peninsula and one for Tunnel Beach and the coast. Two nights works if you skip the last."],
  ["Is there a dog friendly campground in Dunedin?", "Yes. Portobello Village Tourist Park welcomes dogs on a lead. Dunedin Holiday Park takes pets only by prior arrangement, and they sleep in your vehicle. Lake Waihola takes well behaved dogs if you tell the park when you book."],
  ["When is the best time to visit Dunedin?", "December to March for the warmest weather. February days average about 19°C, so bring warm layers even in summer."],
] as const;

export const article = a({
  slug: "camping-in-dunedin",
  publishAt: "2027-01-24",
  title: "Camping in Dunedin 2027: Holiday Parks, Peninsula Sites and Prices",
  description: "Camping in Dunedin in 2027: tent sites for two from $50 on the Otago Peninsula and $57 by St Kilda beach, Waikouaiti from $35, DOC, freedom camping and dogs.",
  category: "Camping guides",
  region: "Otago",
  places: ["Dunedin", "St Kilda", "Portobello", "Otago Peninsula", "Waikouaiti", "Lake Waihola", "Moeraki"],
  imageAlt: "Dunedin seen across the upper Otago Harbour from the hills of the Otago Peninsula, with pine trees in the foreground and a clear sky",
  related: ["freedom-camping-dunedin-2026", "dunedin-3-days-campervan", "christchurch-to-dunedin-drive-guide", "dunedin-to-queenstown-drive-guide", "southern-scenic-route-camping"],
  hubs: ["camping/otago"],
  intro:
    "Camp at Dunedin Holiday Park in St Kilda if you want the city and a surf beach, and at Portobello Village Tourist Park if the Otago Peninsula's wildlife is why you came. For two adults, a tent site is $57 at St Kilda on a February night and $50 at Portobello. Waikouaiti, about 40 minutes north, is cheaper again at $35.",
  sections: [
    s("Which Dunedin campground to choose", [
      "Stay in St Kilda for convenience, on the peninsula for wildlife and quiet, and out of town for a lower price. Dunedin City Council says there are no DOC campsites within the city area, so the DOC option is a drive north.",
      "Prices below are for two adults a night. Dunedin Holiday Park's are for 16 February 2027; the others are the rates each park or DOC listed on 23 December 2026, and they can change. Drives are by car from the Octagon.",
    ], ["St Kilda: city and beach", "Portobello: peninsula wildlife", "Waikouaiti: cheaper, by the sea"], {
      caption: "Campgrounds in and around Dunedin, prices for two adults a night. Lake Waihola charges per person, so its figures are two adults added together.",
      head: ["Camp", "Powered", "Unpowered", "Drive", "Dogs"],
      rows: [
        ["Dunedin Holiday Park, St Kilda", "$69", "$57", "About 5 km, 10 min", "Arrange first"],
        ["Portobello Village Tourist Park", "$56", "$50", "About 19 km, 25 min", "On a lead"],
        ["Waikouaiti Beach Motor Camp", "$37", "$35", "About 43 km, 40 min", "Ask the camp"],
        ["Lake Waihola Holiday Park", "$50", "$48", "About 41 km, 35 min", "Tell them when booking"],
        ["DOC Trotters Gorge, Moeraki", "None", "$30", "About 66 km, 1 h", "On a leash"],
      ],
    }),
    s("Dunedin Holiday Park, St Kilda", [
      "Dunedin Holiday Park at 41 Victoria Road is the easy choice for a first visit: beside St Kilda Beach, about 5 km from the Octagon, with a bus stop outside the gate. It has powered and unpowered sites, cabins, units and motels, communal kitchens, coin laundry, free barbecues and a dump station.",
      "For 16 February 2027 it showed a powered site at $69, an unpowered site at $57, a small cabin for two at $112 and a TV cabin at $123. Public holidays carry a two night minimum, and there is a $30 fee for any cancellation.",
      "Pets are allowed only by arrangement. They may not go in any room or building and must sleep in your vehicle or trailer, so ring before you turn up with a dog.",
    ], ["Beside St Kilda Beach", "Bus to the city from the gate", "Two night minimum on public holidays"]),
    s("Camping on the Otago Peninsula", [
      "Portobello Village Tourist Park is the peninsula's campground to plan around, a small park at 27 Hereweka Street in Portobello village. It lists powered sites at $34 for the first adult and $22 for each extra one, unpowered sites at $30 and $20, children aged 5 to 15 at $15 powered and $13 unpowered, and a cabin for two at $110. Showers are included, and it has a kitchen, coin laundry and a dump point.",
      "Book ahead: the park asks for full payment when you book, and a cancellation inside 14 days costs one night. From October to March check-in is from 1 pm to 9 pm. Going on a night penguin tour? Check in on your way past.",
      "The Royal Albatross Centre at Taiaroa Head is about 12 km further out. Its one hour Albatross Classic tour is from $71.55 for an adult and $15.78 for a child aged 5 to 17, and it is worth booking. Do not count on freedom camping out here: the council marks zones on the peninsula where the only camping allowed is in licensed holiday parks.",
    ], ["Portobello: book and pay ahead", "Albatross tour from $71.55", "Peninsula has no-camping zones"]),
    s("Cheaper camps north and south", [
      "Waikouaiti Beach Motor Camp is the value pick: $37 for two on a powered site, $35 unpowered and cabins from $73. It is at the end of Beach Street in Waikouaiti, five minutes' walk from a white sand beach, with a kitchen, coin laundry, a playground and a dump station. You book through a form on its website and it confirms the rate. Come here if you are driving down from Christchurch and want to visit the city the next morning.",
      "Lake Waihola Holiday Park, south of the city beyond the airport, charges $25 per person on a powered site and $24 unpowered, with cabins from $90. It suits a last night before an early flight or the road south. Dogs need to be registered and vaccinated, with proof, and are not allowed in cabins.",
      "DOC's Trotters Gorge Campsite, south of Moeraki, has 10 tent sites in a bush setting with two riverside tracks, $15 an adult and $7.50 a child, and you must book. Fires are banned, and the vehicle gate is shut in winter. The council also lists camping grounds at Brighton, Taieri Mouth and Middlemarch and a caravan park in Mosgiel: ring them for rates.",
    ], ["Waikouaiti: $35 for two, unpowered", "Waihola: handy for the airport", "Trotters Gorge: book first"]),
    s("Freedom camping in Dunedin", [
      "Freedom camping is legal here only in the right vehicle or the right place. A certified self-contained vehicle can stay on most gravelled or sealed council parking land for two nights at one location, leaving by 8.30 am. Without certification you have three sites: Warrington Domain, Ocean View Recreation Reserve and, from 1 November to 30 April, the Thomas Burns Street car park. Tents are allowed only at Warrington, where you leave by noon.",
      "Read the signs when you arrive and have a second site in mind, as these fill. The council warns of fines up to $800. Our freedom camping in Dunedin guide has the details.",
    ], ["Two nights at any one spot", "Tents: Warrington only", "No fires"]),
    s("Things to do in Dunedin from your campsite", [
      "Start with the free museum on the list: Toitū Otago Settlers Museum is open 10 am to 5 pm daily with free admission. Tūhura Otago Museum is free for New Zealand residents, while international visitors aged 18 and over pay from $20 for the galleries.",
      "Tunnel Beach is the walk to do: 2.6 km return, about an hour, down a steep path and through a carved tunnel to a small beach. The car park is 15 minutes from town, free for campervans, open 8 am to 9 pm from September to March, and busy in summer. No dogs. Keep at least 20 m from any sea lion, there or on the peninsula beaches.",
      "Larnach Castle, about 9 km from Portobello, costs $50 an adult for the castle and gardens or $25 for the gardens alone. For a full day-by-day order, see our Dunedin in 3 days guide.",
    ], ["Toitū: free", "Tunnel Beach: allow an hour", "20 m from sea lions"]),
    s("Beaches and swimming", [
      "Swim between the flags at St Clair or St Kilda, which the council says have surf patrols through summer. Brighton, to the south-west, and Warrington, to the north, also have patrols, at busy times or in summer. Tomahawk and Smaills are for walking and watching wildlife rather than a family swim.",
      "If the sea is too cold, St Clair Hot Salt Water Pool sits at the south end of the beach, heated to 28°C, at $9.20 an adult, $4.30 a child and $19.80 a family. The season runs to 11 April 2027, with the pool closed for swimming from 11 to 23 March 2027 for a surfing event.",
      "Want calm water for small children? Try Macandrew Bay on the harbour road to the peninsula, short, sheltered and shallow.",
    ], ["Patrols: St Clair and St Kilda", "Salt water pool: 28°C", "Macandrew Bay for little ones"]),
    s("Weather, how long to stay and getting there", [
      "Plan three nights and pack for cool evenings. Dunedin's summer is mild: January averages a high of 18.9°C and a low of 11.6°C, February 18.7°C and 11.5°C, and March 17.6°C and 10.2°C, with 54 to 71 mm of rain a month. April drops to 15.4°C and 8.2°C. Unpowered campers will want a warm sleeping bag.",
      "From Christchurch it is about 360 km and 5 hours by car, longer in a campervan, and our Christchurch to Dunedin guide has the stops. Going on west, use the Dunedin to Queenstown guide, and going south, the Southern Scenic Route through the Catlins.",
    ], ["Three nights", "Warm layers in February", "About 5 hours from Christchurch"]),
    s("Planning Dunedin in KiwiCamping", [
      "KiwiCamping maps holiday parks and DOC campsites around Dunedin, with facilities and filters for campervan access. Add your Dunedin base and the next night as stops in a trip to see the distance between them and a forecast for each.",
      "It does not take bookings or show council bylaws, so book with the park or DOC and check the signs for freedom camping. It is an iPhone app.",
    ], ["Stops in driving order", "Forecast at each stop", "Book with the park"], undefined, true),
  ],
  faq,
  sources: [
    { label: "Dunedin Holiday Park: book online", url: "https://dunedinholidaypark.co.nz/book-online/" },
    { label: "Dunedin Holiday Park: terms and conditions", url: "https://dunedinholidaypark.co.nz/terms-conditions/" },
    { label: "Portobello Village Tourist Park: accommodation and rates", url: "https://www.portobellopark.co.nz/accommodation" },
    { label: "Portobello Village Tourist Park: FAQ", url: "https://www.portobellopark.co.nz/faq" },
    { label: "Waikouaiti Beach Motor Camp: accommodation and rates", url: "https://waikouaiti-motorcamp.co.nz/accommodation/" },
    { label: "Lake Waihola Holiday Park: rates", url: "https://www.lakewaihola.co.nz/rooms-rates" },
    { label: "DOC: Trotters Gorge Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/otago/places/moeraki-area/things-to-do/trotters-gorge-campsite/" },
    { label: "Dunedin City Council: freedom camping", url: "https://www.dunedin.govt.nz/community-facilities/freedom-camping" },
    { label: "Dunedin City Council: where can I camp in Dunedin (brochure)", url: "https://www.dunedin.govt.nz/__data/assets/pdf_file/0003/165324/Where-Can-I-Camp-in-Dunedin-April-2024.pdf" },
    { label: "Dunedin City Council: beaches around Dunedin", url: "https://www.dunedin.govt.nz/community-facilities/beaches-around-dunedin" },
    { label: "Dunedin City Council: St Clair Hot Salt Water Pool", url: "https://www.dunedin.govt.nz/community-facilities/swimming-pools/st-clair-pool" },
    { label: "DOC: Tunnel Beach Walk", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/otago/places/dunedin-area/things-to-do/tunnel-beach-walk/" },
    { label: "DOC: what to do if you see a New Zealand sea lion", url: "https://www.doc.govt.nz/nature/native-animals/marine-mammals/seals/new-zealand-sea-lion/what-to-do-if-you-see-a-new-zealand-sea-lion/" },
    { label: "Royal Albatross Centre: Albatross Classic", url: "https://albatross.org.nz/albatross-classic/" },
    { label: "Larnach Castle: prices", url: "https://www.larnachcastle.co.nz/visit/prices-and-concessions" },
    { label: "Toitū Otago Settlers Museum: plan your visit", url: "https://www.toituosm.com/visit/plan-your-visit" },
    { label: "Tūhura Otago Museum: international pricing", url: "https://tuhura.nz/visit/tickets/international-pricing" },
    { label: "NIWA: climate averages 1991 to 2020", url: "https://niwa.co.nz/climate-and-weather/climate-data-and-activities" },
    { label: "OSRM routing on OpenStreetMap data (computed 23 December 2026)", url: "https://project-osrm.org/" },
  ],
});
