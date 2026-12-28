import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/** Town guide for Invercargill, Bluff and Riverton: uncovered demand (Google Trends, 28 Dec 2026). Facts and pages: docs/growth/seasonal/camping-invercargill-bluff-facts.md. */
export const faq = [
  ["Can you camp in Bluff?", "Yes. There is a small council-owned campground on Gregory Street with powered and tent sites, close to the Stewart Island ferry. Call ahead."],
  ["How much is a campsite in Invercargill?", "From about $44 a night at Invercargill Holiday Park, for a tent or a powered site, as listed on 28 December 2026."],
  ["Where can I leave my campervan when I go to Stewart Island?", "In Bluff. Ask the ferry company or your campground about secure parking when you book, as vehicles do not go across."],
  ["Is freedom camping allowed in Invercargill?", "We could not find any council page that allows it in the city. Use a holiday park, or a Southland District site such as Colac Bay or Monkey Island."],
  ["Is it too cold to camp in Invercargill?", "Summer days average in the high teens and nights are cool, so bring a warm bag even in January. Wind and rain are more of a challenge than cold."],
] as const;

export default a({
  slug: "camping-invercargill-bluff",
  publishAt: "2027-05-25",
  title: "Camping in Invercargill and Bluff 2027: Last Stop Before Rakiura",
  description: "Camping in Invercargill, Bluff and Riverton: holiday parks from $44, a small campground in Bluff for the Stewart Island ferry, and how to camp in the southern wind.",
  category: "Camping guides",
  region: "Southland",
  places: ["Invercargill", "Bluff", "Ōreti Beach", "Riverton", "Colac Bay", "Fortrose"],
  imageAlt: "The white pilot station at Stirling Point in Bluff, with a cargo ship passing behind it",
  related: ["freedom-camping-southland-2026", "freedom-camping-colac-bay", "southern-scenic-route-camping", "queenstown-to-invercargill-drive-guide", "christchurch-to-invercargill-drive-guide", "camping-in-te-anau"],
  hubs: ["camping/southland"],
  intro: "Few people plan a holiday around camping in Invercargill, and that is why it is easy. Sites start at about $44, you rarely need to book outside events, and the Catlins, Fiordland and Stewart Island all begin within a couple of hours. Stay in the city to resupply, at Bluff if you have a morning ferry, or at Riverton for a beach with a town attached. Bring strong guy ropes.",
  sections: [
    s("City, port or coast", [
      "Invercargill has the big supermarkets, the outdoor shops and the trucks and motorcycle museums that fill a wet day. Bluff is a working port at the end of the highway, with oysters, a hill and a signpost everyone photographs.",
      "Riverton is the holiday choice. It calls itself the Riviera of the South with a straight face, and on a calm evening at the rocks you can see why. From there the Southern Scenic Route carries on west.",
    ], ["City for supplies", "Bluff for the ferry", "Riverton for a beach"], {
      caption: "From central Invercargill by car without stops, from OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded.",
      head: ["Place", "Distance", "Driving time"],
      rows: [
        ["Ōreti Beach", "About 10 km", "About 10 min"],
        ["Bluff", "About 28 km", "About 25 min"],
        ["Riverton", "About 38 km", "About 35 min"],
        ["Fortrose", "About 46 km", "About 40 min"],
        ["Colac Bay", "About 50 km", "About 45 min"],
        ["Curio Bay", "About 79 km", "About 1 h 10 min"],
        ["Te Anau", "About 157 km", "About 2 h 10 min"],
        ["Queenstown", "About 187 km", "About 2 h 35 min"],
      ],
    }),
    s("Holiday parks around Invercargill", [
      "Invercargill Holiday Park listed both tent and powered sites from $44. Lorneville is a few kilometres north on farmland, a good place to leave the city noise behind, and Beach Road is on the way to the sand at Ōreti.",
      "Look for hedges. A row of macrocarpa on the western side of the site is worth more than a pool this far south.",
    ], ["From $44 with or without power", "Choose a sheltered row"]),
    s("Staying in Bluff before the ferry", [
      "The council-owned camping ground on Gregory Street is small, with fewer than twenty powered places, and you can walk down to the terminal. Phone first, because a tour group or a fishing competition can take the lot.",
      "Ferries to Oban run about an hour across Foveaux Strait, and it is often rough. You cannot bring the van, so ask the ferry company about secure parking and pack a bag you can carry. The day before, drive up Motupōhue, Bluff Hill, for the view of where you are going.",
    ], ["Under twenty powered sites", "No vans on the ferry", "Take seasickness tablets early"], {
      caption: "Which base fits your plan. Prices and details from camp and council pages read on 28 December 2026.",
      head: ["Base", "Best for", "Cost guide", "Booking"],
      rows: [
        ["Invercargill", "Shops, museums, one night", "From $44", "Rarely needed"],
        ["Bluff", "A morning ferry", "Ask the camp", "Phone ahead"],
        ["Riverton", "Beach and surf", "Ask the camp", "School holidays"],
        ["Southland council sites", "Certified vans", "Free", "First come"],
      ],
    }),
    s("Free sites in Southland", [
      "Southland District runs a set of places outside the city for people passing through, among them Colac Bay, Monkey Island near Orepuki and Fortrose on the edge of the Catlins. Each has its own limit of nights. Colac Bay takes only certified self-contained vehicles, for two days in any 30, while Monkey Island accepts others too and has no drinking water. Riverton's streets and foreshore are prohibited.",
      "We found no Invercargill City Council page that opens city land to campers, so assume you need a paid site there. Our guide to freedom camping in Southland has the full table.",
    ], ["Monkey Island is the pick", "Riverton is off limits", "Pay for the city"]),
    s("How to camp in southern wind", [
      "Weather arrives from the southwest with nothing in the way since Antarctica. Pitch the narrow end of the tent towards it, use every guy, and park the vehicle as a windbreak. Take awnings down before bed.",
      "You are rewarded with light. In late December it is not fully dark until after ten thirty, and on clear winter nights the aurora shows up over Ōreti Beach. Drive on that beach only if you know soft sand, since a stuck car and a rising tide end badly.",
    ], ["Narrow end to the southwest", "Awning down at night", "Watch for the aurora"]),
    s("A day well spent in the south", [
      "Start at Bluff with the walk around Stirling Point, eat blue cod for lunch, and spend the afternoon at the motorcycle museum. The oyster season usually opens in March and lasts until August.",
      "East is the Catlins, with the petrified forest at Curio Bay and sea lions on the sand. That deserves two nights of its own, not an afternoon.",
    ], ["Oysters from March", "Give the Catlins two nights"]),
    s("Go south with KiwiCamping", [
      "From Invercargill the options fan out: the Catlins one way, Te Anau the other, an island ahead. KiwiCamping shows campsites along each road with driving distances, so you can decide at breakfast when you have seen the sky.",
      "Look up the wind for Bluff the evening before a crossing. You will need an iPhone.",
    ], ["Compare both directions", "Check Bluff's wind"], undefined, true),
  ],
  faq,
  sources: [
    { label: "Invercargill City Council: Bluff camping ground", url: "https://icc.govt.nz/" },
    { label: "Southland District Council: freedom camping", url: "https://www.southlanddc.govt.nz/" },
    { label: "Explore Invercargill: freedom camping", url: "https://exploreinvercargill.co.nz/freedom-camping" },
    { label: "Invercargill Holiday Park", url: "https://www.invercargillholidaypark.com/" },
    { label: "OSRM routing on OpenStreetMap data (computed 28 December 2026)", url: "https://project-osrm.org/" },
  ],
});
