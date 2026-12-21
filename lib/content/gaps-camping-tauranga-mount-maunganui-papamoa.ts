import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Camping around Tauranga, Mount Maunganui and Papamoa, written on 22 December 2026. Every fee, rule,
 * date and closure is from the pages in `sources`, read that day; distances are OSRM routing on
 * OpenStreetMap data computed that day. docs/growth/seasonal/camping-tauranga-mount-maunganui-papamoa-facts.md
 * records what each page said.
 */
export const faq = [
  ["Is there a campsite at Mount Maunganui?", "Yes, but only one is open: Cosy Corner Holiday Park, 40 Oceanbeach Road, which opens for the summer holidays from December to March plus Labour Weekend and Easter. The council's Mount Maunganui Beachside Holiday Park at the foot of Mauao has been closed since the landslide of 22 January 2026, with no reopening date."],
  ["Is there free camping in Tauranga?", "Yes, in a certified self-contained vehicle. The council allows it at 25 reserves, two nights per location per calendar month, with fines of $400 to $1200 for breaking the rules. TECT Park, about 37 km from the city, has a KiwiCamp with no overnight fee and no booking."],
  ["Can you freedom camp at Mount Maunganui or Papamoa beach?", "Not on the beachfront streets. The council lists Marine Parade, The Mall and Papamoa Domain among the places you can't stay overnight. The one Mount site is Mount Greens car park, with 10 spaces, and it is for certified self-contained vehicles only."],
  ["Can you climb Mauao (Mount Maunganui) at the moment?", "No. The council says Mauao is closed, with no reopening, partial or full, before Friday 29 January 2027, and no date set. Mount Main Beach and most of the town are open."],
  ["How much is camping at McLaren Falls Park?", "From 20 December to 6 February it is $30 a night for each person aged 17 or over and $10 for ages 5 to 16, so $60 a night for two adults. Under 5s are free, the maximum stay is three nights, and you book and pay online first."],
] as const;

export const article = a({
  slug: "camping-tauranga-mount-maunganui-papamoa",
  publishAt: "2027-01-11",
  title: "Camping in Tauranga, Mount Maunganui and Papamoa 2027: Where to Stay",
  description: "Camping near Tauranga in 2027: the Mount Maunganui holiday park is closed and Mauao can't be climbed, so stay at Papamoa Beach, Cosy Corner or McLaren Falls ($30 an adult in peak season).",
  category: "Camping guides",
  region: "Bay of Plenty",
  places: ["Tauranga", "Mount Maunganui", "Papamoa", "McLaren Falls", "TECT Park", "Welcome Bay"],
  imageAlt: "A wide sandy beach at Mount Maunganui curving towards the bush-covered Moturiki Island on a clear day, with a few people in the distance and Norfolk pines along the foreshore",
  related: ["freedom-camping-tauranga-2026", "auckland-to-tauranga-drive-guide", "holiday-parks-new-zealand-guide", "self-contained-campervan-green-warrant", "new-years-eve-summer-event-camping-new-zealand", "camping-in-coromandel"],
  hubs: ["camping/bay-of-plenty"],
  intro:
    "For a camping trip to Tauranga in 2027, stay at the Papamoa Beach holiday park for the beachfront, at Cosy Corner if you want to be at Mount Maunganui, and at McLaren Falls Park for the cheapest night, $60 for two adults in peak season. Two things have changed since before 2026. The council's Mount Maunganui Beachside Holiday Park has been closed since the Mauao landslide on 22 January 2026, and Mauao itself can't be climbed, with no reopening before 29 January 2027. Below are the camps that are open, what they cost for two people, how far each is from the city, and where a self-contained campervan can stay for nothing.",
  sections: [
    s("Where to camp: the short answer", [
      "Choose by what you want to be near. Papamoa Beach suits a beach holiday with a pool, Cosy Corner suits Mount Maunganui's main beach and cafes in January, Tauranga Tourist Park is the cheap one on the city side, McLaren Falls suits tents and a quiet night in the bush, and TECT Park suits a self-contained campervan on a budget. The Mount Maunganui Beachside Holiday Park that used to be the obvious answer is not an option.",
      "The prices are each park's own booking quote for two adults for the nights of 20 to 22 January 2027, taken on 22 December 2026, so they move with the date and what is left. Drive times are by car from central Tauranga, from OSRM routing on OpenStreetMap data, rounded. Allow longer in a campervan, and longer again in the school holidays.",
    ], ["Papamoa Beach for the beach", "Tourist Park for the city side", "McLaren Falls for tents and quiet"], {
      caption: "Camps around Tauranga, with a 'from' price for two adults per night from each camp's own rates or booking page. Drive times from central Tauranga, rounded.",
      head: ["Camp", "Drive from the city", "From, two adults a night", "What to know"],
      rows: [
        ["Tauranga Tourist Park, 9 Mayfair Street", "About 4 km, 7 min", "$66 powered; cabins from $100", "Tents on grass sites only; dogs by arrangement"],
        ["Cosy Corner Holiday Park, 40 Oceanbeach Road, Mount Maunganui", "About 8 km, 12 min", "$90 powered; kitchen cabin $200", "Summer holidays, Labour Weekend and Easter only; 18 powered sites, one tent or caravan each; no pets"],
        ["Papamoa Beach (Tasman Holiday Parks), 535 Papamoa Beach Road", "About 16 km, 18 min", "$119 tent site, $169 powered, $259 cabin", "Beachfront, pool; no pets from 19 December to 9 February"],
        ["Pacific Park Christian Holiday Camp, 1110 Papamoa Beach Road", "About 19 km, 21 min", "$85 powered, three nights minimum", "Powered campsites; no pets; families first in peak season"],
        ["McLaren Falls Park", "About 10 min, per the council", "$60 from 20 December to 6 February", "Council campsites, book online, three nights at most, no dogs"],
        ["TECT Park KiwiCamp, 18 Whataroa Road", "About 37 km, 33 min", "No overnight fee", "No booking, dogs on a lead, closed in red or orange weather warnings"],
        ["Mount Maunganui Beachside Holiday Park", "About 8 km, 12 min", "Closed", "Closed until further notice"],
      ],
    }),
    s("Mount Maunganui: what is open and what is closed", [
      "Cosy Corner Holiday Park is the open camp at the Mount. Its website says it is open for the summer holidays from December to March, along with Labour Weekend and Easter, and it sits across the road from the beach. It has 18 powered sites in hedge-lined rows for tents, caravans and motorhomes, one vehicle and one tent or caravan to a site, and a free hot tub. A powered site was quoted at $90 a night for the January nights, and a kitchen cabin at $200 a night for up to four people. It doesn't allow pets.",
      "Expect minimum stays when it is busy: the park says 4 nights at Easter and 3 nights on holiday weekends, at peak rates. It has a grey water outlet for motorhomes, and says a free sewage dump station is five minutes away by car.",
      "The Mount Maunganui Beachside Holiday Park is a different story. Tauranga City Council owns it, and its site says it has been closed until further notice since the landslide of 22 January 2026, with no forward bookings and no waitlist. The council says the site is within a high-risk zone and is unsafe, and that no decision has been made on its future. If a search result or an old listing shows it open, trust the council.",
    ], ["Cosy Corner: summer only", "Minimum stays at Easter and holiday weekends", "Beachside Holiday Park: closed"]),
    s("Mauao and the town in 2027", [
      "Mauao, the mountain itself, is closed. The council and the Mauao Trust say no reopening, partial or full, will happen before Friday 29 January 2027, and no date has been set. It counts 42 identified landslides on the maunga, and says the summit tracks should be easier to restore than the base track, which has 29 landslides and will take longer.",
      "The rest of Mount Maunganui is largely open. The council says it is working to support the continued use of Mount Main Beach, and the Pilot Bay boat ramp is open but can close at short notice. The council's page lists Mount Hot Pools inside the exclusion zone with no decision made on its future, so don't plan a soak there. The Mount Maunganui Beachside Holiday Park is in the same zone.",
    ], ["Mauao closed, no reopening before 29 January 2027", "Main Beach open", "Hot pools: no decision made"]),
    s("Papamoa: the beachfront park", [
      "The Tasman Holiday Parks site at 535 Papamoa Beach Road is the beachfront choice, about 16 km and 18 minutes from the city and the same from Mount Maunganui. Its page lists a resort pool, hot tubs, a camp kitchen, laundry, BBQs, free Wi-Fi and a playground. For two adults in the January nights it quoted $119 a night for an unpowered tent site, $169 for a powered site and $259 for a 2 berth cabin. Check-in for sites is from 12pm and check-out is by 10am.",
      "Pets are allowed on sites, but not from 19 December to 9 February, nor on Easter or Labour Weekend, and never in cabins. A few kilometres further along the same road, Pacific Park Christian Holiday Camp at 1110 Papamoa Beach Road has powered campsites at $85 a night with a three-night minimum in January, takes no pets, and gives priority to families in peak season.",
      "Freedom camping is not an option on the Papamoa beachfront, because the council lists Papamoa Domain among the places you can't stay overnight, so a campervan here needs a park.",
    ], ["535 Papamoa Beach Road", "Tent site from $119 a night", "No pets from 19 December to 9 February"]),
    s("Cheaper nights: McLaren Falls and TECT Park", [
      "McLaren Falls Park is 190 hectares of parkland beside Lake McLaren, ten minutes by car from Tauranga, and it is the cheapest paid camping near the city. The council's fees from 1 July 2026 for each person per night are $30 from 20 December to 6 February, $20 from Labour Weekend to 19 December and from 7 February to Easter, and $15 after Easter until Labour Weekend. Ages 5 to 16 pay $10 in peak and $5 otherwise, and under 5s are free, so two adults pay $60 a night in January.",
      "You book and pay online first, and the booking does not hold a particular site: sites are first come, first served. You can stay three nights in a row, then you need seven days away. The gate shuts at 7.30pm in summer and 5.30pm in winter, even if you have a booking. Dogs aren't allowed at all, not even in a vehicle, and there are no open fires. Showers are free for campers at Pin Oak Flat. Orange or red weather warnings can close all or part of the park, and the council's page shows which of the campsites are open, so look before you book.",
      "TECT Park KiwiCamp is the budget alternative for a campervan, 37 km from the city in a 1650 hectare forest between Tauranga and Rotorua. The camp page lists no overnight fee and no booking, with first come, first served sites for up to six people. Showers cost $2 for 5 minutes and power $1 for 2 hours through the Penny key system. The page doesn't say whether tents are allowed or whether a vehicle must be self-contained, so ring the council on 0800 926 732 if you are in a tent.",
    ], ["McLaren Falls: $30 an adult in peak", "Book online, 3 nights at most", "TECT Park: no overnight fee"]),
    s("Freedom camping in Tauranga", [
      "You can freedom camp in Tauranga only in a certified self-contained vehicle. The council lets you stay two nights per location per calendar month, at 25 reserves each with a limit on spaces and days, and it can fine you $400 to $1200. Our guide to freedom camping in Tauranga has the full list.",
      "At the Mount the choice is Mount Greens car park, with ten spaces. The council says you can't stay overnight on Marine Parade or The Mall, and it also lists Omanu Surf Club car park and Papamoa Domain. Five reserves are open only from 7pm Sunday to 10am Friday, so check the days before you drive out.",
      "The Maleme Street campervan waste station is closed from 4 January to mid-February 2027 for a wastewater upgrade, according to the council, so plan to use another dump station in that stretch.",
    ], ["Certified self-contained vehicles only", "Mount Greens: 10 spaces", "Maleme Street dump closed from 4 January"]),
    s("Which camp suits who", [
      "For two people with a tent, McLaren Falls at $60 a night in peak season is the cheapest and the quietest, but you need to arrive before the gate shuts. On the city side Tauranga Tourist Park is the low-cost option, at $66 a night for two on a powered site and with grass tent sites that sell out. For a family wanting a pool and the beach on the doorstep, Papamoa Beach. For a couple wanting to walk to Mount Maunganui's cafes, Cosy Corner, if its dates fit.",
      "In a self-contained campervan, TECT Park and the council reserves cost nothing, but they're a drive from the beach. Dogs rule out McLaren Falls, Cosy Corner and Pacific Park, and Papamoa Beach takes none in January, so a dog means Tauranga Tourist Park by arrangement, TECT Park on a lead, or the freedom camping reserves.",
      "Welcome Bay Hot Pools and Campground at 429a Welcome Bay Road, about 10 km and 15 minutes from the city, has powered and unpowered sites for tents and campervans, no pets, and its hot pools open daily from 12pm to 9pm. It publishes no camping rates, so ask the park for a price. Our holiday parks guide covers what the parks usually offer, and our Auckland to Tauranga guide covers the drive in.",
    ], ["Tent: McLaren Falls", "Family beach holiday: Papamoa Beach", "Campervan on a budget: TECT Park"]),
    s("Planning Tauranga in KiwiCamping", [
      "KiwiCamping maps the holiday parks, DOC campsites and dump stations around Tauranga, Papamoa and the Bay of Plenty. Add your nights in order and the trip shows the distance between each camp and a forecast for each, which helps when a weather warning could close McLaren Falls or TECT Park.",
      "The app doesn't know about closures or take bookings, so check the council's pages for the Mount and McLaren Falls first. It is an iPhone app.",
    ], ["Camps and dump stations on one map", "Forecast at each stop", "Check closures with the council"], undefined, true),
  ],
  faq,
  sources: [
    { label: "OSRM routing on OpenStreetMap data (computed 22 December 2026)", url: "https://project-osrm.org/" },
    { label: "Tauranga City Council: freedom camping", url: "https://www.tauranga.govt.nz/parks-and-recreation/travel-and-tourism/freedom-camping" },
    { label: "Tauranga City Council: Mauao landslide frequently asked questions", url: "https://www.tauranga.govt.nz/council/mauao-landslide/mauao-landslide-frequently-asked-questions" },
    { label: "Mount Maunganui Beachside Holiday Park", url: "https://mountbeachside.co.nz/" },
    { label: "Tauranga City Council: McLaren Falls Park", url: "https://www.tauranga.govt.nz/parks-and-recreation/parks/mclaren-falls-park" },
    { label: "Tauranga City Council: McLaren Falls camping, accommodation and bookings", url: "https://www.tauranga.govt.nz/parks-and-recreation/parks/mclaren-falls-park/mclaren-falls-camping-accommodation-and-bookings" },
    { label: "Cosy Corner Holiday Park", url: "https://cosycorner.co.nz/" },
    { label: "Cosy Corner Holiday Park: campsites", url: "https://cosycorner.co.nz/accommodation/campsites-2/" },
    { label: "Tasman Holiday Parks: Papamoa Beach", url: "https://tasmanholidayparks.com/north-island/bay-of-plenty/papamoa-beach/" },
    { label: "KiwiCamp: TECT Park", url: "https://kiwicamp.nz/explore/tect-park-kiwicamp" },
    { label: "Tauranga Tourist Park", url: "https://www.taurangatouristpark.co.nz/" },
    { label: "Pacific Park Christian Holiday Camp", url: "https://pacificpark.co.nz/" },
    { label: "Welcome Bay Hot Pools and Campground", url: "https://www.welcomebayhotpools.co.nz/" },
  ],
});

export default article;
