import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Twizel as a camping base, written on 23 December 2026. Every fee and rule is from the pages in
 * `sources`, read that day; distances are OSRM routing on OpenStreetMap data computed that day;
 * climate figures are NIWA's 1991 to 2020 normals for Lake Tekapo and Mt Cook.
 * docs/growth/seasonal/camping-in-twizel-facts.md records what each page said and what could not be confirmed.
 */
export const faq = [
  ["Where is the best place to camp in Twizel?", "For a lake at the tent door and a dog, Lake Ruataniwha Holiday Park, about 5 km from town. To walk to the shops, Twizel Holiday Park on Mackenzie Drive. For a free night in a tent, DOC's Lake Poaka Campsite, about 11 km away, with no dogs and no fires."],
  ["Is there free camping near Twizel?", "Yes. DOC's Lake Poaka, Round Bush and Temple campsites are free for tents, and the Mackenzie District has signed sites for certified self-contained vehicles. Our freedom camping in Twizel guide covers the council rules."],
  ["How much does camping in Twizel cost?", "For two adults, $55 to $60 for a powered site at the two Twizel holiday parks on the night of 22 January 2027, and $50 unpowered at Twizel Holiday Park. Glentanner starts at $74 unpowered and $86 powered, White Horse Hill is $40 and Lake Middleton is $20."],
  ["Are dogs allowed at Twizel campsites?", "Lake Ruataniwha Holiday Park takes dogs, but not inside its cabins or buildings. Lake Middleton and Temple allow dogs on a leash. Lake Poaka, Round Bush, White Horse Hill and all of Aoraki Mount Cook National Park do not allow them. Ask Twizel Holiday Park and Glentanner when you book."],
  ["Is Twizel or Tekapo better for camping?", "Twizel is the better base for Aoraki Mount Cook, Lake Ōhau and cheap or free DOC camps. Tekapo is the better stop if you are coming from Christchurch and want to sleep before Twizel. They are about 58 km apart, so you can easily do one night at each."],
  ["How many days do you need in Twizel?", "Two nights is a good plan: one day for Aoraki Mount Cook, and a morning or evening at Lake Ruataniwha. Add a third night for Lake Ōhau and the Temple valley tracks."],
] as const;

export const article = a({
  slug: "camping-in-twizel",
  publishAt: "2027-01-22",
  title: "Camping in Twizel 2027: Holiday Parks, DOC Campsites and Mount Cook",
  description: "Camping in Twizel in 2027: powered sites $55 to $60 for a late January night, free DOC camps at Lake Poaka and Temple, Lake Ōhau, and White Horse Hill at Aoraki Mount Cook.",
  category: "Camping guides",
  region: "Canterbury",
  places: ["Twizel", "Lake Ruataniwha", "Lake Ōhau", "Lake Pukaki", "Aoraki Mount Cook", "Glentanner"],
  imageAlt: "Lake Ruataniwha near Twizel on a clear day, with a stand of willows and poplars on the water and brown tussock hills behind",
  related: ["freedom-camping-twizel", "camping-in-tekapo", "camping-base-hooker-valley-aoraki-mount-cook", "christchurch-tekapo-aoraki-road-trip", "tekapo-to-queenstown-drive-guide", "christchurch-to-queenstown-drive-guide", "holiday-parks-new-zealand-guide"],
  hubs: ["camping/canterbury"],
  intro:
    "Camp at Lake Ruataniwha Holiday Park if you want the lake beside you, at Twizel Holiday Park if you want to walk to the shops, and at a DOC campsite such as Lake Poaka or Lake Middleton if a long drop and a view will do. A powered site at the two town parks was $55 to $60 for a night on 22 January 2027, and two DOC camps within an hour charge nothing. Aoraki Mount Cook is about 65 km up the road, so Twizel also works as the base if the campground at the mountain is full.",
  sections: [
    s("Which Twizel campground to choose", [
      "Pick by what you need overnight: power and hot showers mean a holiday park, a cheap quiet night means DOC, and an early start on the Hooker Valley Track means sleeping at the mountain. The table has the well-known camps from the middle of town out to Lake Ōhau and Aoraki.",
      "Prices are for two adults a night, checked on 23 December 2026, and drive times are by car from central Twizel. Allow longer in a campervan, especially on the gravel to Temple.",
    ], ["Town or lake: holiday park", "Cheapest: DOC", "Early walk: White Horse Hill"], {
      caption: "Camps in and around Twizel. Holiday park prices for Twizel and Lake Ruataniwha are for the night of 22 January 2027. Glentanner's are its starting rates. DOC prices are the 2026-27 adult fees for two.",
      head: ["Camp", "Two adults a night", "Drive from Twizel", "Dogs"],
      rows: [
        ["Twizel Holiday Park", "Powered $60, unpowered $50", "About 1 km", "Ask the park"],
        ["Lake Ruataniwha Holiday Park", "Powered $55", "About 5 km, 10 min", "Allowed"],
        ["DOC Lake Poaka", "Free", "About 11 km, 15 min", "Not allowed"],
        ["DOC Lake Middleton, Lake Ōhau", "$20", "About 30 km, 35 min", "On a leash"],
        ["DOC Round Bush, Lake Ōhau", "Free", "About 40 km, 55 min", "Not allowed"],
        ["DOC Temple", "Free", "About 53 km, 1 h 30", "On a leash"],
        ["Glentanner, Lake Pukaki", "From $86 powered, $74 unpowered", "About 43 km, 35 min", "Ask the park"],
        ["DOC White Horse Hill, Aoraki", "$40", "About 66 km, 55 min", "Not allowed"],
      ],
    }),
    s("Twizel's two holiday parks", [
      "Twizel Holiday Park at 122 Mackenzie Drive is the smaller, quieter one, close to the middle of town. It has powered and unpowered sites, cabins, units and cottages, a camp kitchen (bring your own pots and utensils), showers, a laundry, bike hire and a dump point that campervan guests use at no extra charge. Its booking page priced a powered site at $60 and an unpowered one at $50 for 22 January 2027, with a $40 rate for hikers and cyclists without a car. Check-in is from 2 pm.",
      "Lake Ruataniwha Holiday Park, at 53 Freda Du Faur Avenue on the lake, calls itself Twizel's largest, with 50 acres ringed by pines. There are powered and tent sites, cabins, lodges and motels, kitchens, a coin laundry, a camp shop and water bikes and canoes for hire. A powered site was $55 for 22 January 2027. Tent sites are not allocated, so arrive early in a busy week. Check-in is from 3 pm, and the park says only guests with a booking get in during peak periods.",
      "Book both well ahead for summer. By 23 December, every cabin and unit at Twizel Holiday Park was already taken for the 22 to 24 January weekend, while sites were still open. Both parks also set tougher cancellation terms around Christmas, so read them before you pay a deposit.",
    ], ["Dump point for guests at Twizel Holiday Park", "Ruataniwha: dogs welcome, not indoors", "Cabins go first"]),
    s("Free and cheap DOC campsites near Twizel", [
      "Lake Poaka is the closest DOC camp: a free, basic site for 30 tents with a long drop, between the lake and the Pukaki canal. Turn off State Highway 8 onto the private road on the north side of the Pukaki canal and follow it for 2.5 km, slowly, on loose and corrugated gravel. Stays are limited to four nights, and there are no dogs and no fires.",
      "Lake Middleton is the one with a nightly fee, $10 an adult and $5 a child from 1 October to Easter, and free the rest of the year. It sits by a small lake next to Lake Ōhau, 17 km up Lake Ohau Road from the turnoff 13 km south of Twizel. It is first come, first served, dogs can come on a leash and fires are not allowed. Further along the same road are Round Bush, a free camp of 20 tent sites in beech forest at the lake edge (four nights at most, no dogs, no fires), and Temple, a free site for 30 tents at the end of a gravel road, where fires are allowed only in the fireplaces and only when there is no fire ban.",
      "None of the four takes bookings, so have a second choice for a fine weekend. DOC has a 1080 wallaby control warning on part of Ruataniwha Conservation Park, so check its alerts before you take a dog walking there.",
    ], ["Poaka: free, 15 minutes", "Middleton: $20 for two in summer", "First come, first served"]),
    s("Camping near Aoraki Mount Cook", [
      "DOC's White Horse Hill Campsite is the only camp inside the national park, at the start of the Hooker Valley Track, and you should book it before you drive up. It has 72 tent and non-powered sites at $20 an adult and $10 a child, treated water, a cooking shelter and toilets, but no power and no showers. Card-operated hot showers are 2.5 km away in Aoraki Mount Cook Village. DOC says it is often full all year, busiest from Christmas to mid-February, and keeps no spaces for arrivals without a booking. Dogs, drones and fires are banned.",
      "Glentanner Park Centre on the shore of Lake Pukaki, 18 km short of the park, is the place for power. Its starting rates are $43 an adult powered and $37 unpowered, with children aged 2 to 14 at half that. It has no dump station, fuel or grocery shop, so do all three in Twizel on the way.",
      "Parking now costs money at the trailheads. White Horse Hill car park is $2.50 a half hour and $25 a day after a free 20 minutes, and from 14 December 2026 the Tasman Glacier car park is $2.50 a half hour and $20 a day after 10 free minutes. Campers booked at White Horse Hill avoid the charge by parking in the campsite area. Overnight camping in the car parks is not allowed. Our Hooker Valley camping base guide goes through the walks and where to sleep for them.",
    ], ["White Horse Hill: book first", "Glentanner: power, no dump station", "Pay at the car parks"]),
    s("Self-contained vans: where the council lets you stay", [
      "The Mackenzie District allows certified self-contained vehicles at signed sites, including the Pines at Lake Pukaki, Lake Wardell and the west end of Lake Ruataniwha, and bans camping in other places around the town. Open fires are not allowed at them. Some council sites close over Christmas and into January, so read the sign as you arrive.",
      "Our guide to freedom camping in Twizel has the rules, the closed areas and the fines. If you are in a tent or an uncertified van, stay at one of the camps in the table instead.",
    ], ["Certified self-contained only", "Read the sign at each site", "No open fires"]),
    s("Things to do in Twizel while you camp", [
      "The best of Twizel is outside town. From Twizel it is about 50 minutes by car to the Hooker Valley Track, a 10 km return walk of about 3 hours that crosses a 189 m suspension bridge opened in July 2026. The Tasman Glacier View Track is a steep 30 minute return climb to a view of the glacier and its lake. Neither allows dogs. DOC limits the first Hooker bridge to 20 people at a time this summer, so expect a short wait.",
      "Closer in, Lake Ruataniwha is the spot for a paddle, and the outdoor Twizel Community Pool is at Market Place beside the events centre, a good answer on a hot afternoon with children. Check Can I Swim Here on the LAWA website before you swim in a lake or river, and stay out for 2 to 3 days after heavy rain. The Twizel area is inside the Aoraki Mackenzie International Dark Sky Reserve, so take warm layers and look up once the camp lights are off.",
    ], ["Hooker Valley: 10 km, about 3 hours", "Pool at Market Place", "Stargazing on a clear night"]),
    s("Twizel weather and the best time to camp", [
      "January and February are the warmest months, but the nights stay cool, so pack a warm sleeping bag even in midsummer. NIWA has no station at Twizel in these averages, so use Lake Tekapo, 58 km north, for the basin and Mt Cook for the mountain. Rain is the big difference: Aoraki gets about ten times as much in January as Tekapo does, so a dry day in Twizel can be a wet one at White Horse Hill. Winter nights in the basin are below freezing.",
    ], ["Warm days, cool nights", "Much wetter at the mountain", "Check the MetService forecast"], {
      caption: "NIWA climate normals, 1991 to 2020, rounded: average daily high and low, and monthly rain.",
      head: ["Month", "Tekapo high / low", "Tekapo rain", "Mt Cook high / low", "Mt Cook rain"],
      rows: [
        ["December", "20 / 7 °C", "41 mm", "19 / 7 °C", "426 mm"],
        ["January", "22 / 9 °C", "38 mm", "20 / 9 °C", "419 mm"],
        ["February", "22 / 8 °C", "42 mm", "21 / 9 °C", "272 mm"],
        ["March", "20 / 6 °C", "29 mm", "18 / 7 °C", "315 mm"],
        ["April", "15 / 4 °C", "51 mm", "15 / 4 °C", "337 mm"],
        ["July", "7 / -3 °C", "50 mm", "7 / -2 °C", "289 mm"],
      ],
    }),
    s("Getting to Twizel and how long to stay", [
      "Twizel is on State Highway 8 about 285 km and 3 h 50 from Christchurch and 200 km and 2 h 40 from Queenstown by car. Tekapo is about 45 minutes north and Ōmārama about 25 minutes south. Fill the tank and buy food in Twizel, because the drive over the Lindis Pass has long empty stretches. Our Tekapo to Queenstown drive guide sets out the stops.",
      "Two nights is the sweet spot. Give one day to Aoraki Mount Cook and keep the evening for the lake, and add a third night if you want Lake Ōhau and the Temple tracks. If you are only passing through, a single night at Lake Poaka or in town breaks the drive well. Coming from the north, our camping in Tekapo guide covers the night before.",
    ], ["Fuel and food in Twizel", "Two nights for Aoraki", "Tekapo is 45 minutes north"]),
    s("Planning Twizel camping in KiwiCamping", [
      "KiwiCamping maps holiday parks, DOC campsites and dump stations around the Mackenzie. Line up Tekapo, Twizel and Aoraki in a single trip and you can read off the legs between them, with the weather expected at all three.",
      "The app does not hold council freedom camping rules, so check the council's page and the sign before you park. It is an iPhone app.",
    ], ["Stops in driving order", "Forecast at each stop", "Book with the park or DOC"], undefined, true),
  ],
  faq,
  sources: [
    { label: "Twizel Holiday Park", url: "https://twizelholidaypark.co.nz/" },
    { label: "Twizel Holiday Park: booking page", url: "https://twizelholidaypark.co.nz/book-online/" },
    { label: "Lake Ruataniwha Holiday Park", url: "https://www.lakerua.co.nz/accommodation-twizel.html" },
    { label: "Glentanner Park Centre: powered sites", url: "https://www.glentanner.co.nz/accommodation/power-sites" },
    { label: "Glentanner Park Centre: non-powered sites", url: "https://www.glentanner.co.nz/non-powered-sites/" },
    { label: "DOC: Lake Poaka Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/twizel-area/things-to-do/lake-poaka-campsite/" },
    { label: "DOC: Lake Middleton Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/twizel-area/things-to-do/lake-middleton-campsite" },
    { label: "DOC: Round Bush Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/ruataniwha-conservation-park/things-to-do/campsites/round-bush-campsite" },
    { label: "DOC: Temple Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/ruataniwha-conservation-park/things-to-do/campsites/temple-campsite/" },
    { label: "DOC: White Horse Hill Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/aoraki-mount-cook-national-park/things-to-do/white-horse-hill-campground/" },
    { label: "DOC: paid car parks", url: "https://www.doc.govt.nz/parks-and-recreation/know-before-you-go/paid-car-parks/" },
    { label: "DOC: Hooker Valley Track", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/aoraki-mount-cook-national-park/things-to-do/tracks/hooker-valley-track/" },
    { label: "DOC: Tasman Glacier View Track", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/aoraki-mount-cook-national-park/things-to-do/tracks/tasman-glacier-view-track/" },
    { label: "Mackenzie District Council: camping", url: "https://www.mackenzie.govt.nz/services/parks-venues-and-recreation/camping" },
    { label: "Mackenzie District Council: swimming pools", url: "https://www.mackenzie.govt.nz/services/parks-venues-and-recreation/swimming-pools" },
    { label: "Land, Air, Water Aotearoa: Can I Swim Here?", url: "https://www.lawa.org.nz/explore-data/swimming/" },
    { label: "NIWA: climate data, normals 1991 to 2020", url: "https://niwa.co.nz/climate-and-weather/climate-data-and-activities" },
    { label: "OSRM routing on OpenStreetMap (computed 23 December 2026)", url: "https://project-osrm.org/" },
  ],
});

export default article;
