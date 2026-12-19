import { makeArticle as a, type Article, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Guides written on 19 December 2026 to grow what gained in Google's December 2026 core update: 2027
 * holiday dates, drive routes and app comparisons, picked from Search Console queries. Distances are
 * OSRM routing on OpenStreetMap data, computed 19 December 2026; prices and rules from the pages in
 * each guide's `sources`.
 */
export const k12Articles: Article[] = [
  a({
    slug: "easter-camping-new-zealand-2027",
    publishAt: "2026-12-23",
    title: "Easter 2027 Camping in New Zealand: Dates, Rules and Where to Go",
    description: "Easter 2027 in New Zealand runs from Good Friday 26 March to Easter Monday 29 March. What is open, the alcohol and shop rules, daylight saving, the busiest campsites and how to book.",
    category: "Trip planning",
    region: "New Zealand",
    places: ["Easter 2027", "Good Friday", "Easter Monday", "Daylight saving", "DOC campsites"],
    imageAlt: "Caravans and campervans at the Lake Clearwater camping ground beside the lake in inland Canterbury, with tussock hills behind",
    related: ["school-public-holidays-new-zealand-2027", "long-weekend-camping-new-zealand", "doc-campsites-new-zealand-guide", "holiday-parks-new-zealand-guide", "freedom-camping-rules-new-zealand", "matariki-camping-new-zealand-2027"],
    hubs: ["camping"],
    intro:
      "Easter 2027 in New Zealand runs from Good Friday 26 March to Easter Monday 29 March, a four-day weekend in early autumn, with settled weather in many places and the sea still warm in the north. It falls in school term time, so it is busy but shorter than the April school holidays that start on 10 April. Below are the dates, what is open on Good Friday and Easter Sunday, the alcohol rules campers get caught by, the clock change the weekend after, and where to camp.",
    sections: [
      s("Easter 2027 dates", [
        "Good Friday is 26 March and Easter Monday is 29 March 2027, and both are national public holidays. Easter Saturday and Easter Sunday are not public holidays, but most people have the four days off. Easter Tuesday is not a holiday either, except in Southland, where the regional anniversary day is observed on Tuesday 30 March, which gives the south a five-day weekend.",
        "Otago's anniversary day falls the Monday before, on 22 March, so Otago families often take the week between off. Anzac Day is Sunday 25 April and is observed on Monday 26 April, the last day of the autumn school holidays, which makes the end of April a second long weekend.",
      ], ["Good Friday: 26 March", "Easter Monday: 29 March", "Southland: five days to Tuesday 30 March"], {
        caption: "Holidays around Easter 2027, from Employment New Zealand's public holiday list.",
        head: ["Day", "Date", "Status"],
        rows: [
          ["Otago Anniversary Day", "Monday 22 March", "Regional holiday, Otago"],
          ["Good Friday", "Friday 26 March", "Public holiday, restricted trading"],
          ["Easter Saturday", "Saturday 27 March", "Not a public holiday"],
          ["Easter Sunday", "Sunday 28 March", "Not a public holiday, restricted trading"],
          ["Easter Monday", "Monday 29 March", "Public holiday"],
          ["Southland Anniversary Day", "Tuesday 30 March", "Regional holiday, Southland"],
          ["Daylight saving ends", "Sunday 4 April, 3 am", "Clocks go back one hour"],
        ],
      }),
      s("What is open, and the alcohol rules", [
        "Good Friday and Easter Sunday are restricted trading days. Most shops must stay closed unless they are exempt, such as dairies, service stations and pharmacies, or the local council has a policy that lets shops open on Easter Sunday. Supermarkets in many tourist towns stay closed on Good Friday, so stock up on Thursday.",
        "The rule that catches campers is alcohol. Under the Sale and Supply of Alcohol Act, off-licences, including supermarkets and bottle stores, cannot sell alcohol on Good Friday or Easter Sunday, and bars and restaurants can only serve people who are dining or staying there. If you want a drink at camp, buy it before Friday.",
      ], ["Shop on Thursday", "No bottle store or supermarket alcohol on Friday or Sunday", "Dairies and service stations stay open"]),
      s("Daylight saving ends the weekend after", [
        "Daylight saving ends at 3 am on Sunday 4 April 2027, the weekend after Easter, when clocks go back an hour. Easter weekend itself still has long light evenings, with sunset around 7:30 pm in Auckland and later in the south, which makes it a good weekend for a late arrival or an evening walk.",
        "From 4 April evenings get dark an hour earlier, so if you are staying on into the school holidays, plan to arrive at camp before dusk, especially on gravel roads to DOC sites.",
      ], ["Clocks go back on Sunday 4 April", "Easter still has long evenings", "Arrive before dusk after the change"]),
      s("Where Easter campers go", [
        "Easter is the last big camping weekend of the summer season. The Coromandel, the Bay of Plenty, Northland's beaches, Lake Taupō, the Abel Tasman and the lakes around Wānaka and Queenstown fill first. Inland and further from the cities is quieter: Central Otago's rail trail towns, the Wairarapa, the Catlins and the West Coast still have space when the big beaches are full.",
        "Autumn colour starts in Central Otago and Arrowtown in April, after Easter, but the vineyards and orchards are in harvest at Easter itself. Nights are cool in the south and on the Central Plateau, so pack a warmer sleeping bag than you would in January.",
      ], ["Beaches and lakes fill first", "Go inland or south for space", "Pack for cool nights"]),
      s("Booking DOC campsites and holiday parks", [
        "DOC treats 1 October to 30 April as peak season at the campsites that take bookings, so its popular lakeside and beach campsites need a booking for Easter, and most are already open for booking. First-come campsites fill by Friday morning. The DOC campsites guide explains the booking system and the campsite types.",
        "Holiday parks set their own Easter rates and often a minimum stay of two or three nights over the long weekend. Freedom camping rules do not change at Easter, but councils patrol the busy towns more, so stay only where your council allows it and in a certified self-contained vehicle where that is required. The freedom camping rules guide covers the national picture.",
      ], ["DOC peak season runs to 30 April", "Expect minimum stays at holiday parks", "Freedom camping rules still apply"]),
      s("Planning Easter in KiwiCamping", [
        "KiwiCamping maps DOC campsites, huts, holiday parks, freedom camping notices and dump stations on one map, so when the first choice is full you can see the next bay or the next lake. Save a few options to a trip, and the app shows the forecast for each place on the days you plan to be there, which helps choose between the coast and the lakes.",
        "Plan the long weekend before you set off: place details stay on the phone, but the map, routing and weather only work with a connection. KiwiCamping is an iPhone app, free to download with in-app purchases, and DOC bookings stay on DOC's own site.",
      ], ["Find the next campsite fast", "Forecast for each stop", "Book DOC sites on DOC's site"], undefined, true),
    ],
    faq: [
      ["When is Easter 2027 in New Zealand?", "Good Friday is 26 March and Easter Monday is 29 March 2027. Both are public holidays. Southland's anniversary day is Tuesday 30 March, so Southland has a five-day weekend."],
      ["Can you buy alcohol on Good Friday in New Zealand?", "Not from a supermarket or bottle store. Off-licence sales are banned on Good Friday and Easter Sunday, and bars and restaurants can only serve people who are dining or staying. Buy before Friday."],
      ["When does daylight saving end in 2027?", "At 3 am on Sunday 4 April 2027, the weekend after Easter, when clocks go back one hour."],
    ],
    sources: [
      { label: "Employment New Zealand: public holidays and anniversary dates", url: "https://www.employment.govt.nz/leave-and-holidays/public-holidays/public-holidays-and-anniversary-dates" },
      { label: "Employment New Zealand: Easter shop trading", url: "https://www.employment.govt.nz/leave-and-holidays/public-holidays/shop-trading-hours" },
      { label: "Health New Zealand: alcohol licensing and trading days", url: "https://www.alcohol.org.nz/" },
      { label: "Department of Internal Affairs: daylight saving", url: "https://www.govt.nz/browse/recreation-and-the-environment/daylight-saving/" },
      { label: "DOC: campsite bookings and peak season", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-stay/stay-at-a-campsite/" },
    ],
  }),
  a({
    slug: "queenstown-to-franz-josef-drive-guide",
    publishAt: "2026-12-24",
    title: "Queenstown to Franz Josef Drive 2027: Haast Pass Route, Stops and Camping",
    description: "Queenstown to Franz Josef is about 360 km and 5.5 hours over the Haast Pass, via Wānaka, the Blue Pools and Fox Glacier. Route, fuel, closures, DOC campsites and the stops worth making.",
    category: "Road trips",
    region: "Otago and West Coast",
    places: ["Queenstown", "Cardrona", "Wānaka", "Makarora", "Haast Pass", "Haast", "Fox Glacier", "Franz Josef"],
    imageAlt: "The upper Haast River running over grey boulders between beech-forested slopes near Thunder Creek Falls on the Haast Pass road",
    related: ["christchurch-to-franz-josef-drive-guide", "franz-josef-fox-glacier-camping", "freedom-camping-haast", "freedom-camping-wanaka", "christchurch-to-wanaka-drive-guide", "new-zealand-driving-day-planner"],
    hubs: ["camping/otago", "camping/west-coast"],
    intro:
      "Queenstown to Franz Josef is about 360 km over the Haast Pass on State Highway 6, and it takes about 5.5 hours without stops, by OSRM routing on OpenStreetMap data. It is one of the great drives of the South Island: over the Crown Range or round by Cromwell to Wānaka, along Lakes Wānaka and Hāwea, over the pass through beech forest, then up the wild West Coast past Fox Glacier. Most people give it a full day or split it with a night at Haast or by the lakes.",
    sections: [
      s("The route and how long it takes", [
        "From Queenstown there are two ways to Wānaka. The Crown Range Road through Cardrona is the shortest, but it is steep, with tight hairpins at the Queenstown end, and it can have snow and ice in winter. Going round by Arrow Junction, Cromwell and the Kawarau Gorge adds about 40 km but stays on easier highway, which suits a large motorhome or a caravan. From Wānaka, State Highway 6 runs north past Lake Hāwea and along Lake Wānaka to Makarora, over the Haast Pass and down to Haast, then north up the coast to Fox Glacier and Franz Josef.",
        "Driving time alone is about 5.5 hours, but the stops make the day: the Blue Pools, Fantail Falls, Thunder Creek Falls, Knights Point and Lake Matheson all sit right on or beside the road. Allow seven or eight hours for the whole thing, or split it over two days.",
      ], ["About 360 km and 5.5 hours via the Crown Range", "Cromwell way adds about 40 km", "Allow 7 to 8 hours with stops"], {
        caption: "Legs via the Crown Range. Distances and driving times from OSRM routing on OpenStreetMap data, computed 19 December 2026, rounded.",
        head: ["Leg", "Distance", "Driving time"],
        rows: [
          ["Queenstown to Wānaka, via the Crown Range", "About 70 km", "About 1.5 h"],
          ["Wānaka to Makarora", "About 60 km", "About 50 min"],
          ["Makarora to Haast, over the pass", "About 80 km", "About 1 h"],
          ["Haast to Fox Glacier", "About 120 km", "About 1.5 h"],
          ["Fox Glacier to Franz Josef", "About 25 km", "About 25 min"],
        ],
      }),
      s("Stops on the Haast Pass", [
        "North of Makarora the road climbs through the Mount Aspiring National Park. The Blue Pools walk is a short track through beech forest to clear blue river pools and a swing bridge, and it is the most popular stop on the pass, so arrive early or late to find a park. Further on, Fantail Falls and Thunder Creek Falls are a few minutes from the road, and the summit itself, at 562 metres, is the low point between Otago and the West Coast.",
        "On the coast, Ship Creek has short walks through dunes and swamp forest, Knights Point is the lookout over the Tasman Sea, and Lake Matheson near Fox Glacier gives the mirror views of Aoraki and Mount Tasman on a calm morning.",
      ], ["Blue Pools: go early or late", "Fantail and Thunder Creek Falls", "Lake Matheson for the mirror views"]),
      s("Fuel, weather and road closures", [
        "Fuel is limited on this road. Fill up in Wānaka or Queenstown before you go and again in Haast, and do not count on Makarora. Fox Glacier and Franz Josef have fuel, at prices well above the cities.",
        "The Haast Pass and the coast road can close after heavy rain because of slips and rockfall, sometimes for a day or more. Check NZTA's Journey Planner on the morning you drive, and do not stop where signs warn of rockfall. The West Coast is one of the wettest parts of New Zealand, so expect rain at some point and enjoy the waterfalls when it comes. Sandflies are fierce at every stop on the coast, so keep repellent in the car.",
      ], ["Fill up in Wānaka and Haast", "Check NZTA's Journey Planner", "Sandfly repellent at every stop"]),
      s("Where to camp on the way", [
        "DOC runs several campsites right on State Highway 6. Boundary Creek is on the shore of Lake Wānaka, and Cameron Flat and Davis Flat are in the Makarora valley below the pass. On the West Coast side, Pleasant Flat sits in the forest near the summit, and Lake Paringa has a lakeside campsite north of Haast. They are basic, with toilets and sometimes water, and most are first come, first served.",
        "Haast, Fox Glacier and Franz Josef all have holiday parks, and freedom camping is tightly controlled on the coast, so check the Haast and Wānaka freedom camping guides before you plan a free night. The Franz Josef and Fox Glacier camping guide covers the glacier towns.",
      ], ["DOC campsites along State Highway 6", "Holiday parks at Haast and the glaciers", "Freedom camping is tightly controlled"]),
      s("Planning the Haast Pass drive in KiwiCamping", [
        "Add Wānaka, Makarora, Haast and Franz Josef to a trip in KiwiCamping and it shows the distance between each stop and a forecast at each one, which helps decide whether to push on to the glaciers or stop at Haast if the weather turns. The map shows the DOC campsites, holiday parks and dump stations along the highway.",
        "There is little or no mobile signal on much of the pass, so open the trip in Wānaka. Saved places and their details stay readable, while map tiles, routing and weather come back when you have signal. KiwiCamping is an iPhone app, free to download with in-app purchases.",
      ], ["Add each stop in order", "Forecast at each stop", "Open the trip in Wānaka"], undefined, true),
    ],
    faq: [
      ["How long is the drive from Queenstown to Franz Josef?", "About 360 km and 5.5 hours of driving over the Haast Pass, via the Crown Range and Wānaka. With stops for the Blue Pools and the waterfalls, allow seven to eight hours."],
      ["Is the Haast Pass road open?", "It is open most of the time but can close after heavy rain because of slips. Check NZTA's Journey Planner on the day you drive."],
      ["Where can I camp between Queenstown and Franz Josef?", "DOC campsites at Boundary Creek, Cameron Flat, Davis Flat, Pleasant Flat and Lake Paringa sit on State Highway 6, and Haast, Fox Glacier and Franz Josef have holiday parks."],
    ],
    sources: [
      { label: "OSRM routing on OpenStreetMap data (computed 19 December 2026)", url: "https://project-osrm.org/" },
      { label: "NZTA Waka Kotahi: Journey Planner", url: "https://www.journeys.nzta.govt.nz/" },
      { label: "DOC: Haast Pass Highway walks", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/west-coast/places/haast-area/" },
      { label: "DOC: Mount Aspiring National Park, Makarora", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/otago/places/mount-aspiring-national-park/" },
      { label: "Lake Wānaka Tourism: Haast Pass", url: "https://www.lakewanaka.co.nz/" },
    ],
  }),
  a({
    slug: "camping-app-prices-new-zealand-2027",
    publishAt: "2026-12-25",
    listicle: true,
    title: "Camping App Prices NZ 2027: WikiCamps, CamperMate, Rankers, NZMCA and More",
    description: "What each New Zealand camping app costs in 2027: CamperMate, Rankers and Campable free, WikiCamps NZ$7.99 once, NZMCA membership, Hipcamp per stay, and KiwiCamping compared.",
    category: "App guides",
    region: "New Zealand",
    places: ["WikiCamps NZ", "CamperMate", "Rankers", "Campable", "NZMCA", "Hipcamp", "KiwiCamping"],
    imageAlt: "A campervan parked at the Momorangi Bay campground beside Queen Charlotte Sound, with bush-covered hills behind",
    related: ["best-nz-camping-apps", "free-camping-apps-new-zealand", "wikicamps-nz-vs-kiwicamping", "campermate-alternatives", "rankers-alternatives", "campable-alternatives"],
    hubs: ["camping"],
    intro:
      "Most New Zealand camping apps are free to download. CamperMate, Rankers and Campable cost nothing, Hipcamp and Campable charge for the stays you book, WikiCamps New Zealand is NZ$7.99 once, and the NZMCA app comes with a membership that costs NZ$252 in the first year. The table below compares what each one costs and how you pay, from the New Zealand App Store and each operator's site, read in October 2026. We make KiwiCamping, which is in the table too.",
    sections: [
      s("What each app costs in 2027", [
        "New Zealand camping apps make their money in three ways. Some are free and earn from ads or from commission on bookings, like CamperMate and Rankers. Some are booking platforms where you pay per night, like Hipcamp and Campable. And a few charge for the app or for access, like WikiCamps, the NZMCA and KiwiCamping's Pass.",
        "Which is cheapest depends on how you travel. On a two-week campervan holiday a free app plus DOC's own booking site may be all you need. On a long working holiday or as a regular motorhomer, a one-off purchase or a membership with cheap parks can pay for itself.",
      ], ["Free, pay per stay, or pay for access", "Short trip: free apps", "Long trip: one-off or membership"], {
        caption: "Camping app prices in New Zealand, from the New Zealand App Store and operators' sites, read 21 October 2026. Prices can change.",
        head: ["App", "Price", "How you pay"],
        rows: [
          ["CamperMate", "Free", "Free with ads"],
          ["Rankers Camping NZ", "Free", "Free; commission on bookings made through it"],
          ["Campable", "Free app; you pay per stay", "No guest booking fees; hosts pay commission"],
          ["Hipcamp", "Free app; you pay per stay", "Pay per booking"],
          ["WikiCamps New Zealand", "NZ$7.99", "One-off purchase, no subscription, with ads"],
          ["NZMCA app", "Membership: NZ$150 joining plus NZ$102 a year", "Members only; NZMCA Parks NZ$5 per adult per night"],
          ["KiwiCamping", "Free download; KiwiCamping Pass from NZ$3.99", "In-app purchases, no ads, no account"],
        ],
      }),
      s("Free apps: CamperMate and Rankers", [
        "CamperMate is free and covers New Zealand and Australia, with community reviews, photos and in-app bookings for some campgrounds and experiences. It shows ads. Rankers Camping NZ is free too, with a long-running set of traveller reviews; it says around 500 campgrounds can be booked through it and that it takes a small commission on those bookings, while DOC and some council sites link to their own booking pages.",
        "For a short trip either one is a sensible first download. The free camping apps guide compares what each shows without paying.",
      ], ["CamperMate: free, with ads", "Rankers: free, small booking commission", "Good first downloads"]),
      s("Pay per stay: Campable and Hipcamp", [
        "Campable lists private land where certified self-contained vehicles can stay, from farms to vineyards. The app is free, it says guests pay no booking fees, and hosts pay a commission. You pay the host's nightly price, and its cancellation policy refunds in full six or more days ahead.",
        "Hipcamp works the same way for tents, campervans and glamping on private land, with a free app and a price per stay. Neither covers DOC campsites or freedom camping, so most travellers use them alongside another app."], ["Campable: self-contained vehicles only", "Hipcamp: tents, vans and glamping", "Neither covers DOC sites"]),
      s("WikiCamps New Zealand and the NZMCA", [
        "WikiCamps New Zealand costs NZ$7.99, paid once, and is a separate app from WikiCamps Australia. It has the largest user-built list of New Zealand sites, more than 12,000, with reviews, photos and an offline mode. It needs an account and shows ads even after you pay. The WikiCamps NZ vs KiwiCamping guide compares the two directly.",
        "The New Zealand Motor Caravan Association's app is for members, who pay a NZ$150 joining fee and NZ$102 a year. Members can stay at NZMCA Parks for NZ$5 per adult per night in certified self-contained vehicles, which pays the fee back quickly for anyone who travels often."], ["WikiCamps NZ: NZ$7.99 once", "NZMCA: NZ$252 in the first year", "NZMCA Parks: NZ$5 a night"]),
      s("KiwiCamping: free to download, no ads, no login", [
        "KiwiCamping is free to download. Searching the map, and BookIt stays and tours, cost nothing. DOC campsites, huts, freedom camping notices, dump stations, collections, trips and guides need the KiwiCamping Pass, with in-app purchases listed from NZ$3.99 on the New Zealand App Store.",
        "There are no ads and no account, so it cannot log you out at a campsite with no signal. Place details are stored on the phone, while the map, routing and weather need a connection. It is iPhone only and has no traveller reviews, which is why some campers keep Rankers or WikiCamps alongside it.",
      ], ["Free download, Pass from NZ$3.99", "No ads, no account", "iPhone only, no reviews"], undefined, true),
      s("Which one is cheapest for your trip", [
        "For a holiday of a week or two, start with free apps and book DOC sites on DOC's own site, and only pay for something if the free apps miss what you need. For a working holiday of several months, a one-off purchase such as WikiCamps or a KiwiCamping lifetime Pass costs the same however long you stay.",
        "If you own a certified self-contained motorhome and travel every year, the NZMCA membership is usually the best value, because its parks cost far less than holiday parks. Many travellers use two apps: one with reviews and one with the official DOC and council data.",
      ], ["Short holiday: free apps", "Long trip: one-off purchase", "Motorhome owners: NZMCA"]),
    ],
    faq: [
      ["Which camping apps are free in New Zealand?", "CamperMate, Rankers, Campable and Hipcamp are free to download; Campable and Hipcamp charge for the stays you book. KiwiCamping is free to download with in-app purchases. WikiCamps New Zealand costs NZ$7.99 once."],
      ["How much is WikiCamps NZ?", "NZ$7.99, paid once on the App Store, with no subscription. It needs an account and shows ads."],
      ["How much does the NZMCA cost?", "NZ$150 to join plus NZ$102 a year, NZ$252 in the first year. Members can stay at NZMCA Parks for NZ$5 per adult per night."],
    ],
    sources: [
      { label: "WikiCamps New Zealand", url: "https://wikicamps.co.nz/" },
      { label: "CamperMate", url: "https://campermate.com/" },
      { label: "Rankers Camping NZ: about", url: "https://camping-nz.rankers.co.nz/about" },
      { label: "Campable: payments", url: "https://www.campable.com/payments" },
      { label: "NZMCA: join us", url: "https://www.nzmca.org.nz/join-us" },
      { label: "Hipcamp New Zealand", url: "https://www.hipcamp.com/en-NZ" },
    ],
  }),
  a({
    slug: "auckland-to-rotorua-drive-guide",
    publishAt: "2026-12-26",
    title: "Auckland to Rotorua Drive 2027: Route, Time, Hobbiton Stop and Camping",
    description: "Auckland to Rotorua is about 230 km and 3 to 3.5 hours via the Waikato Expressway, Cambridge and Tīrau, or by Matamata and Hobbiton. Routes, stops, fuel and where to camp in Rotorua.",
    category: "Road trips",
    region: "Waikato and Bay of Plenty",
    places: ["Auckland", "Hamilton", "Cambridge", "Matamata", "Tīrau", "Rotorua"],
    imageAlt: "Steam rising from the geysers and silica terraces at Whakarewarewa in Rotorua, with native bush in the foreground",
    related: ["rotorua-3-days-campervan", "freedom-camping-rotorua-2026", "auckland-to-waitomo-hobbiton-drive-guide", "auckland-to-taupo-drive-guide", "auckland-to-tauranga-drive-guide", "thermal-explorer-highway-camping-guide"],
    hubs: ["camping/bay-of-plenty", "camping/waikato"],
    intro:
      "Auckland to Rotorua is about 230 km and takes about 3 to 3.5 hours without stops, by OSRM routing on OpenStreetMap data. The fastest way is State Highway 1 and the Waikato Expressway past Hamilton and Cambridge to Tīrau, then State Highway 5 to Rotorua. The alternative through Matamata on State Highway 27 is about 10 km longer and passes Hobbiton, which makes it the favourite for a first trip. Below are both routes, the stops, fuel and where to camp in Rotorua.",
    sections: [
      s("Two routes to Rotorua", [
        "The main route follows the Southern Motorway out of Auckland and the Waikato Expressway past Hamilton and Cambridge, almost all of it four-lane road, then State Highway 1 to Tīrau, where State Highway 5 turns east over the Mamaku plateau to Rotorua. It is about 230 km.",
        "The Matamata route leaves the expressway near Pokeno or Mercer and runs south on State Highway 27 across the flat Waikato dairy country to Matamata, then on to Tīrau or straight to Rotorua over the hills. It is a two-lane country road and about 10 km longer, but it is quieter and passes the Hobbiton Movie Set near Matamata.",
      ], ["Expressway route: about 230 km", "Matamata route: about 240 km", "Both take about 3 to 3.5 hours"], {
        caption: "Legs on the expressway route. Distances and driving times from OSRM routing on OpenStreetMap data, computed 19 December 2026, rounded.",
        head: ["Leg", "Distance", "Driving time"],
        rows: [
          ["Auckland to Hamilton", "About 125 km", "About 1.5 h"],
          ["Hamilton to Cambridge", "About 25 km", "About 25 min"],
          ["Cambridge to Tīrau", "About 30 km", "About 25 min"],
          ["Tīrau to Rotorua", "About 50 km", "About 45 min"],
        ],
      }),
      s("Stops on the way", [
        "Hamilton Gardens, just off the expressway, is free to enter for most of the site and worth an hour. Cambridge has cafes and tree-lined streets, and Tīrau is the small town with the corrugated iron dog and sheep, a natural coffee stop before the climb to Rotorua.",
        "Hobbiton is near Matamata, and visits are by guided tour only, booked ahead with set start times, so plan the rest of the drive around your tour. The Auckland to Waitomo and Hobbiton guide covers a longer loop with the glowworm caves.",
      ], ["Hamilton Gardens: an hour well spent", "Tīrau for a coffee stop", "Hobbiton: book a tour time"]),
      s("Fuel, traffic and road rules", [
        "Fuel is easy on both routes, with stations at Hamilton, Cambridge, Matamata, Tīrau and Rotorua. The slow parts are leaving Auckland, where the Southern Motorway is busy at peak times and on Friday afternoons, and summer holiday weekends, when traffic heads south towards the Coromandel and Bay of Plenty.",
        "The expressway is four-lane with posted limits that vary by section, so follow the signs. State Highway 5 over the Mamaku plateau is two-lane, with passing lanes, and can be foggy or icy on winter mornings. Check NZTA's Journey Planner before you leave.",
      ], ["Avoid leaving Auckland on Friday afternoon", "Fuel in every town", "Mamaku can be foggy in winter"]),
      s("Where to camp in Rotorua", [
        "Rotorua has several holiday parks close to the lake and the geothermal areas, some with hot pools of their own, and the council runs paid camping at lake reserves outside the city, at Lake Ōkāreka, Lake Ōkaro and Lake Rerewhakaaitu. Book holiday parks ahead for school holidays and long weekends.",
        "Rotorua Lakes Council lists six camping sites: three free ones for certified self-contained vehicles, at Government Gardens, Hamurana and the Trout Pool, and the three paid lake reserves, with a limit of two nights per calendar month. The Rotorua freedom camping guide lists the current sites and rules, and the three-day Rotorua guide has a plan for the geothermal parks, the Redwoods and the lakes.",
      ], ["Holiday parks with hot pools", "Paid lake reserves outside the city", "Free sites for self-contained vehicles only"]),
      s("Planning the Rotorua drive in KiwiCamping", [
        "Add Hamilton, Matamata or Tīrau and Rotorua to a trip in KiwiCamping and it shows the distance between each stop and a forecast at each one. The map shows Rotorua's holiday parks, DOC campsites, freedom camping notices and dump stations, so you can choose where to sleep before you arrive.",
        "Save the trip before you leave Auckland, where coverage is easy: the places you saved and their details stay on the phone, and the map, routing and weather load whenever you have a connection. KiwiCamping is free on iPhone, with in-app purchases.",
      ], ["Add each stop in order", "Compare Rotorua campsites on one map", "Forecast at each stop"], undefined, true),
    ],
    faq: [
      ["How long is the drive from Auckland to Rotorua?", "About 230 km and 3 to 3.5 hours of driving on the Waikato Expressway and State Highway 5, without stops."],
      ["Can I visit Hobbiton on the way to Rotorua?", "Yes. Take State Highway 27 through Matamata; Hobbiton is near the town and the route is only about 10 km longer. Tours must be booked ahead."],
      ["Can you freedom camp in Rotorua?", "Only at the sites Rotorua Lakes Council lists: three free sites for certified self-contained vehicles and three paid lake reserves, for up to two nights a calendar month. Check the council's current rules before you go."],
    ],
    sources: [
      { label: "OSRM routing on OpenStreetMap data (computed 19 December 2026)", url: "https://project-osrm.org/" },
      { label: "NZTA Waka Kotahi: Journey Planner", url: "https://www.journeys.nzta.govt.nz/" },
      { label: "Rotorua Lakes Council: freedom camping", url: "https://www.rotorualakescouncil.nz/" },
      { label: "Hobbiton Movie Set: tours", url: "https://www.hobbitontours.com/" },
      { label: "Hamilton Gardens", url: "https://hamiltongardens.co.nz/" },
    ],
  }),
  a({
    slug: "christchurch-to-aoraki-mount-cook-drive-guide",
    publishAt: "2026-12-27",
    title: "Christchurch to Aoraki Mount Cook Drive 2027: Route, Lake Tekapo Stop and Camping",
    description: "Christchurch to Aoraki Mount Cook is about 350 km and 4.5 to 5 hours via Geraldine, Lake Tekapo and Lake Pukaki. Route, stops, fuel, winter notes and White Horse Hill Campground.",
    category: "Road trips",
    region: "Canterbury",
    places: ["Christchurch", "Ashburton", "Geraldine", "Fairlie", "Lake Tekapo", "Lake Pukaki", "Twizel", "Aoraki Mount Cook Village"],
    imageAlt: "A road winding along Lake Pukaki's turquoise shore toward Aoraki Mount Cook and the Southern Alps",
    related: ["camping-base-hooker-valley-aoraki-mount-cook", "camping-in-tekapo", "christchurch-to-wanaka-drive-guide", "christchurch-to-queenstown-drive-guide", "winter-driving-new-zealand-campervan", "new-zealand-driving-day-planner"],
    hubs: ["camping/canterbury"],
    intro:
      "Christchurch to Aoraki Mount Cook is about 350 km and takes 4.5 to 5 hours without stops, by OSRM routing on OpenStreetMap data. The route runs south on State Highway 1 across the Canterbury Plains, inland through Geraldine and Fairlie, over Burkes Pass to Lake Tekapo, then along Lake Pukaki on State Highway 80 to the end of the road below New Zealand's highest mountain. Below are the legs, the stops, fuel and winter notes, and where to camp at the village.",
    sections: [
      s("The route and how long it takes", [
        "Leave Christchurch on State Highway 1 south through Rakaia and Ashburton, turn inland on State Highway 79 to Geraldine, and join State Highway 8 at Fairlie. From there the road climbs over Burkes Pass into the Mackenzie Basin and Lake Tekapo, then on past Lake Pukaki. Just before Twizel, State Highway 80 turns north along the western shore of Lake Pukaki for 55 km to Aoraki Mount Cook Village, where the road ends.",
        "It is about 4.5 to 5 hours of driving, and most people make a day of it with stops at Geraldine and Lake Tekapo. If you are coming from Queenstown or Wānaka instead, Twizel is the turn-off.",
      ], ["About 350 km and 4.5 to 5 hours", "Lake Tekapo is the natural stop", "The road ends at the village"], {
        caption: "Legs on the route. Distances and driving times from OSRM routing on OpenStreetMap data, computed 19 December 2026, rounded.",
        head: ["Leg", "Distance", "Driving time"],
        rows: [
          ["Christchurch to Ashburton", "About 85 km", "About 1.2 h"],
          ["Ashburton to Geraldine", "About 50 km", "About 45 min"],
          ["Geraldine to Lake Tekapo", "About 90 km", "About 1.2 h"],
          ["Lake Tekapo to the State Highway 80 turn-off near Twizel", "About 55 km", "About 45 min"],
          ["Turn-off to Aoraki Mount Cook Village", "About 55 km", "About 50 min"],
        ],
      }),
      s("Stops worth making", [
        "Geraldine is a small town with cafes, a good place to stretch your legs after the plains. Lake Tekapo has the Church of the Good Shepherd on the lakeshore and some of the clearest night skies in the country: the Aoraki Mackenzie International Dark Sky Reserve covers the basin, so it is worth a night here for the stars.",
        "Peter's Lookout on State Highway 80 gives the classic view up Lake Pukaki to Aoraki, and on a clear day the whole drive along the lake is one long view. At the village, the Hooker Valley Track is a flat return walk of about three hours to the lake below the mountain, and the camping base guide covers it and the other walks.",
      ], ["Lake Tekapo for the night sky", "Peter's Lookout over Lake Pukaki", "Hooker Valley Track at the end"]),
      s("Fuel, weather and winter", [
        "Fill up before the Mackenzie Basin. Ashburton, Geraldine, Fairlie, Lake Tekapo and Twizel all have fuel, and Twizel is the last town with full services before the village, so fill up there or at Tekapo before driving up State Highway 80.",
        "Burkes Pass and the Mackenzie Basin get snow and ice in winter, and the road to the village can be affected by strong wind, snow and avalanche risk. Carry chains in a campervan from May to September, and check NZTA's Journey Planner and DOC's alerts for Aoraki Mount Cook National Park before you go. Summer brings long days, strong sun and nor'west winds.",
      ], ["Fill up at Twizel or Tekapo", "Chains in winter", "Check DOC alerts for the park"]),
      s("Where to camp", [
        "White Horse Hill Campground, run by DOC at the start of the Hooker Valley Track, is the campsite in the national park. It has toilets, a cooking shelter and water, and sites must be booked in advance on DOC's site. It is exposed, so pitch tents with the wind in mind.",
        "Lake Tekapo and Twizel have holiday parks, and DOC and the Mackenzie District have lakeside campsites around Lake Pukaki and the other lakes. Freedom camping rules in the Mackenzie are strict, with specific sites for self-contained vehicles, so check the Tekapo camping guide and the council's rules before you plan a free night.",
      ], ["Book White Horse Hill on DOC's site", "Holiday parks at Tekapo and Twizel", "Strict freedom camping rules in the Mackenzie"]),
      s("Planning the Mount Cook drive in KiwiCamping", [
        "Add Geraldine, Lake Tekapo and Aoraki Mount Cook Village to a trip in KiwiCamping and it shows the distance between each stop and a forecast at each one, which matters in a valley where the weather can close in. The map shows DOC campsites, holiday parks, freedom camping notices and dump stations in the Mackenzie.",
        "Open the trip in Twizel or Lake Tekapo in case signal drops further up the valley: saved places and their details stay readable on the phone, and map tiles, routing and weather return once you are back in coverage. The iPhone app is free to download, with in-app purchases, and White Horse Hill is booked on DOC's site, not in the app.",
      ], ["Add each stop in order", "Forecast at each stop", "Book White Horse Hill on DOC's site"], undefined, true),
    ],
    faq: [
      ["How long is the drive from Christchurch to Mount Cook?", "About 350 km and 4.5 to 5 hours of driving via Geraldine, Lake Tekapo and Lake Pukaki, without stops."],
      ["Can you camp at Mount Cook?", "Yes. DOC's White Horse Hill Campground is at the start of the Hooker Valley Track, and sites must be booked in advance."],
      ["Is there fuel at Aoraki Mount Cook Village?", "Fill up at Twizel or Lake Tekapo before you drive up State Highway 80. Twizel is the last town with full services before the village."],
    ],
    sources: [
      { label: "OSRM routing on OpenStreetMap data (computed 19 December 2026)", url: "https://project-osrm.org/" },
      { label: "DOC: White Horse Hill Campground", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/aoraki-mount-cook-national-park/things-to-do/campsites/white-horse-hill-campground/" },
      { label: "DOC: Aoraki Mount Cook National Park", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/aoraki-mount-cook-national-park/" },
      { label: "NZTA Waka Kotahi: Journey Planner", url: "https://www.journeys.nzta.govt.nz/" },
      { label: "Mackenzie District Council: freedom camping", url: "https://www.mackenzie.govt.nz/" },
    ],
  }),
  a({
    slug: "dunedin-to-queenstown-drive-guide",
    publishAt: "2026-12-28",
    title: "Dunedin to Queenstown Drive 2027: Central Otago Route, Stops and Camping",
    description: "Dunedin to Queenstown is about 285 km and 4 hours via Lawrence, Roxburgh, Alexandra and Cromwell, or 330 km through Middlemarch and the rail trail towns. Routes, stops, fuel and camping.",
    category: "Road trips",
    region: "Otago",
    places: ["Dunedin", "Milton", "Lawrence", "Roxburgh", "Alexandra", "Cromwell", "Queenstown"],
    imageAlt: "The State Highway 8 bridge over the Clutha River at Alexandra in Central Otago, with autumn trees reflected in the water",
    related: ["dunedin-3-days-campervan", "camping-in-queenstown", "christchurch-to-dunedin-drive-guide", "freedom-camping-dunedin-2026", "freedom-camping-queenstown-lakes-2026", "new-zealand-driving-day-planner"],
    hubs: ["camping/otago"],
    intro:
      "Dunedin to Queenstown is about 285 km and takes about 4 hours without stops, by OSRM routing on OpenStreetMap data. The usual route heads south-west on State Highway 1 to Milton, then inland on State Highway 8 through Lawrence, Roxburgh, Alexandra and Cromwell, following the Clutha River through Central Otago's orchards, and on through the Kawarau Gorge to Queenstown. A slower alternative goes through Middlemarch and the Maniototo. Below are both routes, the stops, fuel and where to camp.",
    sections: [
      s("Two routes from Dunedin", [
        "The main route is State Highway 1 to Milton, then State Highway 8 inland through Lawrence, the old gold town, Roxburgh and Alexandra to Cromwell, and State Highway 6 through the Kawarau Gorge to Queenstown. It is about 285 km, mostly two-lane highway with passing lanes, and the fastest way to Queenstown.",
        "The northern alternative takes State Highway 87 through Outram and Middlemarch, then crosses the Maniototo through Ranfurly to Alexandra, where it joins the main route. It is about 330 km and 4.7 hours, but it follows the Otago Central Rail Trail and passes some of the emptiest, most beautiful country in the South Island.",
      ], ["Main route: about 285 km and 4 hours", "Via Middlemarch: about 330 km", "Both meet at Alexandra"], {
        caption: "Legs on the main route. Distances and driving times from OSRM routing on OpenStreetMap data, computed 19 December 2026, rounded.",
        head: ["Leg", "Distance", "Driving time"],
        rows: [
          ["Dunedin to Milton", "About 55 km", "About 45 min"],
          ["Milton to Lawrence", "About 35 km", "About 30 min"],
          ["Lawrence to Roxburgh", "About 60 km", "About 45 min"],
          ["Roxburgh to Alexandra", "About 40 km", "About 35 min"],
          ["Alexandra to Cromwell", "About 35 km", "About 30 min"],
          ["Cromwell to Queenstown", "About 60 km", "About 50 min"],
        ],
      }),
      s("Stops on the way", [
        "Lawrence was the site of Otago's first gold rush in 1861, and Gabriels Gully just outside town tells the story. Roxburgh and the Teviot Valley are fruit country, with roadside stalls selling cherries and apricots in summer. Alexandra and Clyde sit at the heart of Central Otago, with the Clyde Dam and the start of the rail trail.",
        "Cromwell's heritage precinct sits on the shore of Lake Dunstan, and the fruit stalls on the way into town are a summer stop of their own. The Kawarau Gorge has wineries and the Kawarau Bridge before the road reaches Queenstown.",
      ], ["Lawrence for the gold rush story", "Fruit stalls in summer", "Cromwell and Lake Dunstan"]),
      s("Fuel, weather and winter", [
        "Fuel is easy on the main route, with stations at Milton, Lawrence, Roxburgh, Alexandra and Cromwell. On the Middlemarch route, fill up in Dunedin or Mosgiel, because the towns across the Maniototo are small.",
        "Central Otago has the most extreme climate in New Zealand: hot, dry summers and cold winters with frost, fog and black ice in the gorges. In winter, drive the Roxburgh and Kawarau gorges in daylight, carry chains in a campervan, and check NZTA's Journey Planner before you leave.",
      ], ["Fuel in every town on the main route", "Frost and black ice in winter", "Drive the gorges in daylight"]),
      s("Where to camp on the way", [
        "Lawrence, Roxburgh, Alexandra and Cromwell all have holiday parks or motor camps, and the lakeside camps around Lake Dunstan near Cromwell are popular in summer. DOC and the council run reserves and campsites along the Clutha and around the lakes.",
        "Queenstown is expensive and busy, so many people stay at Cromwell or Frankton and drive in. Freedom camping is tightly limited in Queenstown Lakes and Dunedin, so check the Queenstown Lakes and Dunedin freedom camping guides before you plan a free night.",
      ], ["Holiday parks in every town", "Stay at Cromwell and drive in", "Freedom camping is tightly limited"]),
      s("Planning the Queenstown drive in KiwiCamping", [
        "Add Lawrence, Alexandra, Cromwell and Queenstown to a trip in KiwiCamping and it shows the distance between each stop and a forecast at each one. The map shows the holiday parks, DOC campsites, freedom camping notices and dump stations in Central Otago, so you can pick where to sleep before you reach the busy end.",
        "Set the trip up before you leave Dunedin in case signal drops in the gorges: saved places and their details stay readable on the phone, and the map, routing and weather come back when you have coverage again. KiwiCamping runs on iPhone and is free to download, with in-app purchases.",
      ], ["Add each stop in order", "Forecast at each stop", "Compare campsites before Queenstown"], undefined, true),
    ],
    faq: [
      ["How long is the drive from Dunedin to Queenstown?", "About 285 km and 4 hours of driving via Milton, Lawrence, Roxburgh, Alexandra and Cromwell, without stops."],
      ["What is the most scenic route from Dunedin to Queenstown?", "State Highway 87 through Middlemarch and the Maniototo, which follows the Otago Central Rail Trail. It is about 330 km and 4.7 hours."],
      ["Is the drive from Dunedin to Queenstown safe in winter?", "Yes with care. Frost, fog and black ice are common in the gorges, so drive in daylight, carry chains in a campervan and check NZTA's Journey Planner."],
    ],
    sources: [
      { label: "OSRM routing on OpenStreetMap data (computed 19 December 2026)", url: "https://project-osrm.org/" },
      { label: "NZTA Waka Kotahi: Journey Planner", url: "https://www.journeys.nzta.govt.nz/" },
      { label: "Central Otago NZ: towns and places", url: "https://www.centralotagonz.com/" },
      { label: "Otago Central Rail Trail", url: "https://www.otagocentralrailtrail.co.nz/" },
      { label: "Queenstown Lakes District Council: freedom camping", url: "https://www.qldc.govt.nz/" },
    ],
  }),
];
