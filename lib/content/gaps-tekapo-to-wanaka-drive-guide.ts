import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * The Tekapo to Wānaka drive, written on 23 December 2026. Every fee, time and rule is from the pages
 * in `sources`, read that day; distances and times are OSRM routing on OpenStreetMap data computed
 * that day. docs/growth/seasonal/tekapo-to-wanaka-drive-guide-facts.md records what each page said.
 */
export const faq = [
  ["How long does it take to drive from Tekapo to Wānaka?", "About 2 h 35 by car without stops, for about 201 km on State Highways 8 and 8A through Twizel, Ōmārama, the Lindis Pass and Tarras. Allow longer in a campervan, and most of a day if you stop for the Clay Cliffs and lunch."],
  ["Is the drive from Tekapo to Wānaka difficult?", "Not in dry summer weather. It is sealed highway with one high point, the Lindis Pass at 971 m. Snow can reach the roadside there for much of the year, so check NZTA's Journey Planner before a winter drive."],
  ["Is there a bus from Tekapo to Wānaka?", "Check InterCity's booking page for your date and see whether you change on the way. Its Tekapo stop is outside the Dark Sky Project building at 1 Motuariki Lane, and in Wānaka it stops on the lakefront at 100 Ardmore Street."],
  ["Can you camp for free between Tekapo and Wānaka?", "Yes. DOC's Ahuriri Bridge and Lindis Pass Historic Hotel campsites are free and take tents, and Pines Camp near Lake Pūkaki is free for self-contained vehicles. None of the three takes bookings."],
  ["Should you go to Wānaka via Mount Cook?", "Only with a night to spare or an early start. Going to Aoraki Mount Cook Village first makes the day about 312 km and 4 hours of driving by car, before any walking."],
] as const;

export const article = a({
  slug: "tekapo-to-wanaka-drive-guide",
  publishAt: "2027-01-28",
  title: "Tekapo to Wānaka Drive 2027: 201 km, Lindis Pass, Stops and Camping",
  description: "Tekapo to Wānaka is about 201 km and 2 h 35 by car over the Lindis Pass. What to stop for, a one-day plan, the free camps and what two people pay for a site.",
  category: "Road trips",
  region: "Canterbury and Otago",
  places: ["Lake Tekapo", "Lake Pūkaki", "Twizel", "Ōmārama", "Lindis Pass", "Tarras", "Albert Town", "Wānaka"],
  imageAlt: "A sealed road winding along the floor of a dry valley in the Lindis Pass, below rounded brown tussock hills and long streaks of cloud",
  related: ["camping-in-wanaka", "tekapo-to-queenstown-drive-guide", "camping-in-twizel", "camping-in-tekapo", "freedom-camping-wanaka", "freedom-camping-twizel", "queenstown-to-wanaka-drive-guide", "wanaka-haast-pass-route", "winter-driving-new-zealand-campervan"],
  hubs: ["camping/canterbury", "camping/otago"],
  intro:
    "Tekapo to Wānaka is about 201 km and 2 h 35 by car, south through Twizel and Ōmārama, over the Lindis Pass and in by Tarras, and a campervan needs longer. It is an easy day with room for two good stops: lunch at the salmon farm by Twizel and an hour at the Clay Cliffs. The one long detour worth thinking about is Aoraki Mount Cook, and that needs most of a day on its own.",
  sections: [
    s("Distance, drive time and the route", [
      "Follow State Highway 8 from Tekapo to Tarras, then take State Highway 8A and State Highway 6 into Wānaka. There is no shorter sealed choice worth taking: the other way most people consider is down to Cromwell and back up, which adds about 50 km and 40 minutes.",
      "Twizel is the sensible place to fill the tank and buy food. After Ōmārama the road climbs into the hills and there is little to buy until the other side. Times here are for a car with no stops.",
    ], ["SH8, then 8A and 6", "About 201 km in all", "Fill up in Twizel"], {
      caption: "By car from central Tekapo to central Wānaka, from OSRM routing on OpenStreetMap data computed on 23 December 2026, rounded. Allow longer in a campervan.",
      head: ["Leg", "Distance", "Driving time"],
      rows: [
        ["Tekapo to Twizel, past Lake Pūkaki", "About 58 km", "About 45 min"],
        ["Twizel to Ōmārama", "About 31 km", "About 25 min"],
        ["Ōmārama to Tarras, over the Lindis Pass", "About 78 km", "About 1 h"],
        ["Tarras to Wānaka", "About 36 km", "About 30 min"],
        ["Tekapo to Wānaka", "About 201 km", "About 2 h 35"],
        ["Tekapo to Wānaka via Cromwell", "About 250 km", "About 3 h 15"],
      ],
    }),
    s("A one-day plan that works", [
      "Leave Tekapo by 9 am and you can stop properly and still be in Wānaka by mid-afternoon. Pull in at Lake Pūkaki for the view up to the mountain, have an early lunch near Twizel, detour to the Clay Cliffs from Ōmārama, then cross the Lindis Pass in one go with a photo stop near the top.",
      "If you only want one stop, make it the Clay Cliffs on a clear day and the salmon farm on a wet one. With two nights to share between the towns, sleep one in Tekapo and one in Wānaka and drive through: there is no need for a night in the middle unless you want Aoraki. Our camping in Tekapo guide covers the night before you set off.",
    ], ["Start by 9 am", "Two stops is plenty", "No night needed on the way"]),
    s("What to stop for between Twizel and Ōmārama", [
      "High Country Salmon, 3 km south of Twizel on State Highway 8, is the easy food stop. You can feed the salmon, buy from the fish shop or eat at its floating restaurant, which is open 9 am to 8 pm daily. The fish shop and visitor activities close at 7 pm, and everything closes on Christmas Day.",
      "The Ōmārama Clay Cliffs are the best short walk near the road: tall silt pinnacles and narrow gullies, about 15 minutes' drive from the township along Quailburn Road and then the unsealed Henburn Road. They are on private land, and the fee is $5 a car in an honesty box at the gate, so carry cash. The track is short but steady, on loose scree and gravel, and is not suited to anyone with limited mobility. Check your hire agreement before you take a rental van down a gravel road.",
      "Hot Tubs Ōmārama, on State Highway 8 at 29 Omarama Avenue, has private wood-fired tubs from late morning into the evening. A 90 minute session is $100 for one adult and $120 for two, with $25 for each child under 15 and towels included. It makes more sense as an evening if you are staying the night than as a stop on the way through.",
    ], ["Salmon: 3 km south of Twizel", "Clay Cliffs: $5 a car, cash", "Hot tubs: $120 for two"]),
    s("Crossing the Lindis Pass", [
      "The Lindis Pass is the high point of the drive, a saddle at 971 m between the Ahuriri and Lindis valleys, and the reason many people choose this road. The hills on both sides are covered in snow tussock, part of a conservation area beside the highway, and most people stop for a look and a photo before driving on. Use a proper pull-off and do not stop on the shoulder of a bend.",
      "Expect snow at any time in the colder months, often down to the roadside. Check NZTA's Journey Planner on the morning, carry chains in winter and read our winter driving guide if you have never fitted them. In January the issue is more likely to be heat and glare than ice, with no shade on the open slopes.",
      "On the far side the road follows the Lindis River down to Tarras, where State Highway 8 carries on to Cromwell and State Highway 8A turns off for Wānaka. Take the Wānaka turn. Queenstown drivers stay on for Cromwell, and our Tekapo to Queenstown drive guide covers that half.",
    ], ["971 m at the saddle", "Check NZTA in winter", "Turn for Wānaka at Tarras"]),
    s("Camps on the way and what they cost", [
      "For a free night, use DOC's Ahuriri Bridge campsite, 3 km north of Ōmārama beside State Highway 8. It has 30 non-powered sites under willows, a four night limit, no dogs and no fires, and the gravel access can be cut by flooding. DOC's Lindis Pass Historic Hotel campsite is also free, with 16 sites by the river, but it is 6 km down narrow, steep gravel on Old Faithful Road and not for large campervans.",
      "Land Information New Zealand's Pines Camp near Lake Pūkaki takes self-contained vehicles only, with toilets, no tents, no fires and no more than three nights in a calendar month. Council rules around Twizel are set out in our freedom camping in Twizel guide. For power and hot showers halfway, Ōmārama Top 10 is the obvious park, and our camping in Twizel guide compares the parks and DOC camps further back.",
    ], ["Ahuriri Bridge: free, tents fine", "Lindis hotel site: not for big vans", "Pines Camp: self-contained only"], {
      caption: "Price for two adults for one night. Holiday park prices with a figure are for 2 February 2027, or the park's published rate, checked on 23 December 2026. Other dates differ.",
      head: ["Camp", "Where", "Unpowered", "Powered"],
      rows: [
        ["Pines Camp (LINZ)", "Lake Pūkaki", "Free, vehicles only", "No power"],
        ["Ahuriri Bridge (DOC)", "3 km north of Ōmārama", "Free", "No power"],
        ["Ōmārama Top 10", "Ōmārama", "$59", "$68"],
        ["Lindis Pass Historic Hotel (DOC)", "6 km off SH8", "Free", "No power"],
        ["Albert Town Campground", "About 6 km from Wānaka", "Pay at the entrance", "No power"],
        ["Hampshire Holiday Parks, Wānaka", "In town", "Ask the park", "$80"],
        ["Outlet Camp", "About 6 km from Wānaka", "$44", "$50"],
      ],
    }),
    s("Where to stay when you reach Wānaka", [
      "Choose a town park if you want to walk to dinner, Outlet Camp for a quieter and cheaper night near the lake outlet, and Albert Town if you carry your own water and want the river. Albert Town takes no bookings: you pay by EFTPOS at the entrance and pick a spot, and there is no power or shower. Dogs are welcome on a lead.",
      "Book the holiday parks ahead for late January and Waitangi weekend. Our camping in Wānaka guide compares the parks, Glendhu Bay, Lake Hāwea and the DOC campsites, with their dog rules. Self-contained travellers should read our freedom camping in Wānaka guide before parking up for the night.",
      "With a few hours to fill on arrival, walk the lakefront, or take children to Puzzling World, where the maze and illusion rooms together cost $32.50 an adult, $23.50 a child aged 5 to 15 and $99 for a family of two adults and two children.",
    ], ["Town park for dinner on foot", "Albert Town: no bookings", "Book ahead for Waitangi weekend"]),
    s("The Aoraki Mount Cook detour, and going the other way", [
      "Adding Aoraki turns a short day into a long one: Tekapo to Wānaka by way of Aoraki Mount Cook Village is about 312 km and 4 h of driving by car. The road in runs along Lake Pūkaki and comes back out the same way. To walk the Hooker Valley as well, leave early or sleep near the mountain and drive to Wānaka the next day. Our Christchurch to Tekapo and Aoraki guide covers the area.",
      "Driving Wānaka to Tekapo, the times are about the same in reverse. From Wānaka, the road also carries on north to Makarora and the West Coast, which our Wānaka and Haast Pass guide follows, or south to Queenstown, in our Queenstown to Wānaka guide.",
    ], ["Aoraki detour: 312 km, 4 h", "Same road both ways", "Haast and Queenstown from Wānaka"]),
    s("Planning Tekapo to Wānaka in KiwiCamping", [
      "From Tekapo across to Wānaka, the KiwiCamping map marks where to sleep, whether at a holiday park or a DOC site, and where to empty a tank. Add Tekapo, Twizel, Ōmārama and Wānaka as stops in order and the trip shows the distance between each pair and a forecast for each, which tells you which day to save for the Clay Cliffs.",
      "It does not take bookings or report road closures, so book with each park and check NZTA before you leave. It is an iPhone app.",
    ], ["Stops in driving order", "Forecast at each stop", "Check NZTA for closures"], undefined, true),
  ],
  faq,
  sources: [
    { label: "OSRM routing on OpenStreetMap data (computed 23 December 2026)", url: "https://project-osrm.org/" },
    { label: "High Country Salmon", url: "https://www.highcountrysalmon.co.nz/" },
    { label: "Waitaki tourism: Ōmārama Clay Cliffs", url: "https://waitakinz.com/explore/clay-cliffs/" },
    { label: "Hot Tubs Ōmārama: pricing", url: "https://www.hottubsomarama.co.nz/pricing" },
    { label: "Tourism New Zealand: Lindis Pass", url: "https://www.newzealand.com/nz/feature/lindis-pass/" },
    { label: "DOC: Ahuriri Bridge Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/omarama-area/things-to-do/ahuriri-bridge-campsite/" },
    { label: "DOC: Lindis Pass Historic Hotel campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/otago/places/lindis-valley-area/things-to-do/lindis-pass-historic-hotel-campsite/" },
    { label: "LINZ: camping areas in Central Otago and South Canterbury", url: "https://www.linz.govt.nz/products-services/camping-areas/camping-areas-central-otago-and-south-canterbury" },
    { label: "Ōmārama TOP 10 Holiday Park: online booking", url: "https://bookingsap.newbook.cloud/online/omarama_top_10_holiday_park" },
    { label: "Hampshire Holiday Parks: Albert Town Campground", url: "https://hampshireholidayparks.co.nz/park/albert-town-campground" },
    { label: "Hampshire Holiday Parks, Wānaka: online booking", url: "https://book.hampshireholidayparks.co.nz/?chain=36556&hotel=99695" },
    { label: "Outlet Camp Wānaka", url: "https://outletcampwanaka.nz/" },
    { label: "Puzzling World: prices", url: "https://www.puzzlingworld.co.nz/prices-and-deals/" },
    { label: "InterCity: bus from Tekapo to Queenstown (Tekapo stop)", url: "https://www.intercity.co.nz/south-island-buses/bus-tekapo-to-queenstown" },
    { label: "InterCity: bus from Wānaka to Queenstown (Wānaka stop)", url: "https://www.intercity.co.nz/south-island-buses/bus-wanaka-to-queenstown" },
  ],
});

export default article;
