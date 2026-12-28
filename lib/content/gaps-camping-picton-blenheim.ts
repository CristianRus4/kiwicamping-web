import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/** Town guide for Picton and Blenheim: uncovered demand beside the freedom camping guides (Google Trends, 28 Dec 2026). Facts and pages: docs/growth/seasonal/camping-picton-blenheim-facts.md. */
export const faq = [
  ["Where should I camp before an early ferry from Picton?", "At a holiday park in Picton or Waikawa. All are within about ten minutes of the terminal. Settle the bill and fill the tank the evening before."],
  ["Is there free camping in Picton?", "No, not in public car parks. DOC's Robin Hood Bay is free but small and reached by a winding road. Certified vans have marked spaces near Blenheim and Renwick."],
  ["What does DOC charge at Whites Bay?", "$15 an adult and $7.50 a child a night. Whatamango Bay, Rārangi and Marfells Beach are the same."],
  ["Can I take a dog camping in Marlborough?", "Rārangi allows dogs on a lead, and Alexanders and Smiths Farm accept them. Whites Bay and Whatamango do not."],
  ["Is Picton or Blenheim better to stay in?", "Picton for the Sounds and ferries, Blenheim for wine, supermarkets and sun. They are less than half an hour apart, so either works for a day trip to the other."],
] as const;

export default a({
  slug: "camping-picton-blenheim",
  publishAt: "2027-01-28",
  title: "Camping in Picton and Blenheim 2027: Ferry Nights, DOC Bays, Wineries",
  description: "Camping in Picton and Blenheim: where to sleep before an early ferry, DOC beach sites at $15 an adult, dog-friendly parks and what vans can use for free.",
  category: "Camping guides",
  region: "Marlborough",
  places: ["Picton", "Waikawa", "Whatamango Bay", "Whites Bay", "Rārangi", "Blenheim", "Marfells Beach"],
  imageAlt: "The foreshore at Picton, with calm green water and wooded hills at the head of Queen Charlotte Sound",
  related: ["freedom-camping-picton", "freedom-camping-marlborough-2026", "queen-charlotte-track-camping", "picton-to-nelson-drive-guide", "picton-kaikoura-christchurch-route", "cook-strait-ferry-campervan-guide"],
  hubs: ["camping/marlborough"],
  intro: "Two kinds of campers come through here: people who need to be on a ferry at dawn, and people who came for the Sounds and the sauvignon. Picton's holiday parks look after the first group, all within a few minutes of the terminal. Everyone else should go a little further, to a DOC bay at $15 an adult, or to Blenheim, where the cellar doors are a cycle away.",
  sections: [
    s("Ferry night or holiday night", [
      "If you sail before eight, stay in Picton or Waikawa and fill up the night before. Vehicle check-in closes well ahead of departure, so ask your ferry company for its exact cut-off and work back from there.",
      "With no boat to catch, Picton is a poor use of a holiday evening compared with Whatamango Bay, which has water on three sides. Blenheim is drier, sunnier and flatter, better for bikes and long lunches.",
    ], ["Early sailing: Picton", "Water views: Whatamango", "Wine and bikes: Blenheim"], {
      caption: "From Picton by car without stops, from OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded.",
      head: ["Place", "Distance", "Driving time"],
      rows: [
        ["Waikawa", "About 4 km", "About 6 min"],
        ["Whatamango Bay", "About 9 km", "About 15 min"],
        ["Rārangi", "About 28 km", "About 25 min"],
        ["Blenheim", "About 29 km", "About 25 min"],
        ["Whites Bay", "About 32 km", "About 30 min"],
        ["Havelock", "About 35 km", "About 45 min"],
        ["Marfells Beach", "About 72 km", "About 1 h 15 min"],
      ],
    }),
    s("Holiday parks near the ferry", [
      "Picton Campervan Park and Tasman Holiday Parks are the closest to the water. Alexanders is on the edge of town in the trees, and accepts dogs. Parklands Marina and Waikawa Bay suit boat people.",
      "Halfway to Blenheim, Smiths Farm is the friendly one: glowworms on the property, animals to feed, dogs allowed. Late boats arrive after office hours, so tell the park your sailing time and ask how you will find your site in the dark.",
    ], ["Alexanders and Smiths Farm take dogs", "Tell them your sailing time"]),
    s("DOC campsites by the sea", [
      "The bays near Picton and Blenheim mostly cost the same, so choose by setting. Whatamango has flush toilets and 50 sites on the bay. Whites Bay, the largest, has a walk to a historic cable station building and a surf beach. Rārangi, at the start of the long shingle beach, is the only one of these where a dog may join you, on a lead.",
      "Robin Hood Bay costs nothing. It has ten places, a stream for water and a narrow road over the hill, so leave anything longer than a car at home.",
    ], ["Whites Bay is the largest", "Rārangi for dogs", "Robin Hood Bay is free"], {
      caption: "DOC fees per night, from DOC data exported on 19 December 2026.",
      head: ["Campsite", "Adult", "Child", "Sites", "Dogs"],
      rows: [
        ["Whatamango Bay", "$15", "$7.50", "50", "No"],
        ["Whites Bay", "$15", "$7.50", "67", "No"],
        ["Rārangi", "$15", "$7.50", "40", "On a lead"],
        ["Marfells Beach", "$15", "$7.50", "41", "No"],
        ["Robin Hood Bay", "Free", "Free", "10", "By permit"],
        ["Harvey Bay", "$10", "$5", "25", "No"],
        ["Butchers Flat", "$10", "$5", "20", "By permit"],
      ],
    }),
    s("Blenheim for vineyards", [
      "Blenheim Bridges Holiday Park has about 90 powered and 100 non-powered sites a short walk from the centre. Hire a bike in Renwick, where a dozen cellar doors sit within a flat half-hour loop, and leave the van parked.",
      "Whoever drives does not drink: the limit for adults is low and police run checkpoints around harvest. February to April is harvest season, when rooms fill and campsites fill with pickers.",
    ], ["190 or so sites at the Bridges", "Cycle from Renwick", "Harvest: February to April"]),
    s("Can you sleep free in Picton?", [
      "Not in the town's public car parks. Marlborough has marked places elsewhere for certified self-contained vehicles, most of them around Blenheim and Renwick, and each has its own number of spaces and nights.",
      "Our guide to freedom camping in Marlborough lists all of them, and the Picton one explains what to do when you roll off a midnight boat.",
    ], ["None in Picton car parks", "Blenheim and Renwick have some"]),
    s("Beyond the bays", [
      "For one memorable day, take the mail boat, or walk part of the Queen Charlotte Track with a water taxi at each end. The Snout Track from Shelly Beach is the free version and takes about three hours return.",
      "Down the coast, Marfells Beach sits beside Lake Grassmere's pink salt ponds and the walk to Cape Campbell. It is bare, windy and wonderful, and the last beach camp before Kaikōura.",
    ], ["Water taxi and a track day", "Marfells for wide-open coast"]),
    s("Sort out a ferry night in KiwiCamping", [
      "Type Picton into KiwiCamping and use the distance to each camp to decide how early the alarm goes. Travelling south off the boat, set Whites Bay or Marfells Beach as night one and see the drive before you commit.",
      "The app has the DOC sites, holiday parks and dump stations, not ferry times. It needs an iPhone.",
    ], ["Distance to every camp", "Plan night one off the boat"], undefined, true),
  ],
  faq,
  sources: [
    { label: "DOC: Whatamango Bay Campsite", url: "https://www.doc.govt.nz/link/10abf2032a2d4a71a0543459b6c844c1.aspx" },
    { label: "DOC: Rarangi Campsite", url: "https://www.doc.govt.nz/link/f5c4e8776bee486aaa1ae8ebdc1e48f8.aspx" },
    { label: "DOC: Robin Hood Bay Campsite", url: "https://www.doc.govt.nz/link/d3e5f310885648789bd9b8c79418744a.aspx" },
    { label: "DOC: Whites Bay Campsite", url: "https://www.doc.govt.nz/link/39913b0bd1774e7cbd3c52dcf8975bc4.aspx" },
    { label: "Marlborough District Council: freedom camping", url: "https://www.marlborough.govt.nz/recreation/freedom-camping" },
    { label: "Alexanders Holiday Park", url: "https://www.alexanderspicton.co.nz/" },
    { label: "Smiths Farm Holiday Park", url: "https://www.smithsfarm.co.nz/" },
    { label: "OSRM routing on OpenStreetMap data (computed 28 December 2026)", url: "https://project-osrm.org/" },
  ],
});
