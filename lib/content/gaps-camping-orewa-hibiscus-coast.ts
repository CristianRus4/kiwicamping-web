import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/** Town guide for Ōrewa and the Hibiscus Coast, the most searched uncovered camping town in NZ (Google Trends, 28 Dec 2026). Facts and pages: docs/growth/seasonal/camping-orewa-hibiscus-coast-facts.md. */
export const faq = [
  ["Where can you camp in Ōrewa?", "Ōrewa Beach Holiday Park is right on the beach, with powered sites from $40 and beachfront ones from $85. The nearest council campgrounds are Wenderholm, a few minutes north, and Te Hāruhi Bay in Shakespear Regional Park."],
  ["How much is camping at Shakespear Regional Park?", "Te Hāruhi Bay costs $18.50 an adult and $7 a child a night. Parking for a certified self-contained vehicle is $22.50 for up to three nights. Both must be booked with Auckland Council."],
  ["What time do the gates close at Shakespear?", "At 9pm during daylight saving and 7pm outside it. They open at 6am all year, so arrive before dinner if you are driving up on a Friday."],
  ["Can I freedom camp at Ōrewa Beach?", "Only in a certified self-contained vehicle, only where no sign or bylaw map prohibits it, and for two nights at most. Reserves and regional parks do not allow it."],
  ["Is Ōrewa good for a first camping trip with kids?", "Yes. Help and supermarkets are across the road, the beach is long and gently shelving, and home is less than an hour away if the weather turns."],
] as const;

export default a({
  slug: "camping-orewa-hibiscus-coast",
  publishAt: "2027-01-22",
  title: "Camping in Ōrewa 2027: Beachfront Sites, Shakespear and Wenderholm",
  description: "Camping in Ōrewa and on the Hibiscus Coast: beachfront holiday park sites from $40, Te Hāruhi Bay at Shakespear from $18.50 an adult, gate times and where vans may stop.",
  category: "Camping guides",
  region: "Auckland",
  places: ["Ōrewa", "Whangaparāoa", "Shakespear Regional Park", "Wenderholm", "Waiwera", "Martins Bay"],
  imageAlt: "Low sun and broken cloud over the wide wet sand of Ōrewa Beach, north of Auckland",
  related: ["freedom-camping-auckland-2026", "camping-in-auckland", "freedom-camping-matakana", "auckland-to-bay-of-islands-drive-guide", "camping-in-whangarei", "can-i-drive-on-the-beach-in-new-zealand"],
  hubs: ["camping/auckland"],
  intro: "Ōrewa is the easiest beach camp to reach from Auckland. The sites sit on the sand side of town, half an hour up the motorway, with shops across the road. For fewer lights and more birds, drive out to Te Hāruhi Bay at the tip of the Whangaparāoa Peninsula, where a council pitch is $18.50 an adult. The catch in both places is timing: summer weekends sell out and the park gates lock at night.",
  sections: [
    s("Beach town or regional park: pick your side", [
      "Stay in Ōrewa if you want to walk to dinner, swim before breakfast and plug in. Choose a regional park if the point of the trip is to get away from streetlights, and accept that you bring everything with you.",
      "Families often split a long weekend between them. The two are close enough that packing up after breakfast still leaves most of a beach day.",
    ], ["Ōrewa for power and shops", "Regional parks for quiet nights"], {
      caption: "From Ōrewa by car without stops, from OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded. Holiday traffic adds a lot on this coast.",
      head: ["Place", "Distance", "Driving time"],
      rows: [
        ["Central Auckland", "About 38 km", "About 35 min"],
        ["Wenderholm Regional Park", "About 7 km", "About 10 min"],
        ["Te Hāruhi Bay, Shakespear", "About 19 km", "About 30 min"],
        ["Warkworth", "About 30 km", "About 30 min"],
        ["Matakana", "About 37 km", "About 35 min"],
        ["Martins Bay", "About 45 km", "About 40 min"],
      ],
    }),
    s("Ōrewa Beach Holiday Park", [
      "This is the one campground on the beachfront itself. Powered sites were listed from $40 and the front row, facing the water, from $85, with up to six people on a site. The park's own page quoted from $55 for some site types, so treat the lower figure as a quiet weeknight.",
      "Ask for the front row months ahead if you are set on January. Outside the school holidays you can often turn up with a day's notice, and the surf club end of the beach is empty by late afternoon.",
    ], ["Powered from $40", "Beachfront from $85", "Six people a site at most"]),
    s("Te Hāruhi Bay at Shakespear Regional Park", [
      "Auckland Council's campground faces south over its own bay inside a fenced wildlife sanctuary, so kākā and tūī do the waking up. Adults pay $18.50 a night and children $7. You must book, and you must check your tent and bags for mice, rats and ants before you come through the predator fence.",
      "Self-contained vans have a cheaper alternative in the same park. The certified self-contained parking spaces are $22.50 a vehicle for up to three nights.",
      "Gates open at 6am. They shut at 9pm during daylight saving and 7pm for the rest of the year, which catches people driving up after work on a Friday.",
    ], ["Adult $18.50, child $7", "Van parking $22.50 a vehicle", "Gate shuts 9pm in summer"], {
      caption: "What two adults pay for one night, from Auckland Council and holiday park pages read on 28 December 2026.",
      head: ["Where", "Two adults", "Power", "Booking"],
      rows: [
        ["Te Hāruhi Bay campground", "$37", "No", "Required"],
        ["Shakespear self-contained parking", "$22.50 a vehicle", "No", "Required"],
        ["Ōrewa Beach Holiday Park, standard", "From $40", "Yes", "Advised"],
        ["Ōrewa Beach Holiday Park, beachfront", "From $85", "Yes", "Months ahead for January"],
      ],
    }),
    s("Wenderholm and the coast to the north", [
      "Wenderholm is the other council park, on a sandspit between two estuaries just past Waiwera. It has a campground beside the river, big pōhutukawa along the beach and the best shade on this coast. Check the council's booking page for the price and which vehicles can use each area.",
      "Keep going and the parks thin out. Martins Bay Holiday Park is a proper bay camp near Snells Beach, and Matakana has Paradise Park for people who came for the market and the wineries. Our guide to freedom camping in Matakana covers the rules up there.",
    ], ["Wenderholm for shade", "Martins Bay for a bay to yourself"]),
    s("Can you park a van free on the Hibiscus Coast?", [
      "Sometimes, if it is certified self-contained. Auckland's bylaw lets those vehicles stay up to two nights in a permitted road or car park and asks them to be gone by 9am. Dozens of places are banned outright, and council reserves and regional parks are closed to free overnight stays, with an $800 fine for ignoring it.",
      "Beachfront car parks are where most tickets are written, so read every sign. The full list is in our guide to freedom camping in Auckland.",
    ], ["Certified vans only", "Two nights, then move", "Reserves are off limits"]),
    s("What to do between swims", [
      "Low tide opens the whole of Ōrewa Beach to walkers. Behind the town the estuary path, Te Ara Tahuna, loops around the water on a flat shared track that suits scooters and prams.",
      "At Shakespear, walk the ridge for a view back to the city and out to Tiritiri Matangi. If the wind gets up on one side of the peninsula, the other side is usually calm, which is a good reason to keep the car handy. Rain days are for Snowplanet at Silverdale, which is a short drive inland.",
    ], ["Estuary loop is flat", "Shakespear ridge for views", "Swap sides when it blows"]),
    s("Plan an Ōrewa weekend in KiwiCamping", [
      "Search Ōrewa in KiwiCamping and the holiday park, the two regional parks and the bays towards Matakana appear together. Save Te Hāruhi Bay and one powered backup, and check the wind at each: this coast is narrow enough that one can be calm while the other is not.",
      "Bookings for Shakespear and Wenderholm are made with Auckland Council, not in the app. KiwiCamping is for iPhone.",
    ], ["Save a powered backup", "Check wind at both bays", "Council takes the bookings"], undefined, true),
  ],
  faq,
  sources: [
    { label: "Auckland Council: Te Hāruhi Bay campground", url: "https://www.aucklandcouncil.govt.nz/parks-recreation/stay-at-park/Pages/accommodation-details.aspx?itemID=93" },
    { label: "Auckland Council: Shakespear Regional Park", url: "https://www.aucklandcouncil.govt.nz/parks-recreation/get-outdoors/Pages/park-details.aspx?Location=161" },
    { label: "Ōrewa Beach Holiday Park", url: "https://www.orewaholidaypark.co.nz/" },
    { label: "OSRM routing on OpenStreetMap data (computed 28 December 2026)", url: "https://project-osrm.org/" },
  ],
});
