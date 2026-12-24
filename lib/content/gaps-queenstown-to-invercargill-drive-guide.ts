import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Queenstown to Invercargill, written on 23 December 2026. Fares, prices and rules are from the pages
 * in `sources`, read that day; distances are OSRM routing on OpenStreetMap data computed that day.
 * docs/growth/seasonal/queenstown-to-invercargill-drive-guide-facts.md records what each page said.
 */
export const faq = [
  ["How long does it take to drive from Queenstown to Invercargill?", "About 2 hours 35 minutes by car for 187 km without stops. Allow 3 hours or more in a campervan and in summer traffic."],
  ["Is there a bus from Queenstown to Invercargill?", "Yes. Catch a Bus South runs a door-to-door style service on State Highway 6, at $85 for an adult from central Queenstown to central Invercargill. Book ahead."],
  ["Can you fly from Queenstown to Invercargill?", "Not directly on a scheduled Air New Zealand service: Invercargill Airport lists Christchurch and Auckland. The road is the normal way between the two."],
  ["Where can you camp in Invercargill?", "Beach Road Holiday Park at Sandy Point, Amble On Inn and Central City Camping Park all take campervans and tents. A powered site for two is $45 to $55 a night. Bluff Camping Ground is another 27 km south."],
  ["How far is Bluff from Queenstown?", "About 213 km and just under 3 hours by car, which is Invercargill plus another 27 km on State Highway 1."],
] as const;

export const article = a({
  slug: "queenstown-to-invercargill-drive-guide",
  publishAt: "2027-02-05",
  title: "Queenstown to Invercargill Drive 2027: 187 km, Bus and Camping",
  description: "Queenstown to Invercargill is about 187 km and 2 hours 35 by car on State Highway 6. Drive times, the $85 bus, free sites and Invercargill holiday park prices.",
  category: "Road trips",
  region: "Southland",
  places: ["Queenstown", "Lumsden", "Dipton", "Winton", "Invercargill", "Bluff"],
  imageAlt: "The red brick Invercargill Water Tower with its metal tank and domed cap under a heavy grey sky, with trees at its foot",
  related: ["queenstown-to-te-anau-drive-guide", "christchurch-to-invercargill-drive-guide", "southern-scenic-route-camping", "freedom-camping-lumsden", "freedom-camping-southland-2026", "rakiura-stewart-island-camping-guide", "camping-in-queenstown"],
  hubs: ["camping/southland"],
  intro:
    "Queenstown to Invercargill is about 187 km and 2 hours 35 minutes by car, down State Highway 6 the whole way. It is an easy half day, so leave after breakfast and you can be at a holiday park or on the Bluff waterfront by mid afternoon. In a campervan, allow 3 hours or more. The bus costs $85 for an adult, and the free council sites on the way are at Lumsden, Dipton and Winton.",
  sections: [
    s("Queenstown to Invercargill distance and drive time", [
      "Take State Highway 6: it is the shortest route at about 187 km, and there is no reason to go another way unless you want to see somewhere on purpose. The road leaves Queenstown past Frankton, follows Lake Wakatipu to Kingston, crosses farmland to Five Rivers and Lumsden, then runs south through Dipton and Winton into Invercargill.",
      "The first third is slow, twisting lake road and the last two thirds are open Southland plains, so you make better time after Kingston. Our Queenstown to Te Anau drive guide goes through the shared stretch to Five Rivers, with the Kingston and Athol stops.",
    ], ["SH6 all the way", "Three hours or more in a campervan", "Slowest part is along the lake"], {
      caption: "By car from central Queenstown without stops, from OSRM routing on OpenStreetMap data computed on 23 December 2026, rounded.",
      head: ["Place", "From Queenstown", "Driving time"],
      rows: [
        ["Five Rivers", "94 km", "1 h 15"],
        ["Lumsden", "107 km", "1 h 25"],
        ["Dipton", "127 km", "1 h 40"],
        ["Winton", "156 km", "2 h 5"],
        ["Invercargill", "187 km", "2 h 35"],
        ["Bluff", "213 km", "2 h 55"],
      ],
    }),
    s("Which way to drive: SH6, Gore or Te Anau", [
      "Drive State Highway 6 one way and keep the longer roads for the return if you have days to spare. Going through Gore is about 232 km and just over 3 hours, worth it only if Gore or the road east is your plan.",
      "Going through Te Anau and down the western coast via Riverton is about 356 km and close to 5 hours of driving, so it is a two day trip with a night in Te Anau, not a shortcut. That road is part of the Southern Scenic Route, and our Southern Scenic Route camping guide covers where to stop on it. If you want the whole of the South Island's east side back up to Christchurch, the Christchurch to Invercargill drive guide starts where this trip ends.",
    ], ["Gore: 232 km, over 3 hours", "Via Te Anau: 356 km, two days", "SH6 is the direct road"]),
    s("Lumsden, Dipton and Winton", [
      "Break the drive at Lumsden, a little past halfway, and you have only 80 km left. It has public toilets and a freedom camping area beside the information centre, which makes it the obvious spot to stretch your legs or to stay the night if you left Queenstown late.",
      "Dipton and Winton are the next two towns on the highway. Winton is about half an hour from Invercargill, so it is the last easy stop for food and a coffee before the city.",
      "Fill the tank in Queenstown or Frankton before you go rather than counting on finding fuel where you want it, and if you have just picked up a rental, read our left-side driving guide first. In winter the shaded bends by the lake can hold ice, so check NZTA's Journey Planner on the day.",
    ], ["Lumsden is just past halfway", "Winton is 30 minutes from Invercargill", "Fill up before you leave"]),
    s("Free camping between Queenstown and Invercargill", [
      "Lumsden is the one to choose if you sleep in a tent or a car, because its green area by the information centre allows them as well as campervans, for up to seven days in any 30. The town area around it is for self-contained vehicles only, for up to three nights in any 30, so park by the colour on the council's map. For both areas and how long you can stay in each, see our guide to freedom camping in Lumsden.",
      "Dipton and Winton are for certified self-contained vehicles only, with a current warrant in the window, for up to seven days in any 30. Winton also has an area limited to three nights, and dogs must be on a leash at all three. Southland District Council was consulting on a new bylaw from 20 November 2026, so read the sign when you arrive. Our freedom camping in Southland guide sets out the district's other sites.",
      "Invercargill is a city with its own council, separate from the district, so do not assume those rules apply there. Check with the council or the signs before you sleep in any city car park, or book a holiday park and skip the question.",
    ], ["Lumsden: tents allowed", "Dipton and Winton: self-contained only", "Invercargill has its own council"]),
    s("Where to camp in Invercargill and Bluff", [
      "Pick Beach Road Holiday Park for the beach side, Central City Camping Park to walk into town and Amble On Inn for a quiet semi-rural edge close to the hospital. Bluff Camping Ground is the one if you want to wake up at the bottom of the South Island or are catching the Stewart Island ferry.",
      "Beach Road sits in the Sandy Point Domain, about 1.7 km from Oreti Beach, with powered and tent sites, cabins and a dump station, and allows pets in the grounds but not in the rooms. Central City Camping Park, at 209 Tweed Street, is a few hundred metres from the centre and has 25 powered sites, tent sites and cabins, including ensuite units. Amble On Inn is about 10 minutes from the centre, says it is animal friendly and has a dump station.",
      "In Bluff, the camping ground on Gregory Street has 17 powered sites, each with its own water, a kitchen, showers, a laundry and a dump station. Pets need permission, so ring before you arrive with one. It is 1.5 km from Stirling Point, where State Highway 1 ends.",
    ], ["Beach Road: near Oreti Beach", "Central City: walk to town", "Bluff: 1.5 km from Stirling Point"], {
      caption: "Standard powered and unpowered site rates for two adults, from each park's own site or booking page on 23 December 2026. Check the price for your dates.",
      head: ["Park", "Powered site for two", "Unpowered or tent for two"],
      rows: [
        ["Central City Camping Park", "$45", "$42"],
        ["Beach Road Holiday Park", "From $50", "From $40"],
        ["Amble On Inn", "From $55", "From $55"],
        ["Bluff Camping Ground", "Ask the camp", "Ask the camp"],
      ],
    }),
    s("Queenstown to Invercargill by bus", [
      "Take the bus if you have no vehicle: Catch a Bus South runs on State Highway 6 and charges $85 for an adult from central Queenstown to central Invercargill, with fares changing by age and pick-up point. It picks up from safe, legal spots, and in the Queenstown centre from the Athol Street bus stop.",
      "The operator says heavy traffic often delays the service, so do not book a tight flight or ferry connection after it, and tell them about any connection when you book. Invercargill Airport lists Air New Zealand services to Christchurch and Auckland, which makes it a useful way to leave Southland if you are doing the trip one way.",
    ], ["$85 adult fare", "Athol Street stop in the centre", "Leave slack for delays"]),
    s("What to do at the other end", [
      "Give Invercargill an afternoon and Bluff a half day. Invercargill's red brick water tower is well worth a photo, and Queens Park is the place for a walk. From the city it is 27 km and about 20 minutes to Bluff, where the Stirling Point signpost marks the end of State Highway 1 and tracks climb Motupōhue Bluff Hill to a viewing platform.",
      "Bluff oysters are in season from March to August, so outside those months, try the blue cod. If Stewart Island is next, the ferry leaves from Bluff, and our Rakiura Stewart Island camping guide covers what to take over. Heading west instead, Riverton and the Fiordland coast are on the Southern Scenic Route.",
    ], ["Water tower and Queens Park", "Stirling Point at Bluff", "Oysters March to August"]),
    s("Planning the drive in KiwiCamping", [
      "KiwiCamping maps holiday parks, campsites, huts and dump stations across Southland. Add your Queenstown start, a Lumsden stop and your Invercargill or Bluff bed to a trip and it shows the distance between each pair and a forecast for each.",
      "It does not track road closures or council bylaws, so check NZTA and the signs on the day. It is an iPhone app.",
    ], ["Stops in driving order", "Forecast at each stop", "Check rules on the sign"], undefined, true),
  ],
  faq,
  sources: [
    { label: "OSRM routing on OpenStreetMap data (computed 23 December 2026)", url: "https://project-osrm.org/" },
    { label: "Southland District Council: freedom camping at Lumsden", url: "https://www.southlanddc.govt.nz/services/freedom-camping/freedom-camping-locations/lumsden/" },
    { label: "Southland District Council: freedom camping at Dipton", url: "https://www.southlanddc.govt.nz/services/freedom-camping/freedom-camping-locations/dipton/" },
    { label: "Southland District Council: freedom camping at Winton", url: "https://www.southlanddc.govt.nz/services/freedom-camping/freedom-camping-locations/winton/" },
    { label: "Southland District Council: freedom camping locations", url: "https://www.southlanddc.govt.nz/services/freedom-camping/freedom-camping-locations/" },
    { label: "Beach Road Holiday Park", url: "https://www.beachroadholidaypark.co.nz/accommodation-invercargill.html" },
    { label: "Central City Camping Park", url: "https://invercargillcamping.co.nz/book-online/" },
    { label: "Amble On Inn", url: "https://www.ambleoninn.co.nz/accommodation/" },
    { label: "Bluff Camping Ground", url: "https://www.bluffcampingground.co.nz/accommodation-bluff.html" },
    { label: "Catch a Bus South: Queenstown to Invercargill", url: "https://www.catchabussouth.com/queenstowntoinvercargill" },
    { label: "Invercargill Airport: flight information", url: "https://invercargillairport.co.nz/flight-information/" },
    { label: "NZTA Journey Planner", url: "https://www.journeys.nzta.govt.nz/" },
  ],
});

export default article;
