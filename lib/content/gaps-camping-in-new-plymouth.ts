import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/** Town guide for New Plymouth: uncovered demand beside the freedom camping guide (Google Trends, 28 Dec 2026). Facts and pages: docs/growth/seasonal/camping-in-new-plymouth-facts.md. */
export const faq = [
  ["Which New Plymouth holiday park is on the beach?", "Fitzroy Beach Holiday Park, at the eastern end of the city beside the surf club. Belt Road Seaside is on the cliff above the port, with views but a short walk to sand."],
  ["How far is Mount Taranaki from the campgrounds?", "North Egmont is about 29 km from the city, or half an hour by car. From Urenui allow about an hour."],
  ["Can you freedom camp in New Plymouth?", "Yes, in a certified self-contained vehicle for up to three nights in 30 days at one place, outside the banned areas. Without a certificate you have twelve marked spaces and one night."],
  ["Where can I camp with a dog in New Plymouth?", "Belt Road Seaside accepts dogs. Dogs are banned in Egmont National Park, so plan someone to stay behind on mountain days."],
  ["Is two nights enough for New Plymouth?", "It covers the walkway and one mountain walk if the weather helps. Three gives you a spare day for cloud."],
] as const;

export default a({
  slug: "camping-in-new-plymouth",
  publishAt: "2027-01-27",
  title: "Camping in New Plymouth 2027: Seaside Parks, Ōākura and Maunga Views",
  description: "Camping in New Plymouth: seafront holiday parks from $30, Ōākura and Urenui beach camps, how far the maunga is, and the council's three-night rule for vans.",
  category: "Camping guides",
  region: "Taranaki",
  places: ["New Plymouth", "Ōākura", "Urenui", "Onaero", "Waitara", "Stratford", "Egmont National Park"],
  imageAlt: "Cyclists crossing the white arched Te Rewa Rewa Bridge on the Coastal Walkway in New Plymouth",
  related: ["freedom-camping-new-plymouth-2026", "taranaki-forgotten-world-highway", "auckland-to-new-plymouth-drive-guide", "camping-in-raglan", "freedom-camping-whanganui", "dogs-camping-new-zealand"],
  hubs: ["camping/taranaki"],
  intro: "New Plymouth lets you camp on the sea and walk on a volcano the same day. Two holiday parks face the water at opposite ends of the Coastal Walkway, Belt Road and Fitzroy, and either puts you a flat bike ride from town. Surfers go south to Ōākura. Families with a boat go north to Onaero or Urenui, where a powered site starts at about $32. Taranaki Maunga is half an hour from all of them.",
  sections: [
    s("Town, surf coast or north coast", [
      "The city camps win for a short visit. You leave the van where it is and use the Coastal Walkway, which runs along the sea past the port, the centre and the Te Rewa Rewa Bridge.",
      "Ōākura is a surf village with cafes and a black sand beach. To the north, the river-mouth domains at Onaero and Urenui are old-fashioned Kiwi beach camps where people fish, float down the river and stay for a fortnight.",
    ], ["City camps: no driving", "Ōākura: surf and coffee", "Urenui: long family stays"], {
      caption: "From central New Plymouth by car without stops, from OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded.",
      head: ["Place", "Distance", "Driving time"],
      rows: [
        ["Ōākura", "About 14 km", "About 15 min"],
        ["Waitara", "About 17 km", "About 20 min"],
        ["Onaero", "About 27 km", "About 25 min"],
        ["North Egmont visitor centre", "About 29 km", "About 30 min"],
        ["Urenui", "About 30 km", "About 30 min"],
        ["Stratford", "About 40 km", "About 40 min"],
        ["Tongapōrutu", "About 68 km", "About 1 h"],
      ],
    }),
    s("Holiday parks by the sea", [
      "Belt Road Seaside is on the clifftop west of the port, with sunsets over the breakwater and dogs welcome. Fitzroy Beach is the one actually on the sand, at the surf end of town, with sites advertised from $30.",
      "Prices jump in the summer holidays and for the WOMAD festival, back after a year off on 12 to 14 March 2027. Reserve early for either, or stay out at Ōākura Beach and drive in.",
    ], ["Belt Road takes dogs", "Fitzroy is on the beach", "WOMAD: 12 to 14 March 2027"], {
      caption: "Starting prices for a site, as advertised by each camp and read on 28 December 2026. Summer and events cost more.",
      head: ["Camp", "Where", "From", "Notes"],
      rows: [
        ["Fitzroy Beach Holiday Park", "City, on the beach", "$30", "Next to the surf club"],
        ["Belt Road Seaside", "City, clifftop", "Ask", "Dogs allowed"],
        ["Urenui Beach Camp", "30 km north", "$32 powered", "River mouth and beach"],
        ["Onaero Bay Holiday Park", "27 km north", "$52", "70 powered, 50 tent sites"],
      ],
    }),
    s("Camping close to Taranaki Maunga", [
      "There is no drive-in DOC campsite on the mountain near the city, so most people sleep at the coast and go up early. If you want to wake up nearer, Stratford has a motel and holiday park below the eastern side.",
      "Start before cloud builds, which on many summer days is by late morning. The summit is a serious alpine climb with ice well into spring. The walks around North Egmont and the Pouākai Tarns give the famous view for far less risk.",
    ], ["Sleep low, start early", "Pouākai Tarns for the photo", "Summit needs experience"]),
    s("The three-night rule for vans", [
      "New Plymouth's bylaw gives certified self-contained vehicles up to three nights at one location in any 30 days. Vans without a certificate get a single night, and only in six marked spaces at Lake Rotomanu or six at Battiscombe Terrace in Waitara. Pitching a tent on public land is banned everywhere.",
      "The visitor centre car park closed to campers on 19 December 2025. So are several beach car parks people remember from older trips, including Fitzroy, Back Beach and the Ōākura beach front, and the fine is $400. Our guide to freedom camping in New Plymouth has the banned list.",
    ], ["Certified: 3 nights in 30 days", "Not certified: 12 spaces in all", "$400 fine"]),
    s("What to see from each camp", [
      "Pukekura Park lights up on summer evenings and costs nothing. The Len Lye Centre is the wet-weather plan. For half a day, follow Surf Highway 45 from Ōākura to Cape Egmont lighthouse and stop wherever the swell looks good.",
      "North of Urenui, time a visit to the Three Sisters at Tongapōrutu for low tide only. The beach disappears quickly and the cliffs drop rocks, so leave with time to spare.",
    ], ["Pukekura Park on summer nights", "Three Sisters at low tide only"]),
    s("Rain, wind and which month", [
      "Moist westerlies hit the mountain and fall as rain, so pack for a wet day even in February. The north coast is often drier than the city when the wind is southerly.",
      "February and March bring settled spells and warm evenings. In winter the holiday parks stay open and a clear, snow-topped maunga over an empty beach is worth the extra blanket.",
    ], ["Expect one wet day", "Late summer is most settled"]),
    s("Pick a Taranaki camp in KiwiCamping", [
      "Open New Plymouth in KiwiCamping and check two things first: the wind on the coast and the cloud up at North Egmont. That tells you whether tomorrow is for surf or for the mountain, and whether to stay in the city or move north to Urenui.",
      "Dump stations around the city are on the same map. You need an iPhone to use it.",
    ], ["Coast wind and maunga forecast", "Dump stations on the map"], undefined, true),
  ],
  faq,
  sources: [
    { label: "New Plymouth District Council: freedom camping", url: "https://www.npdc.govt.nz/leisure-and-culture/freedom-camping/" },
    { label: "Fitzroy Beach Holiday Park", url: "https://www.fitzroybeach.co.nz/" },
    { label: "Belt Road Seaside Holiday Park", url: "https://www.beltroad.co.nz/" },
    { label: "Onaero Bay Holiday Park", url: "https://www.onaerobay.co.nz/" },
    { label: "Urenui Beach Camp", url: "https://www.urenuibeachcamp.co.nz/" },
    { label: "DOC: Egmont National Park", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/taranaki/places/egmont-national-park/" },
    { label: "OSRM routing on OpenStreetMap data (computed 28 December 2026)", url: "https://project-osrm.org/" },
  ],
});
