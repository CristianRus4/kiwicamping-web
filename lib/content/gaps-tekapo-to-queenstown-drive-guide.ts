import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Written 22 December 2026. Distances and times are OSRM routing on OpenStreetMap data computed that day;
 * camp rules are from LINZ and DOC, prices from each park's own booking page. Facts file:
 * docs/growth/seasonal/tekapo-to-queenstown-drive-guide-facts.md.
 */
export const faq = [
  ["How long is the drive from Tekapo to Queenstown?", "By car it is about 256 km and 3 h 20 through Twizel, Ōmārama, the Lindis Pass and Cromwell. Over the Crown Range via Wānaka it is about 268 km and 3 h 50. Allow longer in a campervan, and more for stops."],
  ["Is Tekapo to Queenstown a good one-day drive in a campervan?", "Yes, if you start by mid-morning and stop for lunch. It is about 3 h 20 of driving with no long climbs on the Cromwell route apart from the Lindis Pass. Leave the Crown Range for a dry day in your own vehicle."],
  ["Can I camp for free between Tekapo and Queenstown?", "Yes. Land Information New Zealand runs free camping areas at Pines Camp, Bendigo and Lowburn, and DOC's Lindis Pass Historic Hotel campsite is free. Pines Camp and Lowburn do not take tents."],
  ["Is the Lindis Pass safe for a campervan?", "In dry weather it is an ordinary sealed highway with long gradients. In snow or ice it can be closed or need chains, so check NZTA's Journey Planner on the morning you drive and carry chains in winter."],
  ["Where is the best place to break the drive?", "Ōmārama is the natural halfway stop, 88 km and about 1 h 10 from Tekapo. Twizel is closer to Tekapo and has more shops, and Cromwell is the last town before Queenstown."],
] as const;

export const article = a({
  slug: "tekapo-to-queenstown-drive-guide",
  publishAt: "2027-01-19",
  title: "Tekapo to Queenstown Drive 2027: Time, Route, Stops and Camping",
  description: "By car, Tekapo to Queenstown is 256 km and about 3 h 20 via Twizel, Ōmārama, the Lindis Pass and Cromwell. Allow longer in a campervan. Where to stop, camp free and what a site costs.",
  category: "Road trips",
  region: "Canterbury and Otago",
  places: ["Lake Tekapo", "Pūkaki", "Twizel", "Ōmārama", "Lindis Pass", "Tarras", "Bendigo", "Cromwell", "Kawarau Gorge", "Queenstown"],
  imageAlt: "Tall pale pinnacles and ridges of the Clay Cliffs near Ōmārama against a deep blue sky, with green shrubs at their base",
  related: ["christchurch-to-queenstown-drive-guide", "camping-in-tekapo", "christchurch-tekapo-aoraki-road-trip", "freedom-camping-twizel", "freedom-camping-mackenzie-2026", "camping-in-queenstown", "freedom-camping-queenstown-lakes-2026", "queenstown-to-wanaka-drive-guide", "winter-driving-new-zealand-campervan"],
  hubs: ["camping/canterbury", "camping/otago"],
  intro:
    "Tekapo to Queenstown is about 256 km and 3 h 20 by car on State Highway 8 and State Highway 6, through Twizel, Ōmārama, the Lindis Pass, Cromwell and the Kawarau Gorge, and a campervan needs longer. Most of the road is open country with few towns, so the useful decisions are where to fill up, where to stop for the night and whether to finish over the Crown Range. The rest of this page gives the real times, the stops in order, the free camps and what the holiday parks charged for two people.",
  sections: [
    s("Cromwell or Wānaka: which road to take", [
      "Take the Cromwell road. It is the shorter drive, about 256 km and 3 h 20 by car, and it has no mountain road after the Lindis Pass. The other choice is to turn off at Tarras for Wānaka and finish over the Crown Range, about 268 km and 3 h 50, which makes sense if you want a night in Wānaka.",
      "A hire campervan is the usual reason to skip the Crown Range, because many hire agreements list it as a road you cannot use. Read yours before you decide. Our Queenstown to Wānaka guide covers the Crown Range and its winter rules in full.",
    ], ["Cromwell: 256 km, 3 h 20", "Wānaka and Crown Range: 268 km, 3 h 50", "Check your hire agreement first"], {
      caption: "Central Tekapo to central Queenstown by car without stops, from OSRM routing on OpenStreetMap data computed on 22 December 2026, rounded. Allow longer in a campervan.",
      head: ["Leg", "Distance", "Driving time"],
      rows: [
        ["Tekapo to Twizel", "About 58 km", "About 45 min"],
        ["Twizel to Ōmārama", "About 31 km", "About 25 min"],
        ["Ōmārama to Cromwell, over the Lindis Pass", "About 110 km", "About 1 h 25"],
        ["Cromwell to Queenstown, through the Kawarau Gorge", "About 60 km", "About 50 min"],
        ["Tekapo to Queenstown via Cromwell", "About 256 km", "About 3 h 20"],
        ["Tekapo to Wānaka", "About 201 km", "About 2 h 35"],
        ["Wānaka to Queenstown over the Crown Range", "About 67 km", "About 1 h 15"],
      ],
    }),
    s("The drive, stop by stop", [
      "From Tekapo the road runs south to Lake Pūkaki and Twizel, 58 km and about 45 minutes, and Twizel is the best place on the drive to fill the tank and buy food before the long empty stretch to Cromwell. Our Christchurch to Tekapo and Aoraki guide covers Aoraki Mt Cook, which is a long detour from this road rather than a stop on it.",
      "Ōmārama is 31 km on from Twizel and is the halfway point, 88 km and about 1 h 10 from Tekapo. The Clay Cliffs are a short detour from the village and make a good leg stretch. From Ōmārama the highway climbs to the Lindis Pass and drops into Tarras, and the road is quiet and open, with few places to stop.",
      "At Tarras you choose. Carry on to Cromwell, then follow State Highway 6 through the Kawarau Gorge and past Arrow Junction into Queenstown, or turn for Wānaka.",
    ], ["Fuel and food at Twizel", "Ōmārama is halfway", "Choose Cromwell or Wānaka at Tarras"]),
    s("Free camping on the way", [
      "There are four free places to camp between Tekapo and Queenstown, and none can be booked. Land Information New Zealand runs Pines Camp on State Highway 8 at Pūkaki, Bendigo on State Highway 8 near Tarras and Lowburn on State Highway 6 near Cromwell, all first come, first served. Each allows 3 nights in a calendar month and has toilets. Pines Camp and Lowburn take self-contained vehicles but not tents, and Bendigo takes both. Fires are not permitted at any of them.",
      "The fourth is DOC's Lindis Pass Historic Hotel campsite, a basic site with 16 non-powered and tent sites that is free and needs no booking. It is down Old Faithful Road, 6 km of narrow, steep gravel opposite Timburn Road, and DOC says it is not suitable for large campervans. No dogs, no fires, and no camping within 20 m of the hotel ruins.",
      "Council land is a separate matter, and in this district it is for certified self-contained vehicles only. Our freedom camping guides for Mackenzie, Twizel and Queenstown Lakes list the sites, and our guide to camping without a self-contained vehicle covers the alternatives.",
    ], ["Pines Camp, Bendigo, Lowburn: 3 nights a month", "Bendigo is the one that takes tents", "Lindis Pass site: not for large campervans"], {
      caption: "Free camps on the route, from LINZ and DOC, read on 22 December 2026. Both agencies' sites are first come, first served.",
      head: ["Camp", "Road", "Tents", "Limit"],
      rows: [
        ["Pines Camp, Pūkaki (LINZ)", "State Highway 8", "No", "3 nights a month"],
        ["Lindis Pass Historic Hotel campsite (DOC)", "6 km gravel off State Highway 8", "Yes", "No limit stated, no booking"],
        ["Bendigo (LINZ)", "State Highway 8", "Yes", "3 nights a month"],
        ["Lowburn (LINZ)", "State Highway 6", "No", "3 nights a month"],
      ],
    }),
    s("Holiday parks and what two people pay", [
      "For a night on a powered site, expect about $55 to $70 for two at Twizel and Ōmārama and about $76 at Tekapo. Cromwell is cheaper and Queenstown costs the most. The prices below are from each park's own booking page, read on 22 December 2026 for the night of 26 January 2027 and for two adults, so peak dates and long weekends will cost more.",
      "Twizel Holiday Park says its non-powered sites do not suit 4 to 6 berth campervans, so book a powered site for a big hire van. Ōmārama's park takes well-behaved pets on its campsites by arrangement, with none allowed on long weekends and school holidays unless arranged.",
    ], ["Twizel and Ōmārama: from about $50", "Tekapo costs more", "Prices are for 26 January 2027"], {
      caption: "Nightly prices for two adults on 26 January 2027, from each park's own booking page, read on 22 December 2026. Cromwell's price is a base rate, and the park says peak rates apply from December to February.",
      head: ["Park", "Non-powered site", "Powered site"],
      rows: [
        ["Lakes Edge Holiday Park, Tekapo", "From $64", "From $76"],
        ["Lake Ruataniwha Holiday Park, Twizel", "From $48", "$55"],
        ["Twizel Holiday Park", "$50", "$60"],
        ["Omarama Top 10 Holiday Park", "$59", "$68"],
        ["Parking on Pearson, Cromwell", "From $40", "From $50"],
        ["Queenstown Holiday Park Creeksyde", "No tent sites", "From $85"],
        ["Queenstown Top 10 Holiday Park", "Check the park", "$105"],
      ],
    }),
    s("Where to stay in Queenstown", [
      "Book ahead and take a powered site at a holiday park, because Queenstown is the dearest stop on the route and free camping is limited to designated council car parks for certified self-contained vehicles. Creeksyde has campervan powered sites from $85 and no tent sites. Queenstown Top 10 charged $105 for a powered site on the same night.",
      "Driftaway Queenstown charged $120 for a grass non-powered site and $135 for a powered one that night.",
      "Our Queenstown camping guide compares the parks by what you are driving, and the Queenstown Lakes freedom camping guide lists the council car parks and the rules.",
    ], ["Creeksyde: no tents, from $85", "Top 10: $105 powered", "Cromwell and Wānaka are cheaper"]),
    s("Winter and the Lindis Pass", [
      "In winter the Lindis Pass is the part of the drive that can stop you, because snow and ice can close State Highway 8 between Ōmārama and Tarras. Check NZTA's Journey Planner before you leave Tekapo. If the pass is shut there is no short way round, so wait for it to reopen or plan a long detour.",
      "Carry chains from the start of winter and know how to fit them, and expect Tekapo and Twizel to be cold at night in a campervan without a heater. Our winter driving guide covers chains, black ice and what to carry.",
    ], ["Check NZTA before leaving", "Chains in winter", "No short way round"]),
    s("Planning Tekapo to Queenstown in KiwiCamping", [
      "KiwiCamping shows the holiday parks, DOC campsites and dump stations along State Highway 8 and State Highway 6. Add Tekapo, Twizel, Ōmārama, Cromwell and Queenstown as stops in order, and the trip shows the distance between each pair and a forecast for each, which helps when you are choosing between the Crown Range and Cromwell.",
      "The app does not know about closures or your hire terms, so check NZTA and your agreement. It is an iPhone app.",
    ], ["Stops in driving order", "Forecast at each stop", "Check NZTA for closures"], undefined, true),
  ],
  sources: [
    { label: "OSRM routing on OpenStreetMap data (computed 22 December 2026)", url: "https://project-osrm.org/" },
    { label: "LINZ: camping areas in Central Otago and South Canterbury", url: "https://www.linz.govt.nz/crown-property/types-crown-property/camping-areas" },
    { label: "DOC: Lindis Pass Historic Hotel campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/otago/places/lindis-valley-area/things-to-do/lindis-pass-historic-hotel-campsite/" },
    { label: "Twizel Holiday Park", url: "https://twizelholidaypark.co.nz/accommodation/" },
    { label: "Omarama Top 10 Holiday Park", url: "https://www.omaramatop10.co.nz/" },
    { label: "Lake Ruataniwha Holiday Park", url: "https://holidaytwizel.co.nz/" },
    { label: "Queenstown Holiday Park Creeksyde", url: "https://camp.co.nz/" },
    { label: "Lakes Edge Holiday Park, Tekapo", url: "https://lakesedgeholidaypark.co.nz/" },
    { label: "Parking on Pearson, Cromwell", url: "https://parkingonpearson.com/camping-in-cromwell" },
    { label: "Queenstown Top 10 and Driftaway: online booking", url: "https://book.hampshireholidayparks.co.nz/?hotel=100805" },
  ],
});

export default article;
