import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/** Town guide for Hanmer Springs: uncovered demand (Google Trends, 28 Dec 2026). Facts and pages: docs/growth/seasonal/camping-in-hanmer-springs-facts.md. */
export const faq = [
  ["Can you walk from the campgrounds to Hanmer Springs pools?", "Yes, from the holiday parks in the village. The walk is roughly 5 to 20 minutes depending on which one you pick."],
  ["How much does a powered site cost in Hanmer Springs?", "From about $50 a night at The Pines when we checked on 28 December 2026. School holidays and long weekends cost more."],
  ["Is there free camping in Hanmer Springs?", "A few village car parks accept vehicles from 8pm to 8am for up to two nights in 30 days. DOC's Lake Tennyson is free but remote."],
  ["Can I take a dog camping in Hanmer Springs?", "Yes. The Pines and Alpine Adventure both accept dogs, and DOC's Boyle site allows them on a lead."],
  ["Do I need chains to get to Hanmer Springs?", "Rarely for the village itself, but carry them from June to September if you are crossing Lewis Pass or driving to the ski area."],
] as const;

export default a({
  slug: "camping-in-hanmer-springs",
  publishAt: "2027-04-13",
  title: "Camping in Hanmer Springs 2027: Sites Near the Hot Pools",
  description: "Camping in Hanmer Springs: holiday parks within walking distance of the pools from about $50 powered, DOC's high country sites, and where vans can park 8pm to 8am.",
  category: "Camping guides",
  region: "Canterbury",
  places: ["Hanmer Springs", "Lewis Pass", "Boyle", "Molesworth", "Lake Tennyson", "Maruia Springs"],
  imageAlt: "Hanmer Springs village seen through fir trees from Conical Hill, with snow on the ranges",
  related: ["christchurch-to-hanmer-springs-drive-guide", "hot-pools-hot-springs-camping-new-zealand", "camping-in-kaikoura", "christchurch-to-nelson-drive-guide", "camping-in-christchurch", "long-weekend-camping-new-zealand"],
  hubs: ["camping/canterbury"],
  intro: "Camp in Hanmer Springs and you can walk home from the hot pools with wet hair instead of driving over the hills in the dark. Several holiday parks are close to the centre, with powered sites from around $50, and dogs are welcome at more than one. If the village is too tidy for you, the DOC camps on the Lewis Pass and Molesworth roads cost $10 or nothing.",
  sections: [
    s("In the village or up the valley", [
      "The village is small enough that every park in it counts as central. Pick by what you need: trees and a creek, a playground, or a bare flat space for a big van.",
      "Hikers and mountain bikers do well on the Lewis Pass side, where the forest starts at the tent door. Molesworth, on the other side, is high, dry and exposed, and its access road is only open in the warmer months.",
    ], ["Village for pools", "Lewis Pass for tramping", "Molesworth in summer only"], {
      caption: "From Hanmer Springs by car without stops, from OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded.",
      head: ["Place", "Distance", "Driving time"],
      rows: [
        ["Culverden", "About 37 km", "About 30 min"],
        ["Boyle campsite", "About 56 km", "About 45 min"],
        ["Maruia Springs", "About 78 km", "About 1 h 5 min"],
        ["Kaikōura, inland road", "About 129 km", "About 1 h 45 min"],
        ["Christchurch", "About 134 km", "About 1 h 55 min"],
      ],
    }),
    s("Holiday parks in Hanmer Springs", [
      "The Pines is the plain, good-value one, with powered sites from about $50 and dogs allowed. Alpine Adventure Holiday Park sits at the foot of the hill in large grounds and also takes dogs. Alpine Holiday Apartments and Campground is right by the centre, handy if someone in the group wants a proper bed.",
      "Heated kitchens and drying rooms are what separate them once the temperature falls. Ask, because photos never show it.",
    ], ["The Pines from about $50", "Two parks take dogs", "Ask about heated kitchens"]),
    s("Cheap DOC nights within reach", [
      "Boyle is a small roadside site where the five-day St James Walkway comes out, simple but handy, with room for a dozen and dogs on a lead. Acheron is by a cob accommodation house from 1863, on the northern edge of Molesworth Station. Lake Tennyson, on the way there, has ten free places by a clear, cold lake.",
      "The Acheron Road through Molesworth is unsealed and open from 7am to 7pm between 1 October and Easter Monday or the second Monday in April, whichever is later. It can close without warning for weather or fire risk. Acheron must be booked, and hire companies often forbid the road, so check your agreement first.",
    ], ["Boyle: dogs on a lead", "Tennyson: free", "Check your hire contract"], {
      caption: "DOC sites near Hanmer Springs, fees per night from DOC data exported on 19 December 2026.",
      head: ["Campsite", "Adult", "Child", "Sites", "Road"],
      rows: [
        ["Boyle", "$10", "$5", "12", "Sealed highway"],
        ["Acheron", "$10", "$5", "60", "Unsealed, October to April"],
        ["Lake Tennyson", "Free", "Free", "10", "Unsealed, may close"],
      ],
    }),
    s("Van parking overnight, with a curfew", [
      "Hurunui's rules let vehicles use a few places in the village only at night, from 8pm to 8am: Chisholm Park car park, Chisholm Crescent and the War Memorial Hall car park. You arrive after dinner and leave before the walkers do. The river reserve by the Waiau has limited spaces too.",
      "Two nights in any 30 days is the maximum in a restricted area. The forestry roads, including Jacks Pass Road, are banned completely, and the council's online map has the final word.",
    ], ["8pm to 8am only", "Two nights in 30 days", "No parking on Jacks Pass Road"]),
    s("Doing the pools well", [
      "Go when the day visitors leave, about two hours before closing, or as soon as the gates open. Buy a return pass if you are staying, since a second soak costs far less than the first. Take jewellery off, because sulphur turns silver black.",
      "Wear a hat. It sounds silly until you sit in 40-degree water with snow falling on your ears.",
    ], ["Evenings are calmer", "Return pass for campers", "Silver stays in the van"]),
    s("When you are not in the water", [
      "Conical Hill takes under an hour and shows you the whole basin. The forest tracks are among the best beginner mountain biking in the South Island. Bungy, jet boats and rafting run from the Waiau Gorge bridge on the way in.",
      "From June to September, Hanmer Springs Ski Area is up a steep gravel road for which you need chains. Frost on the tent is normal from April, so bring a mat with real insulation, or rent the cabin.",
    ], ["Conical Hill before breakfast", "Chains for the ski field", "Frost from April"]),
    s("Book-ready camping plan for Hanmer Springs", [
      "Frost decides comfort here. KiwiCamping shows the overnight temperature for Hanmer Springs beside the camps, so you can choose between a site and a cabin before you leave Christchurch. If the pass is clear, add Boyle or Maruia for a second night.",
      "The app sends you to each park to book. It is available for iPhone.",
    ], ["Overnight low at a glance", "Add a Lewis Pass night"], undefined, true),
  ],
  faq,
  sources: [
    { label: "Hurunui District Council: freedom camping", url: "https://www.hurunui.govt.nz/" },
    { label: "DOC: Boyle Campsite", url: "https://www.doc.govt.nz/link/6dcec8a03cce41b48e73eceec1bf47f0.aspx" },
    { label: "DOC: Acheron Accommodation House Campsite", url: "https://www.doc.govt.nz/link/de545f9ea0be468e9629f6dc740720f6.aspx" },
    { label: "The Pines Holiday Park", url: "https://www.pinesholidaypark.co.nz/" },
    { label: "OSRM routing on OpenStreetMap data (computed 28 December 2026)", url: "https://project-osrm.org/" },
  ],
});
