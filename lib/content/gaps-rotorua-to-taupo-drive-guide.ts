import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * The Rotorua to Taupō drive, written on 23 December 2026. Every fee, time and rule is from the pages
 * in `sources`, read that day; distances and times are OSRM routing on OpenStreetMap data computed
 * that day. docs/growth/seasonal/rotorua-to-taupo-drive-guide-facts.md records what each page said.
 */
export const faq = [
  ["How long does it take to drive from Rotorua to Taupō?", "About 1 h 10 by car without stops, for about 83 km on State Highway 5. Allow longer in a campervan, and most of a day if you want two of the geothermal stops."],
  ["What is there to see between Rotorua and Taupō?", "Waimangu Volcanic Valley, Wai-O-Tapu, the warm creek at Te Ranga (Kerosene Creek), Waikite Valley hot pools and, on a detour, Orakei Korako. At the Taupō end are the Aratiatia Rapids, Huka Falls and Craters of the Moon."],
  ["Is there a bus from Rotorua to Taupō?", "Yes. InterCity runs daily services that take about 1 h 15, from 1167 Fenton Street in Rotorua to outside the i-SITE at 30 Tongariro Street in Taupō."],
  ["Can you camp between Rotorua and Taupō?", "Yes. Waikite Valley has a campground with its hot pools included, from $65 a night for two. It closes for maintenance from 9 to 23 February 2027."],
  ["Is it better to stay in Rotorua or Taupō?", "Stay in Rotorua for the geothermal parks and forest trails, and in Taupō for the lake and an early start south. With two nights to spare, sleep one in each."],
] as const;

export const article = a({
  slug: "rotorua-to-taupo-drive-guide",
  publishAt: "2027-01-25",
  title: "Rotorua to Taupō Drive 2027: 83 km, Time, Stops and Camping",
  description: "Rotorua to Taupō is about 83 km and 1 h 10 by car on SH5. Wai-O-Tapu, Waikite Valley, Orakei Korako and Huka Falls, with ticket prices and campsites for two.",
  category: "Road trips",
  region: "Central North Island",
  places: ["Rotorua", "Waimangu", "Wai-O-Tapu", "Waikite Valley", "Orakei Korako", "Aratiatia Rapids", "Huka Falls", "Taupō"],
  imageAlt: "The Huka Falls on the Waikato River near Taupō, a wide rush of pale blue water pouring past a rock outcrop with native bush and tree ferns above",
  related: ["camping-in-rotorua", "camping-in-taupo", "thermal-explorer-highway-camping-guide", "hot-pools-hot-springs-camping-new-zealand", "freedom-camping-taupo", "auckland-to-taupo-drive-guide", "rotorua-3-days-campervan"],
  hubs: ["camping/central-north-island"],
  intro:
    "Rotorua to Taupō is about 83 km and 1 h 10 by car on State Highway 5, short enough to spend the rest of the day on the way. Stop at one big geothermal park, not all of them, then finish at Huka Falls. With a night to spare, camp at Waikite Valley and have the hot pools on your doorstep.",
  sections: [
    s("The route, distance and drive time", [
      "Take State Highway 5 south from Rotorua: it passes the Waimangu turnoff, Wai-O-Tapu and the road to Waikite Valley, and runs into Taupō through Wairakei. A maps app may send you by State Highway 30 and State Highway 1 instead, about 81 km and a few minutes quicker, which misses those stops.",
      "Times below are by car without stops, so allow longer in a campervan. Check NZTA's Journey Planner for roadworks before you leave.",
    ], ["SH5 for the stops", "About 83 km", "Longer in a campervan"], {
      caption: "Stops on and near the road, by car. Entry prices are for one adult, read on 23 December 2026. Prices can change with the season.",
      head: ["Stop", "Distance and time", "Adult price"],
      rows: [
        ["Waimangu Volcanic Valley", "26 km, 30 min from Rotorua", "From $135"],
        ["Te Ranga (Kerosene Creek)", "30 km, 40 min from Rotorua", "No fee listed"],
        ["Wai-O-Tapu", "31 km, 30 min from Rotorua", "$51.56"],
        ["Waikite Valley hot pools", "35 km, 35 min from Rotorua", "$27.50"],
        ["Orakei Korako (detour)", "68 km, 1 h from Rotorua", "$63"],
        ["Craters of the Moon", "7 km, 10 min from Taupō", "$16.78"],
        ["Huka Falls", "7 km, 10 min from Taupō", "Free"],
        ["Aratiatia Rapids", "13 km, 15 min from Taupō", "Free"],
      ],
    }),
    s("Wai-O-Tapu or Waimangu", [
      "Pick Wai-O-Tapu for the colours and the geyser, and Waimangu for a longer walk and a lake cruise. Wai-O-Tapu is open 8.30 am to 4.30 pm with last entry at 3 pm, at $51.56 an adult, $18.94 a child aged 5 to 15 and $126.26 a family. The Lady Knox Geyser is set off at 10.15 am, so arrive by 9.45 am. There is little shade and no water on the walks, so fill a bottle first.",
      "Waimangu's full walk and cruise takes three hours or more, costs from $135 and opens from 8.30 am, with last admission at 1.30 pm. Book ahead, as places are limited. Leave Rotorua early for either one and you still have the afternoon for Taupō.",
    ], ["Geyser: 10.15 am", "Waimangu: book, allow 3 hours", "Fill your water bottle"]),
    s("Hot soaks on the way", [
      "Waikite Valley is the paid soak to choose, off State Highway 5 about 9 km from Wai-O-Tapu. Its pools open 10.30 am to 8 pm with last entry at 7 pm, at $27.50 an adult, $14.20 a child and $73.50 for two adults and two children. It is closed on 25 and 26 December and for maintenance from 9 to 23 February 2027.",
      "The free one is Te Ranga, better known as Kerosene Creek, a naturally warm creek with toilets and a car park. Check the temperature before you get in. In Taupō, Spa Thermal Park gives access to the Otumuheke Stream hot pools, and its vehicle gates are locked from 8 pm to 7 am.",
      "In any geothermal water, keep your head above it. Health New Zealand says that will protect you from amoebic meningitis, which is caused by an amoeba that lives in hot pools. Our hot pools and hot springs guide has more soaks.",
    ], ["Waikite: $27.50 adult", "Kerosene Creek: check the temperature", "Head above water"]),
    s("The Orakei Korako detour", [
      "Orakei Korako is worth it if you want geysers, hot springs, mud pools and a cave away from the main road. Turn off 3 km south of Golden Springs onto Tutukau Road; the route from Rotorua through to Taupō comes to about 104 km and 1 h 30 of driving.",
      "Entry is $63 an adult and $25 a child, or $152 for a family, with the short ferry ride across the lake included. The ferry runs on demand from 8 am, the last trip over is at 4 pm and you do not need to book. The park welcomes dogs.",
    ], ["About 104 km all up", "Ferry included, last trip 4 pm", "Dogs welcome"]),
    s("Before you reach Taupō: rapids, falls and craters", [
      "Time your arrival for the Aratiatia Rapids if you can. Mercury opens the dam at 10 am, noon, 2 pm and 4 pm from October to March, without the 4 pm from April to September, and a dry gorge fills with white water. Watch from the lookouts and keep clear of the rapids at all times.",
      "Huka Falls is the easy one, a 10 minute, 167 m walk to the lookout, with dogs allowed under control. Craters of the Moon is a 45 minute boardwalk through steaming ground, open 9.30 am to 5 pm with last entry at 4 pm, at $16.78 an adult.",
    ], ["Aratiatia: 10, 12, 2 and 4", "Huka Falls: free", "Craters: last entry 4 pm"]),
    s("Where to camp along the road and at Taupō", [
      "Camp at Waikite Valley for the pools and the quiet, or in Taupō to be near the shops and lake. Waikite has basic facilities and limited phone reception, and its fee includes the pools until 8 pm and an early soak in the morning.",
      "Taupō fills from Christmas to the end of January, so book. If you start from Rotorua with a night there first, our camping in Rotorua guide compares the parks, and our camping in Taupō guide covers the lake end.",
    ], ["Waikite: pools included", "Book Taupō ahead", "DeBretts: powered sites"], {
      caption: "Prices for two adults a night. Taupō prices are what each booking page showed on 23 December 2026 for 16 February 2027, when Taupō TOP 10 asked for two nights. Waikite's are its listed starting prices and do not apply during the 9 to 23 February closure.",
      head: ["Camp", "Unpowered", "Powered"],
      rows: [
        ["Waikite Valley (pools included)", "From $65", "From $76"],
        ["Lake Taupō Holiday Resort", "$53 to $63", "$71 to $74"],
        ["Taupō TOP 10 Holiday Park", "$55 to $61", "$66 to $74"],
        ["Taupō DeBretts Spa Resort", "Ask the park", "$90"],
      ],
    }),
    s("Freedom camping near Taupō", [
      "Certified self-contained vehicles may stay overnight on most Taupō District Council land, but not on reserves or Ferry Road, where camping is not permitted. Vehicles without certification are limited to three council areas, and the one near town is Hipapatua Recreation Reserve, known as Reid's Farm. The others are at Mangakino and Whakamaru.",
      "Everyone moves on after three nights, and a breach can cost $400. Read the signs when you arrive, and see our freedom camping in Taupō guide for the detail.",
    ], ["Three nights at most", "Reid's Farm for other vehicles", "$400 fine"]),
    s("Planning Rotorua to Taupō in KiwiCamping", [
      "KiwiCamping maps the holiday parks, DOC campsites and dump stations between Rotorua and Taupō. Add the stops in order and the trip shows the distance between each pair and a forecast for each.",
      "It does not sell tickets or track closures, so book parks and campsites direct and check Waikite's dates. It is an iPhone app.",
    ], ["Stops in driving order", "Forecast at each stop", "Book direct"], undefined, true),
  ],
  faq,
  sources: [
    { label: "OSRM routing on OpenStreetMap data (computed 23 December 2026)", url: "https://project-osrm.org/" },
    { label: "Wai-O-Tapu: explore and tickets", url: "https://www.waiotapu.co.nz/explore/" },
    { label: "Waimangu: Full Waimangu Experience", url: "https://www.waimangu.co.nz/experiences/walk-and-cruise-combo/" },
    { label: "Waikite Valley: hot pools", url: "https://www.hotpools.co.nz/soak/hot-pools/" },
    { label: "Waikite Valley: campground", url: "https://www.hotpools.co.nz/camp/" },
    { label: "Orakei Korako: visit", url: "https://www.orakeikorako.co.nz/visit" },
    { label: "Craters of the Moon", url: "https://www.cratersofthemoon.co.nz/" },
    { label: "Mercury: Aratiatia hydro station", url: "https://www.mercury.co.nz/about-us/renewable-energy/hydro-generation/aratiatia-hydro-station" },
    { label: "DOC: Aratiatia Rapids Lookout Walk", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/central-north-island/places/taupo-area/things-to-do/aratiatia-rapids-lookout-walk" },
    { label: "DOC: Huka Falls Lookout Walk", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/central-north-island/places/taupo-area/things-to-do/huka-falls-lookout-walk/" },
    { label: "DOC: Maunga Kākaramea loop, with Te Ranga (Kerosene Creek)", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/bay-of-plenty/places/maunga-kakaramea-and-waiotapu-scenic-reserves/things-to-do/maunga-kakaramea-mountain-biking-loop/" },
    { label: "Taupō District Council: Spa Thermal Park", url: "https://www.taupodc.govt.nz/recreation/parks-and-reserves/spa-thermal-park" },
    { label: "Health New Zealand: water activities", url: "https://www.healthnz.govt.nz/health-topics/keeping-healthy/healthy-homes-environments/water-activities" },
    { label: "Taupō District Council: freedom camping", url: "https://www.taupodc.govt.nz/recreation/freedom-camping" },
    { label: "Lake Taupō Holiday Resort: bookings", url: "https://book.hampshireholidayparks.co.nz/?chain=36556&hotel=101215" },
    { label: "Taupō TOP 10 Holiday Park: bookings", url: "https://bookingsap.newbook.cloud/online/taupo_top_10_holiday_park" },
    { label: "Taupō DeBretts Spa Resort: book online", url: "https://www.taupodebretts.co.nz/book-online/" },
    { label: "InterCity: bus from Rotorua to Taupō", url: "https://www.intercity.co.nz/north-island-buses/bus-rotorua-to-taupo" },
  ],
});
