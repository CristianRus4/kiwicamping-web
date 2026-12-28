import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/** Town guide for Waipū and Mangawhai: uncovered demand (Google Trends, 28 Dec 2026). Facts and pages: docs/growth/seasonal/camping-waipu-mangawhai-facts.md. */
export const faq = [
  ["Is there a minimum stay at Mangawhai Heads Holiday Park?", "At peak summer, yes: from five to seven nights depending on the dates. Outside the holidays shorter stays are accepted."],
  ["Can I freedom camp in Mangawhai?", "Yes, with a certified self-contained vehicle on most council land, for up to two nights in one place, leaving by 9am. Tents are not allowed on public land in Kaipara."],
  ["How long is the drive from Auckland to Waipū?", "Around an hour and three quarters without traffic for the 120 km. On holiday Fridays it can take twice that."],
  ["Which beach is best for small children?", "The estuary at Mangawhai Heads near high tide. The ocean beaches have surf and rips, so stay between the flags."],
  ["Are the Waipū Caves free?", "Yes. They are unlit, muddy and unguided. Bring torches and keep out after rain."],
] as const;

export default a({
  slug: "camping-waipu-mangawhai",
  publishAt: "2027-02-05",
  title: "Camping in Waipū and Mangawhai 2027: Beach Sites Near Auckland",
  description: "Camping at Waipū Cove, Mangawhai Heads and Langs Beach: which bay to choose, sites from $33, summer minimum stays, and Kaipara's rules for self-contained vans.",
  category: "Camping guides",
  region: "Northland",
  places: ["Mangawhai Heads", "Mangawhai", "Waipū", "Waipū Cove", "Langs Beach", "Uretiti"],
  imageAlt: "The long curve of Waipū Cove seen from the hill, with dunes, surf and houses behind the beach",
  related: ["camping-in-whangarei", "freedom-camping-whangarei-2026", "auckland-to-bay-of-islands-drive-guide", "camping-in-auckland", "freedom-camping-matakana", "best-beach-campsites-new-zealand"],
  hubs: ["camping/northland"],
  intro: "Under two hours from Auckland, this stretch has a surf beach, a sheltered harbour and a cave with glowworms, and you can stay for about the price of a pizza. Mangawhai Heads is the livelier end, with sites from $33 a night in the quiet months. Waipū Cove is the classic dune camp. Whichever you choose, the summer question is the same: how many nights will they make you book?",
  sections: [
    s("Mangawhai Heads or Waipū Cove?", [
      "Mangawhai has the harbour. Launch a paddleboard on the estuary, walk to a brewery, then cross to the ocean beach for surf. Waipū Cove is simpler: a camp, a surf club, a long curve of sand and not much else after dark.",
      "Langs Beach lies between them and is the prettiest swim of the three, though you visit by day because it has no big campground. Drive the coast road once, slowly, and you will know which one is yours.",
    ], ["Mangawhai: harbour and cafes", "Waipū Cove: dunes and surf", "Langs: day visit"], {
      caption: "From Waipū village by car without stops, from OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded.",
      head: ["Place", "Distance", "Driving time"],
      rows: [
        ["Waipū Cove", "About 8 km", "About 10 min"],
        ["Uretiti Beach", "About 8 km", "About 7 min"],
        ["Langs Beach", "About 12 km", "About 20 min"],
        ["Mangawhai Heads", "About 22 km", "About 30 min"],
        ["Kaiwaka", "About 25 km", "About 25 min"],
        ["Central Auckland", "About 120 km", "About 1 h 45 min"],
      ],
    }),
    s("Mangawhai Heads Holiday Park", [
      "The park sits on the estuary, so the tide comes almost to the tents. Prices started from $33 a night when we looked, with six people the most on any site. At the height of summer you cannot take a single night: expect to commit to between five and seven.",
      "Reception opens at 9am and closes at 6pm. Phone ahead if traffic holds you up, which on a holiday Friday it will. There is a dump station for vans on site.",
    ], ["From $33 off peak", "5 to 7 night minimum at peak", "Reception shuts at 6pm"]),
    s("The Waipū side", [
      "Camp Waipū Cove has grass right behind the dunes, and people who came as children now bring theirs. DOC's Uretiti Beach, a few minutes north, is the big budget alternative with no power and no dogs. We priced both in the guide to camping in Whangārei, so look there before you compare.",
      "If the coast is full, the village has places inland, and a night among the paddocks still leaves you ten minutes from a swim.",
    ], ["Dune sites go first", "Uretiti for a cheap pitch"], {
      caption: "How the three main camps compare. Rules read on park, council and DOC pages on 28 December 2026.",
      head: ["Camp", "Setting", "Power", "Summer catch"],
      rows: [
        ["Mangawhai Heads Holiday Park", "Harbour edge", "Yes", "5 to 7 night minimum"],
        ["Camp Waipū Cove", "Behind the dunes", "Yes", "Regulars rebook early"],
        ["Uretiti Beach (DOC)", "Open grass, long beach", "No", "Three nights over New Year"],
      ],
    }),
    s("Vans: Mangawhai and Waipū have different councils", [
      "The boundary matters. Mangawhai is in Kaipara, where a certified self-contained vehicle may use most council land for up to two nights on the same road or car park. You leave by 9am and do not come back to that spot for two weeks. Tents are not permitted on public land there at all.",
      "Waipū belongs to Whangārei district, which has its own list of permitted places. Our guide to freedom camping in Whangārei goes through it.",
    ], ["Kaipara: 2 nights, out by 9am", "Waipū: Whangārei's list applies"]),
    s("Caves, cliffs and brewery stops", [
      "Walk the Mangawhai Cliffs loop at low tide, when you can return along the beach. It takes two to three hours and has the best view on the coast. Take water, because there is none on the way.",
      "The Waipū Caves have glowworms and no entry fee or lighting. Go with two torches and old shoes, stay out after heavy rain, and never touch the formations. Afterwards, Waipū's museum tells the story of the Nova Scotian settlers who sailed here in the 1850s.",
    ], ["Cliffs loop: low tide", "Caves: two torches, dry day"]),
    s("Beating the holiday traffic", [
      "The road north jams on Friday afternoons and on the last day of every long weekend. Leave Auckland before two or after seven, and go home on a Tuesday if you can.",
      "Midweek in February is the sweet spot. The minimum stays have ended, the sea is at its warmest, and you can hear the surf from the site instead of someone's speaker.",
    ], ["Leave before 2pm or after 7pm", "February midweek is best"]),
    s("Compare the coast in KiwiCamping", [
      "KiwiCamping shows how close each camp between Mangawhai and Ruakākā is to the sand, which a booking page rarely makes clear. Save your first choice with one inland alternative and look at swell and wind before you pick the harbour or the open beach.",
      "Minimum stays are set by each camp, so confirm them by phone. The app is on iPhone only.",
    ], ["See the walk to the sand", "Keep an inland alternative"], undefined, true),
  ],
  faq,
  sources: [
    { label: "Kaipara District Council: freedom camping", url: "https://www.kaipara.govt.nz/freedomcamping" },
    { label: "Mangawhai Heads Holiday Park", url: "https://www.mangawhaiheadsholidaypark.co.nz/" },
    { label: "Camp Waipū Cove", url: "https://www.campwaipucove.com/" },
    { label: "DOC: Uretiti Beach Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/northland/places/waipu-area/things-to-do/uretiti-beach-campsite/" },
    { label: "OSRM routing on OpenStreetMap data (computed 28 December 2026)", url: "https://project-osrm.org/" },
  ],
});
