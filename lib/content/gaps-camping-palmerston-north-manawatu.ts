import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/** Town guide for Palmerston North and Manawatū: uncovered demand (Google Trends, 28 Dec 2026). Facts and pages: docs/growth/seasonal/camping-palmerston-north-manawatu-facts.md. */
export const faq = [
  ["What is the cheapest camping near Palmerston North?", "Ahimate Reserve is free for self-contained vehicles. For tents, Ashhurst Domain is $8 an adult without power and $6 a child."],
  ["Can you freedom camp in Palmerston North?", "Yes, if you are self-contained: up to three consecutive nights at Ahimate Reserve. Campbell Street car park also has campervan spaces."],
  ["Does Ashhurst Domain allow dogs?", "Yes, it is pet friendly. Palmerston North Holiday Park, in the city, is not."],
  ["Where is the dump station in Palmerston North?", "On Totara Road. There is another in Ashhurst on Custom Street."],
  ["Which beach is closest to Palmerston North for camping?", "Tangimoana and Foxton Beach are both about 40 minutes away. Foxton has more facilities, Tangimoana has fewer people."],
] as const;

export default a({
  slug: "camping-palmerston-north-manawatu",
  publishAt: "2027-05-21",
  title: "Camping in Palmerston North and Manawatū 2027: Domains From $8",
  description: "Camping in Palmerston North and Manawatū: Ashhurst Domain from $8 an adult, free river nights for self-contained vans, Pohangina, Foxton Beach and Levin.",
  category: "Camping guides",
  region: "Manawatū-Whanganui",
  places: ["Palmerston North", "Ashhurst", "Pohangina Valley", "Foxton Beach", "Levin", "Tangimoana"],
  imageAlt: "The Manawatū River in its gorge near Ashhurst, between steep hills covered in bush",
  related: ["freedom-camping-whanganui", "rotorua-to-wellington-drive-guide", "auckland-to-wellington-drive-guide", "wellington-to-napier-drive-guide", "camping-in-wellington", "freedom-camping-north-island"],
  hubs: ["camping/manawatu-whanganui"],
  intro: "Manawatū is where the lower North Island goes to camp cheaply. Ashhurst Domain, a quarter of an hour from Palmerston North, charges $8 an adult without power and $12 with it. Self-contained vans can stay by the river in the city for three nights and pay nothing. If you are breaking the drive to or from Wellington, either one beats another night in a motel car park.",
  sections: [
    s("Ashhurst Domain: the bargain", [
      "The council runs this one, on a terrace above the Manawatū River with wind turbines along the skyline. Power is $12 an adult, no power is $8, and children pay $6. The kitchen is basic and the showers take payment as you go. Pets may come.",
      "It is popular with cyclists on the Te Āpiti gorge tracks and with people visiting the bird rehabilitation centre in the grounds. On long weekends turn up early.",
    ], ["$12 powered, $8 without", "Children $6", "Dogs can stay"]),
    s("Where else to stay", [
      "Think of three rings. The city has a holiday park and the free river stop. The valleys, Pohangina especially, are green and empty. The coast is 40 minutes away, with wide, windy beaches at Foxton and Tangimoana.",
      "If you only want sleep between Wellington and Taupō, Levin or the city are quickest off the highway.",
    ], ["City for errands", "Pohangina for quiet", "Coast for a weekend"], {
      caption: "From central Palmerston North by car without stops, from OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded.",
      head: ["Place", "Distance", "Driving time"],
      rows: [
        ["Ashhurst", "About 14 km", "About 15 min"],
        ["Pohangina", "About 29 km", "About 30 min"],
        ["Foxton", "About 38 km", "About 35 min"],
        ["Tangimoana", "About 41 km", "About 40 min"],
        ["Foxton Beach", "About 44 km", "About 40 min"],
        ["Levin", "About 48 km", "About 45 min"],
        ["Whanganui", "About 74 km", "About 1 h 5 min"],
        ["Wellington", "About 142 km", "About 1 h 55 min"],
      ],
    }),
    s("Free nights by the river", [
      "Ahimate Reserve, on the river edge of the city, is set aside for self-contained vehicles, up to three nights in a row, and dogs may come along. It is a park first, so expect joggers at six in the morning.",
      "Prefer to be near restaurants? Campbell Street car park has campervan spaces about 700 metres from the centre. In the hills, Pohangina Domain takes self-contained vehicles for up to five nights in any 30 days. The Old School Reserve nearby has the same limit and also accepts vehicles without a toilet, so check its sign for the terms.",
    ], ["Ahimate: 3 nights", "Campbell Street: 700 m to town", "Pohangina: 5 nights in 30 days"], {
      caption: "Council-run places to stay in and near Palmerston North, read on 28 December 2026.",
      head: ["Place", "Cost", "Who", "Limit"],
      rows: [
        ["Ashhurst Domain", "$8 to $12 an adult", "Tents and vans", "Ask on site"],
        ["Ahimate Reserve", "Free", "Self-contained", "3 nights in a row"],
        ["Pohangina Domain", "Free", "Self-contained", "5 nights in 30 days"],
      ],
    }),
    s("Holiday parks in the city and at the coast", [
      "Palmerston North Holiday Park is next to the Lido pools and the Esplanade, so children are sorted, but it does not take dogs. Foxton Beach Holiday Park does. Levin has a TOP 10 with a pool, useful for Friday nights when the traffic out of Wellington has eaten the evening.",
      "Tangimoana Motor Camp is the plain one, at the mouth of the Rangitīkei, for whitebaiters and people who like an empty beach.",
    ], ["City park: no dogs", "Foxton Beach: dogs allowed", "Tangimoana: fishing"]),
    s("Emptying and filling up", [
      "There are public dump stations on Totara Road in Palmerston North and Custom Street in Ashhurst. Do that job on the way in, when you are fresh.",
      "The city has every big supermarket and outdoor shop you will see before Wellington or Taupō. Gas bottles can be swapped at several service stations.",
    ], ["Totara Road", "Custom Street"]),
    s("Things to do that are not rugby", [
      "The Rugby Museum is inside Te Manawa, and the rest of that museum is better than it needs to be. Cycle the river path from the city to Ashhurst, then have pie and coffee. In the gorge, Te Āpiti has short, steep tracks through old forest to a lookout.",
      "Foxton has a working Dutch windmill, and the estuary fills with godwits from late September to March. In the Pohangina Valley, Tōtara Reserve has giant trees and a river you can swim in.",
    ], ["River path to Ashhurst", "Godwits at Foxton", "Swim at Tōtara Reserve"]),
    s("Find a Manawatū stop in KiwiCamping", [
      "This region rewards a last-minute look. When the drive from Wellington runs late, KiwiCamping tells you whether Levin, Foxton Beach or Ashhurst is closest to where you are now, and which has showers.",
      "Save Ahimate Reserve if you have a self-contained van, with Ashhurst Domain behind it. The app is iPhone only.",
    ], ["Closest stop right now", "Ahimate, then Ashhurst"], undefined, true),
  ],
  faq,
  sources: [
    { label: "Palmerston North City Council: camping in Palmerston North", url: "https://www.pncc.govt.nz/Parks-recreation/Camping-in-Palmerston-North" },
    { label: "Manawatū District Council: Pohangina Domain", url: "https://www.mdc.govt.nz/" },
    { label: "Foxton Beach Holiday Park", url: "https://www.foxtonbeachholidaypark.co.nz/" },
    { label: "OSRM routing on OpenStreetMap data (computed 28 December 2026)", url: "https://project-osrm.org/" },
  ],
});
