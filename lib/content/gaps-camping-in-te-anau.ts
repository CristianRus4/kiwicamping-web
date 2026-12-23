import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Te Anau as a camping base, written on 23 December 2026. Every fee and rule is from the pages in
 * `sources`, read that day; distances are OSRM routing on OpenStreetMap data computed that day;
 * climate figures are NIWA's 1991 to 2020 normals for Manapouri and Milford Sound.
 * docs/growth/seasonal/camping-in-te-anau-facts.md records what each page said and what could not be confirmed.
 */
export const faq = [
  ["Where is the best place to camp in Te Anau?", "To walk to the shops, Te Anau Top 10 or Tasman Holiday Parks, both within 500 m of the town centre. For the lake just across the road and a lower price, Te Anau Lakeview. For space and mountain views, Fiordland Great Views. For a quieter lake, Manapouri Holiday Park, about 20 minutes away."],
  ["How much does it cost to camp in Te Anau?", "For two adults on 16 February 2027, powered sites were $75 to $95 and unpowered sites $70 to $80 in town. Manapouri Holiday Park was $58 powered and $52 unpowered, DOC's Henry Creek is $36 and Lake Monowai is free."],
  ["Is there free camping in Te Anau?", "No. The town and the DOC land beside it are closed to freedom camping. The nearest free DOC campsite in our table is at Lake Monowai, about 70 km away. Our freedom camping in Te Anau guide has the rules."],
  ["Can you camp in Te Anau with a dog?", "Yes, with limits. Tasman Holiday Parks takes dogs on sites, Te Anau Top 10 takes them by arrangement outside blackout dates, and Te Anau Lakeview has a dog area but bans dogs from 20 December to 14 January. Dogs are not allowed at the Fiordland National Park campsites."],
  ["How many days do you need in Te Anau?", "Two or three nights. Give one full day to Milford Sound, one to the lake with the bird sanctuary, the glowworm caves or a Kepler Track day walk, and a third if you want Doubtful Sound from Manapouri."],
  ["Should you stay in Te Anau or Queenstown for Milford Sound?", "Te Anau. It is about 120 km from Milford Sound, against about 290 km from Queenstown, so you start the drive earlier and finish it less tired."],
] as const;

export const article = a({
  slug: "camping-in-te-anau",
  publishAt: "2027-01-23",
  title: "Camping in Te Anau 2027: Holiday Parks, DOC Campsites and Manapouri",
  description: "Camping in Te Anau in 2027: town holiday parks from $75 powered for two on a February night, Manapouri from $58, DOC camps on the Milford Road and at Mavora, and dog rules.",
  category: "Camping guides",
  region: "Southland",
  places: ["Te Anau", "Manapouri", "Lake Te Anau", "Milford Road", "Mavora Lakes", "Lake Monowai"],
  imageAlt: "The Te Anau lakefront, with a wooden boardwalk and benches beside a gravel beach, a small boat moored offshore and forested hills under cloud across the lake",
  related: ["freedom-camping-te-anau", "queenstown-to-milford-sound-drive-guide", "fiordland-camping-road-trip", "kepler-track-camping-2026-27", "milford-track-2026-27-huts-booking-fees", "southern-scenic-route-camping", "holiday-parks-new-zealand-guide"],
  hubs: ["camping/fiordland"],
  intro:
    "Camp at Te Anau Top 10 or Tasman Holiday Parks if you want to walk into town, at Te Anau Lakeview if you want the lake over the road, and at Manapouri if you want somewhere quieter for less. For two adults on a February night, town sites run from $70 unpowered to $95 powered. DOC campsites start about 20 minutes up the Milford Road, and Te Anau is the place to sleep before and after Milford Sound.",
  sections: [
    s("Which Te Anau campground to choose", [
      "Choose a town park for convenience, Manapouri for price and calm, and DOC for bush and a river. You cannot freedom camp in Te Anau, so an empty lakefront car park is not an option. Our freedom camping in Te Anau guide has the rules.",
      "The holiday park prices are what each park's booking page showed on 23 December 2026 for one night on 16 February 2027, and they change with the date. Distances are by car from central Te Anau.",
    ], ["Town: walk to dinner", "Manapouri: cheaper and quieter", "DOC: book before you go"], {
      caption: "Camps at and around Te Anau, prices for two adults a night. Fiordland Great Views is its rate for a two night stay from 16 February 2027. DOC prices are the adult fees for two.",
      head: ["Camp", "Powered", "Unpowered", "Drive", "Dogs"],
      rows: [
        ["Te Anau Top 10", "$92 to $95", "$80", "Under 500 m", "By arrangement"],
        ["Tasman Holiday Parks Te Anau", "$80", "$70", "Under 500 m", "Allowed on sites"],
        ["Te Anau Lakeview", "$75", "$70", "About 2 km", "Not 20 December to 14 January"],
        ["Fiordland Great Views", "$75", "$70", "About 3 km", "Ask the park"],
        ["Manapouri Holiday Park", "$58", "$52", "About 22 km, 20 min", "Email first"],
        ["DOC Henry Creek", "None", "$36", "About 24 km, 20 min", "Not allowed"],
        ["DOC Cascade Creek", "None", "$36", "About 75 km, 1 h", "Not allowed"],
        ["DOC Mavora Lakes", "None", "$20", "About 62 km, 1 h 40", "On a leash"],
        ["DOC Lake Monowai", "None", "Free", "About 71 km, 1 h 15", "Not allowed"],
      ],
    }),
    s("The holiday parks in town", [
      "Te Anau Top 10 at 15 Luxmore Drive is a short walk from the restaurants, supermarkets and lakefront, with powered and unpowered sites, cabins and units, a hot tub and sauna, a playground and a dump station. It asks you to get in touch before bringing a dog, and keeps dogs out of buildings. Tasman Holiday Parks, also close to the lake, has powered and tent sites, a dump point, check-in from 2 pm and check-out by 10 am.",
      "Te Anau Lakeview, at 77 Manapouri Te Anau Highway, sits on the edge of the lake, on the road south towards Manapouri. It has powered and tent sites, motels and cabins, a shop, a playground and dump stations, and hires kitchen utensils for $5 a basket. Its dog rules are strict: dogs stay in the designated area, on a lead and never left alone, and none are allowed from 20 December to 14 January.",
      "Fiordland Great Views sits on a rise about four minutes by car from the lakefront, beside the Upukerora River, with sheltered powered and unpowered sites, cabins, park motels and a dump station. It is the pick if you would rather look at the mountains than walk to the shops. On the dates we priced it wanted at least two nights.",
    ], ["Top 10 and Tasman: closest to town", "Lakeview: by the lake", "Great Views: river and mountains"]),
    s("Manapouri: the quieter option", [
      "Manapouri Holiday Park at 86 Cathedral Drive is the one to pick if Te Anau feels busy or dear. It is a family-run park by Lake Manapouri, about 22 km and 20 minutes south, with powered sites at $58 and unpowered sites at $52 on 16 February 2027, plus cabins and cottages. The park puts itself a 20 minute walk from Pearl Harbour, where Doubtful Sound trips leave.",
      "The catch is the drive: Milford Sound is another 20 minutes further each way from here. Stay in Manapouri for Doubtful Sound or a slow day, and in Te Anau the night before Milford.",
    ], ["About 20 minutes south", "Handy for Doubtful Sound", "Add 40 minutes to a Milford day"]),
    s("DOC campsites near Te Anau", [
      "The DOC camps closest to town are on the Milford Road, and in summer you need a booking for them. Henry Creek is the first, 23 km north by DOC's measure, a standard campsite beside Lake Te Anau with 30 sites and room for campervans. Further up are Walker Creek (47 km), Totara (50 km, good for larger vehicles), Deer Flat (62 km), Kiosk Creek (63 km), Upper Eglinton (68 km, not for big vans) and Cascade Creek (71 km), the big one with 140 sites. All charge $18 an adult and $9 a child, keep no spaces for arrivals without a booking and do not allow dogs. Henry Creek bans fires, and Deer Flat has had repeated flooding.",
      "Away from the Milford Road, Mavora Lakes has 60 sites between two lakes, about an hour and 40 minutes away on gravel off State Highway 94. It costs $10 an adult and $5 a child, takes dogs on a leash and needs booking, especially from December to February. Lake Monowai is a free basic camp with five sites, first come, first served. Brod Bay, on the Kepler Track, is a walk-in Great Walk campsite, $28 an adult for New Zealanders and $42 for international visitors from 27 October to 30 April.",
      "For a night at Milford Sound itself, Milford Sound Lodge has 20 powered campervan sites and says they are typically full from October to April, so book months ahead. Our Queenstown to Milford Sound drive guide has the road, fuel and stops.",
    ], ["Henry Creek: nearest to town", "Cascade Creek: 140 sites", "Mavora: dogs on a leash"]),
    s("Things to do in Te Anau from your campsite", [
      "Start at the lake, which costs nothing. Te Anau Bird Sanctuary is free in daylight hours, on the shore about 20 minutes' walk from the Fiordland National Park Visitor Centre, and it is where you can see takahē. The Kepler Track car park at the control gates is the start of a 5.6 km, 1 hour 30 minute walk each way along the shore to Brod Bay, an easy way to try a Great Walk. From 14 December 2026 parking there costs $2.50 a half hour, up to $20 a day.",
      "RealNZ's Te Anau Glowworm Caves trip leaves from 85 Lakefront Drive, takes 2.5 hours including the lake cruise, and is priced from $154. The cave is cold, involves bending and steps, and has a silent stretch that small children may find hard. For a rainy day, that and the visitor centre are the safe bets. For a swim, check Can I Swim Here on the LAWA website first.",
    ], ["Bird sanctuary: free", "Kepler day walk to Brod Bay", "Glowworm caves: 2.5 hours"]),
    s("Milford Sound and how long to stay", [
      "Stay two or three nights: one of the days goes on Milford Sound. It is about 120 km from Te Anau and about 2 to 2.5 hours each way without stops, with no fuel on the way, so fill up in town the night before. If you park at Milford's Deepwater Basin, DOC charges $3.50 a half hour, up to $35 a day, from 14 December 2026. Winter snow and avalanche risk can close the road, so check NZTA's journey planner before you go.",
      "Te Anau is about 170 km and 2 h 15 from Queenstown by car. If you are touring on, our Fiordland camping road trip guide links the lakes, and the Southern Scenic Route takes you south to Invercargill. Booked for the Milford Track? Our Milford Track guide covers the huts, and you can leave the van or car in town.",
    ], ["Fill up in Te Anau", "Two or three nights", "Check the road first"]),
    s("Te Anau weather and when to camp", [
      "January and February are the warmest months, but expect cool nights and rain at any time. NIWA's Manapouri station stands in for Te Anau here, and Milford Sound is shown to make the point: it gets several times as much rain, so pack a raincoat for the day trip even when town is dry.",
      "December to February is the busy stretch. By late December, Te Anau Lakeview already had no sites left for Friday 29 January, so book the town parks and DOC camps as soon as your dates are fixed. Sandflies are part of Fiordland, so bring repellent.",
    ], ["Warmest in January and February", "Milford is far wetter", "Book summer early"], {
      caption: "NIWA climate normals, 1991 to 2020, rounded: average daily high and low, and monthly rain.",
      head: ["Month", "Manapouri high / low", "Manapouri rain", "Milford high / low", "Milford rain"],
      rows: [
        ["December", "19 / 7 °C", "97 mm", "19 / 10 °C", "585 mm"],
        ["January", "21 / 9 °C", "89 mm", "20 / 11 °C", "667 mm"],
        ["February", "21 / 8 °C", "85 mm", "20 / 11 °C", "467 mm"],
        ["March", "18 / 6 °C", "83 mm", "19 / 9 °C", "571 mm"],
        ["April", "15 / 4 °C", "85 mm", "16 / 7 °C", "528 mm"],
        ["July", "8 / 0 °C", "94 mm", "9 / 2 °C", "468 mm"],
      ],
    }),
    s("Planning Te Anau camping in KiwiCamping", [
      "KiwiCamping maps holiday parks, DOC campsites and dump stations around Te Anau, Manapouri and the Milford Road. Add your nights to a trip in order and it shows the distance between each pair and a forecast for each stop.",
      "The app does not hold council freedom camping rules, so check the council's page and the signs before you park. It is an iPhone app.",
    ], ["Stops in driving order", "Forecast at each stop", "Book with the park or DOC"], undefined, true),
  ],
  faq,
  sources: [
    { label: "Te Anau Top 10 Holiday Park", url: "https://teanautop10.co.nz/" },
    { label: "Te Anau Top 10: booking page", url: "https://bookingsap.newbook.cloud/online/te_anau_top_10_holiday_park1" },
    { label: "Tasman Holiday Parks Te Anau", url: "https://tasmanholidayparks.com/south-island/southland/te-anau/" },
    { label: "Tasman Holiday Parks Te Anau: booking page", url: "https://book.tasmanholidayparks.com/te-anau/" },
    { label: "Te Anau Lakeview Holiday Park: facilities", url: "https://teanauholidaypark.co.nz/about/facilities/" },
    { label: "Te Anau Lakeview Holiday Park: booking page", url: "https://ibe12.rmscloud.com/13946/53" },
    { label: "Fiordland Great Views Holiday Park", url: "https://stayfiordland.co.nz/accommodation/" },
    { label: "Manapouri Holiday Park", url: "https://www.manapouripark.com/" },
    { label: "Milford Sound Lodge: campervan park", url: "https://milfordlodge.com/stay/campervans/" },
    { label: "DOC: Henry Creek Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/things-to-do/campsites/henry-creek-campsite/" },
    { label: "DOC: Cascade Creek Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/things-to-do/campsites/cascade-creek-campsite/" },
    { label: "DOC: Mavora Lakes Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/southland/places/mavora-lakes-conservation-park/things-to-do/mavora-lakes-campsite/" },
    { label: "DOC: Monowai Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/things-to-do/campsites/monowai-campsite/" },
    { label: "DOC: Brod Bay Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/things-to-do/campsites/brod-bay-campsite/" },
    { label: "DOC: Kepler Track", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/things-to-do/tracks/kepler-track/" },
    { label: "DOC: Te Anau Bird Sanctuary", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/places-to-go/lake-te-anau-area/punanga-manu-o-te-anau-te-anau-bird-sanctuary/" },
    { label: "DOC: paid car parks", url: "https://www.doc.govt.nz/parks-and-recreation/know-before-you-go/paid-car-parks/" },
    { label: "RealNZ: Te Anau Glowworm Caves", url: "https://www.realnz.com/en/experiences/glowworm-caves/te-anau-glowworm-caves/" },
    { label: "Land, Air, Water Aotearoa: Can I Swim Here?", url: "https://www.lawa.org.nz/explore-data/swimming/" },
    { label: "NIWA: climate data, normals 1991 to 2020", url: "https://niwa.co.nz/climate-and-weather/climate-data-and-activities" },
    { label: "OSRM routing on OpenStreetMap (computed 23 December 2026)", url: "https://project-osrm.org/" },
  ],
});

export default article;
