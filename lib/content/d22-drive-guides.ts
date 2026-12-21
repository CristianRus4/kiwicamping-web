import { makeArticle as a, type Article, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Two drive guides written on 22 December 2026. Distances and times are OSRM routing on OpenStreetMap
 * data computed that day; every fee, rule and date is from the pages in each guide's `sources`, and
 * docs/growth/seasonal/drive-guides-2026-12-22-facts.md records what each page said.
 */
export const d22DriveArticles: Article[] = [
  a({
    slug: "queenstown-to-wanaka-drive-guide",
    publishAt: "2027-01-05",
    title: "Queenstown to Wānaka Drive 2027: Crown Range or Cromwell, Time, Stops and Camping",
    description: "By car, Queenstown to Wānaka is 67 km and about 1 h 15 over the Crown Range, or 114 km and about 1 h 35 via Cromwell. Allow longer in a campervan. Which road, where to stop and camp.",
    category: "Road trips",
    region: "Otago",
    places: ["Queenstown", "Arrow Junction", "Cardrona", "Cromwell", "Lowburn", "Albert Town", "Wānaka"],
    imageAlt: "A view from the Crown Range Road over the farmland and trees of the valley near Lake Hayes, with the road curving below and snow-dusted mountains in the distance",
    related: ["camping-in-queenstown", "freedom-camping-wanaka", "freedom-camping-queenstown-lakes-2026", "wanaka-haast-pass-route", "queenstown-glenorchy-camping", "camping-base-roys-peak-wanaka", "queenstown-to-franz-josef-drive-guide"],
    hubs: ["camping/otago", "freedom-camping/wakatipu"],
    intro:
      "The Crown Range is the short way from Queenstown to Wānaka, about 67 km and 1 h 15 by car, but in a hired campervan the road through the Kawarau Gorge and Cromwell, about 114 km and 1 h 35 by car, is the one to plan on, and either takes longer in a campervan. Britz, for one, does not let its campervans onto the Crown Range Road, and when there is snow or ice the Crown Range needs chains and its gates can close. This guide gives the real distances, what each road is like, where to stop, where to camp on the way and at Wānaka, and what changes in summer.",
    sections: [
      s("Which road to take in a campervan", [
        "Take the Cromwell road if you are in a hire campervan, towing, or driving when snow or ice is forecast. Take the Crown Range in your own campervan, in dry weather, when you want the shorter drive and the view back over the Wakatipu basin.",
        "Your hire agreement settles it more often than the road does. Britz lists the Crown Range Road among the roads its campervans must not use, and other operators write their own lists, so read yours before you turn off State Highway 6 at Arrow Junction. Set the route in your maps app before you leave, because it will not know what your agreement says.",
      ], ["Cromwell road for hire campervans", "Crown Range saves 47 km", "Read your hire agreement first"], {
        caption: "Central Queenstown to central Wānaka by car without stops, from OSRM routing on OpenStreetMap data computed on 22 December 2026, rounded. Allow longer in a campervan.",
        head: ["Route", "Distance", "Driving time"],
        rows: [
          ["Crown Range, via Arrow Junction and Cardrona", "About 67 km", "About 1 h 15"],
          ["Kawarau Gorge and Cromwell, via Luggate", "About 114 km", "About 1 h 35"],
          ["Queenstown to Cromwell", "About 60 km", "About 50 min"],
          ["Cromwell to Wānaka", "About 54 km", "About 45 min"],
        ],
      }),
      s("The Crown Range road", [
        "The Crown Range Road leaves State Highway 6 at Arrow Junction, climbs out of the Wakatipu basin and drops into the Cardrona valley, from where it runs on to Wānaka. It is a council road, so the Queenstown Lakes District Council runs its winter reports, and any closure also shows on NZTA's Journey Planner.",
        "The stop is Cardrona Hotel, one of the oldest hotels in the country, with a restaurant and a beer garden beside the road. On 22 December 2026 its website said it is closed on Christmas Day and open again from noon on Boxing Day.",
      ], ["Leaves State Highway 6 at Arrow Junction", "Cardrona Hotel is the stop", "A council road with its own winter reports"]),
      s("Chains, gates and the winter rule", [
        "From winter 2026 a driver who does not fit chains in snowy or icy conditions on a council road can be fined $750 under the council's traffic and parking rules, and Police issue the fine. The council says to fit chains when snow is settling on the road, when a chains required sign is showing, or when Police or road staff tell you to.",
        "The council also warns that the gates on the Crown Range Road can be closed in severe weather. It emails a winter road report between 6.30 am and 7 am and runs a webcam at the summit, so look before you commit. If the gates are shut or you have no chains, the Cromwell road is the usual way round, and our winter driving guide covers what to carry.",
      ], ["$750 fine for not fitting chains", "Gates can close in severe weather", "Check the summit webcam"]),
      s("The Cromwell road: Kawarau Gorge and Lake Dunstan", [
        "From Frankton, State Highway 6 runs east past Arrow Junction and through the Kawarau Gorge, where AJ Hackett runs the Kawarau Bridge Bungy, to Cromwell, about 60 km and 50 minutes from Queenstown. Cromwell is renowned as the stone fruit capital of New Zealand, and its Heritage Precinct beside Lake Dunstan holds reconstructed 1860s gold-rush buildings, shops, cafes and a seasonal market.",
        "From Cromwell the road runs north through Lowburn and Luggate to Albert Town and Wānaka, about 54 km and 45 minutes in all. It is the easier road, without the climb, which is why it is the one for a large motorhome.",
      ], ["Gorge, Cromwell, Luggate, Albert Town", "Cromwell is the halfway stop", "Easier for a large motorhome"]),
      s("Where to camp on the way", [
        "Land Information New Zealand runs a free camping area at Lowburn, on State Highway 6 near Cromwell. It has toilets, allows 3 nights in each calendar month and takes self-contained vehicles, but not tents. There are no bookings, so it is first come, first served.",
        "At the Wānaka end, Albert Town Campground sits beside the Clutha and Hāwea rivers, 10 minutes from Wānaka. You pay by EFTPOS at the entrance and pick your own spot. There are no bookings, power, showers or laundry, and dogs are welcome on a lead.",
        "Council land is a different matter. Our freedom camping in Wānaka guide lists the car parks the council allows, for certified self-contained vehicles only.",
        "On the Queenstown side the same council rules apply, as our freedom camping in Queenstown Lakes guide sets out. The council consulted on changes to its Wānaka sites in 2026, so check its interactive map on the night.",
      ], ["Lowburn: free, toilets, no tents", "Albert Town: no bookings, pay at the gate", "Council car parks: self-contained only"]),
      s("What changes in summer", [
        "The chains rule only bites when there is snow or ice, so in a dry summer the Crown Range comes down to your hire terms and how you feel about the bends. Cromwell's own website puts cherry picking among the summer things to do.",
        "Albert Town has its own summer rules. Between 20 December and 3 January wristbands must be worn at all times, the Clutha side takes campers aged 21 or over unless they are with a parent or guardian, and the Hāwea side is for family groups only. Bookings are still not taken, so arrive early in the day.",
      ], ["Wristbands at Albert Town to 3 January", "Cherries in Cromwell", "Arrive early in the day"]),
      s("Making it a loop", [
        "If your agreement allows the Crown Range, go over it one way and back through Cromwell. The two roads together are about 181 km and 2 h 50 of driving by car, with Cardrona on one leg and Cromwell on the other, and a night in Wānaka between them.",
        "From Wānaka the highway carries on to the Haast Pass and the West Coast, and our Queenstown to Franz Josef guide takes the whole of that drive.",
      ], ["Over one way, back the other", "About 181 km in all", "Wānaka is the natural night"]),
      s("Planning Queenstown to Wānaka in KiwiCamping", [
        "KiwiCamping maps the holiday parks, DOC campsites and dump stations around Queenstown, Arrowtown, Cromwell and Wānaka. Add the stops in order and the trip shows the distance between each pair and a forecast for each, which helps when the summit is in cloud and you are choosing a road.",
        "The app does not know about closures or your hire terms, so check the council's winter report and your agreement. It is an iPhone app, free to download with in-app purchases.",
      ], ["Stops in driving order", "Forecast at each stop", "Check closures with the council"], undefined, true),
    ],
    faq: [
      ["Which is better from Queenstown to Wānaka, the Crown Range or Cromwell?", "By car the Crown Range is shorter, about 67 km and 1 h 15, and the Cromwell road is about 114 km and 1 h 35 and is easier for a large vehicle. Hire campervans often have to use Cromwell, so check your agreement."],
      ["Do I need chains on the Crown Range?", "Only when conditions call for them. The council fines drivers $750 for not fitting chains in snowy or icy conditions, and the gates can close in severe weather, so check its winter road report."],
    ],
    sources: [
      { label: "OSRM routing on OpenStreetMap data (computed 22 December 2026)", url: "https://project-osrm.org/" },
      { label: "QLDC: winter road reports and snow chain requirements", url: "https://www.qldc.govt.nz/services/transport-and-parking/winter-road-reports" },
      { label: "QLDC: motorists reminded to carry and fit chains", url: "https://www.qldc.govt.nz/2026/may/motorists-reminded-to-carry-and-fit-chains-as-new-winter-enforcement-begins" },
      { label: "Britz: road restrictions in New Zealand", url: "https://britz.com/nz/en/travel-info/road-restrictions" },
      { label: "LINZ: camping areas in Central Otago", url: "https://www.linz.govt.nz/crown-property/types-crown-property/camping-areas" },
      { label: "Hampshire Holiday Parks: Albert Town Campground", url: "https://hampshireholidayparks.co.nz/park/albert-town-campground" },
      { label: "Cardrona Hotel", url: "https://www.cardronahotel.co.nz/" },
      { label: "Cromwell: history and heritage", url: "https://www.cromwell.org.nz/" },
    ],
  }),
  a({
    slug: "picton-to-nelson-drive-guide",
    publishAt: "2027-01-06",
    title: "Picton to Nelson Drive 2027: Queen Charlotte Drive or SH6, Time, Stops and Camping",
    description: "By car, Picton to Nelson is 107 km and about 1 h 55 by Queen Charlotte Drive, or 143 km and about 2 h 10 through Blenheim. Allow longer in a campervan. Which road, where to stop and camp.",
    category: "Road trips",
    region: "Marlborough and Nelson",
    places: ["Picton", "Momorangi Bay", "Blenheim", "Havelock", "Pelorus Bridge", "Rai Valley", "Whangamoa Saddle", "Nelson"],
    imageAlt: "Calm blue water of the Grove Arm in Queen Charlotte Sound beyond native bush and tall grass, with forested hills and a band of low cloud behind",
    related: ["freedom-camping-picton", "cook-strait-ferry-campervan-guide", "top-of-the-south-itinerary-nelson-golden-bay-marlborough", "freedom-camping-nelson", "abel-tasman-coast-track-campsites-2026-27", "nelson-abel-tasman-golden-bay", "christchurch-to-nelson-drive-guide", "freedom-camping-marlborough-2026"],
    hubs: ["camping/marlborough", "camping/nelson-tasman"],
    intro:
      "From Picton to Nelson, take Queen Charlotte Drive if you have daylight and a vehicle under 12.6 metres, about 107 km and 1 h 55 by car, and take State Highway 1 and 6 through Blenheim if you land late or drive something longer, about 143 km and 2 h 10 by car. Allow longer in a campervan on either. The two roads meet at Havelock, so the choice is only about how you get from Picton to Havelock. This guide gives the real times, what each road is like, where to stop, where to camp on the way and in Nelson, and what changes in summer.",
    sections: [
      s("Queen Charlotte Drive or State Highway 6", [
        "Queen Charlotte Drive follows the water to Havelock and is the better drive. State Highway 1 to Blenheim and then State Highway 6 is the easier one, and the one to use at night, in rain, or in anything long. From Havelock the road to Nelson is the same either way.",
        "Queen Charlotte Drive has a length limit. Marlborough District Council's page says an overlength permit is needed for vehicles over 12.6 metres between Linkwater and Picton, and DOC's page for Momorangi Bay warns of speed restrictions, traffic signals, one-way sections and roadworks at any time. Check NZTA's Journey Planner on the day.",
      ], ["Same road from Havelock", "Queen Charlotte Drive: under 12.6 metres", "Blenheim road for night or rain"], {
        caption: "Central Picton to central Nelson by car without stops, from OSRM routing on OpenStreetMap data computed on 22 December 2026, rounded. Allow longer in a campervan.",
        head: ["Leg", "Distance", "Driving time"],
        rows: [
          ["Picton to Havelock, Queen Charlotte Drive", "About 35 km", "About 50 min"],
          ["Picton to Havelock, via Blenheim", "About 71 km", "About 1 h"],
          ["Havelock to Nelson, both routes", "About 72 km", "About 1 h 10"],
          ["Picton to Nelson, Queen Charlotte Drive", "About 107 km", "About 1 h 55"],
          ["Picton to Nelson, via Blenheim", "About 143 km", "About 2 h 10"],
        ],
      }),
      s("Queen Charlotte Drive", [
        "The road follows the Sounds from Picton to Havelock, at the head of Pelorus Sound. Momorangi Bay is the stop, 13 km from Picton and 17 km from Havelock according to DOC, with a beach, a jetty and a short walk to a glow-worm habitat that joins the Link path between Picton and Havelock.",
        "Give it a clear head and daylight. It is slow, and a campervan driver who has just come off the Cook Strait ferry is better off on the Blenheim road or in bed in Picton.",
      ], ["Momorangi Bay is the stop", "Joins the Link path to Havelock", "Daylight only after the ferry"]),
      s("The road through Blenheim", [
        "State Highway 1 takes you to Blenheim, 28 km and about 25 minutes from Picton, and State Highway 6 then runs through Renwick and up the Kaituna valley to Havelock. It is the road to use for a late ferry, and it passes through the wine country if you want a lunch stop.",
        "From Havelock both routes share State Highway 6 past Pelorus Bridge and Rai Valley, over the Rai Saddle and then the Whangamoa Saddle, and down to Nelson. DOC's history of the area notes that this route over the Whangamoa and Rai Saddles opened in 1885.",
      ], ["Blenheim is 28 km from Picton", "Renwick and the Kaituna valley to Havelock", "Shared road over the Rai and Whangamoa Saddles"]),
      s("Havelock and Pelorus Bridge", [
        "Havelock sits at the head of Pelorus Sound and calls itself the Greenshell mussel capital of the world. Its main street has galleries, cafes and food places, so it is the natural lunch stop.",
        "Pelorus Bridge Scenic Reserve is midway between Blenheim and Nelson on State Highway 6, 18 km west of Havelock, in one of the last stands of river flat forest in Marlborough. Short walks start at the campground. Dogs, fires and mountain bikes are not allowed in the reserve, and DOC warns of wasps on the beech trunks in late summer and autumn.",
      ], ["Mussels at Havelock", "Pelorus Bridge is 18 km on", "No dogs or fires in the reserve"]),
      s("Where to camp on the way", [
        "DOC's Pelorus Bridge Campground has 40 non-powered and 14 powered sites on the Te Hoiere/Pelorus River, and bookings are required. DOC's page, read on 22 December 2026, lists $27 for an adult a night from 26 December to 8 February and $25 from 9 February, with children half price. Powered sites are for campervans and caravans with a current electrical warrant, and the campsite can flood in heavy rain.",
        "Momorangi Bay Campground has 36 non-powered and 100 powered sites, also by booking. It is not suitable for a ferry arrival after 8 pm or a departure before 7 am, and DOC points those travellers to Whatamango Bay, 15 minutes from the ferry terminal, with 50 non-powered sites at $15 an adult. Dogs are not allowed at any of the three.",
        "Picton does not allow freedom camping in its car parks, as our freedom camping in Picton guide explains, so a first night off the ferry means a holiday park or one of these DOC sites.",
      ], ["Pelorus Bridge: book, no dogs", "Momorangi: not for late arrivals", "Whatamango: 15 minutes from the ferry"]),
      s("Nelson and the last night", [
        "Of Nelson's holiday parks, Tāhuna Beach at 70 Beach Road is the big beachside one, 54 acres next to Tāhunanui Beach and on land a camp association has cared for since 1926, with unpowered campsites and cabins. Book it in summer.",
        "Council car parks in the centre are the other option for a certified self-contained vehicle, with short stays, as our freedom camping in Nelson guide sets out.",
        "From Nelson the road goes on to Abel Tasman and Golden Bay.",
        "Heading south instead, our Christchurch to Nelson guide covers the roads.",
      ], ["Tāhuna Beach Holiday Park", "Council car parks are limited", "Onward to Abel Tasman"]),
      s("What changes in summer", [
        "DOC's peak season runs from 26 December to 8 February, with higher fees and, at Pelorus Bridge and Momorangi Bay, a minimum fee of two adults a site over the Christmas and New Year weeks. DOC asks you to book well ahead from 1 December to 28 February and over public holiday weekends.",
        "Between 24 and 31 December Pelorus Bridge asks for a minimum stay of 3 nights, so a single night there is not possible in that week. Same-day online booking stays open until 8 pm if sites remain, but do not count on it.",
      ], ["Peak season 26 December to 8 February", "3-night minimum at Pelorus Bridge, 24 to 31 December", "Book well ahead"]),
      s("Planning Picton to Nelson in KiwiCamping", [
        "KiwiCamping maps the holiday parks in Picton, Havelock and Nelson and the DOC campsite at Pelorus Bridge, and its campervan access filter is useful in the Sounds, where many DOC sites can only be reached by boat or on foot. Add the stops in order and the trip shows the distance between each and a forecast for each.",
        "It does not take bookings or track closures, so book DOC sites with DOC and check NZTA before the drive. It is an iPhone app, free to download with in-app purchases.",
      ], ["Stops in driving order", "Campervan access filter", "Book DOC sites with DOC"], undefined, true),
    ],
    faq: [
      ["Which road is better from Picton to Nelson?", "By car, Queen Charlotte Drive is the better drive at about 107 km and 1 h 55, but it has a 12.6 metre vehicle limit and many bends. State Highway 1 and 6 through Blenheim is about 143 km and 2 h 10 and is easier at night or in a long motorhome."],
      ["Where can I camp between Picton and Nelson?", "DOC runs campgrounds at Momorangi Bay, Whatamango Bay and Pelorus Bridge, all by booking, and there are holiday parks in Picton, Havelock and Nelson. Freedom camping is not allowed in Picton's car parks."],
    ],
    sources: [
      { label: "OSRM routing on OpenStreetMap data (computed 22 December 2026)", url: "https://project-osrm.org/" },
      { label: "DOC: Pelorus Bridge Campground", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/marlborough/places/pelorus-bridge-scenic-reserve/things-to-do/campsites/pelorus-bridge-campground/" },
      { label: "DOC: Pelorus Bridge Scenic Reserve", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/marlborough/places/pelorus-bridge-scenic-reserve/" },
      { label: "DOC: Momorangi Bay Campground", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/marlborough/places/queen-charlotte-sound-totaranui-area/things-to-do/campsites/momorangi-campsite/" },
      { label: "DOC: Whatamango Bay Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/marlborough/places/queen-charlotte-sound-totaranui-area/things-to-do/campsites/whatamango-bay-campsite/" },
      { label: "Marlborough District Council: permit information for Queen Charlotte Drive", url: "https://www.marlborough.govt.nz/civil-defence-emergency-management/previous-emergencies-in-marlborough/august-storm-event-2022/kenepuru-permit-and-piloting-information" },
      { label: "Havelock Marlborough", url: "https://www.havelocknz.com/" },
      { label: "Tāhuna Beach Holiday Park", url: "https://www.tahunabeach.co.nz/" },
    ],
  }),
];
