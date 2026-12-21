import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Written 22 December 2026. Camp prices come from each park's own pages, campsite fees and rules from DOC,
 * distances from OSRM routing on OpenStreetMap data. Facts file:
 * docs/growth/seasonal/camping-in-whangarei-facts.md.
 */
export const faq = [
  ["Where is the best place to camp near Whangārei?", "For beaches and diving, stay on the Tutukaka Coast, about half an hour from town by car. For a long sandy beach and the cheapest booked site, take DOC's Uretiti Beach campsite on Bream Bay. For shops and an easy first night, take a holiday park in town."],
  ["How much does a campsite cost in Whangārei?", "For two adults, DOC's Uretiti is $36 a night and Ōtamure Bay $40. Holiday park sites ran from about $38 in town at the cheapest to $72 powered at Whananaki. Summer and holiday weekends can cost more or ask for a minimum stay."],
  ["Is there free camping in Whangārei?", "Yes, at sites the Whangārei District Council lists, with different lists for certified self-contained vehicles, other vehicles and tents. Read the signs, since rules change between sites."],
  ["Can I take my dog camping near Whangārei?", "Not to the DOC campsites at Uretiti, Ōtamure Bay or Puriri Bay, which do not allow dogs. Whangārei Top 10 takes well-behaved dogs on powered and non-powered sites by prior arrangement."],
  ["Is Whangārei worth visiting with a tent or campervan?", "Yes, if you want beaches within an hour of a proper town. It has supermarkets and services, the Tutukaka Coast and Whangārei Heads are close, and the Poor Knights boats leave from Tutukaka."],
] as const;

export const article = a({
  slug: "camping-in-whangarei",
  publishAt: "2027-01-21",
  title: "Camping in Whangārei 2027: Holiday Parks, DOC Sites and Tutukaka Coast",
  description: "Camping in Whangārei and the Tutukaka Coast: what a site costs for two, DOC campsites from $18 an adult, holiday parks in town and at the beach, and which base to choose.",
  category: "Camping guides",
  region: "Northland",
  places: ["Whangārei", "Tutukaka", "Ngunguru", "Matapouri", "Whananaki", "Whangārei Heads", "Ruakākā", "Uretiti", "Waipū Cove"],
  imageAlt: "A rocky green headland and houses on the hill above blue sea on the Tutukaka Coast, seen from a boat",
  related: ["freedom-camping-whangarei-2026", "northland-cape-reinga-camping-route", "bay-of-islands-camping-week", "auckland-to-bay-of-islands-drive-guide", "camping-in-paihia-bay-of-islands", "kauri-dieback-camping-travel", "dogs-camping-new-zealand", "camping-without-self-contained-vehicle-new-zealand"],
  hubs: ["camping/northland"],
  intro:
    "Camp on the Tutukaka Coast if you came for beaches and diving, at Uretiti or Waipū Cove if you want a long sandy beach on the way up from Auckland, and in Whangārei itself if you need shops and a quick start. Every one of them is within about 50 minutes of the city by car. Whangārei is about 165 km and two and a half hours north of Auckland, and a campervan should allow longer. Here are the camps, what two adults pay and the rules that catch people out in summer.",
  sections: [
    s("Which part of Whangārei to camp in", [
      "Choose by what you want to do in the morning. The Tutukaka Coast, north east of the city, is for diving, snorkelling and small bays. Bream Bay, to the south, is one long beach with the biggest campsite. Whangārei Heads, 27 km south east of the city, is for hill walks. Town is for stocking up, and Whananaki, to the north, is for a longer stay by the sea.",
      "For a single night on the way to the Bay of Islands, stop at Uretiti or in town. For three nights or more, pick one coast and leave the car parked. Our Northland camping route guide shows where Whangārei fits on a longer trip to Cape Reinga.",
    ], ["Tutukaka for diving and bays", "Uretiti for a long beach", "Town for shops"], {
      caption: "From central Whangārei by car without stops, from OSRM routing on OpenStreetMap data computed on 22 December 2026, rounded. Allow longer in a campervan.",
      head: ["Area", "Distance", "Driving time"],
      rows: [
        ["Ngunguru", "About 27 km", "About 30 min"],
        ["Tutukaka", "About 30 km", "About 30 min"],
        ["Matapouri", "About 36 km", "About 35 min"],
        ["Ruakākā", "About 31 km", "About 30 min"],
        ["Uretiti", "About 33 km", "About 30 min"],
        ["Waipū Cove", "About 49 km", "About 50 min"],
      ],
    }),
    s("Whangārei holiday parks and what two adults pay", [
      "Whangārei Central Holiday Park had the lowest price for a site in town, from $19 an adult for a tent and $22 an adult powered, or about $38 and $44 for two. Whangārei Top 10 worked out at $54 a night for a non-powered site and $56 for a powered one over two nights in mid-February 2027, and it takes dogs on those sites if you ask first. Its powered pads are concrete, for vans and caravans without awnings.",
      "Out of town, expect about $50 to $72 a night for two on the beach side. Camp Waipū Cove charged $64 non-powered and $68 powered, with dune front sites from $78. Ruakākā Beach Holiday Park, on Bream Bay, showed from $50 and $56. Ask each park about its minimum stay before you plan one night over New Year.",
      "Prices were read on 22 December 2026 and some are for one night in late January 2027, so holiday weekends will differ. Further north, Bland Bay and Whangaruru Beachfront Camp take campers too, and you need to ask them for the price.",
    ], ["Central is the low-cost town base", "Top 10 takes dogs on sites by arrangement", "Ask about minimum stays"], {
      caption: "Nightly prices for two adults, from each park's own pages, read on 22 December 2026. Camp Waipū Cove, Ruakākā and Whananaki are for a night in late January 2027, and Whangārei Top 10 is per night over two nights in mid-February 2027.",
      head: ["Park", "Where", "Non-powered", "Powered"],
      rows: [
        ["Whangārei Central Holiday Park", "Town", "From $38", "From $44"],
        ["Whangārei Top 10 Holiday Park", "Town", "$54", "$56"],
        ["Tutukaka Holiday Park", "Tutukaka", "$50 in summer", "$10 extra in summer"],
        ["Whananaki Holiday Park", "Whananaki", "$60, 4 night minimum", "$72, 4 night minimum"],
        ["Ruakākā Beach Holiday Park", "Ruakākā", "From $50", "From $56"],
        ["Camp Waipū Cove", "Waipū Cove", "$64", "$68"],
      ],
    }),
    s("Tutukaka Coast camping", [
      "Tutukaka Holiday Park on Matapouri Road is the obvious base here. A summer tent site is $25 an adult and $10 a child, powered tent sites add $10 in summer, and from 20 December to 10 February there is a minimum charge of two adults per site. It has a kitchen, a shower block and a locked area for washing and drying wetsuits.",
      "The reason divers stay here is the Poor Knights Islands Marine Reserve, about 22 km off the coast, with Tutukaka Marina the main place boats leave from. Fishing and taking anything, shellfish included, are banned inside the reserve, and nobody may land on the islands.",
      "Ngunguru is a few minutes south and Matapouri a few minutes north. The council lists a few overnight spots at this end of the district for self-contained vehicles, and our Whangārei freedom camping guide has them.",
    ], ["Summer minimum of two adults", "Poor Knights boats leave from the marina", "No fishing in the reserve"]),
    s("Bream Bay: Uretiti, Ruakākā and Waipū Cove", [
      "Uretiti is the DOC campsite to book for a beach stay south of the city. It has 300 tent and non-powered sites under no fixed layout, so you find a space for your party when you arrive. Camp hosts are on site all year, hot showers cost $2 in coins, and there is a recycling centre 4 km up Tip Road.",
      "From 28 December to 1 January there is a three night minimum, and no spaces are held for people arriving without a booking. Bream Bay has strong currents and rips, so DOC recommends swimming at the patrolled part of the beach beside Ruakākā.",
      "Waipū Cove is the pick at the southern end if you want a holiday park with power and dune front sites. Ruakākā suits anyone who wants to swim at the patrolled beach.",
    ], ["Book Uretiti before you drive", "Three night minimum at New Year", "Swim between the flags"]),
    s("DOC campsites near Whangārei", [
      "Three DOC campsites cover the area, and all three need a booking. Uretiti is $18 an adult and $9 a child, and Ōtamure Bay at Whananaki and Puriri Bay at Whangaruru are $20 an adult and $10 a child. Children aged four and under are free. None allows dogs, and fires are banned at Ōtamure and Puriri.",
      "Ōtamure has 130 tent sites under pōhutukawa, almost 30 km north of Whangārei, and you book your own site. Turn off State Highway 1 at Whananaki North Road, past Hikurangi. Book early for 1 December to 28 February.",
      "Puriri Bay has 90 sites on the sheltered mouth of Whangaruru Harbour, good for swimming and boating. It is a longer drive: DOC gives Russell Road, 22 km north of Whangārei, then about 30 km to Whangaruru North Road.",
    ], ["Book online before arriving", "No dogs at any of the three", "No fires at Ōtamure or Puriri"], {
      caption: "DOC fees per night, read on DOC's campsite pages on 22 December 2026. A campsite booking made by staff on arrival can carry a $10 service charge.",
      head: ["Campsite", "Adult", "Child 5 to 17", "Sites"],
      rows: [
        ["Uretiti Beach", "$18", "$9", "300"],
        ["Ōtamure Bay (Whananaki)", "$20", "$10", "130"],
        ["Puriri Bay (Whangaruru)", "$20", "$10", "90"],
      ],
    }),
    s("Free camping, dogs and kauri", [
      "You can camp free in Whangārei only where the council allows it, and the list is different for certified self-contained vehicles, other vehicles and tents. Some spots also have summer rules, so read the sign at each one. Our Whangārei freedom camping guide sets out every site, and our guide to camping without a self-contained vehicle covers what to do if yours is not certified.",
      "Dogs are not allowed at the three DOC campsites or in the Bream Head reserve. If you travel with one, ask a holiday park before you book, and check the dog rules for the beach you plan to walk.",
      "Kauri disease is a real risk in Northland's bush. Scrub all soil off your shoes and gear before and after a walk, and stay on the marked track. Our kauri dieback guide explains how.",
    ], ["Council sites only for free camping", "Ask parks about dogs first", "Clean your boots"]),
    s("Things to do near Whangārei", [
      "Walk at Whangārei Heads, where the Bream Head Scenic Reserve runs along the Te Whara ridge, with Te Whara at 476 m and Matariki (Mt Lion) at 371 m. Stay on the marked tracks, which can be slippery after rain, and watch children near the drop-offs.",
      "In the city, the Whangārei Falls reserve at Tikipunga and the Town Basin are easy half-day stops. North of town, DOC's Waro Limestone Scenic Reserve has limestone formations beside old coal mine country.",
      "For beaches, take the coast road from Ngunguru to Matapouri for small bays, or Ruakākā and Uretiti for long sand. With children, choose a patrolled beach and keep them out of the rips.",
    ], ["Bream Head for hill walks", "Falls and Town Basin in town", "Patrolled beaches with kids"]),
    s("Planning camping in Whangārei in KiwiCamping", [
      "KiwiCamping shows holiday parks, DOC campsites and dump stations around Whangārei, the Tutukaka Coast and Bream Bay on one map. Save the camps you like, add them to a trip in order, and check the forecast at each stop before you choose between the coasts.",
      "The app does not take DOC bookings or know a park's current availability, so book with DOC or the park. It is an iPhone app.",
    ], ["Camps on one map", "Forecast at each stop", "Book with DOC or the park"], undefined, true),
  ],
  sources: [
    { label: "DOC: Uretiti Beach Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/northland/places/waipu-area/things-to-do/uretiti-beach-campsite/" },
    { label: "DOC: Ōtamure Bay (Whananaki) Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/northland/places/whananaki-area/things-to-do/otamure-bay-whananaki-campsite/" },
    { label: "DOC: Puriri Bay (Whangaruru North Head) Campsite", url: "https://www.doc.govt.nz/link/1b013e3ad31647058dae6b315afe8a68.aspx" },
    { label: "DOC: Poor Knights Islands Marine Reserve", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/northland/places/poor-knights-islands-marine-reserve/" },
    { label: "DOC: Bream Head Scenic Reserve", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/northland/places/whangarei-heads-area/bream-head-scenic-reserve/" },
    { label: "DOC: Whangārei Heads area", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/northland/places/whangarei-heads-area/" },
    { label: "DOC: Whangārei area", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/northland/places/whangarei-area/" },
    { label: "Whangārei Central Holiday Park", url: "https://whangareicentral.co.nz/accommodation" },
    { label: "Whangārei TOP 10 Holiday Park", url: "https://top10.co.nz/park/northland/whangarei-top-10-holiday-park/" },
    { label: "Tutukaka Holiday Park", url: "https://tutukaka-holidaypark.co.nz/campground-facilities-and-prices" },
    { label: "Ruakākā Beach Holiday Park", url: "https://motorcamp.nz/" },
    { label: "Camp Waipū Cove: online booking", url: "https://bookingsap.newbook.cloud/online/camp_waipu_cove" },
    { label: "Whananaki Holiday Park: online booking", url: "https://bookingsap.newbook.cloud/online/whananaki_holiday_park" },
    { label: "OSRM routing on OpenStreetMap data (computed 22 December 2026)", url: "https://project-osrm.org/" },
  ],
});

export default article;
