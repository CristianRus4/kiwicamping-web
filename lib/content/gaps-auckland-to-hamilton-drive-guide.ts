import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * The Auckland to Hamilton drive, written on 23 December 2026. Every fee, time and rule is from the
 * pages in `sources`, read that day; distances and times are OSRM routing on OpenStreetMap data
 * computed that day. docs/growth/seasonal/auckland-to-hamilton-drive-guide-facts.md records what each
 * page said.
 */
export const faq = [
  ["How long does it take to drive from Auckland to Hamilton?", "About 1 h 30 by car without stops, for about 125 km on State Highway 1 and the Waikato Expressway. Allow longer in a campervan, when you are towing and on holiday weekends."],
  ["Is there a train from Auckland to Hamilton?", "Yes. Te Huia runs daily between The Strand in Auckland and Frankton in Hamilton, and takes about 2 h 30. An adult pays $30 with a Bee Card or $50 in cash."],
  ["What is there to see between Auckland and Hamilton?", "Rangiriri Pā, Taupiri maunga from the road and the Hakarimata Summit Track near Ngāruawāhia. With an extra hour or so, go by Miranda for the shorebirds and hot pools."],
  ["Can you freedom camp in Hamilton?", "Yes, in a certified self-contained vehicle: at Porritt Stadium from 5 pm to 9 am, or on a public road with no other parking restriction, for no more than three days in a row on the same road."],
  ["Is Hamilton worth visiting?", "Yes, for half a day. Hamilton Gardens and the Waikato Museum are the two stops to make, and the museum is free."],
] as const;

export const article = a({
  slug: "auckland-to-hamilton-drive-guide",
  publishAt: "2027-02-11",
  title: "Auckland to Hamilton Drive 2027: 125 km, Time, Stops and Camping",
  description: "Auckland to Hamilton is about 125 km and 1 h 30 by car. The stops worth making, the Miranda detour, train and bus options, and where to camp, with prices for two.",
  category: "Road trips",
  region: "Waikato",
  places: ["Auckland", "Miranda", "Te Kauwhata", "Rangiriri", "Huntly", "Taupiri", "Ngāruawāhia", "Hamilton"],
  imageAlt: "The wide, calm Waikato River at Huntly, with dry grass hills and bush-covered ranges reflected in the water under a clear blue sky",
  related: ["auckland-to-taupo-drive-guide", "auckland-to-waitomo-hobbiton-drive-guide", "camping-in-auckland", "freedom-camping-auckland-2026", "camping-in-raglan", "freedom-camping-raglan", "hot-pools-hot-springs-camping-new-zealand"],
  hubs: ["camping/waikato", "freedom-camping/waikato"],
  intro:
    "Auckland to Hamilton is about 125 km and 1 h 30 by car, on State Highway 1 and the Waikato Expressway the whole way. It is an easy morning, so the choice is what to stop for: Rangiriri Pā and the Hakarimata steps on the direct road, or a longer way round by Miranda for the shorebirds and a hot soak. In Hamilton, give the gardens a few hours before you carry on.",
  sections: [
    s("The route, distance and drive time", [
      "Head south from Auckland on State Highway 1, over the Bombay Hills, and stay on the Waikato Expressway past Te Kauwhata, Rangiriri, Huntly and Ngāruawāhia. From Auckland Airport it is about 112 km and also about 1 h 30.",
      "The speed limit on the expressway from Hampton Downs to Tamahere is 110 km/h. If you are towing or driving a heavy vehicle, your limit stays at 90 km/h. The times here are without stops or traffic, so check NZTA's Journey Planner before a holiday weekend.",
    ], ["About 125 km", "About 1 h 30 by car", "Towing: 90 km/h"], {
      caption: "From central Auckland by car without stops, from OSRM routing on OpenStreetMap data, rounded. Allow longer in a campervan.",
      head: ["To", "Distance", "Driving time"],
      rows: [
        ["Bombay Hills", "49 km", "40 min"],
        ["Rangiriri", "78 km", "1 h"],
        ["Huntly", "93 km", "1 h 15"],
        ["Ngāruawāhia", "112 km", "1 h 25"],
        ["Hamilton", "125 km", "1 h 30"],
        ["Hamilton, by way of Miranda", "195 km", "2 h 40"],
      ],
    }),
    s("Stops on the direct road", [
      "Rangiriri is the stop to make if you make one. It was the site of the decisive battle for the Waikato in November 1863, and the pā is a historic reserve just off the expressway at the village, where the earthworks show how the defences ran between the river and Lake Waikare.",
      "Further south, Taupiri maunga rises beside the river. It is sacred to Waikato-Tainui and the resting place of the Māori royal family and many others, so look from the road and do not treat it as a walk.",
      "For exercise, take the Hakarimata Summit Track, which starts on Brownlee Avenue about 1 km north of Ngāruawāhia. It climbs 1,349 steps to a lookout tower at 374 metres. DOC allows three hours for the return walk and does not allow dogs. Scrub your boots at the cleaning station, which helps protect kauri from disease.",
    ], ["Rangiriri Pā: 1863 battle site", "Taupiri: view from the road", "Hakarimata: 1,349 steps, no dogs"]),
    s("The longer way by Miranda", [
      "Go by Miranda if you want the coast and a hot pool more than you want to arrive early. The loop along the Firth of Thames comes to about 195 km and 2 h 40 of driving to Hamilton, so make it your first night out of Auckland.",
      "The Pūkorokoro Miranda Shorebird Centre at 283 East Coast Road is free, open 9 am to 5 pm every day except Christmas, and has bird hides for the shorebird flocks. The best viewing is within about two hours either side of high tide, so check the tide before you leave Auckland.",
      "Tasman Holiday Parks Miranda, on Front Miranda Road, has a hot mineral pool for its guests, and Miranda Hot Springs runs public pools nearby. The public pools have had renovations under way, so ring before you count on them. In any geothermal pool, keep your head above water: Health New Zealand says that protects you from amoebic meningitis, caused by an amoeba that lives in hot pools. For other places to soak, see the hot pools and hot springs guide.",
    ], ["About 195 km all up", "Shorebird Centre: free", "Check high tide first"]),
    s("Train or bus instead", [
      "Take the car if you are carrying on into the Waikato, and the train or bus if Hamilton is the whole trip. Te Huia is a daily train service between Frankton in Hamilton and The Strand in Auckland, about 2 h 30 end to end, with stops at Rotokauri, Huntly, Pukekohe and Puhinui. Puhinui has a bus link to the airport.",
      "You cannot book a seat: pay on board by cash, EFTPOS or card, or tap a Bee Card. AT HOP cards do not work on Te Huia. The service also closes for some holiday periods and rail maintenance, so check the timetable page for your date.",
      "InterCity buses leave from 102 Hobson Street and from Manukau, take about 2 hours and arrive at the Hamilton Transport Centre. Its airport shuttle takes about 1 h 50 from either terminal, with fares from $20 plus a booking fee.",
    ], ["Train: about 2 h 30", "Bus: about 2 hours", "No AT HOP on Te Huia"], {
      caption: "Te Huia adult and child fares between The Strand and Hamilton, as listed on 23 December 2026. Under-fives travel free.",
      head: ["Fare", "One way"],
      rows: [
        ["Adult, Bee Card", "$30"],
        ["Cash or card, paid on board", "$50"],
        ["Child 5 to 15 with a registered Bee Card, or Community Connect", "$15"],
      ],
    }),
    s("What to do in Hamilton", [
      "Go to Hamilton Gardens first. The Enclosed Gardens open at 10 am every day except Christmas, and cost $27.50 for an adult from outside Hamilton, with under-16s free. The rose garden, Turtle Lake, the Rhododendron Lawn and the playground cost nothing, so you can still have a good hour without a ticket.",
      "The Waikato Museum on Grantham Street is the wet-day choice. General entry is free, it opens 10 am to 5 pm every day but Christmas, and some exhibitions and activities have a charge.",
    ], ["Enclosed Gardens: $27.50 adult", "Museum: free entry", "Gardens open at 10 am"]),
    s("Where to camp", [
      "Stay at Hamilton City Holiday Park if you want to be in town, and at Miranda if you want the pool. The Hamilton park is at 14 Ruakura Road in Hamilton East, about 2 km from the city centre, with powered and tent sites.",
      "North of Miranda, Waharau Regional Park on East Coast Road is the cheap choice. Its Tainui campground has flush toilets and hot showers and is closed for winter from 3 June to 21 October. The park's car park takes certified self-contained vehicles for one night in summer, with no water or toilets. Book either through Auckland Council before you arrive, and see camping in Auckland for more parks like it.",
    ], ["Town: Hamilton City Holiday Park", "Pool: Miranda", "Cheapest booked night: Waharau"], {
      caption: "Prices for a night as each park or council listed them on 23 December 2026. Miranda's are for two adults on 16 February 2027; Hamilton's are its starting prices.",
      head: ["Camp", "Price", "Good for"],
      rows: [
        ["Hamilton City Holiday Park", "Tent from $49, powered from $65", "Being in town"],
        ["Tasman Holiday Parks Miranda", "Powered hard or tent site $60", "Hot mineral pool"],
        ["Waharau, Tainui campground", "$37 for two adults ($18.50 each)", "Coast and bush walks"],
        ["Waharau self-contained parking", "$18 a vehicle", "One cheap summer night"],
      ],
    }),
    s("Freedom camping on the way and in Hamilton", [
      "A certified self-contained vehicle has plenty of choice. Waikato District lets you stay up to three nights in an area anywhere outside its prohibited places, and Hamilton allows overnight parking on public roads with no other restriction, for no more than three days in a row on one road.",
      "Hamilton's dedicated spot is Porritt Stadium, 78 Crosby Road, for up to six self-contained vehicles between 5 pm and 9 am. The limit is three nights in a month, and the car park gate is locked from 8.30 pm, so get in before then.",
      "Without certification, Waikato District allows camping at Te Kauwhata Domain and Onewhero Domain, free, for up to two nights. Te Kauwhata is the handy one, just off the expressway. A breach of the district bylaw can cost $400. For the Auckland end of the trip, read our freedom camping in Auckland guide.",
    ], ["Porritt Stadium: 6 vehicles", "Te Kauwhata: no certificate needed", "$400 fine in Waikato District"]),
    s("Where to go from Hamilton", [
      "Raglan is the nearest beach, about 46 km and 40 minutes west. Cambridge is 23 km and 20 minutes south-east, on the way to Rotorua and Taupō. Our camping in Raglan guide covers the parks at the harbour, the Auckland to Taupō drive carries on south, and the Auckland to Waitomo and Hobbiton road trip turns the two big Waikato sights into a two-day loop.",
    ], ["Raglan: 40 minutes", "Cambridge: 20 minutes", "Waitomo and Hobbiton: two days"]),
    s("Planning Auckland to Hamilton in KiwiCamping", [
      "KiwiCamping maps holiday parks, DOC campsites and dump stations between Auckland and the Waikato. Add the shorebird centre, a night's camp and Hamilton as stops, and the trip shows the distance between each pair and a forecast for each.",
      "It does not sell tickets or show train times, so book parks direct and check Te Huia's timetable yourself. It is an iPhone app.",
    ], ["Stops in driving order", "Forecast at each stop", "Book direct"], undefined, true),
  ],
  faq,
  sources: [
    { label: "OSRM routing on OpenStreetMap data (computed 23 December 2026)", url: "https://project-osrm.org/" },
    { label: "NZTA: Waikato Expressway speed limits", url: "https://www.nzta.govt.nz/projects/waikato-expressway/sh1-waikato-expressway-hampton-downs-to-tamahere-new-permanent-speed-limits/frequently-asked-questions" },
    { label: "NZ History: Rangiriri", url: "https://nzhistory.govt.nz/war/war-in-waikato/rangiriri" },
    { label: "DOC: The Waikato War of 1863-64, sites guide", url: "https://www.doc.govt.nz/documents/conservation/historic/by-region/waikato/waikato-war-of-1863-64.pdf" },
    { label: "Waikato District Council: Taupiri", url: "https://www.waikatodistrict.govt.nz/your-district/district-overview/towns/taupiri" },
    { label: "DOC: Hakarimata Summit Track", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/waikato/places/hakarimata-scenic-reserve/tracks/hakarimata-summit-track/" },
    { label: "Pūkorokoro Miranda Shorebird Centre: visit", url: "https://shorebirds.org.nz/visit" },
    { label: "Miranda Hot Springs", url: "https://www.mirandahotsprings.co.nz/" },
    { label: "Tasman Holiday Parks: Miranda", url: "https://tasmanholidayparks.com/north-island/the-coromandel/miranda/" },
    { label: "Health New Zealand: water activities", url: "https://www.healthnz.govt.nz/health-topics/keeping-healthy/healthy-homes-environments/water-activities" },
    { label: "Te Huia: fares", url: "https://www.tehuiatrain.co.nz/fares/" },
    { label: "Te Huia: timetable", url: "https://www.tehuiatrain.co.nz/timetables/" },
    { label: "InterCity: bus from Auckland to Hamilton", url: "https://www.intercity.co.nz/north-island-buses/bus-auckland-to-hamilton" },
    { label: "InterCity: Auckland Airport to Hamilton", url: "https://www.intercity.co.nz/north-island-buses/auckland-airport-to-hamilton-shuttle" },
    { label: "Hamilton Gardens: tickets", url: "https://hamiltongardens.co.nz/plan-your-visit-to-hamilton-gardens/tickets-and-pricing" },
    { label: "Waikato Museum: visit", url: "https://tewharetaonga.nz/visit" },
    { label: "Hamilton City Holiday Park", url: "https://www.hamiltoncityholidaypark.co.nz/" },
    { label: "Auckland Council: Tainui campground, Waharau", url: "https://www.aucklandcouncil.govt.nz/en/parks-recreation/stay-at-park/find-accommodation/accommodation-details/85.html" },
    { label: "Auckland Council: Waharau self-contained parking", url: "https://www.aucklandcouncil.govt.nz/en/parks-recreation/stay-at-park/find-accommodation/accommodation-details/86.html" },
    { label: "Hamilton City Council: freedom camping", url: "https://hamilton.govt.nz/parking-and-transport/parking/freedom-camping" },
    { label: "Waikato District Council: camping", url: "https://www.waikatodistrict.govt.nz/recreation/camping" },
  ],
});
