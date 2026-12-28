import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/** Town guide for Ōhope and Whakatāne: strong uncovered demand (Google Trends, 28 Dec 2026). Facts and pages: docs/growth/seasonal/camping-ohope-whakatane-facts.md. */
export const faq = [
  ["What is the cheapest place to camp near Ōhope?", "DOC's Matatā campsite, at $12 an adult and $6 a child. It is about 40 minutes from Ōhope by car and has hot showers, but no power and no dogs."],
  ["Can you freedom camp at Ōhope Beach?", "Certified self-contained vehicles can use named areas, including Maraetotara Reserve and Harbour Road at Port Ōhope, for up to three consecutive nights in any four weeks. Tents and uncertified cars cannot."],
  ["Is Ōhope Beach safe for children to swim?", "The harbour side at Port Ōhope is shallow and calm. On the ocean side, swim where the surf club patrols and between the flags."],
  ["Do I need to book camping in Ōhope?", "For the school holidays, yes, and well ahead. In February and March a few days is usually enough outside long weekends."],
  ["Are dogs allowed at Matatā campsite?", "No. The site is beside a wildlife refuge. Ask the holiday parks about their dog dates before you travel with one."],
] as const;

export default a({
  slug: "camping-ohope-whakatane",
  publishAt: "2027-01-25",
  title: "Camping in Ōhope and Whakatāne 2027: Beach Parks, DOC and Free Spots",
  description: "Camping in Ōhope and Whakatāne: which holiday park suits you, DOC's Matatā beach site at $12 an adult, four council spots for certified vans and what is closed in summer.",
  category: "Camping guides",
  region: "Bay of Plenty",
  places: ["Ōhope", "Whakatāne", "Ōhiwa Harbour", "Matatā", "Thornton", "Ōpōtiki"],
  imageAlt: "Driftwood on the grey sand of Ōhope Beach, with Moutohorā Island on the horizon",
  related: ["freedom-camping-whakatane-2026", "camping-tauranga-mount-maunganui-papamoa", "camping-in-gisborne", "camping-in-rotorua", "best-beach-campsites-new-zealand", "new-zealand-in-january-february-march-camping"],
  hubs: ["camping/bay-of-plenty"],
  intro: "Ōhope has eleven kilometres of beach with a harbour behind it, so you can swim in surf in the morning and paddle flat water after lunch. Most campers stay at the harbour end in a big holiday park. The bargain is 25 minutes west at Matatā, where DOC charges $12 an adult for a grassy pitch behind the dunes, hot showers included. Whakatāne itself is the place for shops, fishing charters and a night by the river.",
  sections: [
    s("Surf side, harbour side or river", [
      "The strip at Ōhope is thin: ocean on one side, Ōhiwa Harbour on the other. Camp near the eastern tip at Port Ōhope and small children get safe, shallow water a short walk from the waves. Camp in Whakatāne when you want a boat ramp, supermarkets and an early start on the road.",
      "West of the river the coast is quieter. Thornton and Matatā are for people who like a long empty beach and do not mind driving for milk.",
    ], ["Port Ōhope for toddlers", "Whakatāne for boats", "Matatā for quiet"], {
      caption: "From central Whakatāne by car without stops, from OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded.",
      head: ["Place", "Distance", "Driving time"],
      rows: [
        ["Port Ōhope", "About 14 km", "About 20 min"],
        ["Thornton", "About 14 km", "About 15 min"],
        ["Matatā", "About 24 km", "About 20 min"],
        ["Ōpōtiki", "About 44 km", "About 40 min"],
        ["Tauranga", "About 89 km", "About 1 h 15 min"],
        ["Rotorua", "About 105 km", "About 1 h 35 min"],
      ],
    }),
    s("Holiday parks at Ōhope and in town", [
      "Ōhope Beach TOP 10 is the giant of the coast, with around 300 powered and 120 non-powered sites on Harbour Road. It runs like a small resort in January: pools, bikes, queues for the kitchen, children everywhere. If that sounds like a nightmare, go in March.",
      "Tasman Holiday Parks has a smaller site on the Ōhiwa side that suits anglers and kayakers. In Whakatāne, the Riverside park is the practical choice for one night. All of them set prices by date, so ask for a total in writing before you pay a deposit.",
    ], ["TOP 10: biggest, busiest", "Ōhiwa side for kayaks", "Riverside for one night"]),
    s("DOC's Matatā campsite", [
      "Matatā is the cheapest booked bed on this coast. The Department of Conservation campsite has 80 non-powered sites between a bird-filled lagoon and the ocean, with hot showers and treated water. Adults pay $12 a night and children $6. Dogs are not allowed, because the lagoon is a wildlife refuge.",
      "It books up around long weekends, because so many people from Rotorua and Tauranga know it. Fishing off the beach is the main evening entertainment.",
    ], ["$12 adult, $6 child", "Hot showers", "No dogs at the lagoon"], {
      caption: "What each kind of night offers around Ōhope. DOC fees and council rules read on 28 December 2026.",
      head: ["Option", "Cost", "Good for", "Watch out for"],
      rows: [
        ["Matatā DOC campsite", "$12 adult, $6 child", "Beach on a budget", "No dogs, no power"],
        ["Ōhope Beach TOP 10", "Date-based", "Children in school holidays", "Busy until February"],
        ["Riverside, Whakatāne", "Date-based", "A quick stop", "Not at the beach"],
        ["Council car parks", "Free", "Certified vans only", "Closures over summer"],
      ],
    }),
    s("Free spots for certified vans", [
      "Whakatāne's 2024 bylaw names four restricted areas where a certified self-contained vehicle can stay up to three consecutive nights in any four weeks: McAlister Street, West End Road, Maraetotara Reserve and Harbour Road at Port Ōhope. The West End Road car park is closed to campers from the third week of December to 31 March.",
      "Tents do not qualify. For the maps, space counts and everything outside those four, open our guide to freedom camping in Whakatāne.",
    ], ["Four named areas", "Three nights in four weeks", "No tents"]),
    s("Days out from the beach", [
      "Climb the pā sites on Ngā Tapuwae o Toi, the walkway over the hill between Whakatāne and Ōhope. The full loop takes most of a day, but the clifftop section to Ōtarawairere Bay is worth a morning. Check the tide before you cross that bay.",
      "Boats go out to Moutohorā, the island sanctuary offshore, with licensed operators. Landing on Whakaari has been off the menu since the 2019 eruption. On a wet day drive to Rotorua instead of staring at the awning.",
    ], ["Walk to Ōtarawairere at low tide", "Moutohorā by licensed boat"]),
    s("When to come", [
      "Between Christmas and the end of January most powered sites are taken by families who rebook the same week each year. February keeps the warm water and loses the crowd. Autumn is excellent for surfcasting.",
      "Whakatāne claims some of the highest sunshine totals in the country, and there is little shade on the foredune. A tarp earns its place in the car.",
    ], ["February over January", "Bring shade"]),
    s("Find your Ōhope camp in KiwiCamping", [
      "KiwiCamping puts Matatā, the Ōhope parks and the Whakatāne river stop on one map, with DOC's fees and site counts on the campsite pages. Compare the walk to the water, then add your pick to a trip with Ōpōtiki or Tauranga on either side.",
      "For January, shortlist three camps, because the first call often ends with no space. The app runs on iPhone.",
    ], ["DOC fees on the page", "Shortlist three for January"], undefined, true),
  ],
  faq,
  sources: [
    { label: "DOC: Matatā Campsite", url: "https://www.doc.govt.nz/link/983b3b551a6b4ba6927d554fe97ff78f.aspx" },
    { label: "Whakatāne District Council: freedom camping", url: "https://www.whakatane.govt.nz/services/parks-and-reserves/freedom-camping" },
    { label: "Ōhope Beach TOP 10 Holiday Park", url: "https://top10.co.nz/park/bay-of-plenty/ohope-beach-top-10-holiday-park/" },
    { label: "OSRM routing on OpenStreetMap data (computed 28 December 2026)", url: "https://project-osrm.org/" },
  ],
});
