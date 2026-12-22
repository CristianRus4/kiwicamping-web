import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Queenstown to Te Anau, written on 23 December 2026. Fares, prices and rules are from the pages in
 * `sources`, read that day; distances are OSRM routing on OpenStreetMap data computed that day.
 * docs/growth/seasonal/queenstown-to-te-anau-drive-guide-facts.md records what each page said.
 */
export const faq = [
  ["How long does it take to drive from Queenstown to Te Anau?", "About 2 hours to 2 hours 15 by car for 170 km, without sightseeing stops. Allow longer in a campervan and in summer traffic."],
  ["Is there a bus from Queenstown to Te Anau?", "Yes. Tracknet runs three a day from 25 November 2026 to 1 May 2027, leaving Queenstown at 7.15 am, 10.15 am and 4.30 pm for $75 an adult and $45 a child. InterCity also runs a daily service."],
  ["Can you do Te Anau as a day trip from Queenstown?", "You can, but it is about 340 km there and back, more than four hours of driving. If you are going on to Milford Sound, stay the night in Te Anau instead."],
  ["Where can you camp between Queenstown and Te Anau?", "Kingston has a Top 10 holiday park, Lumsden has a free council area on a short detour, Mossburn has a country park and DOC's Mavora Lakes campsite is off the road past Mossburn."],
  ["Which way should you go from Queenstown to Te Anau?", "Take State Highway 6 to Five Rivers, State Highway 97 to Mossburn, then State Highway 94. Going through Lumsden is about 13 km longer."],
] as const;

export const article = a({
  slug: "queenstown-to-te-anau-drive-guide",
  publishAt: "2027-01-27",
  title: "Queenstown to Te Anau Drive 2027: 170 km, Stops, Bus and Camping",
  description: "Queenstown to Te Anau is about 170 km and 2 hours by car. The route via Kingston and Mossburn, where to stop, the $75 bus and where to camp on the way.",
  category: "Road trips",
  region: "Southland",
  places: ["Queenstown", "Kingston", "Garston", "Athol", "Mossburn", "Mavora Lakes", "Te Anau"],
  imageAlt: "State Highway 6 bending around a rock face beside Lake Wakatipu at the Devil's Staircase, with a guard rail and snow-topped mountains across the water",
  related: ["camping-in-te-anau", "te-anau-to-milford-sound-drive-guide", "queenstown-to-milford-sound-drive-guide", "freedom-camping-lumsden", "freedom-camping-queenstown-lakes-2026", "camping-in-queenstown", "christchurch-to-te-anau-drive-guide"],
  hubs: ["camping/southland", "camping/fiordland"],
  intro:
    "Queenstown to Te Anau is about 170 km and 2 hours by car, or a little more, on State Highways 6, 97 and 94. Drive it in the daytime for Lake Wakatipu, stop at Kingston, and fill up and shop in Queenstown before you go. Without a vehicle, the bus is $75 an adult. To break the trip, camp at Kingston, Lumsden, Mossburn or Mavora Lakes.",
  sections: [
    s("Queenstown to Te Anau distance and drive time", [
      "Allow 2 to 2 hours 15 for about 170 km by car, and more in a campervan. Visit Fiordland gives 2 hours including rest stops but not sightseeing, so add an hour if you want to walk by the lake or sit down for lunch.",
      "The road leaves Queenstown past Frankton, runs south beside Lake Wakatipu to Kingston, then crosses farmland through Garston and Athol to Five Rivers. Turn onto State Highway 97 there and join State Highway 94 at Mossburn for the run west to Te Anau. The road through Lumsden also gets you there, about 13 km longer.",
    ], ["About 170 km, 2 hours and up", "SH6, SH97, then SH94", "Fill up before you leave"], {
      caption: "Distances and times from central Queenstown by car, from OSRM routing on OpenStreetMap data computed on 23 December 2026, rounded.",
      head: ["Place", "From Queenstown", "Driving time", "What is there"],
      rows: [
        ["Kingston", "47 km", "40 min", "South end of the lake, holiday park, shop and cafe"],
        ["Garston", "65 km", "55 min", "Public toilet"],
        ["Athol", "76 km", "1 h", "Public toilet, lodge and holiday park"],
        ["Five Rivers", "94 km", "1 h 15", "Turn-off to State Highway 97"],
        ["Mossburn", "113 km", "1 h 30", "Public toilet"],
        ["Te Anau", "171 km", "2 h 15", "Shops, fuel and the lake"],
      ],
    }),
    s("The lake road to Kingston", [
      "The first 47 km are the part worth slowing down for. Past Frankton the highway follows Lake Wakatipu under the Remarkables, and the bends known as the Devil's Staircase climb above the water with a lookout over the lake. The road is narrow and twisting here, so stop only in the pull-offs, and let faster cars past.",
      "Kingston sits at the bottom of the lake and is the natural first stop, with a shop and cafe two minutes from the holiday park and a walk of about five minutes to the shore. In winter, shaded bends can hold ice, so check NZTA's Journey Planner before you set off and give yourself daylight.",
    ], ["Lake on your right heading south", "Kingston for coffee", "Daylight is best"]),
    s("Garston, Athol, Mossburn and The Key", [
      "South of Kingston the lake gives way to open valley and the towns are small, so plan breaks and do not count on finding everything you need. Southland District Council lists public toilets at Garston, Athol and Mossburn. The Around the Mountains Cycle Trail starts at Kingston and runs through this country, so expect riders near the villages.",
      "Past Mossburn the road heads west across farmland to The Key and then Te Anau. It is easy, open driving, the sort of stretch where drivers get tired, so swap over or stop for ten minutes if you are fresh off a flight. Our left-side driving guide is worth a read first if you have just picked up a rental.",
    ], ["Services are thin after Kingston", "Toilets at Garston, Athol, Mossburn", "Rest if you have just flown in"]),
    s("Where to camp between Queenstown and Te Anau", [
      "Camp at Kingston for a lake night close to Queenstown, at Lumsden to pay nothing, and at Mavora Lakes if you want bush and water and have time for the gravel. Kingston Top 10 takes tents and campervans, has a dump station and takes dogs by prior arrangement. Mossburn Country Park, on State Highway 97, has powered and unpowered sites on a farm, welcomes pets and shuts its gates at 9.30 pm.",
      "Lumsden's green area beside the information centre allows tents and vehicles with or without self-containment, up to seven nights in any 30, while elsewhere in the town only certified self-contained vehicles may stay, for three days in 30. The council was consulting on a new bylaw from 20 November 2026, so read the sign. Our freedom camping in Lumsden guide has the details, and our Queenstown Lakes freedom camping guide covers the car parks at the Queenstown end, including Kingston Road.",
      "DOC's Mavora Lakes campsite has 60 tent and non-powered sites between two lakes, at $10 an adult and $5 a child, with dogs on a leash and booking required. It is 39 km of gravel from either the Centre Hill or Burwood Station turn-off on State Highway 94, about an hour and a half from Te Anau, so it suits a two night stay more than a stopover. There is no tap water in winter, and it fills from December to February.",
    ], ["Kingston: lakeside holiday park", "Lumsden: free", "Mavora: book and bring patience"], {
      caption: "Overnight options on the way, for two adults. Kingston is the normal powered site price for 16 February 2027; the others are as shown on 23 December 2026.",
      head: ["Where", "Cost for two", "Off the route", "Dogs"],
      rows: [
        ["Kingston Top 10", "$70 powered a night", "On SH6", "By arrangement"],
        ["Lumsden council area", "Free", "Short detour via Lumsden", "On a leash"],
        ["Mossburn Country Park", "Ask the park", "On SH97", "Welcome"],
        ["DOC Mavora Lakes", "$20 a night", "39 km of gravel", "On a leash"],
      ],
    }),
    s("Taking the bus from Queenstown to Te Anau", [
      "The bus is the easy choice if you are not hiring a vehicle: two adults pay $150 one way with Tracknet. Its summer timetable, from 25 November 2026 to 1 May 2027, leaves Queenstown for Te Anau at 7.15 am, 10.15 am and 4.30 pm, at $75 an adult and $45 a child, with pick-up at Queenstown Airport if you choose it when booking. InterCity also runs daily, a trip of about 2 hours 30 from Athol Street in Queenstown.",
      "Tracknet's 7.15 am and 10.15 am departures also connect through to Milford Sound, at $129 an adult from Queenstown. Track walkers use it to reach the Milford, Kepler and Routeburn Tracks, and Tracknet advises booking at least two weeks ahead in high season.",
    ], ["$75 an adult one way", "Three Tracknet departures a day in summer", "Book two weeks ahead"]),
    s("When you get to Te Anau", [
      "Plan on a night, not a lunch stop, if Milford Sound is next. It is about 120 km further up the Milford Road with no fuel on the way, and starting from Te Anau puts you there hours earlier. Fill the tank and buy food in town before you sleep.",
      "Our camping in Te Anau guide compares the holiday parks and DOC camps, with their prices and dog rules, and our Te Anau to Milford Sound drive guide takes the next leg stop by stop. Doing Milford Sound from Queenstown in one day is possible, but DOC suggests leaving the long return drive from Queenstown to a coach driver, as our Queenstown to Milford Sound drive guide explains. Coming from the north, the Christchurch to Te Anau road trip covers the longer drive.",
    ], ["Stay the night before Milford", "Fill the tank", "Book summer nights early"]),
    s("Planning the drive in KiwiCamping", [
      "KiwiCamping maps the holiday parks at Kingston and Te Anau, DOC's Mavora Lakes campsite and dump stations across Southland. Put your stops in a trip in driving order and it shows the distance between each pair and a forecast for each.",
      "The app does not hold council freedom camping rules or road closures, so check the council's page, the signs and NZTA. It is an iPhone app.",
    ], ["Stops in driving order", "Forecast at each stop", "Check rules on the sign"], undefined, true),
  ],
  faq,
  sources: [
    { label: "OSRM routing on OpenStreetMap data (computed 23 December 2026)", url: "https://project-osrm.org/" },
    { label: "Visit Fiordland: getting to Fiordland", url: "https://www.fiordland.org.nz/plan/getting-to-fiordland/" },
    { label: "DOC: Milford Road journey tips", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/places-to-go/milford-sound-piopiotahi-area/milford-road-journey-tips/" },
    { label: "Kingston Top 10 Holiday Park", url: "https://top10.co.nz/park/kingston-top-10-holiday-park" },
    { label: "Mossburn Country Park", url: "https://www.mossburncountrypark.co.nz/" },
    { label: "Around the Mountains: The Lodge Athol and Holiday Park", url: "https://www.aroundthemountains.co.nz/services/the-lodge-athol-and-holiday-park/" },
    { label: "Around the Mountains: trail overview", url: "https://www.aroundthemountains.co.nz/trail/" },
    { label: "Southland District Council: freedom camping locations", url: "https://www.southlanddc.govt.nz/services/freedom-camping/freedom-camping-locations/" },
    { label: "Southland District Council: Lumsden camping map", url: "https://www.southlanddc.govt.nz/assets/Freedom-Camping-Maps/Lumsden-freedom-camping-area-map.jpg" },
    { label: "DOC: Mavora Lakes Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/southland/places/mavora-lakes-conservation-park/things-to-do/mavora-lakes-campsite/" },
    { label: "Tracknet: summer timetable and fares 2026-27", url: "https://www.tracknet.net/assets/images/Summer%20202627_Timetable.pdf" },
    { label: "Tracknet: Queenstown to Te Anau", url: "https://www.tracknet.net/blog/how-to-get-from-teanau-to-queenstown" },
    { label: "InterCity: bus Queenstown to Te Anau", url: "https://www.intercity.co.nz/south-island-buses/bus-queenstown-to-te-anau" },
    { label: "NZTA Journey Planner", url: "https://www.journeys.nzta.govt.nz/" },
  ],
});

export default article;
