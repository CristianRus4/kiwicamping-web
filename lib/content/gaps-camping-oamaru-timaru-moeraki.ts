import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/** Town guide for Ōamaru, Moeraki and Timaru: uncovered demand (Google Trends, 28 Dec 2026). Facts and pages: docs/growth/seasonal/camping-oamaru-timaru-moeraki-facts.md. */
export const faq = [
  ["Where can you camp near the Moeraki Boulders?", "In Moeraki village or at Hampden Beach, both with a holiday park a few minutes away. DOC's Trotters Gorge is a few minutes inland by car, at $15 an adult."],
  ["What time do the penguins come in at Ōamaru?", "Shortly after sunset, all year, with the largest numbers from spring to midsummer. Check that day's time with the colony."],
  ["Can you freedom camp in Ōamaru?", "In a certified self-contained vehicle, for up to three nights in any four weeks, away from the prohibited places. Tents and uncertified cars need a paid site."],
  ["Is Timaru worth stopping at?", "For families, yes. Caroline Bay is a sheltered sandy beach with a big playground, two minutes from shops and cafes."],
  ["Can I bring a dog to Trotters Gorge?", "Yes, on a lead. Do not take it to the penguin beaches afterwards."],
] as const;

export default a({
  slug: "camping-oamaru-timaru-moeraki",
  publishAt: "2027-01-31",
  title: "Camping in Ōamaru, Moeraki and Timaru 2027: Coast Stops and Penguins",
  description: "Camping in Ōamaru, Moeraki and Timaru: holiday parks, two DOC sites at $15 an adult, penguin-watching from the campsite and where vans may stop on SH1.",
  category: "Camping guides",
  region: "Otago",
  places: ["Ōamaru", "Moeraki", "Timaru", "Trotters Gorge", "Glencoe", "Glenavy", "Geraldine"],
  imageAlt: "Round Moeraki Boulders on the sand at low tide, with grey surf behind them",
  related: ["freedom-camping-waitaki-2026", "freedom-camping-timaru", "christchurch-to-dunedin-drive-guide", "camping-in-dunedin", "camping-in-twizel", "south-island-two-week-road-trip"],
  hubs: ["camping/otago"],
  intro: "Most people drive past this coast on the way to Dunedin and see two car parks. Stop a night and you get little blue penguins walking up the beach in Ōamaru after dark, the Moeraki Boulders before the buses, and a whitestone town that is good on foot. Timaru, an hour north, is the family stop, with a swimming beach next to the main street. DOC has two small sites inland at $15 an adult.",
  sections: [
    s("Where to break the drive", [
      "Ōamaru wins for a single night, because the penguins only come in at dusk and you should not then be facing an hour on the highway. Choose Moeraki if you would rather photograph the boulders at sunrise. Timaru makes more sense with children, or if you leave Christchurch late.",
      "Geraldine is the inland choice for anyone turning off to Tekapo. It has shade, a village and a farm-style holiday park.",
    ], ["Ōamaru for penguins", "Moeraki for sunrise", "Timaru with kids"], {
      caption: "From central Ōamaru by car without stops, from OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded.",
      head: ["Place", "Distance", "Driving time"],
      rows: [
        ["Glenavy", "About 23 km", "About 20 min"],
        ["Moeraki", "About 41 km", "About 40 min"],
        ["Trotters Gorge", "About 45 km", "About 40 min"],
        ["Waimate", "About 47 km", "About 45 min"],
        ["Glencoe", "About 65 km", "About 1 h"],
        ["Timaru", "About 85 km", "About 1 h 10 min"],
        ["Dunedin", "About 112 km", "About 1 h 35 min"],
        ["Geraldine", "About 124 km", "About 1 h 45 min"],
      ],
    }),
    s("Holiday parks in Ōamaru and Timaru", [
      "The Ōamaru TOP 10 backs onto the public gardens, and it is a level walk through them to the Victorian Precinct and the harbour. In Timaru there is a TOP 10 too, and Glenmark, which accepts dogs, is on the southern side.",
      "Near the boulders there are two small parks: one in Moeraki village above the fishing harbour, and one at Hampden Beach just to the north. Farmyard Holiday Park in Geraldine is what it sounds like, and children do not want to leave.",
    ], ["Ōamaru: walk to town", "Glenmark: dogs accepted", "Geraldine: farm animals"]),
    s("Small DOC sites in the hills", [
      "Trotters Gorge has ten places in the bush where two riverside tracks begin. Glencoe has twenty, sheltered by beech and podocarp forest, also by a river. A leashed dog is fine at either, and you treat the stream water before drinking it.",
      "These are quiet on a weekday and can be full on a Saturday. In South Canterbury, Pioneer Park and Waihī Gorge are the equivalents near Geraldine, and both allow campfires when there is no fire ban.",
    ], ["Trotters: riverside tracks", "Glencoe: twenty sites", "Leashed dogs welcome"], {
      caption: "DOC fees per night, from DOC data exported on 19 December 2026.",
      head: ["Campsite", "Nearest town", "Adult", "Child", "Sites"],
      rows: [
        ["Trotters Gorge", "Moeraki", "$15", "$7.50", "10"],
        ["Glencoe", "Moeraki area", "$15", "$7.50", "20"],
        ["Pioneer Park", "Geraldine", "$10", "$5", "25"],
        ["Waihī Gorge", "Geraldine", "$10", "$5", "40"],
      ],
    }),
    s("Watching penguins without bothering them", [
      "The colony by the harbour runs a paid viewing stand and is the best way to see little blues up close. They land in rafts just after sunset. Yellow-eyed penguins come ashore at quiet beaches such as Katiki Point, near Moeraki, in the late afternoon.",
      "Stay behind the fences. No torches, no flash, and keep the dog in the van. If a penguin stops and stands still, you are in its way.",
    ], ["Little blues after sunset", "No flash or torches", "Keep dogs in the van"]),
    s("Overnight stops for vans on SH1", [
      "Waitaki District accepts only certified self-contained vehicles, for three nights in any four weeks, and lists the places where nobody may stay. Timaru has no freedom camping bylaw of its own, but Caroline Bay has paid overnight parking instead of a free-for-all.",
      "The details are in our guides to freedom camping in Waitaki and in Timaru. Glenavy, at the Waitaki River bridge, has a cheap motor camp used by salmon fishermen, if all you need is a flat spot by the highway.",
    ], ["Waitaki: certified only", "Caroline Bay: paid parking", "Glenavy: cheap and flat"]),
    s("Boulders, whitestone and steampunk", [
      "See the Moeraki Boulders within two hours of low tide. At high water they are half covered, and between ten and three they are covered in people.",
      "In Ōamaru, give the Victorian Precinct an afternoon, then take in Steampunk HQ, which is odd in the best way. In Timaru, swim at Caroline Bay, where little penguins also come ashore after dark.",
    ], ["Boulders near low tide", "Precinct in the afternoon"]),
    s("Break up State Highway 1 in KiwiCamping", [
      "Put your start and finish in a KiwiCamping trip and drop Ōamaru, Moeraki or Trotters Gorge in the gap. You can see what each does to the next day's drive, which is how you avoid arriving in Dunedin after the shops shut.",
      "Then set a reminder for dusk if penguins are the reason you stopped. The app is for iPhone.",
    ], ["Test each stop in a trip", "Be in Ōamaru by dusk"], undefined, true),
  ],
  faq,
  sources: [
    { label: "DOC: Trotters Gorge Campsite", url: "https://www.doc.govt.nz/link/3d178eddc761482bb514a165860862d3.aspx" },
    { label: "DOC: Glencoe Campsite", url: "https://www.doc.govt.nz/link/26e09fd2c14e4483bdfc50aec6f0657d.aspx" },
    { label: "Waitaki District Council: freedom camping", url: "https://www.waitaki.govt.nz/" },
    { label: "Oamaru TOP 10 Holiday Park", url: "https://top10.co.nz/park/otago/oamaru-top-10-holiday-park/" },
    { label: "OSRM routing on OpenStreetMap data (computed 28 December 2026)", url: "https://project-osrm.org/" },
  ],
});
