import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/** Town guide for Hokitika and Greymouth: uncovered demand (Google Trends, 28 Dec 2026). Facts and pages: docs/growth/seasonal/camping-hokitika-greymouth-facts.md. */
export const faq = [
  ["What is the best campsite near Hokitika?", "Lake Māhinapua, for most people. It is ten minutes away, has 100 non-powered sites and a cooking shelter, and costs $18 an adult and $9 a child."],
  ["Can you freedom camp in Hokitika?", "Not on council reserves. Westland directs certified self-contained vehicles to donation camps such as Woodstock Domain and Kumara Domain."],
  ["Where can motorhomes stay in Greymouth?", "Jellyman Park on the seafront is the spot the council encourages for certified vehicles. For power and showers, use one of the two beachside holiday parks."],
  ["Does it always rain on the West Coast?", "No. It rains hard and then stops, often for days. Late summer and winter tend to have the longest fine spells."],
  ["Can I bring my dog to a DOC site near Hokitika?", "To Goldsborough, on a lead. Lake Māhinapua and Hans Bay do not allow dogs."],
] as const;

export default a({
  slug: "camping-hokitika-greymouth",
  publishAt: "2027-01-29",
  title: "Camping in Hokitika and Greymouth 2027: Lakes, Beach Parks and DOC",
  description: "Camping in Hokitika and Greymouth: DOC lake sites at Māhinapua and Kaniere, beach holiday parks, where Westland and Grey let vans stay, and how to handle rain.",
  category: "Camping guides",
  region: "West Coast",
  places: ["Hokitika", "Greymouth", "Lake Māhinapua", "Lake Kaniere", "Goldsborough", "Ross", "Kumara", "Lake Brunner"],
  imageAlt: "A wooden jetty over the dark water of Lake Kaniere, with a forested mountain behind",
  related: ["freedom-camping-west-coast", "freedom-camping-westland-2026", "west-coast-south-island-road-trip", "arthurs-pass-camping-route", "christchurch-to-franz-josef-drive-guide", "freedom-camping-westport"],
  hubs: ["camping/west-coast"],
  intro: "The best nights around Hokitika are beside a lake, not in town. Lake Māhinapua, ten minutes down the highway, has room for a hundred tents and vans under the trees at $18 an adult. Lake Kaniere is a little further, cheaper and wilder. Greymouth is the practical stop, with a beachfront holiday park, supermarkets and the TranzAlpine train. Pack for rain in both and you will enjoy them more.",
  sections: [
    s("Hokitika, Greymouth or a lake", [
      "Hokitika has the driftwood beach, pounamu carvers and the gorge with milky blue water. Greymouth is bigger and plainer, and that is useful when you need a mechanic, a laundry or groceries for the glaciers. Between and behind them are half a dozen camps in the bush.",
      "Driving north to south, break the trip at Greymouth and give Hokitika two nights. Coming over Arthur's Pass, you reach the coast at Kumara and can turn either way.",
    ], ["Greymouth to restock", "Hokitika for two nights", "Lakes for quiet"], {
      caption: "From central Hokitika by car without stops, from OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded.",
      head: ["Place", "Distance", "Driving time"],
      rows: [
        ["Lake Māhinapua", "About 11 km", "About 10 min"],
        ["Goldsborough", "About 17 km", "About 25 min"],
        ["Hans Bay, Lake Kaniere", "About 22 km", "About 20 min"],
        ["Ross", "About 27 km", "About 20 min"],
        ["Greymouth", "About 39 km", "About 35 min"],
        ["Moana, Lake Brunner", "About 75 km", "About 1 h 5 min"],
        ["Punakaiki", "About 83 km", "About 1 h 10 min"],
      ],
    }),
    s("DOC campsites worth the detour", [
      "Lake Māhinapua is the easy favourite. It has flush toilets, a cooking shelter, cold showers and a jetty, and it handles caravans without fuss. Hans Bay is the one for swimmers and boats, with Dorothy Falls a short drive further around the lake.",
      "Goldsborough is an old gold rush settlement in the forest where you can still pan in the creek. It is the only one of the three that lets a leashed dog stay. None of them has power, so charge everything in town.",
    ], ["Māhinapua: cooking shelter", "Hans Bay: jetty and boats", "Goldsborough: dogs on a lead"], {
      caption: "DOC fees per night, from DOC data exported on 19 December 2026.",
      head: ["Campsite", "Adult", "Child", "Sites", "Dogs"],
      rows: [
        ["Lake Māhinapua", "$18", "$9", "100", "No"],
        ["Hans Bay, Lake Kaniere", "$15", "$7.50", "40", "No"],
        ["Goldsborough", "$10", "$5", "40", "On a lead"],
      ],
    }),
    s("Holiday parks from Ross to Greymouth", [
      "Greymouth has two parks near the beach on the south side of town, the Seaside TOP 10 and the Greymouth KIWI, which takes dogs. In Hokitika, the Shining Star has a dune-side position north of the centre, and Hokitika Holiday Park is closer to the shops and simpler.",
      "Ross Beach TOP 10 is the surprise: buildings made from old shipping containers, right beside the sea, half an hour south. For trout and still water, look at the motor camp on Lake Brunner.",
    ], ["Greymouth KIWI for dogs", "Ross for ocean sunsets", "Lake Brunner for trout"]),
    s("Two councils, two sets of rules for vans", [
      "Westland District wants certified self-contained vehicles only and does not allow camping on its reserves. It points people to three community camps that run on donations: Kumara Domain, Woodstock Domain on Back Creek Road and Paringa Salmon Farm further south.",
      "Grey District is more relaxed. Certified vehicles can stay on most council land outside the restricted parts, and Jellyman Park on the Greymouth seafront is where it would like you to go. Fines are $400. The council consulted on a new bylaw in mid 2026, so follow the signs if they differ from this. The guide to freedom camping on the West Coast covers the rest of the region.",
    ], ["Westland: donation camps", "Greymouth: Jellyman Park", "Signs beat this page"]),
    s("What to do in a wet week", [
      "Hokitika Gorge and the coastal glowworm dell cost nothing and look better after rain. The treetop walk south of town is a good hour under cover of rimu. In Greymouth, the brewery tour and Shantytown exist for exactly this weather.",
      "When it clears, go. Mount Tūhua, beside Lake Kaniere, repays a hard day's climb, and the Pancake Rocks at Punakaiki blow best at high tide with a westerly swell. The West Coast Wilderness Trail links the two towns by bike.",
    ], ["Gorge after rain", "Punakaiki at high tide", "Bike trail between towns"]),
    s("Sandflies, floods and packing", [
      "Every lake here has sandflies. They bite by day, hate wind and vanish after dark. Long sleeves work better than spray, and a mosquito-mesh door is worth more than either.",
      "Camp above the creek, not beside it, because rivers rise in an hour. State Highway 6 closes for slips a few times a year with no quick way around, so keep a spare day before any flight and read the road report each morning.",
    ], ["Mesh door over bug spray", "Camp above the water", "Keep a spare day"]),
    s("Use KiwiCamping on the West Coast", [
      "Coverage drops soon after you leave Hokitika. Do the choosing in town: open the lake sites in KiwiCamping, look at the forecast, and save one roofed or powered fallback in Greymouth for the night the front arrives.",
      "For the drive on to the glaciers, line up Ross or Lake Paringa next. It works on iPhone only.",
    ], ["Choose while you have signal", "Save a powered fallback"], undefined, true),
  ],
  faq,
  sources: [
    { label: "DOC: Lake Māhinapua Campsite", url: "https://www.doc.govt.nz/link/bc426fe344d54ff9ad39301449dab043.aspx" },
    { label: "Westland District Council: campgrounds and responsible camping", url: "https://www.westlanddc.govt.nz/recreation/campgrounds-and-responsible-camping" },
    { label: "Grey District Council: freedom camping", url: "https://www.greydc.govt.nz/" },
    { label: "OSRM routing on OpenStreetMap data (computed 28 December 2026)", url: "https://project-osrm.org/" },
  ],
});
