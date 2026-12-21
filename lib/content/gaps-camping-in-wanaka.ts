import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Camping at and around Wānaka, written on 22 December 2026. Rules, dates and fees are from the pages in
 * `sources`; the holiday park prices are each park's own rates or booking quote for two adults for the
 * nights of 20 to 22 January 2027, taken on 22 December 2026. Distances are OSRM routing on OpenStreetMap
 * data. docs/growth/seasonal/camping-in-wanaka-facts.md records what each page said.
 */
export const faq = [
  ["Where is the best place to camp in Wānaka?", "For a cheap, simple camp near the lake, Outlet Camp at 197 Outlet Road, from $44 a night for two adults on a tent site. For the town, the Hampshire holiday park at 212 Brownston Street. For the lakefront, Glendhu Bay, 13 km out on the road to Mount Aspiring. For DOC camping, Kidds Bush Reserve at Lake Hāwea, $30 a night for two adults, booked in advance."],
  ["Is there free camping in Wānaka?", "Only in a certified self-contained vehicle, at the council's designated car parks, and a tent can't use them. Our freedom camping in Wānaka guide has the sites, and the council's map shows the current list. The cheapest paid options are Outlet Camp from $44 a night for two and the DOC campsites at $15 an adult."],
  ["Can you camp at Wānaka with a dog?", "Only at some camps, and not at DOC campsites, where dogs are banned at Kidds Bush Reserve and Cameron Flat. Outlet Camp allows dogs by arrangement for $5 a night, Tasman Holiday Parks takes pets on its sites, and Albert Town allows dogs on a lead. Glendhu Bay takes no pets from 20 December until after Waitangi Weekend, and the Hampshire park in town takes none at all."],
  ["Do you need to book camping in Wānaka over Christmas and January?", "Yes for the holiday parks and for DOC: Kidds Bush Reserve and Cameron Flat both need a booking, and DOC says Kidds Bush is often booked out between Boxing Day and early February. Outlet Camp has a five-night minimum from 28 December to 3 January. Albert Town takes no bookings, so arrive early in the day."],
  ["How far is Wānaka from Queenstown?", "By car it is 67 km and about 1 h 15 over the Crown Range, or 114 km and about 1 h 35 through Cromwell. Allow longer in a campervan, and check your hire terms first, because some operators don't allow the Crown Range Road."],
] as const;

export const article = a({
  slug: "camping-in-wanaka",
  publishAt: "2027-01-12",
  title: "Camping in Wānaka 2027: Holiday Parks, DOC Campsites, Glendhu Bay and Hāwea",
  description: "Camping in Wānaka in 2027: Outlet Camp from $44 a night for two, the town and Glendhu Bay holiday parks, Albert Town, Lake Hāwea and DOC campsites at $15 an adult, with dog rules and Christmas bookings.",
  category: "Camping guides",
  region: "Central Otago",
  places: ["Wānaka", "Glendhu Bay", "Albert Town", "Lake Hāwea", "Outlet Road", "Makarora"],
  imageAlt: "Lake Wānaka from the shore at the town, with boats moored on grey water, a tree-lined point to the right and snow-dusted mountains under cloud behind",
  related: ["freedom-camping-wanaka", "queenstown-to-wanaka-drive-guide", "camping-base-roys-peak-wanaka", "wanaka-haast-pass-route", "holiday-parks-new-zealand-guide", "camping-in-queenstown"],
  hubs: ["camping/otago"],
  intro:
    "The cheapest way to camp in Wānaka is Outlet Camp, from $44 a night for two adults on a tent site, or a DOC campsite at Lake Hāwea or Makarora at $15 an adult, booked in advance. The town holiday parks cost more, from about $62 to $113 a night for two on a tent site, and the Albert Town riverside camp takes no bookings at all. Two rules catch people out in summer: most camps ban or limit dogs from 20 December, and over Christmas and January everything with a booking fills. Below are the camps one by one, with prices for two people, distances and rules.",
  sections: [
    s("Which Wānaka camp to choose", [
      "Pick by what you want to walk to and what you want to spend. Outlet Camp is the simple one by the lake outlet, the town parks are for cafes and the lakefront, Glendhu Bay is for the lake and the trails, Albert Town is for the river, and Lake Hāwea and the DOC campsites are for a quieter night out of town.",
      "The holiday park prices are each park's own rates or booking quote for two adults for the nights of 20 to 22 January 2027, taken on 22 December 2026, so they move with the date and what is left. We rounded each car journey out of Wānaka town centre, as routed by OSRM over OpenStreetMap roads, so a campervan will usually need more time than shown.",
    ], ["Outlet Camp for the lowest price", "Town parks for cafes on foot", "DOC campsites need a booking"], {
      caption: "Camps at and near Wānaka, with a 'from' price for two adults per night from each camp's own rates or booking page. Drive times from central Wānaka, rounded.",
      head: ["Camp", "Drive from town", "From, two adults a night", "Dogs"],
      rows: [
        ["Outlet Camp, 197 Outlet Road", "About 6 km, 9 min", "$44 tent, $50 powered, $130 cabin", "By arrangement, $5 a night"],
        ["Sundale Wānaka Holiday Park, 217 Wānaka Mount Aspiring Road", "About 3 km, 6 min", "$62 tent, $76 powered, $258 cabin", "None in peak season"],
        ["Tasman Holiday Parks, 263 Studholme Road", "About 3 km, 6 min", "$113 tent, $143 powered", "On sites, on a lead"],
        ["Hampshire Holiday Parks, 212 Brownston Street", "In town", "$66 tent, $95 powered, $145 cabin", "None"],
        ["Hampshire Holiday Parks, Glendhu Bay", "About 13 km, 15 min", "By date in the booking tool", "None from 20 December until after Waitangi Weekend"],
        ["Albert Town Campground", "About 7 km, 11 min", "Pay at the gate", "On a lead"],
        ["The Camp, Lake Hāwea", "About 16 km, 15 min", "$60 tent, $70 powered, $135 cabin", "None from 20 December to 20 January"],
        ["Kidds Bush Reserve, DOC", "About 32 km, 40 min, per DOC", "$30", "No dogs"],
        ["Cameron Flat, DOC", "About 1 h 5 (Makarora, then 15 min)", "$30", "No dogs"],
      ],
    }),
    s("Outlet Camp and the town parks", [
      "Outlet Camp, at 197 Outlet Road, is open from 1 December 2026 to 19 April 2027 with 170 unpowered and 86 powered sites. Its rates are $22 an adult a night, plus $6 for power, so $44 for two on a tent site and $50 on a powered one, and a cabin is $130 for two with a two-night minimum. You book by form, not online. From 28 December to 3 January the minimum stay is five nights and campsite guests must be 25 or over unless they are a family. Dogs are $5 a night and need prior arrangement. It is also searched for as Lake Outlet Holiday Park.",
      "In town, Sundale Wānaka Holiday Park on the Mount Aspiring road quoted $62 a night for a tent site, $76 powered and $258 for a cabin, and its peak season runs from 1 December to 20 April with no pets. Tasman Holiday Parks at 263 Studholme Road quoted $113 for a tent site and $143 for a powered site, and takes pets on its sites on a lead. The Hampshire park at 212 Brownston Street, a stroll from Roys Bay and the lakefront, quoted $66 for a small tent, $95 powered and $145 for a cabin, and allows no pets.",
      "Hampshire's pages say that in peak weeks they may have more availability than shows online, so ring the park if the booking tool shows nothing.",
    ], ["Outlet Camp: book by form", "Five nights minimum 28 December to 3 January", "Town parks from $62 a night"]),
    s("Glendhu Bay and Albert Town", [
      "Hampshire's Glendhu Bay park calls itself Wānaka's only lakefront holiday park, at 1127 Mt Aspiring Road, 15 minutes from town on the way to the Matukituki valley. It has cabins, powered and unpowered sites, a camp kitchen, laundry, a dump station, a boat ramp at $10 a day, e-bike hire and a lakefront sauna, and Bike Glendhu's trails are across the road. Its prices show only by date in the booking tool, and for the January nights it had very little left, so book early.",
      "The dog rule is strict. Dogs are welcome from after Waitangi Weekend until the week before Christmas, on a lead, and no pets of any kind are allowed from 20 December until after Waitangi Weekend, including on the beach.",
      "Albert Town Campground is the basic one, beside the Clutha and Hāwea rivers, with no reception, no bookings and no set sites. You pay by EFTPOS at either entrance and choose your own spot. There is no power, shower, laundry, lighting or drinking water. From 20 December to 3 January wristbands must be worn, the Clutha side takes campers aged 21 or over unless with a parent or guardian, and the Hāwea side is for family groups only. The price is on the sign at the gate.",
    ], ["Glendhu Bay: no pets 20 December to after Waitangi Weekend", "Albert Town: no bookings, pay at the gate", "Wristbands to 3 January"]),
    s("Lake Hāwea and the DOC campsites", [
      "The Camp at Lake Hāwea, on Makarora Road, has run since 1971, with tent sites, powered sites, cabins and glamping. It quoted $60 for two on a tent site, $70 powered and $135 for a cabin. There are no pets from 20 December to 20 January, and minimum stays can apply at peak times.",
      "DOC's Kidds Bush Reserve, on Meads Road about 32 km and 40 minutes north of Wānaka, has 40 non-powered sites beside Lake Hāwea at $15 an adult and $7.50 a child a night. You must book, DOC keeps no spaces for walk-ups, and it is often booked out between Boxing Day and early February. There are no dogs, and Meads Road is gravel, narrow and steep in places, so it is not for large campervans. DOC warns of dangerous erosion at the lake front, so keep well away from the marked areas.",
      "Cameron Flat, 15 minutes north of Makarora beside SH6, has 30 non-powered sites at the same fees, also booked in advance, with no dogs. Boundary Creek at the head of Lake Wānaka has been closed to overnight stays since April 2024, so don't plan on it. At the Matukituki road end there is no drive-in campsite: DOC says there is no camping on the track until the conservation area boundary, and the nearest campsite is a walk-in one by Aspiring Hut. Our Roys Peak base guide covers that valley.",
    ], ["Kidds Bush: book, no dogs, not for big vans", "Cameron Flat: 30 sites, book", "Boundary Creek: closed to stays"]),
    s("Free camping and the road in", [
      "Free camping in Wānaka is for certified self-contained vehicles only, at the council's designated car parks, and a tent can't use them. The sites and rules are in our guide to freedom camping in Wānaka, and the council's map shows the current list.",
      "Coming from Queenstown, the Crown Range is 67 km and about 1 h 15 by car, and the road through Cromwell is 114 km and about 1 h 35, with Cromwell 54 km and about 45 minutes from Wānaka. Our Queenstown to Wānaka guide covers both roads. The road north to Makarora is 63 km and about 49 minutes, and our Wānaka and Haast Pass guide covers it.",
    ], ["Certified self-contained only", "Crown Range 67 km, 1 h 15", "Makarora 63 km, 49 min"]),
    s("How long to stay and when to go", [
      "Three nights covers it: a day on Roys Peak, which DOC puts at 5 to 6 hours return, a day on the lake or the Matukituki valley, and one in hand for the weather. Roys Peak is closed for lambing from 1 October to 10 November each year.",
      "The camps are busiest from 20 December to Waitangi Weekend, and Outlet Camp and Sundale both run their summer seasons from 1 December to mid-April. For the best chance of a site and a pet-friendly park, come after Waitangi Weekend in early February, or in March.",
    ], ["Three nights is enough", "Busiest 20 December to Waitangi", "February and March are easier"]),
    s("Planning Wānaka in KiwiCamping", [
      "On the KiwiCamping map, Wānaka, Albert Town and Hāwea each show their nearby parks and DOC sites, along with places to empty a waste tank. Add your nights in order and the trip shows the distance between each stop and a forecast for each, which helps when you are choosing between a lakeside camp and a night in town.",
      "The app doesn't take bookings or know about council changes, so book with the park or DOC and check the council's map. It is an iPhone app.",
    ], ["Camps and dump stations on one map", "Forecast at each stop", "Book with the park or DOC"], undefined, true),
  ],
  faq,
  sources: [
    { label: "OSRM routing on OpenStreetMap data (computed 22 December 2026)", url: "https://project-osrm.org/" },
    { label: "Outlet Camp Wānaka", url: "https://outletcampwanaka.nz/" },
    { label: "Sundale Wānaka Holiday Park", url: "https://www.sundaleholidaypark.co.nz/wanaka" },
    { label: "Tasman Holiday Parks: Wānaka", url: "https://tasmanholidayparks.com/south-island/otago/wanaka/" },
    { label: "Hampshire Holiday Parks: Wānaka", url: "https://hampshireholidayparks.co.nz/wanaka" },
    { label: "Hampshire Holiday Parks: Glendhu Bay", url: "https://hampshireholidayparks.co.nz/glendhu-bay" },
    { label: "Hampshire Holiday Parks: Albert Town Campground", url: "https://hampshireholidayparks.co.nz/park/albert-town-campground" },
    { label: "The Camp, Lake Hāwea", url: "https://thecamp.co.nz/" },
    { label: "DOC: Kidds Bush Reserve Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/otago/places/hawea-conservation-park/things-to-do/kidds-bush-reserve-campsite/" },
    { label: "DOC: Boundary Creek Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/otago/places/hawea-conservation-park/things-to-do/boundary-creek-campsite/" },
    { label: "DOC: Cameron Flat Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/otago/places/mount-aspiring-national-park/things-to-do/campsites/cameron-flat-campsite/" },
    { label: "DOC: West Matukituki Track", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/otago/places/mount-aspiring-national-park/things-to-do/tracks/west-matukituki-track/" },
    { label: "DOC: Roys Peak Track", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/otago/places/wanaka-area/things-to-do/roys-peak-track/" },
  ],
});

export default article;
