import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Travelling and camping in New Zealand by bus, train and ferry. Every fare, timetable, luggage rule and
 * campsite price is from the operator's, park's or DOC's own page in `sources`, read on 23 December 2026.
 * Facts file: docs/growth/seasonal/travel-new-zealand-without-a-car-facts.md.
 */
export const faq = [
  ["Can you travel New Zealand without a car?", "Yes, for the main towns and the best known places. InterCity buses reach more than 600 destinations, three scenic trains run on set routes and the Cook Strait ferries take foot passengers. Remote campsites and trailheads are the part you will miss."],
  ["Is there a train from Auckland to Christchurch?", "Not as one service. You take the Northern Explorer from Auckland to Wellington, the ferry to Picton, then the Coastal Pacific to Christchurch. The Coastal Pacific only runs from 1 September to 30 April."],
  ["How much is a bus pass in New Zealand?", "InterCity's FlexiPass is sold by travel hours: $140 for 10 hours, $225 for 20, $314 for 35 and $518 for 60, per person, valid for 12 months. It includes the Interislander ferry."],
  ["Can you camp in New Zealand without a car?", "Yes, at holiday parks and DOC campsites close to a bus stop or station, such as Picton, Te Anau, Arthur's Pass and Aoraki/Mount Cook. Plan each night around a stop, and book in summer."],
  ["Can I take camping gas on the bus?", "No. InterCity bans fuel, including gas bottles, on any of its services. Use a holiday park kitchen, or buy gas where you will use it and leave it behind."],
  ["Can you get to Milford Sound without a car?", "Yes. InterCity runs daily buses from Te Anau to Milford Sound, about 3 hours each way, and sells a day tour with a cruise on the fiord."],
] as const;

export default a({
  slug: "travel-new-zealand-without-a-car",
  publishAt: "2027-02-08",
  title: "New Zealand Without a Car 2027: Bus, Train, Ferry and Camping",
  description: "Yes, you can tour New Zealand without a car: InterCity passes start at $140 for 10 hours. Train days and fares, the ferry on foot and campsites near the stops.",
  category: "Trip planning",
  region: "New Zealand",
  places: ["Auckland", "Wellington", "Picton", "Christchurch", "Arthur's Pass", "Aoraki/Mount Cook", "Queenstown", "Te Anau"],
  imageAlt: "The TranzAlpine train crossing a river bridge between Cass and Cora Lynn, with tussock hills and Southern Alps peaks behind under a blue sky",
  related: ["bus-ferry-train-costs-new-zealand", "public-transport-costs-new-zealand-2026", "car-hire-new-zealand", "domestic-flight-costs-new-zealand-2026", "cook-strait-ferry-campervan-guide", "arthurs-pass-camping-route", "camping-base-hooker-valley-aoraki-mount-cook", "doc-campsite-pass-new-zealand"],
  faq,
  intro:
    "Yes, you can travel New Zealand without a car: buses link the main towns, three scenic trains cover long stretches of both islands, and the Cook Strait ferry takes walk-on passengers. The catch is that transport stops in towns, so a camping trip works when each night is chosen for how close it is to a stop. Here is what runs, what it costs and where you can pitch a tent.",
  sections: [
    s("Is it practical to tour without a car?", [
      "It is practical on the main routes and hard off them. InterCity describes itself as the largest transport network in the country, with over 100 daily services to more than 600 towns, cities and communities, so Auckland, Rotorua, Wellington, Christchurch, Tekapō, Queenstown and Te Anau are all easy to reach.",
      "What you give up is the last few kilometres. Many DOC campsites, beaches and track ends have no bus, and you cannot reach a freedom camping spot with a backpack and a timetable. If your list is mostly those, hire a car for part of the trip, and our car hire guide has daily prices and age rules.",
    ], ["Good: towns and famous sights", "Hard: remote campsites and track ends", "Mix in a few days of hire if you need to"]),
    s("Getting around by bus", [
      "The bus is the backbone of a car-free trip. You can buy single fares, or InterCity's FlexiPass, which is sold by hours of travel, lasts 12 months and lets you book or change a bus up to 2 hours before it leaves. It also covers the Interislander ferry. The TravelPass is the other choice, with a set itinerary that you follow at your own pace.",
      "For a sense of hours: InterCity gives about 4 hours from Aoraki/Mount Cook Village to Queenstown, 2 hours 30 minutes from Queenstown to Te Anau and 1 hour 20 minutes from Tekapō to the village. Two people who buy 20 hours each pay $450. Compare that with single fares for your own dates, because a short trip with two or three legs can be cheaper without a pass.",
    ], ["Pass valid for 12 months", "Change bookings up to 2 hours before", "Price single fares too"], {
      caption: "InterCity FlexiPass prices per person, read on 23 December 2026. More sizes are sold, up to 80 hours.",
      head: ["Hours of travel", "Price per person"],
      rows: [
        ["10 hours", "$140"],
        ["15 hours", "$199"],
        ["20 hours", "$225"],
        ["35 hours", "$314"],
        ["60 hours", "$518"],
      ],
    }),
    s("Can you travel New Zealand by train?", [
      "You can cover long stretches by train, but not the whole country. Great Journeys New Zealand runs the Northern Explorer between Auckland and Wellington, the Coastal Pacific between Christchurch and Picton and the TranzAlpine between Christchurch and Greymouth. These are scenic services with one departure in each direction on a running day, so fix the train days first and fit the buses around them.",
      "Southbound, the Northern Explorer leaves Auckland at 7.40 am on Monday, Thursday and Saturday and reaches Wellington at 6.20 pm, with fares from NZ$249. Northbound it runs Friday, Sunday and Wednesday. The Coastal Pacific, from NZ$259, leaves Christchurch at 7 am and Picton at 1.40 pm, daily from 1 September to 30 April only, and not on Christmas Day. The TranzAlpine, from NZ$249, leaves Christchurch daily at 8.15 am, reaches Arthur's Pass at 10.40 am and Greymouth at 1.10 pm, and takes some breaks, among them Easter from 26 to 29 March 2027, 22 to 28 May and 25 to 28 September.",
    ], ["Northern Explorer: three days a week each way", "Coastal Pacific: stops from May to August", "Check TranzAlpine dates before booking"]),
    s("Crossing Cook Strait on foot", [
      "Walk on: it is the simplest part of a car-free trip. Interislander asks foot passengers to check in at least 60 minutes before sailing, takes your large bags and backpacks, allows two bags of up to 23 kg each and lists the crossing at about 3 and a half hours. In Wellington a free shuttle runs to the terminal from Platform 10 at the railway station, and in Picton the terminal is a short walk from the town centre.",
      "The connection that makes a rail trip work is in Picton. The 8.30 am sailing from Wellington gets in around midday, ahead of the 1.40 pm Coastal Pacific, whose check-in is at the same terminal. Bluebridge also sails the Strait, and our bus, ferry and train costs guide gives the fare ranges.",
    ], ["Check in 60 minutes ahead", "Two bags up to 23 kg each", "Take the morning sailing for the southbound train"]),
    s("Where to camp near the bus and train", [
      "Choose campsites by the walk from the stop. These four have a tent option within reach of public transport. Picton's Alexanders Holiday Park is about a 20 minute walk from the station, and DOC's Avalanche Creek campsite sits in Arthur's Pass village, a few minutes from the train. It is mostly car park with a small grassed area, noisy at night and known for kea, so put your gear away.",
      "In the south, White Horse Hill is DOC's campsite 2.5 km beyond Aoraki/Mount Cook Village at the end of Hooker Valley Road, with drinking water and a cooking shelter but no power or showers. Hot showers are at the public shelter in the village. Te Anau Top 10 is in town, around 1 km from the Miro Street bus stop.",
    ], ["Count the walk with a full pack", "Book DOC sites: no spaces are held for walk-ups", "Summer nights fill early"], {
      caption: "Unpowered or tent camping for two adults for one night, from each park's or DOC's own page, read on 23 December 2026. Holiday park prices change with the date.",
      head: ["Campsite", "Nearest stop", "Two adults"],
      rows: [
        ["Alexanders Holiday Park, Picton", "Picton station, about 1.5 km", "$50 (night of 23 December 2026)"],
        ["Avalanche Creek, Arthur's Pass (DOC)", "Arthur's Pass station, about 450 m", "$36"],
        ["White Horse Hill, Aoraki/Mount Cook (DOC)", "Mount Cook Village, 2.5 km", "$40"],
        ["Te Anau Top 10", "Miro Street, about 1 km", "$73 (night of 16 March 2027)"],
      ],
    }),
    s("What to carry on buses and trains", [
      "Pack light and leave the fuel out. InterCity allows two checked bags of up to 25 kg each on most services, but only one of up to 20 kg on double deckers, and a bag's length, width and height must not add up to more than 158 cm. It bans flammable liquids and fuel, including gas bottles, which changes how you cook: pick parks with kitchens, or plan meals that need no stove.",
      "The trains are tighter. A Scenic class fare includes one large checked bag of up to 23 kg and a 7 kg cabin bag, and an extra bag costs $35. A bike costs $35 on the train and must be added when you book. On the bus, a bike with both wheels off that fits within 158 cm counts as one of your checked bags, and space is not guaranteed, so ask before you travel.",
    ], ["No gas bottles on InterCity", "Bus: 25 kg a bag on most services", "Train: 23 kg plus a small cabin bag"]),
    s("A two week car-free route", [
      "Run it north to south and let the trains set the dates. This outline starts in Auckland on a train day and ends in Queenstown, with spare days at the places where a second night pays. It works while the Coastal Pacific is running; in winter, take the bus from Picton to Christchurch instead.",
      "If you have less than two weeks, do one island. The South Island without a car is the better pick for scenery from the seat, with the TranzAlpine as a day return from Christchurch and buses to Tekapō, Aoraki/Mount Cook, Queenstown and Te Anau.",
    ], ["Start on a Monday, Thursday or Saturday", "Keep a spare day for weather", "One island if time is short"], {
      caption: "An outline, not a timetable. Check each operator's times for your dates before you book.",
      head: ["Days", "Leg", "How"],
      rows: [
        ["1 to 2", "Auckland to Wellington", "Northern Explorer on day 1"],
        ["3", "Wellington to Picton", "Interislander, morning sailing"],
        ["4 to 5", "Picton to Christchurch", "Coastal Pacific"],
        ["6", "Arthur's Pass and back, or the West Coast", "TranzAlpine"],
        ["7 to 9", "Christchurch to Tekapō and Aoraki/Mount Cook", "InterCity"],
        ["10 to 12", "Aoraki/Mount Cook to Queenstown and Te Anau", "InterCity"],
        ["13 to 14", "Milford Sound, then back to Queenstown", "InterCity"],
      ],
    }),
    s("What you will miss, and how to fill the gap", [
      "You will miss the places between the stops, and you can buy some of them back. Day tours from the bigger towns reach many sights. For a tramp, work out how you will get to the start of the track before you book a hut or campsite. Domestic flights skip a long bus day, and our domestic flights guide explains what to add to the fare.",
      "Luggage storage helps on a walk: InterCity advertises it from NZ$8 per bag a day in Auckland, Rotorua, Wellington, Christchurch and Queenstown. A few days with a hire car at one end can be worth it for a single remote region.",
    ], ["Day tours fill some gaps", "Leave spare bags in town", "Hire a car for one remote region"]),
    s("Planning a car-free trip in KiwiCamping", [
      "Use the map to find a place to sleep close to each stop. KiwiCamping shows DOC campsites, huts and holiday parks with their facilities and fees, so you can see which ones have a kitchen or showers before you walk there with a pack.",
      "Save the camps you shortlist, put them in a trip in travel order and check the forecast for each. It does not show bus or train times, so keep those with your tickets. It is an iPhone app.",
    ], ["Filter for tent sites near town", "Save one backup per stop", "Keep tickets and times with the operator"], undefined, true),
  ],
  sources: [
    { label: "InterCity: FlexiPass", url: "https://www.intercity.co.nz/bus-pass/flexipass-overview" },
    { label: "InterCity: FlexiPass prices", url: "https://www.intercity.co.nz/bus-pass/flexipass-buy-pass" },
    { label: "InterCity: TravelPass", url: "https://www.intercity.co.nz/bus-pass/travelpass-overview" },
    { label: "InterCity: luggage", url: "https://www.intercity.co.nz/travel-info/baggage-and-terms/carryon-checked-luggage" },
    { label: "InterCity: Aoraki/Mount Cook to Queenstown", url: "https://www.intercity.co.nz/south-island-buses/bus-mt-cook-to-queenstown" },
    { label: "InterCity: Te Anau to Milford Sound", url: "https://www.intercity.co.nz/south-island-buses/bus-te-anau-to-milford-sound" },
    { label: "Great Journeys New Zealand: train timetables", url: "https://www.greatjourneysnz.com/scenic-trains/train-timetables/" },
    { label: "Great Journeys New Zealand: check-in and luggage", url: "https://www.greatjourneysnz.com/travel-experience/check-in-and-luggage/" },
    { label: "Interislander: foot passenger check-in", url: "https://www.interislander.co.nz/plan/checking-in-as-a-foot-passenger" },
    { label: "DOC: Avalanche Creek Shelter campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/arthurs-pass-national-park/things-to-do/campsites/avalanche-creek-shelter-campsite/" },
    { label: "DOC: White Horse Hill campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/aoraki-mount-cook-national-park/things-to-do/white-horse-hill-campground/" },
    { label: "Alexanders Holiday Park, Picton: bookings", url: "https://book.roommanager.com.au/alexanders-holiday-park/accommodation/88595" },
    { label: "Te Anau Top 10: bookings", url: "https://bookingsap.newbook.cloud/online/te_anau_top_10_holiday_park1" },
  ],
});
