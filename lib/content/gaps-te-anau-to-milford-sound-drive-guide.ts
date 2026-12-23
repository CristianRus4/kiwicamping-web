import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * The Milford Road stop by stop, written on 23 December 2026. Every distance, fee, rule and date is from
 * the pages in `sources`, read that day; docs/growth/seasonal/te-anau-to-milford-sound-drive-guide-facts.md
 * records what each page said and what could not be confirmed.
 */
export const faq = [
  ["How long does it take to drive from Te Anau to Milford Sound?", "About 2 to 2.5 hours by car each way without stops, and longer in a campervan. DOC's advice is to allow 2.5 hours. With short walks, parking and a cruise it fills a whole day."],
  ["Can you drive to Milford Sound yourself in a campervan?", "Yes. State Highway 94 is shared by cars, coaches and campervans. It is narrow and winding after The Divide, the Homer Tunnel is steep, and in winter you may need chains. Check your hire agreement and the road status first."],
  ["Can you stay overnight in a campervan at Milford Sound?", "Only at Milford Sound Lodge, which has 20 powered sites for self-contained vehicles and is typically full from October to April. Otherwise book a DOC campsite on the Milford Road, the nearest being Cascade Creek, about 50 km back."],
  ["Is there fuel on the Milford Road?", "No. There are no fuel stations or shops between Te Anau and Milford Sound, so leave Te Anau with a full tank."],
  ["Is parking free at Milford Sound?", "Mostly no. DOC's car parks cost $3.50 a half hour or $35 a day, and the car park nearer the terminal is $10 an hour before 3 pm. A few free spaces are around Pembroke Drive, 20 to 30 minutes' walk from the terminal."],
  ["Can you take a dog to Milford Sound?", "No. Pets are not allowed in Fiordland National Park, so leave your dog with a carer before you drive the road."],
] as const;

export const article = a({
  slug: "te-anau-to-milford-sound-drive-guide",
  publishAt: "2027-01-26",
  title: "Te Anau to Milford Sound Drive 2027: Stops, Time, Parking and Campsites",
  description: "Te Anau to Milford Sound is 120 km, about 2 to 2.5 hours by car each way. The Milford Road stops in order, DOC campsites at $18 an adult, Milford parking fees and when to leave.",
  category: "Road trips",
  region: "Fiordland",
  places: ["Te Anau", "Eglinton Valley", "Mirror Lakes", "Knobs Flat", "The Divide", "Homer Tunnel", "Milford Sound"],
  imageAlt: "Still water at the Mirror Lakes beside the Milford Road, reflecting cloud and the steep bush covered Earl Mountains, with flax along the banks",
  related: ["queenstown-to-milford-sound-drive-guide", "camping-in-te-anau", "freedom-camping-te-anau", "fiordland-camping-road-trip", "milford-track-2026-27-huts-booking-fees", "routeburn-track-camping-2026-27", "winter-driving-new-zealand-campervan"],
  hubs: ["camping/fiordland"],
  intro:
    "The drive from Te Anau to Milford Sound is 120 km on State Highway 94, about 2 to 2.5 hours each way by car without stops. Give it the whole day, fill the tank in town and leave early enough for Mirror Lakes, the Lake Gunn walk and any wait at the Homer Tunnel before your cruise. To sleep along the way, book one of the seven DOC campsites at $18 an adult.",
  sections: [
    s("How long the drive takes and when to leave", [
      "Allow about 2 to 2.5 hours each way without stops, and more in a campervan. DOC says the journey takes longer than many visitors expect and to allow more time than Google or other journey planners advise. The Homer Tunnel's traffic lights can add up to 20 minutes.",
      "The busiest time for traffic and parking is between 9.30 am and 1.30 pm, mostly from October to April, and DOC suggests arriving after 1.30 pm to avoid the crowds. For a cruise around 3 pm, leave Te Anau by 10 am: that covers the drive, an hour to park and walk to the terminal, and about an hour and a half of stops. Cruise check-in is usually 20 minutes before departure, so confirm it with your operator.",
    ], ["120 km, about 2 to 2.5 hours each way", "Arrive after 1.30 pm for fewer crowds", "Allow an hour to park and walk in"]),
    s("Stops from Te Anau to Milford Sound, in order", [
      "Mirror Lakes, Lake Gunn and The Chasm are the stops for almost everyone, and Key Summit is the one for walkers with half a day. The distances run north from Te Anau, so you can tick them off against your trip meter.",
      "Save the Pops View lookout over the Hollyford Valley for the drive home. At Monkey Creek watch for whio (blue duck) and kea, and do not feed them: human food harms kea.",
    ], ["Mirror Lakes: 10 minutes", "Key Summit: about 3 hours return", "Pops View on the way back"], {
      caption: "Distances along the Milford Road from Te Anau, from DOC's highway brochure and walk pages.",
      head: ["From Te Anau", "Stop", "Time to allow"],
      rows: [
        ["23 km", "Henry Creek, on Lake Te Anau", "A quick look"],
        ["28 km", "Te Anau Downs, where the Milford Track boats leave", "A quick look"],
        ["52 km", "Eglinton Valley information panels", "10 minutes"],
        ["56 km", "Mirror Lakes Walk", "10 minutes, 400 m return"],
        ["62 km", "Knobs Flat, toilets and avalanche displays", "10 minutes"],
        ["About 71 km", "Lake Gunn Nature Walk, by Cascade Creek", "45 minutes, 1.4 km loop"],
        ["83 km", "The Divide, for Key Summit", "3 hours return"],
        ["85 km", "Pops View", "5 minutes"],
        ["87 km", "Marian Corner, turn-off to Lake Marian", "See below"],
        ["99 km", "Homer Tunnel", "Up to 20 minutes' wait"],
        ["About 109 km", "The Chasm Walk", "20 minutes, 400 m return"],
        ["120 km", "Milford Sound / Piopiotahi", "Half a day"],
      ],
    }),
    s("Which short walks are worth the stop", [
      "If you only stop three times, make it Mirror Lakes, Lake Gunn and The Chasm. Mirror Lakes is wheelchair accessible and best on a calm day, when the Earl Mountains sit in the water. The Lake Gunn loop is mostly flat through red beech forest to a stony beach, good with kids, though roots and mud rule out buggies. The Chasm reopened in April 2023 in a shorter form, reaching the edge of the Cleddau River without crossing it, so look for the latest on DOC's page.",
      "With a fine morning and half a day spare, climb from The Divide along the Routeburn Track to Key Summit, about three hours return. Lake Marian is a harder choice: the waterfalls are 10 minutes from the car park, 1 km down the unsealed Hollyford Road, but the lake is another 1 h 30 up a steep, muddy track for fit, experienced walkers, and stinging nettle (ongaonga) grows along it. Humboldt Falls, at the far end of the Hollyford Road, is an easier 30 minute return.",
    ], ["Calm mornings for reflections", "Lake Gunn suits kids", "Lake Marian: trampers only past the falls"]),
    s("DOC campsites on the Milford Road", [
      "Book a DOC site to split the drive: all seven cost $18 an adult and $9 a child a night, so $36 for two, and none takes dogs. You need a booking, no spaces are kept for people who turn up without one, and same day bookings open online until 8 pm if there is room. Freedom camping within 200 m of the road is not allowed.",
      "Choose Cascade Creek if you want the best chance of a space and an early start for the tunnel. Choose Totara for a larger van, and Henry Creek if you are arriving late from town. Kiosk Creek has no drinking water supplied, so bring your own, and Deer Flat has flooded repeatedly, which can close some sites. None of them has a dump station.",
      "To sleep at Milford Sound itself in a vehicle, the only option is Milford Sound Lodge's campervan park: 20 powered sites for self-contained vehicles, no tents or rooftop tents. In December 2026 it was fully booked until the end of March 2027, so count on it only if you reserved months ago.",
    ], ["$36 for two adults a night", "Cascade Creek is the biggest", "Book before you leave Te Anau"], {
      caption: "DOC campsite pages. All non-powered, gravel access, bookings required.",
      head: ["Campsite", "From Te Anau", "Sites", "Know before you book"],
      rows: [
        ["Henry Creek", "23 km", "30", "No fires, suits campervans"],
        ["Walker Creek", "47 km", "5", "Small, beside the road"],
        ["Totara", "50 km", "20", "Takes larger vehicles, has phone signal"],
        ["Deer Flat", "62 km", "15", "Floods at times"],
        ["Kiosk Creek", "63 km", "10", "Bring drinking water"],
        ["Upper Eglinton", "68 km", "3", "Road not suited to larger vehicles"],
        ["Cascade Creek", "71 km", "140", "Site allocated or chosen on arrival"],
      ],
    }),
    s("Parking and cruises at Milford Sound", [
      "Budget for parking as well as the cruise: DOC's Deepwater Basin and Cleddau River car parks cost $3.50 a half hour or $35 for the day, with the first 10 minutes free, and you pay by card. They are about 20 minutes' walk from the cruise terminal. The car park nearer the terminal is not DOC's and charges $10 an hour if you arrive before 3 pm, $5 an hour after. A few free spaces near Pembroke Drive fill first come, first served.",
      "Cruise only fares start at about $160 an adult with Pure Milford, $179 with Mitre Peak Cruises for two hours and $198.86 with Cruise Milford, so two adults pay roughly $320 to $400 plus parking. Without a cruise, walk the Foreshore Walk, about 30 minutes, or climb the 10 minute lookout track behind the café for the view of Mitre Peak. If an earthquake is long or strong while you are there, move up and away from the water.",
    ], ["DOC parking $35 a day", "Cruises from about $160 an adult", "Foreshore Walk is free"]),
    s("Driving the road in a campervan", [
      "Leave Te Anau with a full tank, food and warm layers, because there are no fuel stations or shops on the way. Public toilets are only at Te Anau, Knobs Flat and Milford Sound, and the dump stations are in Te Anau and Manapōuri. Phone coverage is thin: DOC names Te Anau Downs, Totara Campsite, The Divide and Milford Sound.",
      "Past The Divide the road narrows and winds. The Homer Tunnel is 1.2 km long, 945 m above sea level, two narrow lanes that slope steeply down to Milford, with a passing bay at each end for larger vehicles. Turn your headlights on before you go in. Do not stop between the Hollyford Road junction and The Chasm, an avalanche area. Pull over safely to let faster traffic past.",
      "In winter, when the signs say so, vehicles must carry or fit snow chains, and you can hire them at Te Anau service stations. The road also closes for avalanche danger, rockfall and weather, so check NZTA's Journey Planner before you set off. Our winter driving guide covers what to carry.",
    ], ["Fill up in Te Anau", "No stopping in the avalanche zone", "Check the road first"]),
    s("Drive yourself or take the coach from Te Anau", [
      "Drive yourself if you want the walks and your own pace, and take the coach if you are unsure about the tunnel, the winter road or a hire van. Pure Milford's coach and cruise day from Te Anau starts at $230 an adult, against $160 for its cruise if you drive, so two people pay about $140 more, before your own fuel and parking.",
      "Either way, sleep in Te Anau the night before. Our camping in Te Anau guide compares the town holiday parks, and our freedom camping in Te Anau guide explains why the lakefront is off limits. Coming from Queenstown in one go is a much longer day, so see the Queenstown to Milford Sound drive guide before you commit.",
    ], ["Coach: no parking to find", "Drive: stop when you like", "Stay in Te Anau first"]),
    s("Planning the Milford Road in KiwiCamping", [
      "KiwiCamping maps the DOC campsites on the Milford Road and the holiday parks and dump stations in Te Anau. Put your Te Anau night and your campsite in a trip in driving order, and it shows the distance between them and a forecast for each stop, which is worth checking before a road like this.",
      "The app does not take bookings or show road closures, so book campsites with DOC and check NZTA on the day. It is an iPhone app.",
    ], ["Stops in driving order", "Forecast at each stop", "Book with DOC"], undefined, true),
  ],
  faq,
  sources: [
    { label: "DOC: Milford Road journey tips", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/places-to-go/milford-sound-piopiotahi-area/milford-road-journey-tips/" },
    { label: "DOC: Milford Sound/Piopiotahi area and parking fees", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/places-to-go/milford-road-milford-sound-area/" },
    { label: "DOC: Te Anau to Milford highway brochure (PDF)", url: "https://www.doc.govt.nz/globalassets/documents/parks-and-recreation/tracks-and-walks/fiordland/te-anau-milford-highway-brochure.pdf" },
    { label: "DOC: Mirror Lakes Walk", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/things-to-do/tracks/mirror-lakes-walk/" },
    { label: "DOC: Lake Gunn Nature Walk", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/things-to-do/tracks/lake-gunn-nature-walk/" },
    { label: "DOC: Lake Marian Track", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/things-to-do/tracks/lake-marian-track/" },
    { label: "DOC: Humboldt Falls Track", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/things-to-do/tracks/humboldt-falls-track/" },
    { label: "DOC: The Chasm Walk", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/things-to-do/tracks/the-chasm-walk/" },
    { label: "DOC: Henry Creek Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/things-to-do/campsites/henry-creek-campsite/" },
    { label: "DOC: Walker Creek Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/things-to-do/campsites/walker-creek-campsite/" },
    { label: "DOC: Totara Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/things-to-do/campsites/totara-campsite/" },
    { label: "DOC: Deer Flat Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/things-to-do/campsites/deer-flat-campsite/" },
    { label: "DOC: Kiosk Creek Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/things-to-do/campsites/kiosk-creek-campsite/" },
    { label: "DOC: Upper Eglinton Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/things-to-do/campsites/upper-eglinton-campsite/" },
    { label: "DOC: Cascade Creek Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/things-to-do/campsites/cascade-creek-campsite/" },
    { label: "Milford Sound Tourism: parking and travel tips", url: "https://www.milfordsoundtourism.nz/parking/" },
    { label: "Mitre Peak Cruises", url: "https://www.mitrepeak.com/" },
    { label: "Pure Milford: cruises and coach tours", url: "https://www.jucycruize.co.nz/" },
    { label: "Cruise Milford", url: "https://www.cruisemilfordnz.com/" },
    { label: "Milford Sound Lodge: campervan park", url: "https://milfordlodge.com/stay/campervans/" },
    { label: "Milford Sound Lodge: booking notice", url: "https://milfordlodge.com/" },
    { label: "NZTA Journey Planner", url: "https://www.journeys.nzta.govt.nz/" },
  ],
});

export default article;
