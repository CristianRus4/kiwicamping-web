import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * The Rotorua to Wellington drive by way of Taupō, written on 23 December 2026. Every fee, time and
 * rule is from the pages in `sources`, read that day; distances and times are OSRM routing on
 * OpenStreetMap data computed that day. docs/growth/seasonal/rotorua-to-wellington-drive-guide-facts.md
 * records what each page said.
 */
export const faq = [
  ["How long does it take to drive from Rotorua to Wellington?", "About 6 h 20 by car without stops, for about 455 km by way of Taupō and the Desert Road. With fuel, lunch and a museum it is a long day, and a campervan is better split over two."],
  ["How long is the drive from Taupō to Wellington?", "About 370 km and 5 hours by car without stops, on State Highway 1 through Tūrangi, Waiouru, Taihape, Levin and Kāpiti. Allow longer in a campervan."],
  ["Where should you stop overnight between Rotorua and Wellington?", "Mangaweka is close to the middle, about 3 h 25 from Rotorua and 2 h 50 from Wellington, with two riverside campgrounds. Tūrangi suits a late start and Kāpiti an early ferry."],
  ["Is there a bus from Rotorua to Wellington?", "Yes. InterCity runs daily services, including an overnight one, and a direct bus takes about seven hours from 1167 Fenton Street in Rotorua to Wellington Railway Station."],
  ["Is there a train from Rotorua to Wellington?", "No train leaves from Rotorua or Taupō. The Northern Explorer from Auckland can be joined at Waimarino National Park or Ohakune, on Mondays, Thursdays and Saturdays."],
] as const;

export const article = a({
  slug: "rotorua-to-wellington-drive-guide",
  publishAt: "2027-01-29",
  title: "Rotorua to Wellington Drive 2027: 455 km via Taupō, Stops and Camping",
  description: "Rotorua to Wellington is about 455 km and 6 h 20 by car through Taupō and the Desert Road. Stops, the halfway night, camp prices, the bus, and Taupō to Wellington.",
  category: "Road trips",
  region: "North Island",
  places: ["Rotorua", "Taupō", "Tūrangi", "Waiouru", "Taihape", "Mangaweka", "Levin", "Paraparaumu", "Paekākāriki", "Wellington"],
  imageAlt: "The blue Rangitīkei River bending below steep green and tawny hill country, with a long mountain range on the horizon",
  related: ["rotorua-to-taupo-drive-guide", "auckland-to-wellington-drive-guide", "camping-in-wellington", "cook-strait-ferry-campervan-guide", "camping-in-taupo", "wellington-to-napier-drive-guide", "manawatu-road-trip-camping", "camping-in-rotorua", "winter-driving-new-zealand-campervan"],
  hubs: ["camping/central-north-island", "camping/wellington-kapiti"],
  intro:
    "Rotorua to Wellington is about 455 km and 6 h 20 by car without stops, down State Highway 5 to Taupō and then State Highway 1 over the Desert Road. It can be done in a day if you leave early, but in a campervan or with children, plan a night on the way. Mangaweka, in the Rangitīkei hill country, falls close to the middle.",
  sections: [
    s("Distance, drive time and the route", [
      "Go by Taupō: State Highway 5 from Rotorua, then State Highway 1 all the way to Wellington. From Taupō alone it is about 370 km and 5 hours by car. The times in the table assume a clear road and no stops, so add time for a campervan, holiday traffic and roadworks.",
      "Going by Napier instead is a different trip, about 540 km and 7 h 30 by car from Rotorua, and worth it only with a night in Hawke's Bay. Our Wellington to Napier drive guide covers that side.",
    ], ["SH5 to Taupō, then SH1", "About 455 km", "Taupō to Wellington: 370 km"], {
      caption: "By car, from OSRM routing on OpenStreetMap data computed on 23 December 2026, rounded. The legs add up to a little more than the total because each is rounded.",
      head: ["Leg", "Distance", "Driving time"],
      rows: [
        ["Rotorua to Taupō", "About 83 km", "About 1 h 10"],
        ["Taupō to Tūrangi", "About 50 km", "About 50 min"],
        ["Tūrangi to Waiouru (Desert Road)", "About 63 km", "About 50 min"],
        ["Waiouru to Taihape", "About 30 km", "About 25 min"],
        ["Taihape to Bulls", "About 81 km", "About 1 h 5"],
        ["Bulls to Levin", "About 56 km", "About 45 min"],
        ["Levin to Wellington", "About 94 km", "About 1 h 15"],
        ["Rotorua to Wellington", "About 455 km", "About 6 h 20"],
      ],
    }),
    s("One day or two", [
      "Drive it in one day if you are in a car, have two drivers and can leave by 8 am. Expect to arrive late in the afternoon with a lunch stop and one short visit. In a campervan the same day can run to eight hours or more, which is too long for a first drive on the left.",
      "With two days, spend the first morning between Rotorua and Taupō, sleep at Mangaweka, about 3 h 25 of driving from Rotorua, and roll into Wellington around lunchtime. If you have a ferry to catch, sleep in Kāpiti or the Hutt Valley the night before instead of driving down that morning.",
    ], ["One day: leave by 8 am", "Two days: sleep at Mangaweka", "Ferry: sleep close the night before"]),
    s("Rotorua to Tūrangi: what to stop for", [
      "Keep the first leg short unless you have a second day, because the geothermal parks between Rotorua and Taupō can take a whole one. Our Rotorua to Taupō drive guide has Wai-O-Tapu, Waikite Valley, Huka Falls and the rest, with prices.",
      "Past Taupō the highway follows the lake, a good place to sit with a coffee. Just south of Tūrangi, the Tongariro National Trout Centre at 257 State Highway 1 has a trout hatchery, an underwater viewing chamber and a freshwater aquarium beside the Tongariro River. It opens 10 am to 3 pm daily, closed Mondays in winter, at $22 an adult and $12 a child. Fill the tank in Tūrangi before you head on to the plateau.",
    ], ["Do not try to see everything", "Trout Centre: $22 adult", "Fill up in Tūrangi"]),
    s("The Desert Road and Waiouru", [
      "The Desert Road is the 63 km from Tūrangi to Waiouru, open tussock country with Ruapehu to the west on a clear day. There are no official lookouts, but there are pull-over bays and picnic spots, so use those rather than the shoulder.",
      "It is high and exposed, and snow and ice can close it in winter. It also closes for roadworks: summer maintenance shut it for about two months from January 2025. Check NZTA's Journey Planner on the morning you drive. If it is closed, follow the signed detour. Going round the western side of the mountains by Ohakune adds about 60 km and 45 minutes by car. Our winter driving guide covers chains and ice.",
      "At Waiouru, the National Army Museum Te Mata Toa is the best single stop on the drive for a wet day. It opens 9 am to 4.30 pm every day but Christmas Day, its café from 8 am to 4 pm, and self-guided entry is $15 an adult, $5 a child and $35 a family.",
    ], ["No official lookouts", "Check the Journey Planner", "Army Museum: $15 adult"]),
    s("Taihape to Wellington", [
      "South of Waiouru the road drops into the Rangitīkei, past Taihape, a good lunch town, and Mangaweka, then on to Bulls. From Bulls, State Highway 1 runs through Sanson and the Horowhenua to Levin. Palmerston North is off to the east, and our Manawatū road trip guide makes a case for going that way when you have time.",
      "Expect slow going between Levin and Ōtaki. NZTA is building a new expressway along 24 km there, due for completion in late 2029, with traffic management and speed restrictions on the existing road. Friday afternoons and holiday weekends heading into or out of Wellington are the times to avoid.",
      "In Kāpiti, the Southward Car Museum at Paraparaumu has more than 400 vehicles and exhibits. It opens 9 am to 4.30 pm, except Good Friday and Christmas Day, at $23 an adult, $6 a child aged 5 to 15 and $52 a family of two adults and up to three children. From Paekākāriki it is about 50 km and 40 minutes into the city.",
    ], ["Lunch at Taihape", "Roadworks Ōtaki to Levin", "Southward Car Museum: $23"]),
    s("Where to camp between Taupō and Wellington", [
      "For the halfway night, go to Mangaweka, 1 km or so off State Highway 1 on the Rangitīkei River. Awastone is the fuller option, with powered sites, showers, a kitchen and a summer café, and takes no pets. The same operator's Mangaweka Campground is cheap and first in, first served, welcomes pets and charges for showers.",
      "DOC's Kaimanawa Road campsite is the free one, 15 km south of Tūrangi off State Highway 1 and then 3.5 km and two turns along gravel. It has 10 tent sites and no water, so carry your own. Freedom camping in the Taupō district has its own rules, set out in our freedom camping in Taupō guide. At the Wellington end, our camping in Wellington guide compares the Hutt Valley, Porirua and Kāpiti parks.",
    ], ["Halfway: Mangaweka", "Free: Kaimanawa Road, no water", "Book ahead for late January"], {
      caption: "Price for two adults for one night, checked on 23 December 2026. Tongariro Junction's is for Tuesday 16 February 2027 and Paekākāriki's for Tuesday 2 February 2027; the Mangaweka prices are published rates. Other dates differ.",
      head: ["Camp", "Where", "Unpowered", "Powered"],
      rows: [
        ["Motutere Bay TOP 10", "Lake Taupō, on SH1", "Ask the park", "Ask the park"],
        ["Kaimanawa Road (DOC)", "South of Tūrangi", "Free", "No power"],
        ["Tongariro Junction", "Tūrangi", "$46", "$60"],
        ["Awastone", "Mangaweka", "$55", "$68"],
        ["Mangaweka Campground", "Mangaweka", "$30", "$35"],
        ["Levin TOP 10", "Levin", "Ask the park", "Ask the park"],
        ["Paekākāriki Holiday Park", "Kāpiti Coast", "$50", "$50"],
      ],
    }),
    s("Bus, train or plane instead", [
      "The bus is the simplest way without a car. InterCity runs daily from Rotorua to Wellington, including overnight, and a direct trip takes about seven hours, leaving from 1167 Fenton Street outside the i-SITE and arriving at Platform 10 of Wellington Railway Station. From Taupō its buses leave from the visitor centre at 30 Tongariro Street.",
      "The train does not reach Rotorua or Taupō. The Northern Explorer from Auckland to Wellington stops at Waimarino National Park at 1.10 pm and Ohakune at 1.40 pm on Mondays, Thursdays and Saturdays, reaching Wellington in the early evening. It does not run from 25 December 2026 to 11 January 2027. Air New Zealand flies between Rotorua and Wellington, the quickest choice if the drive is not part of the holiday.",
    ], ["Bus: about 7 hours", "Train: join at Ohakune", "Flights from Rotorua"]),
    s("Planning Rotorua to Wellington in KiwiCamping", [
      "KiwiCamping maps the holiday parks, DOC campsites and dump stations down State Highway 1. Put Rotorua, Taupō, Mangaweka and Wellington into a trip as ordered stops and you see the distance between each and a forecast for each, which is useful when the plateau looks doubtful.",
      "It does not track road closures or take bookings, so check NZTA and book with the park. It is an iPhone app.",
    ], ["Stops in driving order", "Forecast at each stop", "Check NZTA for closures"], undefined, true),
  ],
  faq,
  sources: [
    { label: "OSRM routing on OpenStreetMap data (computed 23 December 2026)", url: "https://project-osrm.org/" },
    { label: "Love Taupō: Tongariro National Trout Centre", url: "https://www.lovetaupo.com/en/operators/tongariro-national-trout-centre/" },
    { label: "DOC: Tongariro National Trout Centre", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/central-north-island/places/taupo-trout-fishery/other-pages/tongariro-national-trout-centre/" },
    { label: "Love Taupō: the Desert Road", url: "https://www.lovetaupo.com/en/discover/our-stories/the-desert-road-the-road-between-worlds/" },
    { label: "NZTA: Desert Road closure, January 2025", url: "https://nzta.govt.nz/media-releases/desert-road-closed-for-2-months-from-monday-13-january" },
    { label: "National Army Museum Te Mata Toa", url: "https://www.armymuseum.co.nz/" },
    { label: "NZTA: Ōtaki to north of Levin", url: "https://www.nzta.govt.nz/projects/wellington-northern-corridor/otaki-to-north-of-levin-te-pae-o-tararua" },
    { label: "Southward Car Museum", url: "https://www.southwardcarmuseum.co.nz/" },
    { label: "DOC: Kaimanawa Road Campsite", url: "https://www.doc.govt.nz/link/edc7219060794c8d9794cb890e13d10f.aspx" },
    { label: "Tongariro Junction: online booking", url: "https://www.freeonlinebooking.com/Reservations/Search.aspx?PropertyGUID=FD7174FF-7887-4D41-8EF8-D701B9E5879F" },
    { label: "Awastone and Mangaweka campgrounds", url: "https://www.mangaweka.co.nz/campgrounds" },
    { label: "Tourism New Zealand: Mangaweka Campground", url: "https://www.newzealand.com/nz/plan/business/mangaweka-motor-camp-and-campground/" },
    { label: "Paekākāriki Holiday Park: online booking", url: "https://bookingsap.newbook.cloud/paekakarikihp/index.php" },
    { label: "InterCity: bus from Rotorua to Wellington", url: "https://www.intercity.co.nz/north-island-buses/bus-rotorua-to-wellington" },
    { label: "InterCity: bus from Taupō to Wellington", url: "https://www.intercity.co.nz/north-island-buses/bus-taupo-to-wellington" },
    { label: "Great Journeys: Northern Explorer timetable", url: "https://www.greatjourneysnz.com/scenic-trains/northern-explorer-train/timetable/" },
    { label: "Tourism New Zealand: Rotorua Airport", url: "https://www.newzealand.com/int/feature/rotorua-airport-new-zealand/" },
  ],
});

export default article;
