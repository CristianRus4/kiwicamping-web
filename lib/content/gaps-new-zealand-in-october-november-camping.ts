import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * New Zealand in October and November, written on 23 December 2026 for spring 2027. Every fact is in
 * docs/growth/seasonal/new-zealand-in-october-november-camping-facts.md with the page it came from.
 */
export const faq = [
  ["Is October or November better for camping in New Zealand?", "November. Highs are 1 to 3°C warmer than in October, nights are milder, all ten places in our table get less rain and the evenings are longer. October suits you if you want the whitebait season, or your dates fall between the school holidays and Labour Weekend."],
  ["Is it warm in New Zealand in November?", "Mild, not hot. NIWA's 1991 to 2020 averages put the daily high at 16 to 21°C across ten places, with lows from 5°C at Manapouri to 12°C at Kaitaia."],
  ["Can you swim in New Zealand in November?", "Yes, but the water is cool, because the sea is typically coldest in August and warmest in February. Swim at a patrolled beach between the red and yellow flags."],
  ["Is there snow in New Zealand in November?", "In the mountains there can be. Most snow falls in the mountain areas, and DOC warns of avalanche risk on Fiordland tracks, so check conditions before any alpine walk."],
  ["Do you need to book campsites in October and November?", "Mostly not outside school holidays and long weekends. Book for the holidays from 25 September to 10 October 2027, Labour Weekend, Marlborough Anniversary on 1 November and Christchurch Show Day on 12 November."],
] as const;

export const article = a({
  slug: "new-zealand-in-october-november-camping",
  publishAt: "2027-02-12",
  title: "New Zealand in October and November 2027: Weather, Camping and What to Pack",
  description: "Daily highs of 15 to 21°C from Kaitaia to Te Anau, average lows and rain for ten places, swimming, the dates that fill campsites and park prices for two.",
  category: "Trip planning",
  region: "New Zealand",
  places: ["Coromandel", "Bay of Plenty", "Hawke's Bay", "Christchurch", "Picton", "Wānaka", "Te Anau"],
  imageAlt: "Purple and pink lupins in long grass on the shore of the bright blue Lake Tekapo, with bare brown mountains carrying patches of snow behind",
  related: ["new-zealand-in-january-february-march-camping", "school-public-holidays-new-zealand-2027", "long-weekend-camping-new-zealand", "lupins-and-southern-lights-camping-new-zealand", "walks-closed-for-lambing-new-zealand", "halloween-guy-fawkes-camping-new-zealand", "new-zealand-camping-packing-list"],
  intro:
    "October and November are good months to camp in New Zealand if you pack for cool nights: NIWA's 1991 to 2020 averages put the daily high at 15 to 20°C in October and 16 to 21°C in November across the ten places below. November is the better of the two, warmer, drier and still ahead of the Christmas rush. Head to Napier, Tauranga or Northland for the mildest days, and keep a warm sleeping bag for Queenstown and Fiordland, where October nights average 4°C.",
  sections: [
    s("Average highs, lows and rain in October and November", [
      "Choose by nights and rain, since the daytime highs sit close together. Napier, Tauranga and Kaitaia are the mild end, while Queenstown and Manapouri are the cold end after dark. Hokitika is in a class of its own for rain: 285 mm in an average October, against 49 mm at Christchurch.",
      "Frosts can form anywhere on a clear, still night, and temperatures drop about 0.7°C for every 100 metres you climb. Te Anau has no station in the table, so Manapouri, the nearest, stands in for Fiordland.",
    ], ["October: highs 15 to 20°C", "November: highs 16 to 21°C", "Hokitika: wettest by far"], {
      caption: "Mean daily high and low (°C) and rainfall (mm), 1991 to 2020 averages from Earth Sciences New Zealand (NIWA), rounded. Manapouri is the nearest station to Te Anau.",
      head: ["Place", "October", "November"],
      rows: [
        ["Kaitaia", "18 / 11°C, 90 mm", "19 / 12°C, 76 mm"],
        ["Tauranga", "19 / 10°C, 80 mm", "21 / 12°C, 63 mm"],
        ["Rotorua", "16 / 7°C, 93 mm", "19 / 9°C, 87 mm"],
        ["Napier", "20 / 9°C, 61 mm", "21 / 11°C, 57 mm"],
        ["Wellington", "15 / 9°C, 119 mm", "17 / 10°C, 85 mm"],
        ["Nelson", "17 / 8°C, 89 mm", "19 / 10°C, 68 mm"],
        ["Hokitika", "15 / 8°C, 285 mm", "16 / 9°C, 223 mm"],
        ["Christchurch", "17 / 6°C, 49 mm", "19 / 8°C, 45 mm"],
        ["Queenstown", "15 / 4°C, 62 mm", "18 / 6°C, 61 mm"],
        ["Manapouri (for Te Anau)", "15 / 4°C, 113 mm", "17 / 5°C, 96 mm"],
      ],
    }),
    s("October or November: which to choose", [
      "Take November if you have the choice. It adds 1 to 3°C by day, takes the chill off the nights, and in mid-month the sun sets at about 8.10 pm in Auckland and 8.55 pm in Queenstown, against 7.35 pm and 8.10 pm in mid-October. Daylight saving starts on 26 September 2027, so both months have long evenings.",
      "Pick October if you fish for whitebait, or if your dates fall between the end of the school holidays on 10 October and Labour Weekend. The whitebait season runs from 1 September to 30 October inclusive, outside the Chatham Islands, which have their own season.",
      "November days still run about 3 to 5°C cooler than January. Our guide to New Zealand in January, February and March shows what changes if you wait.",
    ], ["November: warmer, longer evenings", "October: whitebait to 30 October", "Daylight saving from 26 September"]),
    s("Where to go: north for mild, inland south for scenery", [
      "For an easy first spring trip, camp in the north and east. The Bay of Plenty and Hawke's Bay have some of the mildest numbers in the table, and the Coromandel beaches are close by; our guide to camping in the Coromandel covers the parks there. In November, Tauranga's average high of 21°C is warm enough for a lunch outside, though nights still need a proper bag.",
      "Go south for the colour. Lupins in the Mackenzie usually flower from late October, with November the peak, and our lupins and Southern Lights guide says where to sleep. Tekapo, Twizel and Wānaka are cold after dark, so choose a powered site and a warm layer over an exposed freedom spot.",
      "Skip the West Coast if you have only a few dry days to spend, or go with a plan for rain: its October and November totals are several times those of the eastern towns. Wellington is also wet in October.",
    ], ["North and east: mildest", "Mackenzie: lupins from late October", "West Coast: plan for rain"]),
    s("Can you swim in October and November?", [
      "You can, but the sea is still cool: February and August are typically the warmest and coolest months for sea surface temperature, so spring water is closer to the winter end.",
      "Surf lifeguard patrols usually return at Labour Weekend. In 2026 that was 24 October, and clubs' days and hours differ by beach, so check Safeswim for yours. Swim between the red and yellow flags, and if in doubt, stay out. If there is no patrol and someone is in trouble, call 111 and ask for Police.",
      "For warm water without waiting for summer, our hot pools and hot springs guide lists free and paid soaks near campsites.",
    ], ["Sea still cool", "Flags return around Labour Weekend", "If in doubt, stay out"]),
    s("Dates that fill campsites in 2027", [
      "Book around five breaks and arrive midweek for the rest. School holidays run from 25 September to 10 October, so expect company in the first ten days of October. Labour Day is Monday 25 October, the first big weekend of the warm season.",
    ], ["School holidays: 25 September to 10 October", "Labour Day: 25 October", "Show Day: 12 November"], {
      caption: "2027 dates that add campers in October and November.",
      head: ["Date", "What it is", "Where it bites"],
      rows: [
        ["25 September to 10 October", "Term 3 school holidays", "Nationwide, family parks"],
        ["Friday 22 October", "Hawke's Bay Anniversary", "Hawke's Bay"],
        ["Monday 25 October", "Labour Day", "Nationwide"],
        ["Monday 1 November", "Marlborough Anniversary", "Picton and the Sounds"],
        ["Friday 12 November", "Canterbury Anniversary (Christchurch Show Day)", "Canterbury"],
      ],
    }),
    s("What a site costs for two", [
      "Plan on $45 to $69 for an unpowered site in most of these towns and $55 to $75 for a powered one. Te Anau is the dearest here, at $75 and $85. The table is one holiday park chain on one midweek night, so you can compare places like for like. Other parks in each town will differ.",
      "For less, Waharau Regional Park's Tainui campground south-east of Auckland opens on 22 October, and two adults pay $37. It is booked through Auckland Council. Some councils also allow certified self-contained vehicles to stay for free, which our freedom camping guides set out town by town.",
    ], ["Cheapest here: Hahei and Picton", "Dearest: Te Anau", "Waharau: $37 for two"], {
      caption: "Tasman Holiday Parks booking pages, lowest price for two adults on Tuesday 9 November 2027, read on 23 December 2026. Prices can change before you book.",
      head: ["Park", "Unpowered", "Powered"],
      rows: [
        ["Hahei Beach (Coromandel)", "$45", "$55"],
        ["Picton", "$45", "$55"],
        ["Christchurch", "$49", "$59"],
        ["Wānaka", "$60", "$75"],
        ["Papamoa Beach (Bay of Plenty)", "$69", "$69"],
        ["Te Anau", "$75", "$85"],
      ],
    }),
    s("Snow, tracks and farm closures in spring", [
      "Treat the mountains as still in winter. Fiordland's northern areas commonly get more than 15 metres of snow over winter and spring, and DOC says most of the avalanche threat there is on several tracks, including all the Great Walks. The Milford Road's usual avalanche season runs from June to October, when stopping is limited or the road closes.",
      "Great Walk seasons matter too. On the Milford and Routeburn tracks, DOC's 2026/27 season ran from 1 November, and outside it facilities are greatly reduced and the hazards are higher. Check the 2027 dates before you book a hut.",
      "Lower down, some farm and private tracks close for lambing, so read our guide to walks closed for lambing before you set your heart on one. Halloween and Guy Fawkes, on 31 October and 5 November, bring costumes and fireworks, and our Halloween and Guy Fawkes guide covers where you can and cannot light them.",
    ], ["Avalanches: check before you walk", "Milford Road: check the day's status", "Lambing closes some tracks"]),
    s("What to pack for a New Zealand spring", [
      "Pack layers, a waterproof shell and something warm for the night. A sleeping bag rated for near-freezing suits the inland South Island in October, and a hat and gloves earn their space. Bring sandfly repellent for the West Coast and Fiordland.",
      "Do not leave the sunscreen behind because it feels cool. SunSmart says to protect yourself from September to April, especially between 10 am and 4 pm, with sunscreen of at least SPF 30 put on 20 minutes before you go out and reapplied every two hours. Our packing list covers the rest of the kit.",
      "In a campervan, a powered site lets you run a heater, so check what your vehicle's heating needs before you pick an unpowered one.",
    ], ["Layers and a waterproof", "Warm bag for October nights", "SPF 30 from September"]),
    s("Planning October and November in KiwiCamping", [
      "KiwiCamping maps holiday parks, DOC campsites and dump stations across the country, with a forecast for each place. Add your nights to a trip as ordered stops and it shows the distance between them, which helps when the weather pushes you east.",
      "It does not track road closures, avalanche risk or school holidays, so check those with NZTA, DOC and the dates above. It is an iPhone app.",
    ], ["Stops in driving order", "Forecast at each stop", "Check closures yourself"], undefined, true),
  ],
  faq,
  sources: [
    { label: "Earth Sciences New Zealand (NIWA): mean daily maximum, mean daily minimum and mean monthly rainfall, 1991 to 2020", url: "https://www.niwa.co.nz/edu/resources/climate/" },
    { label: "Earth Sciences New Zealand (NIWA): overview of New Zealand's climate", url: "https://www.niwa.co.nz/education-and-training/schools/resources/climate/overview" },
    { label: "Earth Sciences New Zealand (NIWA): The climate and weather of New Zealand (sea surface temperature)", url: "https://webstatic.niwa.co.nz/static/web/NZ_Climate-NIWA.pdf" },
    { label: "NOAA: solar calculation equations (sunset times computed 23 December 2026)", url: "https://gml.noaa.gov/grad/solcalc/calcdetails.html" },
    { label: "New Zealand Government: daylight saving", url: "https://www.govt.nz/browse/recreation-and-the-environment/daylight-saving/" },
    { label: "Ministry of Education: school terms and holidays", url: "https://www.education.govt.nz/school-terms-and-holidays-dates" },
    { label: "Employment New Zealand: public holidays and anniversary dates", url: "https://www.employment.govt.nz/leave-and-holidays/public-holidays/public-holidays-and-anniversary-dates" },
    { label: "Surf Life Saving New Zealand: patrols return", url: "https://www.surflifesaving.org.nz/news/2026/october/patrols-return-this-weekend-here-s-how-to-stay-safe-at-the-beach-this-summer" },
    { label: "DOC: whitebaiting", url: "https://www.doc.govt.nz/parks-and-recreation/things-to-do/fishing/whitebaiting/" },
    { label: "DOC: avalanche information for Fiordland", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/know-before-you-go/be-avalanche-alert-in-fiordland/" },
    { label: "NZTA: Milford Road avalanche control programme", url: "https://www.nzta.govt.nz/projects/sh94-milford-road/avalanche-control-programme" },
    { label: "DOC: Milford Track", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/things-to-do/tracks/milford-track/" },
    { label: "DOC: Routeburn Track", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/things-to-do/tracks/routeburn-track/" },
    { label: "SunSmart: Be SunSmart", url: "https://www.sunsmart.org.nz/be-sunsmart/" },
    { label: "Tasman Holiday Parks: bookings", url: "https://book.tasmanholidayparks.com/" },
    { label: "Auckland Council: Tainui campground, Waharau", url: "https://www.aucklandcouncil.govt.nz/en/parks-recreation/stay-at-park/find-accommodation/accommodation-details/85.html" },
  ],
});
