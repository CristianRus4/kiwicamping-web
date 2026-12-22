import { makeArticle as a, type Article, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Camping in Rotorua, written on 22 December 2026. Fees, rules and dates are from each operator's own page
 * (DOC, Rotorua Lakes Council, the holiday parks and Waikite Valley); drive times are OSRM routing on
 * OpenStreetMap data computed that day. docs/growth/seasonal/camping-in-rotorua-facts.md records what each page said.
 */
export const article: Article = a({
  slug: "camping-in-rotorua",
  publishAt: "2027-01-13",
  title: "Camping in Rotorua 2027: Holiday Parks, Lake Camps and DOC Campsites Compared",
  description: "Camping in Rotorua costs from $49 a night for two at Tasman Holiday Parks, $56 at Blue Lake TOP 10 and $60 at Rotorua Thermal, or from $20 at council lake reserves. Parks, DOC campsites, dogs and cabins compared.",
  category: "Camping guides",
  region: "Bay of Plenty",
  places: ["Rotorua", "Blue Lake (Tikitapu)", "Holdens Bay", "Ngongotahā", "Lake Ōkāreka", "Lake Tarawera", "Lake Rerewhakaaitu", "Waikite Valley"],
  imageAlt: "Blue Lake (Tikitapu) near Rotorua, calm dark water below forested hills, framed by tree ferns and bush in the foreground under a cloudy sky",
  related: ["freedom-camping-rotorua-2026", "rotorua-3-days-campervan", "hot-pools-hot-springs-camping-new-zealand", "thermal-explorer-highway-camping-guide", "camping-in-taupo", "camping-tauranga-mount-maunganui-papamoa", "auckland-to-waitomo-hobbiton-drive-guide"],
  hubs: ["camping/bay-of-plenty"],
  intro:
    "A night in Rotorua for two adults costs from $49 on an unpowered site at Tasman Holiday Parks, $56 at Blue Lake TOP 10, $60 at Rotorua Thermal and $64.50 at Rotorua TOP 10, with powered sites from $56 at Rotorua Family Holiday Park in Ngongotahā. Council lake reserves are cheaper, from $20 for two, and DOC runs five campsites on the lakes at $30 to $36 for two, none of which take dogs. Prices are for a mid-February 2027 night from each park's own booking tool, so expect more in summer and at weekends. Choose Rotorua Thermal for the town and free hot pools, Blue Lake for a swim from the park, and a lake campsite when you want quiet.",
  sections: [
    s("Which Rotorua camp to choose", [
      "Rotorua is a base to drive out from, so pick the camp by what you want at the end of the day. The town parks put you five to ten minutes from the geothermal parks and the Redwoods bike trails. Blue Lake, Holdens Bay, Ngongotahā and Ōkere Falls are lakeside, 12 to 24 minutes out. The DOC and council lake camps are cheaper and quieter, with fewer facilities.",
      "For a first night with a hot soak included, Rotorua Thermal is the easy answer. For a family on a budget, Tasman Holiday Parks or Rotorua Family Holiday Park. For tents, Tasman and the lake camps. For a hot pool you sleep beside, Waikite Valley.",
    ], ["Town: Rotorua Thermal", "Lake swim: Blue Lake", "Quiet: DOC lake camps"]),
    s("Holiday parks and what they cost for two", [
      "Rotorua Thermal Holiday Park at 463 Old Taupō Road includes three free hot pools, a dump station and a kids' bike track, and is the closest park to the Whakarewarewa Forest trails. Blue Lake TOP 10 sits by Blue Lake (Tikitapu) with a lake walk, kayaks, a playground and a pump track, and hires out a hot tub and a lakeside sauna. Rotorua TOP 10 at 67 Whittaker Road has thermal mineral pools and a steam oven for cooking.",
      "Tasman Holiday Parks Rotorua is the cheapest for a tent. Holdens Bay Holiday Park has 52 sites, a dump station and free water taps, with an outdoor pool and indoor hot pools, 5 to 10 minutes' walk from the lake. Rotorua Family Holiday Park at 22 Beaumont Road, Ngongotahā, is the cheapest for a powered site and has cabins at $75 a night. Several of these have a minimum stay on some dates, and Blue Lake's page warns that between 28 December 2026 and 5 January 2027 more may be available than shows online, so ring.",
    ], ["Thermal: free pools included", "Tasman: cheapest tent site", "Ngongotahā: cheapest powered"], {
      caption: "Nightly price for two adults for 16 February 2027 from each park's own booking tool, in NZD. Summer, weekends and school holidays cost more; the TOP 10 and Holdens Bay prices are per night from a 2 night stay.",
      head: ["Park", "Tent or unpowered", "Powered", "Cheapest cabin or room"],
      rows: [
        ["Tasman Holiday Parks Rotorua", "$49", "$69", "$244"],
        ["Blue Lake TOP 10", "$56", "$61", "$132 room, $175 cabin"],
        ["Rotorua Thermal Holiday Park", "$60", "$65", "Ask the park"],
        ["Rotorua TOP 10 (Whittaker Road)", "$64.50", "$78", "$157.50"],
        ["Holdens Bay Holiday Park", "Sold out that night", "$60", "$94"],
        ["Rotorua Family Holiday Park, Ngongotahā", "Contact the park", "$56", "$75"],
        ["Waikite Valley (pools included)", "From $65", "From $76", "None"],
      ],
    }),
    s("Council lake reserves", [
      "Rotorua Lakes Council runs six camping sites and every one is limited to 2 consecutive nights per calendar month. Three are free and for certified self-contained vehicles only, and our freedom camping in Rotorua guide covers them in full. The other three charge a fee: Boyes Beach at Lake Ōkāreka is $20 an adult and $10 a child, with paid showers at $2, and Lake Ōkaro and Guy Roe Reserve at Lake Rerewhakaaitu are $10 an adult and $5 a child. Children under 5 are free at all three.",
      "Boyes Beach takes vehicles only, with no tents. Ōkaro and Guy Roe take tents and vehicles and have composting toilets, and the tap water there needs boiling for three minutes. None can be booked, so arrive early in summer. From 7 June 2026 the council requires vehicles at its freedom camping sites to be certified self-contained, but for the three paid reserves its page still lists non-self-contained campervans, so ring the council on 07 348 4199 if yours is not certified.",
    ], ["Boyes Beach $20 adult", "Ōkaro and Guy Roe $10 adult", "No booking, 2 nights a month"]),
    s("DOC campsites on the Rotorua lakes", [
      "DOC runs five campsites here and none take dogs. Lake Ōkāreka Campsite is the only one you do not book: 12 tent and non-powered sites, first come, first served, $18 an adult and $9 a child. The lake water must be boiled.",
      "Ashpit Road (51 sites) and Brett Road (25 sites) are on the shore of Lake Rerewhakaaitu, about 38 km and 45 minutes from Rotorua, at $15 an adult and $7.50 a child, and you book online before you arrive. The road up to Mount Tarawera from the campsites is private.",
      "The two Lake Tarawera campsites are walk-in or boat-in. Hot Water Beach (Te Rātā Bay) has 30 sites at $18 an adult, reached on the Tarawera Trail, with natural hot springs on the beach. DOC says it is extremely popular in summer, nine of its sites are closed for rockfall, and the lake water near the beach must not be drunk because of arsenic. Lake Tarawera Outlet (Te Tapahoro) has 50 sites at $15 an adult, and the road from Kawerau is private, so you come on foot or by boat. Both are booked online, and take your own water.",
      "DOC lists no campsite at Lake Okataina. Our guide to DOC campsites explains the booking.",
    ], ["Ōkāreka: no booking", "Rerewhakaaitu: 38 km, book online", "Tarawera: walk or boat in"], {
      caption: "Lake camps near Rotorua from DOC's and the council's own pages, for two adults for one night, in NZD.",
      head: ["Camp", "Two adults", "Booking", "Notes"],
      rows: [
        ["Lake Ōkaro Reserve (council)", "$20", "None", "Tents allowed"],
        ["Guy Roe Reserve, Rerewhakaaitu (council)", "$20", "None", "Tents allowed"],
        ["Rerewhakaaitu Ashpit and Brett Road (DOC)", "$30", "Online", "76 sites between them"],
        ["Tarawera Outlet (DOC)", "$30", "Online", "Walk or boat in"],
        ["Lake Ōkāreka (DOC)", "$36", "None", "12 sites, no dogs"],
        ["Hot Water Beach, Tarawera (DOC)", "$36", "Online", "Walk in, hot sand"],
        ["Boyes Beach, Lake Ōkāreka (council)", "$40", "None", "No tents"],
      ],
    }),
    s("Camp where you soak: Waikite Valley", [
      "Waikite Valley Hot Pools campground is 35 km and about 33 minutes from Rotorua and the best choice if the pool matters more than the town. Sites are from $65 unpowered or $76 powered for two, camping fees include the pools until 8 pm, and campers get early entry before the pools open to the public. The hot pools close for maintenance from 9 to 23 February 2027, so check with the campground before you plan a night then.",
      "There is no dump station, so empty in Rotorua or Taupō first. Pets are allowed outside peak season and public holidays on a leash, but never in the pool complex. Our hot pools and hot springs guide has the free and paid soaks and the amoeba safety rule.",
    ], ["Pools included in the fee", "No dump station", "Pets on a leash off-peak"]),
    s("Dogs, kids and cabins", [
      "Dogs are not allowed in any area DOC administers around Rotorua, and Lake Rotoiti Holiday Park at Ōkere Falls also says no dogs. Blue Lake TOP 10 welcomes dogs year-round in its dog-friendly area. Rotorua Thermal, Holdens Bay, Rotorua Family and Rotorua TOP 10 take dogs by prior arrangement with conditions, and Thermal does not allow them in cabins. At Boyes Beach dogs are banned on the reserve from 9 am to 7 pm between 15 December and 1 March.",
      "For kids, Rotorua Thermal has a play area and a kids' bike track, Blue Lake has a lake and a jumping pillow, and Holdens Bay has an outdoor pool. Cabins start at $75 at Rotorua Family and $94 at Holdens Bay. Lake Rotoiti Holiday Park has cabins and rooms from $150 a night but no tent or powered sites bookable online.",
    ], ["DOC: no dogs", "Blue Lake: dog area all year", "Cabins from $75"]),
    s("Getting to Rotorua and moving on", [
      "From Auckland it is about 226 km and 2 h 50 by car, from Tauranga 64 km and under an hour, and from Taupō 81 km and just over an hour. Hamilton is 106 km and about 1 h 30. Allow longer in a campervan on all of them.",
      "Our Rotorua in 3 days guide plans the days, and the Thermal Explorer Highway camping guide and the camping in Taupō guide cover the road south. Rotorua smells of sulphur in places and the ground near geothermal vents can be hot, so stay on the paths.",
    ], ["Auckland 2 h 50", "Tauranga under 1 h", "Taupō just over 1 h"]),
    s("Planning Rotorua in KiwiCamping", [
      "KiwiCamping maps the holiday parks and DOC campsites around Rotorua and its lakes. Add your night in town, a lake night and your next stop in order, and the app shows the distance between each pair and a forecast for each place.",
      "It does not know closures, council limits or the day's price, so check the operator's page. It is an iPhone app.",
    ], ["Stops in driving order", "Forecast at each place", "Check prices with the operator"], undefined, true),
  ],
  faq: [
    ["Where is the best place to camp in Rotorua?", "For town and the Redwoods, Rotorua Thermal Holiday Park, from $60 a night for two with free hot pools. For a lake, Blue Lake TOP 10 from $56. For a soak with your site, Waikite Valley, from $65 for two."],
    ["Is there free camping in Rotorua?", "Yes, at three council sites for certified self-contained vehicles only: Government Gardens, Hamurana Reserve and Trout Pool Reserve at Ōkere Falls, each limited to 2 consecutive nights per calendar month."],
    ["Can I camp at Lake Tarawera?", "Yes, at two DOC campsites with no road access: Hot Water Beach (Te Rātā Bay), $18 an adult, and Lake Tarawera Outlet, $15 an adult. You walk in or come by boat and book first."],
    ["Can I take my dog camping in Rotorua?", "Not at DOC campsites or Lake Rotoiti Holiday Park. Blue Lake TOP 10 has a dog-friendly area, and several other parks take dogs by arrangement."],
    ["How much does camping in Rotorua cost for two?", "From $20 at the council's Lake Ōkaro, $30 to $36 at DOC lake campsites, and from $49 at Tasman Holiday Parks, $56 at Blue Lake and $60 at Rotorua Thermal in mid-February, with more in summer."],
  ],
  sources: [
    { label: "OSRM routing on OpenStreetMap data (computed 22 December 2026)", url: "https://project-osrm.org/" },
    { label: "Rotorua Lakes Council: freedom camping", url: "https://www.rotorualakescouncil.nz/parks-lakes-recreation/freedom-camping" },
    { label: "DOC: Lake Ōkareka Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/bay-of-plenty/places/lake-okareka-scenic-reserve/things-to-do/lake-okareka-campsite/" },
    { label: "DOC: Hot Water Beach Campsite, Lake Tarawera", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/bay-of-plenty/places/lake-tarawera-scenic-reserve/things-to-do/hot-water-beach-campsite/" },
    { label: "DOC: Lake Tarawera Outlet (Te Tapahoro) Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/bay-of-plenty/places/lake-tarawera-scenic-reserve/things-to-do/lake-tarawera-outlet-campsite/" },
    { label: "DOC: Rerewhakaaitu, Ash Pit Road Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/bay-of-plenty/places/lake-rerewhakaaitu-recreation-reserve/things-to-do/rerewhakaaitu-ash-pit-rd-campsite/" },
    { label: "DOC: Rerewhakaaitu, Brett Road Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/bay-of-plenty/places/lake-rerewhakaaitu-recreation-reserve/things-to-do/rerewhakaaitu-brett-road-campsite/" },
    { label: "DOC: Lake Okataina Scenic Reserve", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/bay-of-plenty/places/lake-okataina-scenic-reserve/" },
    { label: "Rotorua Thermal Holiday Park: camp sites", url: "https://rotoruathermal.co.nz/campsites/" },
    { label: "Blue Lake TOP 10 Holiday Park", url: "https://hampshireholidayparks.co.nz/blue-lake" },
    { label: "Rotorua City Thermal TOP 10 Holiday Park", url: "https://top10.co.nz/park/bay-of-plenty/rotorua-city-thermal-top-10-holiday-park/" },
    { label: "Tasman Holiday Parks Rotorua", url: "https://tasmanholidayparks.com/rotorua/" },
    { label: "Holdens Bay Holiday Park", url: "https://holdensbay.co.nz/accommodation/campsite" },
    { label: "Rotorua Family Holiday Park", url: "https://www.rotoruafamilypark.co.nz/" },
    { label: "Lake Rotoiti Holiday Park", url: "https://lakerotoitiholidaypark.co.nz/" },
    { label: "Waikite Valley Hot Pools: campground", url: "https://www.hotpools.co.nz/camp/" },
  ],
});

export const faq = article.faq;
