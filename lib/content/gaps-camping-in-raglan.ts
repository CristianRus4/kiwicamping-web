import { makeArticle as a, type Article, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Camping in Raglan, written on 22 December 2026. Rules and dates are from Raglan Holiday Park Papahua's own
 * pages, Waikato District Council and DOC; drive times are OSRM routing on OpenStreetMap data computed that day.
 * docs/growth/seasonal/camping-in-raglan-facts.md records what each page said.
 */
export const article: Article = a({
  slug: "camping-in-raglan",
  publishAt: "2027-01-14",
  title: "Camping in Raglan 2027: Raglan Holiday Park, Solscape and Where to Park for the Night",
  description: "Camp at Raglan Holiday Park Papahua from $54 a night for two, or park a self-contained van at Solscape from $47. Peak season runs 13 December 2026 to 8 February 2027. Prices, dogs, surf lessons and what to do.",
  category: "Camping guides",
  region: "Waikato",
  places: ["Raglan", "Papahua", "Marine Parade", "Solscape", "Wainui Road", "Ngarunui Beach", "Manu Bay", "Whale Bay", "Karamū Walkway"],
  imageAlt: "A blue wharf building and moored boats on the turquoise water of Raglan Harbour, with green bush and rolling hills behind and a red work boat on the right",
  related: ["freedom-camping-raglan", "holiday-parks-new-zealand-guide", "self-contained-campervan-green-warrant", "auckland-to-waitomo-hobbiton-drive-guide", "camping-in-coromandel", "dogs-camping-new-zealand", "camping-in-taupo"],
  hubs: ["camping/waikato"],
  intro:
    "Raglan Holiday Park Papahua at 61 Marine Parade is the town's campground, from $54 a night for two on a tent site and $60 powered, with a footbridge to the shops. Solscape on Wainui Road, near the surf beaches, takes self-contained vans from $47 a night for two but not tents. The holiday park does not allow dogs, and its peak season runs from 13 December 2026 to 8 February 2027, so book early for summer. Everything else in town is freedom camping for certified self-contained vehicles, 3 nights an area. Prices are for a mid-February 2027 night from each park's own booking tool, so expect more in peak season.",
  sections: [
    s("Where to camp in Raglan", [
      "Choose Raglan Holiday Park if you have a tent, kids, or a campervan with or without a certificate, and choose Solscape if you have a self-contained van and want to be near Ngarunui Beach and the surf. Freedom camping suits only certified self-contained vehicles. Waikato District Council says that if you are not self-contained you need a holiday park, a campground or a DOC camping area, and DOC's Raglan area page lists walks, not a campsite.",
      "The table puts the two side by side with what two adults pay for a night in mid-February 2027.",
    ], ["Tents: Raglan Holiday Park", "Surf coast vans: Solscape", "Certified vans: council sites"], {
      caption: "Nightly price for two adults for 16 February 2027 from each business's own booking tool, in NZD. Peak season and weekends cost more.",
      head: ["Camp", "Tent or unpowered", "Powered", "Cabin or room"],
      rows: [
        ["Raglan Holiday Park Papahua, Marine Parade", "$54", "$60", "$125 cabin"],
        ["Solscape, Wainui Road", "$47 van site, no tents", "$57 van site", "$135 caboose, shared bathrooms"],
      ],
    }),
    s("Raglan Holiday Park Papahua", [
      "The park sits on a peninsula almost surrounded by water. Its own site says the beach is a 2 minute stroll and that a footbridge leads to the town centre, a 5 to 10 minute walk, or you can drive the 2 km over the one-way vehicle bridge. It has tent sites, powered and non-powered sites, bunkrooms, cabins, self-contained units and a family lodge, with a cabin from $125 a night.",
      "The kitchens have standard appliances but you bring your own cooking and eating gear or hire a kitchen in a box from the office. There are electric barbecues, a laundry, a playground, a jumpy pillow and a boat ramp close by, with unlimited Wi-Fi. Checkout is by 10 am, and the park has nightly security patrols.",
    ], ["Tent site $54, powered $60", "Footbridge to town in 5 to 10 min", "Bring cookware or hire a kit"]),
    s("Solscape", [
      "Solscape is an eco property at 611 Wainui Road, at the foot of Mount Karioi and minutes from Ngarunui Beach, about 6 km and 10 minutes from the town. Its van sites are a park-up in its car park or a powered spot beside it, from $27 a night for the non-powered site and $32 for the powered one, and the total rose to $47 and $57 a night once a second adult was added.",
      "Solscape says the van sites suit self-contained vans, and its booking page has no tent option. You share its bathrooms, showers, kitchen and lounge, and you bring your own towels. It also has earth domes from $150, cabooses from $135 and shared rooms from $50 a bed. Its cancellation policy gives a full refund more than 7 days before arrival, then 20% within 7 days. Well-behaved dogs are welcome on a lead in some of its accommodation, and you tell the team when you book.",
    ], ["Van sites from $47 for two", "No tents", "Shared bathrooms and kitchen"]),
    s("Booking over summer", [
      "Raglan Holiday Park's cancellation page defines peak season as 13 December 2026 to 8 February 2027 and public holiday weekends. In peak season, cancellations more than 7 days before arrival cost a $20 admin fee, and any cut in nights or people must be made 10 days before arrival.",
      "The park takes a 50% deposit when you book and the rest is due 10 days before arrival. It does not take cash for accommodation, only debit or credit cards. Solscape showed no minimum stay on the dates searched, but peak dates may differ, so check its booking page.",
    ], ["Peak to 8 February 2027", "50% deposit, balance 10 days out", "Card only at the park"]),
    s("Freedom camping instead", [
      "A certified self-contained vehicle can freedom camp on most council land in the district except the prohibited areas, for up to 3 nights in each area, and a breach of the bylaw can mean a $400 fine. Council banned freedom camping along James Street in Raglan from 22 December 2025 after noise, toileting and overcrowding complaints. The dump station is on Marine Parade.",
      "Our freedom camping in Raglan guide lists the sites and rules, and our self-contained campervan guide explains the certificate. Check the council's camping page the day you arrive, as it is the source for which areas are open.",
    ], ["3 nights in each area", "James Street is banned", "Dump station on Marine Parade"]),
    s("Dogs, tents and vehicles without a toilet", [
      "Dogs are not allowed at Raglan Holiday Park. The park says this is because of Waikato District Council bylaws, and only certified disability assist dogs are permitted, which you tell the office about when you book. Solscape welcomes dogs on a lead in some of its accommodation, so ask the team which before you book, or see our guide to camping with a dog.",
      "Tents and vehicles that are not self-contained cannot freedom camp in the district, so the holiday park is where they go. The council's only other free option for non-certified vehicles is a two night limit at Onewhero and Te Kauwhata domains, both far from Raglan.",
    ], ["No dogs at the holiday park", "Tents go to the holiday park", "Service dogs: tell the office"]),
    s("Surfing and things to do", [
      "Solscape runs 2 hour surf lessons at Ngarunui Beach, which it calls the gentlest, sand-bottomed beach break in Raglan: $119 a person in a group of 3 to 6, with board and wetsuit included, or $169 for two people. It hires a soft-top board for $50 a half day and a wetsuit for $30. The council lists Manu Bay, Ngarunui Beach and Whale Bay among its Raglan reserves.",
      "On land, DOC's Karamū Walkway South is an 8.1 km one-way walk that is closed every year from 1 August to 31 October for lambing and does not allow dogs. The holiday park's own FAQ lists a Raglan Growers Market on Fridays from 5 to 7 pm in the summer months at 1 Stewart Street, and a farmers market every second Saturday morning at 29 Rangitahi Road.",
    ], ["Lesson $119 a person", "Karamū walk shuts Aug to Oct", "Friday evening market"]),
    s("If the camps are full and getting there", [
      "The council's own camping grounds page lists Lake Hakanoa Motor Camp at 5 Taihua Street in Huntly, with power sites, non-power sites and cabins, where campervans are welcome. Huntly is about 57 km and 50 minutes from Raglan by car, so it is a fallback, not a base. Ring the camp for prices. Hamilton is 46 km away and Waitomo about 80 minutes, which makes a night there a natural next stop, and our Auckland to Waitomo and Hobbiton drive guide covers that road.",
    ], ["Huntly: 57 km, 50 min", "Hamilton: 46 km", "Waitomo: about 80 min"], {
      caption: "Raglan to each place by car without stops, from OSRM routing on OpenStreetMap data computed on 22 December 2026, rounded. Allow longer in a campervan.",
      head: ["From Raglan to", "Distance", "Driving time"],
      rows: [
        ["Ngarunui Beach", "About 5 km", "About 10 min"],
        ["Hamilton", "About 46 km", "About 45 min"],
        ["Huntly", "About 57 km", "About 50 min"],
        ["Waitomo Caves village", "About 93 km", "About 1 h 20"],
        ["Auckland", "About 149 km", "About 2 h"],
        ["Rotorua", "About 152 km", "About 2 h 10"],
      ],
    }),
    s("Planning Raglan in KiwiCamping", [
      "KiwiCamping maps the holiday park and the dump station at Raglan. Add Raglan as a stop between Hamilton and Waitomo and the app shows the distance to each next stop and a forecast for each place.",
      "It does not know the council's freedom camping areas or the camps' availability, so check the official pages. It is an iPhone app.",
    ], ["Raglan between Hamilton and Waitomo", "Forecast at each stop", "Check availability with the camp"], undefined, true),
  ],
  faq: [
    ["Where can I camp in Raglan?", "At Raglan Holiday Park Papahua on Marine Parade, from $54 a night for two on a tent site, or in a self-contained van at Solscape on Wainui Road from $47. A certified self-contained vehicle can also freedom camp on council land for up to 3 nights in each area."],
    ["Is there a campground at Raglan that takes dogs?", "Not Raglan Holiday Park, which says council bylaws do not permit dogs, apart from certified disability assist dogs. Solscape welcomes well-behaved dogs on a lead in some of its accommodation, so ask when you book."],
    ["When do I need to book Raglan Holiday Park?", "Peak season is 13 December 2026 to 8 February 2027 and public holiday weekends. The park takes a 50% deposit at booking and the rest 10 days before arrival."],
    ["Can I learn to surf in Raglan?", "Yes. Solscape runs 2 hour lessons at Ngarunui Beach for $119 a person in a group, with board and wetsuit included, and hires boards and wetsuits all year."],
    ["Can I camp in a tent in Raglan?", "At Raglan Holiday Park. Solscape's van sites are for vans, and the council says vehicles that are not self-contained cannot freedom camp in the district."],
  ],
  sources: [
    { label: "OSRM routing on OpenStreetMap data (computed 22 December 2026)", url: "https://project-osrm.org/" },
    { label: "Raglan Holiday Park Papahua", url: "https://raglanholidaypark.co.nz/" },
    { label: "Raglan Holiday Park Papahua: park info and dog policy", url: "https://raglanholidaypark.co.nz/park-info/" },
    { label: "Raglan Holiday Park Papahua: cancellation policy", url: "https://raglanholidaypark.co.nz/cancellation-policy/" },
    { label: "Raglan Holiday Park Papahua: FAQs", url: "https://raglanholidaypark.co.nz/faqs/" },
    { label: "Solscape: van sites", url: "https://solscape.co.nz/van-sites/" },
    { label: "Solscape: stay, cancellation policy and surf", url: "https://solscape.co.nz/surf/" },
    { label: "Waikato District Council: camping", url: "https://www.waikatodistrict.govt.nz/recreation/camping" },
    { label: "Waikato District Council: camping grounds", url: "https://www.waikatodistrict.govt.nz/recreation/camping/camping-grounds" },
    { label: "Waikato District Council: freedom camping ban for James Street, Raglan", url: "https://www.waikatodistrict.govt.nz/news/article/2025/12/18/freedom-camping-ban-for-james-street-raglan" },
    { label: "DOC: Raglan area", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/waikato/places/raglan-area/" },
    { label: "DOC: Karamū Walkway South", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/waikato/places/raglan-area/tracks/karamu-walkway-south/" },
  ],
});

export const faq = article.faq;
