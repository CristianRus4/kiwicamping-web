import { makeArticle as a, type Article, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Campground and holiday park guides for the towns people base themselves in, plus family, season and
 * day-walk guides. Park names are the well-known operators' own; DOC counts come from KiwiCamping's DOC
 * data in lib/data/hubs.json (11 August 2026). The freedom camping rules for each town are in
 * lib/content/freedom-towns.ts and freedom-regions.ts, which these guides link to rather than repeat.
 */
export const campingBaseArticles: Article[] = [

  a({
    slug: "camping-in-taupo",
    title: "Camping in Taupō: Holiday Parks, DOC Campsites and Where to Base Yourself",
    description: "Where to camp around Lake Taupō: the holiday parks in town and on the lakeshore, the DOC campsite at Whakaipo Bay, the Kaimanawa and Tongariro campsites inland, and when the lake fills up.",
    category: "Camping guides",
    region: "Taupō",
    places: ["Taupō", "Motutere Bay", "Whakaipo Bay", "Tūrangi", "Acacia Bay", "Huka Falls"],
    imageAlt: "Lake Taupō seen from a park on its shore, with the water stretching out towards the mountains",
    related: ["freedom-camping-taupo", "auckland-to-taupo-drive-guide", "holiday-parks-new-zealand-guide", "tongariro-northern-circuit-camping-2026-27", "doc-campsites-new-zealand-guide"],
    hubs: ["camping/central-north-island", "freedom-camping/turangi"],
    intro:
      "Taupō is the easiest place in the central North Island to camp, because it has holiday parks in town, one on the lake shore towards Tūrangi, and DOC campsites in the forests and mountains within an hour's drive. What it does not have is much free camping by the water, since the council's bylaw closes most of the lakefront. Book a holiday park in summer and over the school holidays, and use the DOC campsites for quieter nights.",
    sections: [
      s("How camping works around the lake", [
        "Lake Taupō is New Zealand's largest lake, and the town sits at its northern end with Tongariro National Park an hour to the south. That makes it both a stop on the way between Auckland and Wellington and a base for the Tongariro Alpine Crossing, the Huka Falls and the lake's own beaches. Most visitors sleep in one of three ways: a holiday park, a DOC campsite, or a freedom camping spot for a certified self-contained vehicle.",
        "Holiday parks are the dependable choice and the only one with showers, kitchens and power in most cases. DOC campsites are basic and cheaper, and the closest to the lake is a self-contained-only site. Freedom camping is limited to a few council areas and is covered in the guide to freedom camping in Taupō, so this guide sticks to the places you pay for.",
      ], ["Holiday park, DOC campsite or freedom camp", "Most of the lakefront is closed to camping", "Freedom camping has its own guide"]),
      s("Holiday parks in and near Taupō", [
        "Taupō TOP 10 Holiday Park is on Rangatira Street, about a 20 minute walk from the town centre and the lakefront, with powered and unpowered sites, cabins, pools and hot tubs, which makes it popular with families. DeBretts Spa Resort is a well-known holiday park on the northern edge of town with hot pools. Both book out in January and over Christmas, and the parks in town are the easiest to reach on foot.",
        "Motutere Bay TOP 10 Holiday Park is about halfway between Taupō and Tūrangi, on the lake shore, with lakefront and lakeside powered and unpowered sites. It suits a longer stay beside the water, and it is a good base for the southern lake and Tongariro. The guide to holiday parks in New Zealand explains how booking, power and site types work.",
      ], ["Taupō TOP 10: walk to town", "Motutere Bay: on the lake shore", "Book ahead in January"]),
      s("DOC campsites near Taupō", [
        "Whakaipo Bay is DOC's campsite on the lake, reached from Acacia Bay, and it is for self-contained vehicles only, since its facilities are basic. KiwiCamping's DOC data (11 August 2026) lists 14 DOC campsites in the central North Island, 9 of them free, with adult nightly rates listed from $10 to $28 and 5 bookable online through DOC.",
        "Most of the rest are inland: 7 in Kaimanawa Forest Park, 5 in Tongariro National Park and 3 Great Walk campsites for the Tongariro Northern Circuit, which book out as the guide to that track explains. 10 of the 14 have campervan access, and 9 are basic campsites with few facilities, so bring water, a toilet plan and your rubbish bags.",
      ], ["14 DOC campsites in the central North Island", "Whakaipo Bay: self-contained only", "Great Walk campsites book out"]),
      s("When Taupō fills up", [
        "The lake is busiest from Christmas to the end of January, over the Easter and Labour Day weekends, and in the school holidays, which in 2027 fall from 10 to 26 April, 3 to 18 July and 25 September to 10 October. Events such as the Taupō Cycle Challenge and the Ironman fill the town for a weekend, so check the calendar before you travel and book early.",
        "In winter the town is quiet and the nights are cold, but Tongariro's ski fields bring visitors on weekends, so the holiday parks stay busy near the mountain. A night at Taupō also makes a convenient break on the road between Auckland and Wellington, as the Auckland to Taupō drive guide shows.",
      ], ["Christmas to January is the peak", "School holidays: 10 to 26 April, 3 to 18 July, 25 September to 10 October 2027", "Event weekends fill the town"]),
      s("Using KiwiCamping around Taupō", [
        "On the KiwiCamping map, Taupō's lakefront holiday parks sit beside the DOC campsites towards Tūrangi and the dump stations on the edge of town, and a filter hides anything a campervan cannot reach. Pick one park and one DOC site per night and drop them into a dated trip.",
        "Each leg of that trip comes with its distance and the forecast at the far end, a quick way to decide whether tomorrow is a lake day or a Tongariro day. The places you saved still open when the signal fades in the Kaimanawa hills; maps and photos wait until you are back in coverage. KiwiCamping is free, with in-app purchases.",
      ], ["Save a holiday park and a DOC campsite", "Check the forecast for Tongariro", "Saved places stay on the phone"], undefined, true),
    ],
    faq: [
      ["Where can I camp in Taupō?", "At the holiday parks in town and on the lake shore towards Tūrangi, at DOC campsites such as Whakaipo Bay, or at the council's few freedom camping areas if your vehicle is certified self-contained."],
      ["Is there a DOC campsite on Lake Taupō?", "Whakaipo Bay, reached from Acacia Bay. It is for self-contained vehicles only because its facilities are basic."],
    ],
    sources: [
      { label: "Taupō TOP 10 Holiday Park", url: "https://top10.co.nz/park/central-north-island/taupo-top-10-holiday-park/" },
      { label: "Motutere Bay TOP 10 Holiday Park", url: "https://top10.co.nz/park/central-north-island/motutere-bay-top-10-holiday-park/" },
      { label: "DOC: Whakaipo Bay campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/central-north-island/places/taupo-area/things-to-do/whakaipo-campsite/" },
      { label: "Taupō District Council: Parks and reserves", url: "https://www.taupodc.govt.nz/recreation/parks-and-reserves" },
      { label: "DOC: campsites", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-stay/stay-at-a-campsite/" },
    ],
  }),

  a({
    slug: "camping-in-kaikoura",
    title: "Camping in Kaikōura: Holiday Parks, Beachfront Sites and Where to Base Yourself",
    description: "Where to camp in Kaikōura: the Beach Road holiday parks, the beachfront park at Peketa south of town, what the freedom camping rules leave you, and when the town fills with whale watchers.",
    category: "Camping guides",
    region: "Canterbury",
    places: ["Kaikōura", "Peketa", "South Bay", "Kaikōura Peninsula", "Mount Fyffe"],
    imageAlt: "Mount Fyffe in the Kaikōura Ranges rising above the coast",
    related: ["freedom-camping-kaikoura", "picton-kaikoura-christchurch-route", "christchurch-to-kaikoura-drive-guide", "holiday-parks-new-zealand-guide", "cook-strait-ferry-campervan-guide"],
    hubs: ["camping/canterbury", "freedom-camping/north-canterbury"],
    intro:
      "Kaikōura has a handful of holiday parks, most of them along Beach Road close to the town and the water, and one beachfront park about seven kilometres south at Peketa. They are the sensible answer, because the council limits freedom camping to one night in a few signed spots and bans tents outright. The town is small and the coast is a draw for whale watching and seals all year, so book ahead in summer.",
    sections: [
      s("What the rules leave you", [
        "Kaikōura District Council allows freedom camping only in certified self-contained vehicles at a short list of signed sites, for one night at a time, as the guide to freedom camping in Kaikōura explains. Tents are not allowed, and most of the township and the coast around it is closed. So for a tent, a van without a certified toilet, or any stay of more than a night, you are choosing between a holiday park and a campground.",
        "The town sits roughly halfway between Picton and Christchurch, and many travellers arrive after a long day on State Highway 1, so decide where you are sleeping before you reach it. The route guide from Picton to Christchurch shows the stops either side.",
      ], ["Tents: holiday park only", "One night at the signed freedom camping sites", "Decide before you arrive"]),
      s("Holiday parks in Kaikōura", [
        "Most of the town's parks are on or near Beach Road, a short walk from the beach and a short drive from the centre. Kaikōura TOP 10 Holiday Park is the largest, with powered and unpowered sites, cabins and a pool, Alpine Pacific Motels and Holiday Park and A1 Kaikōura Motel and Holiday Park also sit on Beach Road, and A1 lists itself as dog friendly. Each has powered sites for campervans and a kitchen and laundry for the day you need them.",
        "Peketa Beach Holiday Park is about 7 km south of town on State Highway 1 and describes itself as the only beachfront holiday park in Kaikōura, with tent pitches on the beach or among native trees, plus cabins. It is further from the restaurants, which suits a quiet night, and closer to the road south. The guide to holiday parks in New Zealand explains how booking and site types work.",
      ], ["Beach Road: close to town", "Peketa: beachfront, 7 km south", "Check the dog policy before you book"]),
      s("DOC and the wider coast", [
        "There is little DOC camping on the Kaikōura coast itself. KiwiCamping's DOC data (11 August 2026) lists 22 DOC campsites across Canterbury, 6 of them free, but most are inland in Arthur's Pass, Lake Sumner and the Craigieburn ranges, and DOC's freedom camping notices for North Canterbury cover 6 places, 5 of them bans. So a night on the coast is a holiday park, and DOC comes into the plan once you head inland.",
        "Along the coast the signs matter. Pōhowera at South Bay is closed from mid-August to the end of February to protect nesting banded dotterel, and seal colony car parks are not places to stay overnight.",
      ], ["22 DOC campsites in Canterbury, mostly inland", "North Canterbury notices: 5 of 6 are bans", "Seal car parks are not campsites"]),
      s("When Kaikōura fills up", [
        "Whale watching runs all year, so the town does not have a true off season, but it fills from Christmas to the end of January, on long weekends and in the school holidays, which in 2027 run from 10 to 26 April, 3 to 18 July and 25 September to 10 October. A night here is a natural stop between the ferry at Picton and the South Island's other highlights, which makes late afternoon the time everyone arrives.",
        "Book a holiday park a few weeks ahead in summer, and earlier for a beachfront tent site. In winter the parks have space and the weather on the coast can be sharp, so check the forecast for wind and swell before you plan an exposed site.",
      ], ["Book a few weeks ahead in summer", "School holidays: 10 to 26 April, 3 to 18 July, 25 September to 10 October 2027", "Check the wind in winter"]),
      s("Using KiwiCamping around Kaikōura", [
        "Kaikōura's holiday parks, the DOC sites up the coast and the town's dump station are all marked in KiwiCamping, and the campervan filter strips out the walk-in sites. Add your Kaikōura night to a Picton–Christchurch trip, with the date and a note about the whale-watch booking.",
        "You then see how far it is to each end of State Highway 1 and what the sea and sky are forecast to do in Kaikōura. Coverage gaps on the coast road do not matter for the saved park details, though the map itself needs a connection. The app costs nothing to install and sells upgrades inside.",
      ], ["Save a holiday park for the night", "Add it to a trip with its date", "Saved places stay on the phone"], undefined, true),
    ],
    faq: [
      ["Where can I camp in Kaikōura?", "At the holiday parks, mostly along Beach Road, or at Peketa Beach Holiday Park south of town. Freedom camping is limited to certified self-contained vehicles for one night at signed sites."],
      ["Do I need to book a Kaikōura holiday park?", "In summer, on long weekends and in school holidays, yes. Book a few weeks ahead, and earlier for a beachfront tent site."],
    ],
    sources: [
      { label: "Kaikōura TOP 10 Holiday Park", url: "https://top10.co.nz/park/kaikoura-top-10-holiday-park" },
      { label: "Kaikōura District Council: Responsible camping", url: "https://www.kaikoura.govt.nz/rules-regs-licenses/responsible-camping" },
      { label: "DOC: campsites", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-stay/stay-at-a-campsite/" },
    ],
  }),

  a({
    slug: "camping-in-paihia-bay-of-islands",
    title: "Camping in Paihia and the Bay of Islands: Holiday Parks, DOC Island Campsites and Where to Base Yourself",
    description: "Where to camp around Paihia and the Bay of Islands: the holiday parks at Paihia, Waitangi and Haruru Falls, DOC's island campsites on Urupukapuka, Northland's DOC campsites and when to book.",
    category: "Camping guides",
    region: "Northland",
    places: ["Paihia", "Waitangi", "Haruru Falls", "Russell", "Urupukapuka Island", "Kerikeri"],
    imageAlt: "Paihia Beach in the Bay of Islands, with calm water and a curve of sand",
    related: ["freedom-camping-paihia", "bay-of-islands-camping-week", "auckland-to-bay-of-islands-drive-guide", "kauri-dieback-camping-travel", "holiday-parks-new-zealand-guide"],
    hubs: ["camping/northland", "freedom-camping/bay-of-islands"],
    intro:
      "Paihia is the Bay of Islands' base, and its camping is holiday parks: several along the shore and the Waitangi River, with tent sites, powered sites for campervans and cabins. There is no freedom camping in the town, and DOC's own campsites are out on Urupukapuka Island or further afield in Northland. Book ahead from December to Easter, and plan the boat trips and the road north around where you sleep.",
    sections: [
      s("Why a holiday park is the answer here", [
        "Far North District Council does not allow camping or overnight parking in its parks, reserves and beaches, and the nearest approved free site is at Kawakawa, a short drive inland, as the guide to freedom camping in Paihia explains. DOC's notices ban camping at five places around the bay. So the practical choice for a night in Paihia is a holiday park.",
        "That is not a hardship. The bay's parks are close to the water, the Waitangi Treaty Grounds and the ferry wharves, and they have what a travelling vehicle needs: showers, a kitchen, laundry and power. They also take tents, which most council areas do not.",
      ], ["No freedom camping in Paihia", "Holiday parks take tents and campervans", "Close to the wharves and Waitangi"]),
      s("Holiday parks around Paihia", [
        "Paihia TOP 10 Holiday Park sits in its own bay just south of Paihia township, with cabins and camping and motorhome sites. Waitangi Holiday Park is on the banks of the Waitangi River near Te Tii Beach and is the one within walking distance of Paihia's centre, the Treaty Grounds and the supermarket. Bay of Islands Holiday Park is on Puketona Road near Haruru Falls, between Paihia and Kerikeri, with tent and power sites alongside its cabins, and Beachside Holiday Park is another option in its own bay.",
        "Which suits you depends on how you plan to move. If you will walk to the wharf for a boat trip, take Waitangi or the Paihia park, and if you are continuing to Kerikeri or north, the Haruru Falls side puts you on the road. Our holiday parks guide covers powered and unpowered sites and when to book in Northland.",
      ], ["Waitangi: walk to town", "Paihia TOP 10: its own bay", "Haruru Falls: on the road north"]),
      s("DOC campsites in the bay and Northland", [
        "DOC runs campsites on Urupukapuka Island, reached by ferry or water taxi, which suit a night away from the road and a day of walking and kayaking. KiwiCamping's DOC data (11 August 2026) lists 14 DOC campsites across Northland, 11 of them bookable online through DOC, with adult nightly rates listed from $10 to $23. Uretiti Beach Campsite, south of Whangārei, is the biggest at 300 sites, and 10 of the 14 have campervan access.",
        "The kauri dieback guide matters on the walks around these campsites, and the guide to DOC campsites explains how booking works. Island campsites need you to carry in water and take out everything, so pack as for a short backcountry trip.",
      ], ["14 DOC campsites in Northland", "Urupukapuka: by boat", "Clean your boots at kauri tracks"]),
      s("When to book", [
        "The Bay of Islands is busiest from Christmas to the end of January and at Easter, when the parks fill and the ferries are full, and it fills on long weekends and in the school holidays, which in 2027 run from 10 to 26 April, 3 to 18 July and 25 September to 10 October. Outside those, the weather is milder than in the south, and a week here fits into the Bay of Islands camping week guide.",
        "In winter the parks have space, the days are shorter and rain is common, so a cabin is a sensible fallback for a wet night. The drive from Auckland takes around three to four hours, covered in the Auckland to Bay of Islands drive guide.",
      ], ["Peak: Christmas to Easter", "School holidays: 10 to 26 April, 3 to 18 July, 25 September to 10 October 2027", "Cabin as a wet-night fallback"]),
      s("Using KiwiCamping around Paihia", [
        "In the Bay of Islands, KiwiCamping marks the parks at Paihia, Waitangi and Haruru Falls, the DOC campsites further out and the nearest dump stations, filtered for vans if you want. Build a dated trip from your Paihia nights and see the kilometres to Kerikeri and the Far North road.",
        "Every stop in that trip gets its own forecast, handy before a boat day on the bay. Northland's back roads drop signal, but the parks you saved keep their details on the phone; the map and photos reload later. Download it free; extras are in-app purchases.",
      ], ["Save a holiday park for each night", "Plan Cape Reinga as its own leg", "Saved places stay on the phone"], undefined, true),
    ],
    faq: [
      ["Where can I camp in Paihia?", "At the holiday parks around Paihia, Waitangi and Haruru Falls. Freedom camping is not allowed in the town, and DOC's own campsites are on Urupukapuka Island and further afield in Northland."],
      ["Can I camp in a tent in Paihia?", "Yes, at the holiday parks, which have tent sites. Tents are not allowed at the council's approved freedom camping sites."],
    ],
    sources: [
      { label: "Paihia TOP 10 Holiday Park", url: "https://top10.co.nz/park/paihia-top-10-holiday-park" },
      { label: "Far North District Council: Responsible camping", url: "https://www.fndc.govt.nz/District/Visiting-the-Far-North/responsible-camping" },
      { label: "DOC: campsites", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-stay/stay-at-a-campsite/" },
    ],
  }),

  a({
    slug: "camping-in-tekapo",
    title: "Camping in Lake Tekapo: Holiday Parks, Star Gazing and Where to Base Yourself",
    description: "Where to camp at Lake Tekapo: the lakefront holiday park, why the township is closed to freedom camping, the camping near Twizel and Lake Pukaki, the dark sky reserve and when the Mackenzie fills up.",
    category: "Camping guides",
    region: "Canterbury",
    places: ["Lake Tekapo", "Lake Pukaki", "Twizel", "Aoraki Mount Cook", "Mount John"],
    imageAlt: "Lake Tekapo's turquoise water below the mountains of the Mackenzie Country",
    related: ["christchurch-tekapo-aoraki-road-trip", "freedom-camping-twizel", "christchurch-to-queenstown-drive-guide", "holiday-parks-new-zealand-guide", "scenic-campsites-new-zealand"],
    hubs: ["camping/canterbury", "freedom-camping/twizel"],
    intro:
      "Lake Tekapo has few places to stay and a lot of visitors, so camping here is mostly a matter of booking the lakefront holiday park early or sleeping further along the road at Twizel or Lake Pukaki. The township is closed to freedom camping, and the Mackenzie council limits the sites around it, so a night at Tekapo is a planned night. The reward is the lake, the church and one of the darkest night skies in the country.",
    sections: [
      s("What you can and cannot do at Tekapo", [
        "Mackenzie District Council bans freedom camping in Tekapo township and restricts it at its signed sites around the basin, with some sites closed between 23 December and the second Monday in January. That leaves the holiday park for most visitors, and a certified self-contained vehicle can use the council's signed sites further out, as the guide to freedom camping in Twizel explains for the south end of the basin.",
        "Tents and vehicles without a self-containment certificate belong in a holiday park here, and so does anyone staying more than a night or two. The town is small, so the number of sites is small, and the best days to find a space are midweek outside the school holidays.",
      ], ["Township closed to freedom camping", "Some sites close from 23 December", "Tents: holiday park only"]),
      s("The holiday park at the lake", [
        "Lakes Edge Holiday Park, formerly Lake Tekapo Motels and Holiday Park, sits on Lakeside Drive on the lake shore, with powered and unpowered sites as well as motel units. It is a short walk from the lake, the village and the Tekapo Springs hot pools, and it is the camping option closest to the water. It is popular in summer and for the autumn colours, so book well ahead.",
        "Our holiday parks guide explains site types, power and booking. If the lakefront park is full, the nearest alternatives are the camping grounds and holiday parks at Twizel and at Lake Pukaki's end of the road to Aoraki Mount Cook, each under an hour away.",
      ], ["Lakes Edge: lakefront, Lakeside Drive", "Walk to the village and hot pools", "Twizel is the nearest alternative"]),
      s("DOC campsites in Canterbury", [
        "KiwiCamping's DOC data (11 August 2026) lists 22 DOC campsites across Canterbury, 6 of them free and 14 bookable online through DOC, with adult nightly rates from $10 to $23. Most are in the mountains and high country rather than at Tekapo itself, and Peel Forest Campground is the largest with room for 81. DOC's freedom camping notices near Twizel list four restricted areas with a limit of four nights in a calendar month.",
        "The guide to DOC campsites explains how booking works, and the scenic campsites guide covers the lake and river sites worth the detour. Check access and facilities before you drive, because several Canterbury campsites are basic and gravel-road only.",
      ], ["22 DOC campsites in Canterbury", "Peel Forest is the largest", "Check road access first"]),
      s("Stars and seasons", [
        "Tekapo sits in the Aoraki Mackenzie International Dark Sky Reserve, which is why visitors come for the night sky as well as the lake. Clear, cold nights give the best views, so a night here in winter can reward you, though it needs warm sleeping gear and a vehicle that copes with frost. Outside the school holidays the village is quiet, and from Christmas to the end of January it is full.",
        "The 2027 school holidays run from 10 to 26 April, 3 to 18 July and 25 September to 10 October, and Easter and the long weekends are busy too. If you are on the road between Christchurch and Queenstown, the Christchurch to Tekapo and Aoraki road trip and the Christchurch to Queenstown drive guide show where Tekapo fits.",
      ], ["Cold clear nights suit stargazing", "Christmas to January: book early", "School holidays: 10 to 26 April, 3 to 18 July, 25 September to 10 October 2027"]),
      s("Using KiwiCamping around Tekapo", [
        "Tekapo's lakefront park, the Mackenzie's DOC sites and the dump stations at Tekapo and Twizel all show on the KiwiCamping map. Keep the Tekapo booking and a Twizel fallback in one trip with their dates, and the app lays out the distances from Christchurch and on to Queenstown.",
        "A forecast appears beside each stop, worth checking for frost and the nor'west wind at the lake. Once saved, the Mackenzie places stay readable even out of range, while the map and routes need coverage. The download is free, with in-app purchases.",
      ], ["Save a Twizel fallback", "Check frost and wind", "Saved places stay on the phone"], undefined, true),
    ],
    faq: [
      ["Can I camp at Lake Tekapo?", "At the lakefront holiday park, or at holiday parks and signed council sites further along the basin. Freedom camping is banned in Tekapo township."],
      ["Do I need to book camping at Tekapo?", "In summer and the school holidays, yes, and early. The village has few sites and many visitors."],
    ],
    sources: [
      { label: "Mackenzie District Council: Camping", url: "https://mackenzie.govt.nz/home/icon-redirects/row-1/camping" },
      { label: "Mackenzie Region: Holiday parks", url: "https://www.mackenzienz.com/explore/holiday-park/" },
      { label: "DOC: Lake Tekapo area", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/lake-tekapo-area/" },
    ],
  }),

  a({
    slug: "camping-in-queenstown",
    title: "Camping in Queenstown: Holiday Parks, Lakeside DOC Campsites and Where to Base Yourself",
    description: "Where to camp around Queenstown: the holiday parks in town, Frankton, Arrowtown and Glenorchy, DOC's lakeside campsites at Twelve Mile Delta, Diamond Lake and Kinloch, and when to book.",
    category: "Camping guides",
    region: "Otago",
    places: ["Queenstown", "Frankton", "Arrowtown", "Glenorchy", "Kinloch", "Lake Wakatipu"],
    imageAlt: "Queenstown seen from Bob's Peak, with Lake Wakatipu and the Remarkables beyond the town",
    related: ["queenstown-glenorchy-camping", "christchurch-to-queenstown-drive-guide", "queenstown-to-milford-sound-drive-guide", "holiday-parks-new-zealand-guide", "doc-campsites-new-zealand-guide"],
    hubs: ["camping/otago", "freedom-camping/wakatipu"],
    intro:
      "Queenstown has more places to camp than most towns, but fewer free ones than people expect, because the council tightly limits freedom camping and the town is one of the most visited in the country. Holiday parks in town, at Frankton, Arrowtown and Glenorchy are the reliable answer, and DOC runs lakeside campsites along Lake Wakatipu for people who want the water and a basic night. Book early from December to March.",
    sections: [
      s("The choices in a busy town", [
        "Queenstown Lakes District Council allows freedom camping only at signed car parks for certified self-contained vehicles, with short stays and tight limits, and DOC's notices in the Wakatipu district ban camping at 21 of 29 places. Tents and vans without certification have to use a holiday park or a DOC campsite. With so many visitors, the plan for a summer night is to book rather than to look.",
        "The best base depends on what you want. In town you can walk to restaurants and the lakefront, at Frankton you are near the airport and shops, Arrowtown is quieter and has autumn colour, and Glenorchy at the head of the lake is the gateway to the Routeburn and Greenstone valleys. The Queenstown and Glenorchy camping guide covers the northern end in detail.",
      ], ["Freedom camping is tightly limited", "Book rather than look", "Choose a base by what you want to do"]),
      s("Holiday parks around Queenstown", [
        "Queenstown Lakeview Holiday Park, now part of Hampshire Holiday Parks, is the most central of the holiday parks, on the hill above the town. Driftaway Queenstown is on the lake at Frankton, a short drive from the airport and the town centre, and Arrowtown has holiday parks of its own with powered and unpowered sites in a tree-lined setting. Glenorchy Holiday Park, at the head of the lake, offers powered and unpowered sites, a kitchen, showers, laundry and a dump station.",
        "All of them fill from December to the end of February and at Easter, and Queenstown books out for events and the ski season. The guide to holiday parks in New Zealand explains how site types, power and booking work.",
      ], ["Lakeview: closest to the centre", "Driftaway: on the lake at Frankton", "Glenorchy: gateway to the tracks"]),
      s("DOC campsites by the lake", [
        "DOC runs lakeside campsites along Lake Wakatipu. Twelve Mile Delta, just outside Queenstown on the road to Glenorchy, is the largest in Otago with room for 100 and is a basic campsite with toilets and no power. Diamond Lake near Glenorchy is for campervans and caravans, and Kinloch at the head of the lake is a quieter lakeshore site that needs booking in season.",
        "KiwiCamping's DOC data (11 August 2026) lists 30 DOC campsites in Otago, 8 of them free and 16 bookable online through DOC, with adult nightly rates listed from $5 to $42 and 17 with campervan access. The guide to DOC campsites explains how booking works, and 11 of the 30 are reached only on foot or by boat, so check access before you drive.",
      ], ["Twelve Mile Delta: 100 sites", "Diamond Lake: campervans", "Kinloch: book in season"]),
      s("When to book", [
        "Queenstown is busy all year, with the peak from Christmas to the end of February and the ski season from June to September. Book a holiday park weeks ahead for summer and months ahead for Christmas and New Year. School holidays in 2027 run from 10 to 26 April, 3 to 18 July and 25 September to 10 October.",
        "A night in Queenstown often fits into the road from Christchurch, covered in the Christchurch to Queenstown drive guide, or the day trip to Milford Sound, covered in the Queenstown to Milford Sound drive guide. In winter, snow and frost matter for campervans, and the guide to winter camping explains what to carry.",
      ], ["Peak: Christmas to February, and ski season", "Book months ahead for New Year", "Winter needs frost-ready kit"]),
      s("Using KiwiCamping around Queenstown", [
        "Around Queenstown, KiwiCamping sorts the holiday parks from Frankton to Arthur's Point, the DOC campsites up the lake and the dump stations, and its access filter keeps the van-friendly ones. Save where you will sleep each night and set them out as a trip with dates and notes.",
        "The trip view then shows how far Glenorchy, Wānaka or Te Anau is from each base, and the forecast for each, which helps when the Crown Range is icy. Saved places open without a connection; maps and photos do not. KiwiCamping is free to try, with paid extras in the app. Our Queenstown to Wānaka drive guide explains when to take the Crown Range and when to go round by Cromwell.",
      ], ["Save a holiday park and a DOC campsite", "Check the forecast for each leg", "Saved places stay on the phone"], undefined, true),
    ],
    faq: [
      ["Where can I camp near Queenstown?", "At the holiday parks in town, Frankton, Arrowtown and Glenorchy, or at DOC's lakeside campsites such as Twelve Mile Delta, Diamond Lake and Kinloch. Freedom camping is limited to signed car parks for certified self-contained vehicles."],
      ["Do I need to book camping in Queenstown?", "From December to March, yes. Holiday parks fill weeks ahead and Christmas weeks ahead of that."],
    ],
    sources: [
      { label: "Hampshire Holiday Parks: Queenstown Lakeview", url: "https://www.hampshireholidayparks.co.nz/" },
      { label: "Queenstown Lakes District Council: Responsible camping", url: "https://www.qldc.govt.nz/responsible-camping" },
      { label: "DOC: campsites", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-stay/stay-at-a-campsite/" },
    ],
  }),

  a({
    slug: "camping-in-auckland",
    title: "Camping in Auckland: Holiday Parks, Regional Park Campgrounds and Island Campsites",
    description: "Where to camp in and around Auckland: the North Shore and Hibiscus Coast holiday parks, Auckland Council's regional park campgrounds, DOC's island campsites on Great Barrier and Motutapu, and when to book.",
    category: "Camping guides",
    region: "Auckland",
    places: ["Auckland", "Takapuna", "Orewa", "Whangaparaoa", "Great Barrier Island", "Motutapu Island"],
    imageAlt: "Auckland's skyline seen across the water from Devonport",
    related: ["freedom-camping-north-island", "auckland-to-bay-of-islands-drive-guide", "auckland-to-wellington-drive-guide", "holiday-parks-new-zealand-guide", "campervan-hire-cost-new-zealand-2026"],
    hubs: ["camping/auckland", "freedom-camping/tamaki-makaurau-auckland-mainland"],
    intro:
      "Auckland is where most visitors start and finish a New Zealand trip, and camping in the city means holiday parks on the North Shore and the northern coast, Auckland Council's regional park campgrounds, and DOC's campsites on the islands of the Hauraki Gulf. Freedom camping in the city is tightly limited, so a first or last night is best booked in advance, especially around a flight.",
    sections: [
      s("What the city allows", [
        "Auckland Council limits freedom camping to certified self-contained vehicles at signed sites, with short stays and a long list of prohibited areas, and DOC's mainland notices around Auckland ban camping at all four places they cover, including Woodhill Forest's Papakanui Spit. For a visitor with a tent or a vehicle without certification, the answer is a holiday park or a council campground.",
        "The practical pattern for a visiting camper is to sleep outside the centre. Most parks are on the North Shore, the Hibiscus Coast north of the harbour bridge, or to the south and west, each 15 to 40 minutes from the airport or city, depending on traffic. The guide to freedom camping in the North Island covers how the council's rules compare with the rest of the island.",
      ], ["Freedom camping is tightly limited", "DOC bans camping at all four mainland notices", "Sleep outside the centre"]),
      s("Holiday parks near the city", [
        "Takapuna Beach Holiday Park is on the beachfront facing Rangitoto Island, about 10 km from the centre, with powered and unpowered sites and cabins, and is the closest to the city of the usual choices. Auckland North Shore Motels and Holiday Park in Northcote is a plainer park handy for campervans. Further north, Orewa Beach Holiday Park sits on the Hibiscus Coast, on the way to Northland.",
        "The parks fill from December to February, at Easter and on long weekends, and rental campervan pick-up days can make the nights around a flight busy. Book the first night once your flight is set; the holiday parks guide has the details.",
      ], ["Takapuna: beachfront, near the city", "Orewa: on the way north", "Book for the night before a flight"]),
      s("Regional park campgrounds", [
        "Auckland Council runs campgrounds in its regional parks, which are cheaper and quieter than holiday parks and have fewer facilities. Te Haruhi Bay Campground is in Shakespear Regional Park at the end of the Whangaparaoa Peninsula behind a white sand beach, Tawharanui Regional Park has a campground behind the dunes in a protected sanctuary, and Ambury Regional Park on the Manukau Harbour is a popular family campground close to the airport.",
        "These are booked through Auckland Council, usually well ahead for summer weekends, and some have rules about dogs and fires because of the wildlife. Check the park's page for the current rules, and plan to bring water and take out your rubbish.",
      ], ["Shakespear: Te Haruhi Bay", "Tawharanui: wildlife sanctuary rules", "Ambury: near the airport"]),
      s("DOC campsites in the Hauraki Gulf", [
        "DOC's Auckland campsites are on the islands. KiwiCamping's DOC data (11 August 2026) lists 9 DOC campsites in the Auckland region, 6 of them on Great Barrier Island (Aotea), with Home Bay on Motutapu Island the largest at 131 sites. 8 of the 9 charge a fee with adult nightly rates listed from $10 to $18, 8 are bookable online through DOC, and 4 are reached only on foot or by boat.",
        "Getting there takes a ferry or a flight, so an island campsite is a trip in its own right, not a night before a flight home. Pack in water and food, take out all rubbish, and check the ferry times and the forecast before you commit.",
      ], ["9 DOC campsites, 6 on Great Barrier", "Home Bay: 131 sites", "Ferry or flight to reach them"]),
      s("Using KiwiCamping around Auckland", [
        "Auckland's holiday parks near the airport, the regional park campsites and the city's dump stations are all on KiwiCamping's map. Put a first-night park and a last-night park into one dated trip, and you see the distance from each to the airport and to the first leg north or south.",
        "Forecasts for every stop sit in the same view, useful before Northland or the Coromandel. The parks you saved keep their details offline; the city map needs data. Free to download, with in-app purchases if you want more.",
      ], ["Save the first and last night", "Check the forecast for the ferry", "Saved places stay on the phone"], undefined, true),
    ],
    faq: [
      ["Where can I camp near Auckland?", "At holiday parks on the North Shore and the Hibiscus Coast, at Auckland Council's regional park campgrounds such as Te Haruhi Bay, Tawharanui and Ambury, or at DOC's island campsites in the Hauraki Gulf."],
      ["Can I freedom camp in Auckland?", "Only at signed sites in a certified self-contained vehicle, for short stays, with most of the city prohibited. A holiday park is the simple answer for a first or last night."],
    ],
    sources: [
      { label: "Auckland Council: Camping", url: "https://www.aucklandcouncil.govt.nz/parks-recreation/Pages/camping.aspx" },
      { label: "Auckland Council: Freedom camping", url: "https://www.aucklandcouncil.govt.nz/en/parks-recreation/freedom-camping-auckland.html" },
      { label: "DOC: campsites", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-stay/stay-at-a-campsite/" },
    ],
  }),

  a({
    slug: "camping-in-wellington",
    title: "Camping in Wellington: Holiday Parks, Regional Park Campgrounds and the Ferry Nights",
    description: "Where to camp around Wellington: the Hutt Valley, Porirua and Kāpiti holiday parks, Kaitoke Regional Park, DOC's Catchpool Valley campsite and how to plan the night before or after the Cook Strait ferry.",
    category: "Camping guides",
    region: "Wellington",
    places: ["Wellington", "Lower Hutt", "Upper Hutt", "Porirua", "Paekākāriki", "Catchpool Valley"],
    imageAlt: "Wellington Harbour with the city and its hills around the water",
    related: ["cook-strait-ferry-campervan-guide", "auckland-to-wellington-drive-guide", "wellington-to-napier-drive-guide", "holiday-parks-new-zealand-guide", "freedom-camping-north-island"],
    hubs: ["camping/wellington-kapiti", "freedom-camping/wellington"],
    intro:
      "Wellington has no campground in the city itself, so camping here means holiday parks in the Hutt Valley, Porirua and Kāpiti, a regional park campground at Kaitoke, and one DOC campsite at Catchpool Valley in the Remutaka Forest Park. Most visitors sleep one night here, either before or after the Cook Strait ferry, so the plan is to book a park within an hour of the terminal and to leave early for the crossing.",
    sections: [
      s("The ferry nights", [
        "Wellington is the North Island end of the Cook Strait ferry, and the nights before and after a crossing are where most campers need a bed. Ferry check-in times and sailing schedules shape the night, so pick a park that lets you leave in time, and read the guide to the Cook Strait ferry for what to expect at the terminal. Early and late sailings often mean a night within 30 minutes of the port.",
        "Freedom camping in Lower Hutt and the city is not allowed or tightly restricted, and DOC's three notices in the district all ban camping, so do not plan on parking by the waterfront. A holiday park is the simple answer, and the guide to freedom camping in the North Island explains how the other councils compare.",
      ], ["Pick a park near the terminal", "Check-in times shape the night", "No camping on the waterfront"]),
      s("Holiday parks around the city", [
        "Wellington TOP 10 Holiday Park is at Hutt Park Road in Lower Hutt, about 15 km from the centre, with powered and unpowered sites and cabins. Kiwi Holiday Park in Upper Hutt sits on bush and farmland, Aotea Lodge is in Porirua, and Paekākāriki Holiday Park is on the Kāpiti Coast, each with sites for campervans. They are between 20 minutes and an hour from the ferry, so choose by direction of travel.",
        "They book out in summer, on long weekends and over the school holidays, which in 2027 run from 10 to 26 April, 3 to 18 July and 25 September to 10 October. For what a Wellington holiday park costs and how to book, read the holiday parks guide.",
      ], ["Lower Hutt: 15 km from the centre", "Upper Hutt, Porirua and Paekākāriki", "Book for long weekends"]),
      s("Regional parks and DOC", [
        "Kaitoke Regional Park near Upper Hutt, about 45 minutes from the city, has a campground in a forested valley, run by Greater Wellington. DOC's Catchpool Valley Campsite in the Remutaka Forest Park, entered from Coast Road south of Wainuiomata, has a kitchen and showers and is a good base for the Ōrongorongo Valley walks, but it is closed in winter, from May to Labour weekend.",
        "KiwiCamping's DOC data (11 August 2026) lists 3 DOC campsites in Wellington and Kāpiti, with Catchpool Valley the largest at 76 sites and an adult nightly rate listed at $10. The region also has 24 DOC huts, so it suits a walking weekend as much as a ferry night.",
      ], ["Kaitoke: regional park campground", "Catchpool Valley: closed May to Labour weekend", "24 DOC huts in the region"]),
      s("When to book", [
        "Wellington's camping is busiest in summer, on the long weekends of Waitangi Day, Easter and Labour Day, and around the ferry's peak days, when the parks fill with campervans heading to and from the South Island. Matariki on Friday 25 June 2027 also makes a long weekend. The Auckland to Wellington drive guide covers the road in from the north, and the Wellington to Napier drive guide covers the road up the east coast.",
        "Wind is the thing Wellington is known for, so check the forecast and secure awnings and loose gear, and allow for delayed crossings in a southerly or a northerly gale.",
      ], ["Long weekends fill the parks", "Matariki: Friday 25 June 2027", "Check the wind and the ferry status"]),
      s("Using KiwiCamping around Wellington", [
        "KiwiCamping shows the holiday parks near the Interislander and Bluebridge terminals, the motor camps up the Hutt Valley and the dump stations, with a campervan filter. Save the night before the ferry and the first night in Picton as one trip with dates.",
        "The trip lists the drive on each side of the strait and the forecast at both ends, useful when Cook Strait sailings are weather-dependent. Saved places open offline at the terminal; the map reloads once you have signal again. The app is free; upgrades are sold inside.",
      ], ["Save a park on each side of the strait", "Check the forecast for wind", "Saved places stay on the phone"], undefined, true),
    ],
    faq: [
      ["Where can I camp near Wellington?", "At holiday parks in Lower Hutt, Upper Hutt, Porirua and Paekākāriki, at Kaitoke Regional Park, or at DOC's Catchpool Valley campsite, which closes from May to Labour weekend."],
      ["Where should I stay the night before the Wellington ferry?", "A holiday park within 30 to 60 minutes of the terminal, booked ahead. Freedom camping on the waterfront is not allowed."],
    ],
    sources: [
      { label: "Wellington TOP 10 Holiday Park", url: "https://top10.co.nz/park/wellington-top-10-holiday-park" },
      { label: "Hutt City Council: Camping rules", url: "https://huttcity.govt.nz/environment-and-sustainability/rivers-and-beaches/camping-rules" },
      { label: "DOC: Catchpool Valley campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/wellington-kapiti/places/remutaka-forest-park/things-to-do/campsites/catchpool-valley-campsite" },
      { label: "DOC: campsites", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-stay/stay-at-a-campsite/" },
    ],
  }),

  a({
    slug: "camping-in-christchurch",
    title: "Camping in Christchurch: Holiday Parks, Council Campgrounds and Where to Base Yourself",
    description: "Where to camp in and around Christchurch: the city holiday parks, Christchurch City Council's campgrounds on the coast and Banks Peninsula, the freedom camping areas, DOC campsites inland and when to book.",
    category: "Camping guides",
    region: "Canterbury",
    places: ["Christchurch", "Papanui", "Riccarton", "Lyttelton", "Akaroa", "Spencer Park"],
    imageAlt: "The Avon River flowing through the Christchurch Botanic Gardens",
    related: ["freedom-camping-akaroa", "banks-peninsula-camping-weekend", "christchurch-to-queenstown-drive-guide", "arthurs-pass-camping-route", "holiday-parks-new-zealand-guide"],
    hubs: ["camping/canterbury", "freedom-camping/mahaanui"],
    intro:
      "Christchurch is the South Island's main arrival point, and it has holiday parks inside the city, council-run campgrounds on the coast and Banks Peninsula, and DOC campsites inland in the Southern Alps. A first night after a flight is easy to book, while the signposted freedom camping areas are small and limited to certified self-contained vehicles. Book early for summer and for the days around rental pick-ups.",
    sections: [
      s("Start of the trip, end of the trip", [
        "Most visitors fly into Christchurch, collect a campervan and leave the next morning, or return it at the end of a trip, so the nights either side of a hire matter more than a long stay. Christchurch City Council allows freedom camping only in a couple of signposted areas, for certified self-contained vehicles, and bans it in most of the city and Banks Peninsula, as the guide to freedom camping in Akaroa describes for the peninsula. That makes the holiday park the sensible first and last night.",
        "Holiday parks cluster in the north and west of the city, close to the airport and the rental depots, and the council's own campgrounds sit on the coast and on the peninsula. Pick by what comes next: the road to Kaikōura and Picton leaves north, the road to Tekapo and Queenstown leaves south and west.",
      ], ["First and last nights: book a park", "Freedom camping is limited", "Pick by the road you take next"]),
      s("Holiday parks in the city", [
        "Christchurch TOP 10 Holiday Park, formerly Meadow Park, is on Meadow Street in Papanui in the north of the city, with powered and unpowered sites and cabins and an easy run to the airport and the northern highway. Amber Kiwi Holiday Park is a small inner-city park on Blenheim Road in Riccarton, with campervan, caravan and tent sites and motel units, close to shops and the university.",
        "Both fill around the school holidays and in summer, and the nights before and after a hire fill first. Booking and power options are covered in the holiday parks guide.",
      ], ["Papanui: north, near the airport", "Riccarton: inner city, near shops", "Book the nights around a hire"]),
      s("Council campgrounds and the peninsula", [
        "Christchurch City Council runs a small network of campgrounds, including Spencer Beach TOP 10 Holiday Park on the northern coast, which suit a quieter night near the sea. On Banks Peninsula, Akaroa TOP 10 Holiday Park sits about a 15 minute walk from the village, with cabins and a heated pool, and is the answer to the township's strict camping rules. The Banks Peninsula camping weekend guide covers the loop.",
        "These campgrounds book out on summer weekends, so reserve early, and check the park's page for the current rules on dogs, fires and quiet hours.",
      ], ["Spencer Beach: northern coast", "Akaroa: a walk from the village", "Reserve for summer weekends"]),
      s("DOC campsites inland", [
        "DOC's campsites are in the mountains and high country, not in the city. KiwiCamping's DOC data (11 August 2026) lists 22 DOC campsites in Canterbury, 6 of them free and 14 bookable online through DOC, with adult nightly rates from $10 to $23. Peel Forest Campground is the largest at 81, and the biggest clusters are in Arthur's Pass, Lake Sumner and the Craigieburn ranges, which the Arthur's Pass camping route covers.",
        "DOC's freedom camping notices for the Christchurch and Banks Peninsula area ban camping at Godley Head and Ripapa Island, so look inland for a DOC night. The guide to DOC campsites explains how booking works, and 18 of the 22 have campervan access.",
      ], ["22 DOC campsites in Canterbury", "Arthur's Pass is the nearest cluster", "18 have campervan access"]),
      s("Using KiwiCamping around Christchurch", [
        "Christchurch's holiday parks near the airport, the DOC sites on Banks Peninsula and the city dump stations are marked in KiwiCamping, filterable for campervans. Put the first and last nights into a dated trip to see the distance to Kaikōura, Tekapo or Arthur's Pass.",
        "A forecast for each stop helps you choose which way to head first. The parks you saved stay readable in the dead zones of the Lewis and Arthur's passes, but maps need coverage. Free to download, with optional in-app purchases.",
      ], ["Save the first and last night", "Check the forecast for Arthur's Pass", "Saved places stay on the phone"], undefined, true),
    ],
    faq: [
      ["Where can I camp in Christchurch?", "At holiday parks such as Christchurch TOP 10 in Papanui and Amber Kiwi in Riccarton, at the council's coastal campgrounds, or at DOC campsites inland. Freedom camping is limited to a couple of signposted areas for certified self-contained vehicles."],
      ["Where should I stay the night I pick up a campervan in Christchurch?", "A holiday park in the north or west of the city, booked ahead, so you can load up and leave early for the road north or south."],
    ],
    sources: [
      { label: "Christchurch TOP 10 Holiday Park", url: "https://top10.co.nz/park/christchurch/" },
      { label: "Christchurch City Council: Camping and campervans", url: "https://ccc.govt.nz/rec-and-sport/camping" },
      { label: "DOC: campsites", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-stay/stay-at-a-campsite/" },
    ],
  }),

  a({
    slug: "family-holiday-parks-new-zealand",
    title: "Family Holiday Parks in New Zealand: What to Look For and Where to Go",
    description: "How to choose a family holiday park in New Zealand: playgrounds, pools, jumping pillows, kitchens and cabins, examples from Taupō to Christchurch, when to book and how DOC campsites work with children.",
    category: "Camping guides",
    region: "New Zealand",
    places: ["Taupō", "Napier", "Auckland", "Christchurch", "Kaikōura", "Kaiteriteri"],
    imageAlt: "Kaiteriteri Beach in the Tasman region, with golden sand and calm water",
    related: ["holiday-parks-new-zealand-guide", "easy-doc-huts-families-first-timers", "christmas-summer-camping-new-zealand-2026-27", "school-public-holidays-new-zealand-2027", "camping-in-taupo"],
    hubs: ["camping"],
    intro:
      "A good family holiday park in New Zealand has a playground, a pool or a beach nearby, a kitchen you can cook in, and cabins for the night it rains. Most of the larger parks, from Taupō to Christchurch, have some mix of those, and the better ones add jumping pillows, games rooms and hot pools. The hard part is not finding one but booking it, because the best ones fill months ahead in the school holidays.",
    sections: [
      s("What a family park needs", [
        "Start with the things you cannot do without. A playground and a space for children to run are the baseline, and a pool or a safe beach takes the strain out of a hot afternoon. A kitchen, a laundry and hot showers matter more with children than with adults, because sleeping bags get wet and meals get messy. If you are travelling with a baby or a toddler, ask about a bath or a kitchen with a high chair.",
        "Then think about sleeping. Cabins let you swap a tent for a bed on a wet or cold night, and they are the best insurance for a trip with children in autumn or winter. A powered site gives a campervan a heater and a kettle. A park's own rules matter too, so check quiet hours, whether dogs are allowed and whether the pool has fences and supervision rules.",
      ], ["Playground, pool, kitchen, laundry", "Cabins for wet nights", "Check quiet hours and pool rules"]),
      s("Parks known for family facilities", [
        "Several parks are known for what they offer children. DeBretts Spa Resort and the TOP 10 park in Taupō have playgrounds, a jumping pillow and hot pools, Kennedy Park Resort in Napier has a heated pool, pedal cars and an adventure playground, and Takapuna Beach Holiday Park in Auckland has playgrounds, a jumping pillow and a games room. Kaikōura TOP 10 has a pool and hot tub, and Akaroa TOP 10 has a heated pool.",
        "Paekākāriki Holiday Park on the Kāpiti Coast has a playground, trampolines and a stream, and Fitzroy Beach Holiday Park in New Plymouth has a jumping pillow and playground with a children's pool nearby in summer. Facilities change, so check the park's own page before you book, and use the town guides for Taupō, Kaikōura, Auckland and Christchurch for the surroundings.",
      ], ["Taupō: jumping pillow and hot pools", "Napier: heated pool and adventure playground", "Check facilities before you book"]),
      s("Beach parks and lake parks", [
        "Beside the water is where families want to be in summer. The beach parks of the Coromandel, the Bay of Plenty and the Abel Tasman coast, such as Kaiteriteri, fill with families from Christmas, and the lake parks at Taupō and in the Mackenzie and Central Otago have swimming and boats. Rivers and surf need adult supervision, and a sunny beach can still have a rip, so check where the patrolled area is.",
        "For wet weather, a park with a games room, indoor pool or kitchen lounge is worth the extra cost. A wet afternoon is the usual reason a trip with children goes wrong, so plan for one, and read the guide to holiday parks in New Zealand for site types, power and booking.",
      ], ["Swim only where there is supervision", "Check for patrolled beaches", "Games room for wet days"]),
      s("When to book", [
        "The 2027 school holidays run from 10 to 26 April, 3 to 18 July and 25 September to 10 October, and the summer break runs through December and January. The best family parks fill for Christmas and New Year months ahead, and for Easter and the July holidays weeks ahead. Midweek outside the school holidays is far easier.",
        "If you cannot get a family park, look at the next town along, since many families stay in one park and drive to the attractions. The guide to Christmas and summer camping and the school and public holidays guide show how the calendar shapes demand.",
      ], ["Christmas and New Year: book months ahead", "School holidays: 10 to 26 April, 3 to 18 July, 25 September to 10 October 2027", "Midweek is easier"]),
      s("DOC campsites with children", [
        "DOC campsites are basic, with toilets and sometimes a water tap, and they suit families who like space and quiet. DOC's fees for children are lower than adult rates, with children under 5 free at the sites that charge. KiwiCamping's DOC data (11 August 2026) lists 287 DOC campsites nationally with adult nightly rates listed from $5 to $25 and 177 bookable online through DOC.",
        "For a first night with children, a holiday park is easier. For a second or third, a DOC campsite by a river or beach is a good change, as long as you bring water, a toilet plan and a way to keep the children away from the water's edge. The easy DOC huts guide covers a gentler step into huts.",
      ], ["Under 5s are free at DOC sites that charge", "Bring water and a toilet plan", "Start with a park, then try DOC"]),
      s("Using KiwiCamping with a family", [
        "For family trips, KiwiCamping lists the holiday parks with playgrounds, pools and kitchens alongside DOC campsites and dump stations, and filters for what a campervan can reach. Save a park for each night plus a backup for the uncertain one, and put them in a dated trip with notes.",
        "The trip adds up each day's driving, so you can see how long the children will sit in the back, and gives a forecast for every stop. When the signal drops, the park details you saved still open; the map and photos wait. KiwiCamping is free, with in-app purchases.",
      ], ["Keep legs short with children", "Add a backup for each night", "Saved places stay on the phone"], undefined, true),
    ],
    faq: [
      ["What makes a holiday park good for families?", "A playground, a pool or safe beach, a kitchen and laundry, hot showers and cabins for wet nights. Jumping pillows, hot pools and games rooms are bonuses."],
      ["When should I book a family holiday park in New Zealand?", "Months ahead for Christmas and New Year, weeks ahead for Easter and the other school holidays, and a few days ahead midweek outside them."],
    ],
    sources: [
      { label: "Top 10 Holiday Parks", url: "https://top10.co.nz/" },
      { label: "Ministry of Education: Term dates", url: "https://www.education.govt.nz/school/running-a-school/school-terms-and-holidays/term-dates" },
      { label: "DOC: campsites", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-stay/stay-at-a-campsite/" },
    ],
  }),

  a({
    slug: "matariki-camping-new-zealand-2027",
    title: "Matariki on the Road 2027: Camping, Dark Skies and the Long Weekend",
    description: "Matariki is Friday 25 June 2027: how to plan a winter long weekend on the road, where to see the stars from a campsite, which dark sky places to aim for and how the school holidays follow.",
    category: "Trip planning",
    region: "New Zealand",
    places: ["Lake Tekapo", "Great Barrier Island", "Wairarapa", "Rakiura Stewart Island", "Taupō"],
    imageAlt: "People gathered on a beach at dawn for Matariki, with the sky lightening over the sea",
    related: ["school-public-holidays-new-zealand-2027", "winter-camping-new-zealand", "best-time-camping-new-zealand", "camping-in-tekapo", "camping-in-taupo"],
    hubs: ["camping"],
    intro:
      "Matariki falls on Friday 25 June 2027, which makes a three-day weekend in the middle of winter, one week before the July school holidays. It is also the time of year when the Matariki star cluster rises in the pre-dawn sky, so a campsite far from town lights is a good place to be. Plan for cold nights, short days and fewer open campsites, and book a holiday park if you want heating.",
    sections: [
      s("The date and the weekend", [
        "Matariki is a public holiday on the Friday closest to the rising of the Matariki star cluster, and the date for 2027 is Friday 25 June. That gives a long weekend from Friday to Sunday, and the school holidays start on 3 July, so families have one weekend to use before the winter break. The school and public holidays guide lists the full 2027 calendar.",
        "Because the holiday is in winter, demand is spread differently from summer. The towns with ski fields, such as Queenstown, Wānaka, Taupō and Tongariro, fill early, and the holiday parks close to the ski fields book out for the whole weekend. Quiet coastal and rural parks are easier, and campsites in the south can be very cold.",
      ], ["Friday 25 June 2027", "School holidays start 3 July", "Ski towns fill first"]),
      s("Seeing Matariki from a campsite", [
        "The Matariki cluster, also known as the Pleiades, is seen low in the north-eastern sky before dawn in late June and July. You need a clear horizon to the north-east and a place without much light, so a beach, a lake shore or a hillside campsite is better than a town. Go out about an hour before sunrise, let your eyes adjust, and look for a small group of stars that looks like a smudge at first.",
        "Matariki is a time of remembrance, renewal and gathering in te ao Māori, and many communities hold dawn ceremonies and events around the weekend. If you join one, follow the organisers' guidance, and keep quiet and low-light at a campsite near one, because the pre-dawn time is a respectful one.",
      ], ["North-east horizon before dawn", "Let your eyes adjust", "Be quiet and low-light near gatherings"]),
      s("Dark sky places to aim for", [
        "New Zealand has several formal dark sky places. The Aoraki Mackenzie International Dark Sky Reserve around Lake Tekapo is the best known, Aotea Great Barrier Island and Rakiura Stewart Island are dark sky sanctuaries, and the Wairarapa has a dark sky reserve too. They are far from the cities and have clear, cold winter nights, though weather can close the sky at any time.",
        "Tekapo is the easiest to reach by road, and the guide to camping in Tekapo covers where to sleep. The islands need a ferry or a flight, which is more than a long weekend allows in winter weather. In the North Island, the central plateau around Taupō and Tongariro is darker than most places, and the guide to camping in Taupō covers the holiday parks and DOC sites.",
      ], ["Aoraki Mackenzie: Tekapo", "Great Barrier and Rakiura: by sea or air", "Central plateau: darker than the coast"]),
      s("Winter camping on a long weekend", [
        "Nights in late June can be below freezing in the south and in the high country, so a campervan needs a heater or a good sleeping bag, and a tent needs a proper winter bag and a mat. The winter camping guide explains what to carry, and the winter driving guide covers snow chains and ice on the roads over the passes.",
        "Many DOC campsites and some holiday parks reduce facilities or close in winter, and some roads close for snow. Check the DOC page for each site and the NZTA road status before you leave, and keep a holiday park with a heated cabin as the fallback.",
      ], ["Below freezing in the south", "Check closures and road status", "Heated cabin as the fallback"]),
      s("Planning the long weekend", [
        "Pick one base rather than a loop, because the days are short and the roads slower in winter. Book a holiday park with a kitchen and a heated lounge, plan one dawn outing and one day outing, and keep a day in hand in case of weather. The week after Matariki is also the start of the winter school holidays, so a trip that extends into them needs another booking.",
        "Matariki is a public holiday, so some shops and services close or charge a surcharge. Stock up on food and fuel before the weekend, and keep your tank above half in remote areas.",
      ], ["One base, not a loop", "Stock up before the weekend", "Keep the tank above half"]),
      s("Using KiwiCamping at Matariki", [
        "For a Matariki weekend, KiwiCamping helps you find a holiday park and a dark-sky backup, with DOC campsites, dump stations and a campervan filter on the same map. Add both to a dated trip and watch the forecast for clear skies as much as for rain.",
        "Dark-sky spots are often out of coverage, so save the places and their details before you go; the map and photos only load with signal. The app is free, with in-app purchases.",
      ], ["Save a holiday park and a backup", "Check the forecast for clear skies", "Saved places stay on the phone"], undefined, true),
    ],
    faq: [
      ["When is Matariki in 2027?", "Friday 25 June 2027, which makes a long weekend a week before the July school holidays start on 3 July."],
      ["Where is the best place to see Matariki?", "Anywhere with a clear north-eastern horizon and little light before dawn, such as a beach, a lake shore or a high country campsite. Lake Tekapo, in a dark sky reserve, is the best known."],
    ],
    sources: [
      { label: "Te Kāhui o Matariki Public Holiday Act 2022", url: "https://www.legislation.govt.nz/act/public/2022/0014/latest/whole.html" },
      { label: "Ministry for Culture and Heritage: Matariki", url: "https://mch.govt.nz/matariki" },
      { label: "Ministry of Education: Term dates", url: "https://www.education.govt.nz/school/running-a-school/school-terms-and-holidays/term-dates" },
      { label: "DOC: Stargazing", url: "https://www.doc.govt.nz/parks-and-recreation/things-to-do/stargazing/" },
    ],
  }),

  a({
    slug: "lupins-and-southern-lights-camping-new-zealand",
    title: "Lupins and Southern Lights: Camping for the Mackenzie Flowers and the Aurora",
    description: "When the Mackenzie lupins flower, where to camp for them, how to watch for the Southern Lights from the far south, which sky forecasts help and how to camp responsibly for both.",
    category: "Trip planning",
    region: "South Island",
    places: ["Lake Tekapo", "Twizel", "Lake Pukaki", "Dunedin", "The Catlins", "Rakiura Stewart Island"],
    imageAlt: "Lupins in flower beside Lake Tekapo, in purple, pink and blue, with the lake and mountains behind",
    related: ["camping-in-tekapo", "christchurch-tekapo-aoraki-road-trip", "southern-scenic-route-camping", "freedom-camping-twizel", "matariki-camping-new-zealand-2027"],
    hubs: ["camping/canterbury", "camping/southland"],
    intro:
      "The lupins around Lake Tekapo and Lake Pukaki flower from late spring into early summer, and the Southern Lights are best seen on clear, dark nights in the far south, mostly in the colder months. They suit very different trips, but both reward the same habits: book early for the flower season, find a dark camp for the aurora, and check forecasts rather than relying on luck. Lupins are an introduced plant, so treat the blooms with care.",
    sections: [
      s("When the lupins flower", [
        "The Russell lupins that colour the Mackenzie Country roadsides and riverbeds usually flower from late October to December, with the best displays in November and early December. The flowers come in purple, pink, blue, yellow and white, and they follow the roads and rivers around Tekapo, Twizel and Lake Pukaki. The timing varies with the spring weather, so a cold, late spring shifts the peak.",
        "The flowers draw crowds, and the roadside viewpoints and photo stops fill up from mid-November. The guide to camping in Tekapo covers where to sleep, and the Christchurch to Tekapo and Aoraki road trip covers the drive. Book a holiday park ahead, because the flower season overlaps with the start of the summer rush.",
      ], ["Late October to December", "November is usually the peak", "Book early for the flower weeks"]),
      s("Looking after the Mackenzie", [
        "Lupins grow on land that is also farm, road reserve and conservation land, and they spread along riverbeds, which is a concern for native braided river birds. Do not walk through the flowers or pick them, stay on the shoulder and park safely, and never stop on a blind corner for a photo. Respect fences and signs, because the paddocks are working farms.",
        "Freedom camping around Tekapo and Twizel is tightly limited, and some council sites close from 23 December, as the guide to freedom camping in Twizel explains. Use a holiday park or a signed site, and take your rubbish with you.",
      ], ["Do not pick or trample the flowers", "Park safely, not on corners", "Respect farm fences"]),
      s("Watching for the Southern Lights", [
        "The Southern Lights, or aurora australis, are caused by solar activity, and they are best seen from places with a clear southern horizon and little light, mostly in the south of the South Island: Southland, the Catlins, Stewart Island, Dunedin and the Otago Peninsula, and sometimes Tekapo and Canterbury during strong storms. They are most often seen between March and September, when the nights are long, and strong displays can be seen by the naked eye but are often fainter than photos suggest.",
        "No campsite can promise an aurora. Check a space-weather forecast for the strength of a storm and the cloud forecast for your site, go out around midnight, and look south. A camera on a tripod with a long exposure will pick up colour that your eyes may miss, and a phone's night mode can too.",
      ], ["March to September is best", "Look south from a dark site", "Check solar and cloud forecasts"]),
      s("Where to camp for the aurora", [
        "The southern coast is the best bet. The Southern Scenic Route guide covers the Catlins and Southland campgrounds, and DOC's campsites on Rakiura Stewart Island give a dark sky for those who make the crossing. On the Otago Peninsula and around Dunedin, the clifftops and beaches face south, though street lights are a problem near the city.",
        "KiwiCamping's DOC data (11 August 2026) lists 5 DOC campsites in Southland, all bookable online through DOC, and 30 in Otago, 16 of them bookable. Winter nights are cold and facilities can reduce, so check the DOC page for each site, and keep a holiday park as the fallback. The winter camping guide explains what to carry.",
      ], ["Catlins and Southland", "Stewart Island: a dark sky by ferry", "Dress for a freezing midnight"]),
      s("Using KiwiCamping for both", [
        "KiwiCamping covers the Tekapo parks for the lupins and the southern campgrounds for aurora nights, along with DOC sites and dump stations, filterable for campervans. Put both in a dated trip and check each forecast, since flowers want sun and the aurora wants clear, dark sky.",
        "The best aurora sites are usually well beyond cell coverage, so save them while you have signal; their details stay on the phone, the map does not. Free to download, with in-app purchases.",
      ], ["Save a park for each plan", "Check the forecast", "Signal is patchy in the far south"], undefined, true),
    ],
    faq: [
      ["When do the lupins flower at Lake Tekapo?", "Usually from late October to December, with the best displays in November and early December, depending on the spring weather."],
      ["Where can I see the Southern Lights in New Zealand?", "From dark sites with a clear southern horizon, mostly in Southland, the Catlins, Stewart Island and Otago, and sometimes Tekapo during strong storms. They are best seen between March and September."],
    ],
    sources: [
      { label: "DOC: Lupins", url: "https://www.doc.govt.nz/nature/pests-and-threats/weeds/common-weeds/lupin/" },
      { label: "Mackenzie Region: Lupins", url: "https://www.mackenzienz.com/" },
      { label: "DOC: Stargazing", url: "https://www.doc.govt.nz/parks-and-recreation/things-to-do/stargazing/" },
      { label: "DOC: campsites", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-stay/stay-at-a-campsite/" },
    ],
  }),

  a({
    slug: "walks-closed-for-lambing-new-zealand",
    title: "Walks Closed for Lambing in New Zealand: When, Where and What to Do Instead",
    description: "Why some New Zealand tracks close for lambing from August to November, which famous walks are affected, the dog rules on farmland, how to check a closure and where to base yourself for walks that stay open.",
    category: "Trip planning",
    region: "New Zealand",
    places: ["Wānaka", "Raglan", "Taranaki", "Queenstown", "Canterbury"],
    imageAlt: "A Romney ewe standing in a paddock with her three lambs",
    related: ["best-time-camping-new-zealand", "dogs-camping-new-zealand", "responsible-camping-new-zealand", "school-public-holidays-new-zealand-2027", "camping-in-queenstown"],
    hubs: ["camping"],
    intro:
      "Every spring some of New Zealand's best-known walks close because they cross farmland where ewes are lambing, and a visitor who has planned a trip around one can arrive to a locked gate. The closures usually run from about August to October or November, vary by track, and are set by the landowner or the managing agency. Check the closure before you drive, and have a second walk in mind that has no stock on it.",
    sections: [
      s("Why tracks close", [
        "Many popular tracks cross private farms or farmed conservation land, with the landowner's permission. Through lambing, newborn lambs and their mothers are easily disturbed, and people and especially dogs can cause ewes to abandon lambs or injure them. Farmers and the managing agency close the track so the farm can work.",
        "A closure is not a suggestion. Walking a closed track puts stock at risk, can lose access for everyone and can bring complaints and trespass notices, and it is why the sign at the gate matters more than a blog or an older guidebook.",
      ], ["Tracks cross working farms", "Dogs and people disturb lambs", "A closure is not a suggestion"]),
      s("Typical windows and examples", [
        "Most lambing closures run through spring, with dates that differ by track and by year. Roys Peak near Wānaka is closed each year from 1 October to 10 November, and DOC lists tracks in places such as Taranaki and the Raglan area that close from 1 August to 31 October. Other tracks close for different periods, and some limit dogs rather than people.",
        "Treat those as patterns, not promises. The dates change, and a cold spring or a late season can extend a closure. The only reliable source is the current alert from the managing body, which for most tracks is DOC or the local council.",
      ], ["Roys Peak: 1 October to 10 November", "Taranaki and Raglan tracks: 1 August to 31 October", "Always check the current alert"]),
      s("Dogs on farmland", [
        "Even where a track stays open, dogs are often banned on farmland over lambing and calving. One DOC page notes no dogs on any farmland from 1 July to 30 September each year, and elsewhere dogs are not allowed on tracks at all because of the threat to stock and wildlife. Taking a dog across private land needs the owner's permission.",
        "If you travel with a dog, plan the spring around dog-friendly campgrounds and tracks, and read the guide to camping with a dog for the rules at DOC campsites and the general limits on conservation land.",
      ], ["1 July to 30 September on some farmland", "Ask the landowner first", "Plan a dog-friendly spring"]),
      s("How to check a closure", [
        "Check before you leave and again on the day. On conservation land the DOC page for the track shows alerts, including closures. On council tracks the council's page does the same, and for tracks on private land the landowner's or trust's own site is the place, as with walkways run by trusts. A closure can be added at short notice for a lambing early or late, so a screenshot from last month is not enough.",
        "At the track end, read the sign and any gate notices, and ask at the nearest visitor centre. If a track is closed, treat that as a fixed decision and use the time elsewhere.",
      ], ["DOC and council alert pages", "Private tracks: the landowner's site", "Check again on the day"]),
      s("What to walk instead", [
        "Spring is a good time for walks that do not cross stock, such as forest and coastal tracks and tracks in national parks. Beech forest tracks, lake shore walks and the short walks around the Great Walk huts and campsites are usually open, though snow can still close high tracks into October.",
        "If the closure hits a walk you planned, pick a base with several options so you can swap. The guide to camping bases for the best day walks covers where to sleep for a choice of walks, and the best time to camp guide shows how the seasons shape the plan.",
      ], ["Forest and coastal tracks stay open", "Snow can close high tracks", "Pick a base with options"]),
      s("Using KiwiCamping in spring", [
        "During lambing, KiwiCamping helps you find a base and a second option near an open track: holiday parks, DOC campsites and dump stations, with a campervan filter. Put them in a dated trip with notes, and keep the track's DOC alert page open for the latest closures.",
        "If the trailhead has no signal, the bases you saved still show their details, while the map and photos need a connection. KiwiCamping is free, with paid extras in the app.",
      ], ["Save a second base", "Keep the alert page handy", "Saved places stay on the phone"], undefined, true),
    ],
    faq: [
      ["When are walks closed for lambing in New Zealand?", "Usually from about August to October or November, with dates set per track. Roys Peak near Wānaka closes from 1 October to 10 November each year."],
      ["Can I take my dog on a farm track in spring?", "Often not. Dogs are commonly banned on farmland during lambing and calving, and taking one across private land needs the owner's permission."],
    ],
    sources: [
      { label: "DOC: Roys Peak Track", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/otago/places/wanaka-area/things-to-do/roys-peak-track/" },
      { label: "DOC: Karamu Walkway South", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/waikato/places/raglan-area/tracks/karamu-walkway-south/" },
      { label: "DOC: Rerekapa Track", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/taranaki/places/moki-and-makino-conservation-areas/things-to-do/rerekapa-track/" },
      { label: "DOC: Dogs on conservation land", url: "https://www.doc.govt.nz/parks-and-recreation/things-to-do/dogs/" },
    ],
  }),

  a({
    slug: "camping-bases-best-day-walks-new-zealand",
    title: "Camping Bases for New Zealand's Best Day Walks",
    description: "Where to camp for the best day walks in New Zealand: Hooker Valley, the Tongariro Alpine Crossing, Abel Tasman, Roys Peak and Rob Roy, Milford and Kepler day walks, Cathedral Cove and Arthur's Pass, with the campsites, towns and booking tips.",
    category: "Trip planning",
    region: "New Zealand",
    places: ["Aoraki Mount Cook", "Tongariro", "Abel Tasman", "Wānaka", "Te Anau", "Hahei", "Arthur's Pass"],
    imageAlt: "The Hooker Valley Track with a shelter in front of the Aoraki Mount Cook range",
    related: ["camping-in-tekapo", "camping-in-queenstown", "walks-closed-for-lambing-new-zealand", "tongariro-northern-circuit-camping-2026-27", "scenic-campsites-new-zealand"],
    hubs: ["camping"],
    intro:
      "The best day walks in New Zealand are scattered across the country, and almost all of them have an obvious base: a DOC campsite, a holiday park in the nearest village, or a town twenty minutes away. Choosing the base well means a short drive to the trailhead at dawn, a hot shower afterwards and a second walk if the weather turns. This guide pairs seven classic day walks with where to sleep.",
    sections: [
      s("How to pick a base", [
        "A good base is close enough to start early, because the car park at the trailhead fills by mid-morning on a fine summer day, and has a plan B nearby for a wet day. For most of these walks that means a campsite or holiday park within 30 minutes. The camping guides for Tekapo, Queenstown and Christchurch cover the towns, and the winter camping guide covers the cold-season walks.",
        "Check the weather the night before, because the high walks need clear conditions and the lower ones suit a poorer day. The guide to walks closed for lambing covers the spring closures, since some farm-crossing tracks are shut from August to November.",
      ], ["Start early, trailhead parking fills", "Have a plan B for wet weather", "Check lambing closures in spring"]),
      s("Hooker Valley, Aoraki Mount Cook", [
        "The Hooker Valley Track is a flat walk to a glacier lake with the mountain behind it, and the most popular short walk in the national park. Sleep at DOC's White Horse Hill Campground in Aoraki Mount Cook Village, which is a few minutes from the start and books out in summer, or in Twizel or Tekapo, each under an hour away.",
        "Mountain weather changes fast, wind can be strong on the swing bridges, and the village has few shops, so stock up in Twizel. The camping guides for Tekapo and Twizel cover the choices on the way.",
      ], ["White Horse Hill: a few minutes away", "Twizel or Tekapo as backup", "Buy food before the village"]),
      s("Tongariro Alpine Crossing", [
        "The crossing is a long day walk through volcanic country and needs a shuttle, since it starts and finishes in different places. Bases are the holiday parks and motels at National Park Village, Whakapapa and Ohakune, DOC's campsites inside Tongariro National Park, or Taupō and Tūrangi about an hour north. KiwiCamping's DOC data (11 August 2026) lists 5 DOC campsites in Tongariro National Park.",
        "The weather decides the day, so keep a spare day, and carry warm clothes, water and sun protection. The guide to camping in Taupō covers the northern base, and the volcanic safety guide covers the hazards.",
      ], ["5 DOC campsites in the national park", "Shuttle needed", "Keep a spare day for weather"]),
      s("Abel Tasman National Park", [
        "The coastal track's day walks and kayaking start from Marahau and Kaiteriteri, and the holiday parks and campgrounds around them fill from Christmas to the end of January, so book early. Nelson and Motueka are the bigger towns, 45 to 60 minutes away, with holiday parks and shops.",
        "Water taxis let you walk one stretch and be collected, which is how most visitors do a day. The Abel Tasman Coast Track campsites guide covers the overnight option, which needs a DOC booking.",
      ], ["Marahau and Kaiteriteri bases", "Book from Christmas to January", "Water taxi to shorten the day"]),
      s("Roys Peak and Rob Roy Glacier, Wānaka", [
        "Wānaka is the base for the Roys Peak Track, a steep climb with a famous view that closes from 1 October to 10 November for lambing, and for the Rob Roy Glacier walk at the head of the Matukituki valley. Wānaka has holiday parks and lakeside campgrounds, and the guide to freedom camping in Wānaka covers the council's rules.",
        "Roys Peak is long and exposed, so start at dawn in summer and carry water, and in the lambing closure use the nearby lakeside tracks or the Rob Roy walk instead. The valley road to Rob Roy is gravel with fords, so check the conditions.",
      ], ["Roys Peak closes 1 October to 10 November", "Rob Roy is the alternative", "Matukituki road has fords"]),
      s("Milford and Kepler day walks, Te Anau", [
        "Te Anau is the base for the Milford Road's short walks, and for day sections of the Kepler Track from the lake. Camping is at the holiday parks in town or at DOC's Fiordland campsites, since freedom camping is not allowed, as the guide to freedom camping in Te Anau explains. Thirteen DOC campsites in Fiordland appear in KiwiCamping's August 2026 data.",
        "The Milford Road can close for snow and avalanche risk, so check the status before driving. The Fiordland road trip guide covers the loop and the Kepler Track guide covers the Great Walk huts and campsites.",
      ], ["Te Anau holiday parks", "13 DOC campsites in Fiordland", "Check the Milford Road status"]),
      s("Cathedral Cove and Arthur's Pass", [
        "On the Coromandel, Hāhei is the base for the walk to Cathedral Cove, and the holiday parks there fill months ahead for Christmas and New Year. Access to the cove has changed after storm damage, so check DOC's current status. Whitianga is the larger base, 20 minutes away.",
        "In the Southern Alps, Arthur's Pass village is the base for short walks to the Devil's Punchbowl and for the harder climbs, with DOC campsites around the national park, which KiwiCamping's DOC data (11 August 2026) counts as 4 within Arthur's Pass. The Arthur's Pass camping route covers the drive from Christchurch to the West Coast.",
      ], ["Hāhei: book ahead", "Check Cathedral Cove status", "Arthur's Pass: 4 DOC campsites"]),
      s("Using KiwiCamping to pick a base", [
        "To pair walks with beds, KiwiCamping shows the holiday parks and DOC campsites near each trailhead, plus the dump stations, with a filter for campervan access. Save a base and a backup for each walk, put them in a dated trip, and use each stop's forecast to choose which walk goes on which day.",
        "Many trailheads are out of range, but your saved bases keep their details offline; the map, routes and photos need signal. The app is free, with in-app purchases.",
      ], ["Save a base and a backup", "Use the forecast to order the walks", "Saved places stay on the phone"], undefined, true),
    ],
    faq: [
      ["Where should I camp for the Hooker Valley Track?", "DOC's White Horse Hill Campground in Aoraki Mount Cook Village, a few minutes from the start, or Twizel or Lake Tekapo under an hour away. The campground books out in summer."],
      ["Where should I stay for the Tongariro Alpine Crossing?", "Holiday parks at National Park Village, Whakapapa or Ohakune, DOC campsites in the national park, or Taupō and Tūrangi about an hour north. Keep a spare day for weather."],
    ],
    sources: [
      { label: "DOC: Hooker Valley Track", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/aoraki-mount-cook-national-park/things-to-do/hooker-valley-track/" },
      { label: "DOC: Tongariro Alpine Crossing", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/central-north-island/places/tongariro-national-park/things-to-do/tracks/tongariro-alpine-crossing/" },
      { label: "DOC: Abel Tasman National Park", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/nelson-tasman/places/abel-tasman-national-park/" },
      { label: "DOC: Roys Peak Track", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/otago/places/wanaka-area/things-to-do/roys-peak-track/" },
    ],
  }),
  a({
    slug: "camping-in-coromandel",
    publishAt: "2026-12-22",
    title: "Camping in the Coromandel 2027: DOC Campsites, Holiday Parks and Where to Book",
    description: "Where to camp on the Coromandel Peninsula this summer: DOC's northern campsites, Kauaeranga, holiday parks and the freedom camping rules, with booking dates, fees and what to do when a site is full.",
    category: "Camping guides",
    region: "Coromandel",
    places: ["Coromandel Town", "Colville", "Waikawau Bay", "Port Jackson", "Stony Bay", "Kauaeranga Valley", "Whitianga", "Thames"],
    imageAlt: "View from State Highway 25 over bush-covered hills to Coromandel Town, McGregor Bay and Whanganui Island, with the Hauraki Gulf stretching out beyond",
    related: ["hahei-hot-water-beach-camping", "freedom-camping-thames-coromandel-2026", "freedom-camping-whitianga", "coromandel-rotorua-road-trip", "doc-campsites-sell-out-summer-new-zealand", "christmas-summer-camping-new-zealand-2026-27", "doc-campsite-pass-new-zealand"],
    hubs: ["camping/coromandel"],
    intro:
      "Pick a DOC campsite for a beach or riverside pitch with a tent or a campervan, and book it before you leave: DOC's northern and Kauaeranga campsites all need a booking, open for stays up to 30 June 2027. The five northern beach campsites are remote and take no dogs, the Kauaeranga Valley is the easy river option near Thames, and a holiday park in Coromandel Town or Whitianga gives you power, showers and a pet policy you can plan around. Freedom camping is for certified self-contained vehicles only, so a tent needs one of the first three.",
    sections: [
      s("Four ways to camp, and the one rule for summer", [
        "The peninsula gives you four choices: DOC beach campsites at the top, DOC river campsites in the Kauaeranga Valley behind Thames, holiday parks in the towns, and council freedom camping spots for certified self-contained vehicles. The rule that decides summer is booking. DOC's pages say to book well ahead for 1 December to 28 February and for public holiday weekends, that no spaces are kept for people without a booking, and that if no availability shows online for your dates the campsite is fully booked.",
        "Fees in the table are for adults per night; a child aged 5 to 17 pays half and under fives are free. Waikawau Bay and Port Jackson charge more from 26 December to 8 February, and the table shows both prices.",
      ], ["Book DOC campsites now for January", "No walk-up spaces are held", "Child fee is half the adult fee"], {
        caption: "DOC campsites on the Coromandel, from DOC's own campsite pages, read on 22 December 2026. Fees are adult nightly fees, with the 26 December to 8 February price second where DOC lists two.",
        head: ["Campsite", "Sites", "Adult fee per night", "Dogs"],
        rows: [
          ["Waikawau Bay", "120 non-powered, 12 powered (up to 660 people)", "$18, $20 in peak (powered $21, $23)", "No"],
          ["Port Jackson", "74 non-powered (up to 250 people)", "$18, $20 in peak", "No"],
          ["Fletcher Bay", "45 non-powered (up to 300 people)", "$18", "No"],
          ["Stony Bay", "60 non-powered (up to 300 people)", "$18", "No"],
          ["Fantail Bay", "16 non-powered (up to 60 people)", "$18", "No"],
          ["Booms Flat, Kauaeranga", "65 non-powered", "$10", "On a leash"],
          ["Hotoritori, Kauaeranga", "15 non-powered (up to 50 people)", "$10", "On a leash"],
          ["Kahikatea, Kauaeranga", "18 powered, self-contained only", "$13", "No"],
          ["Broken Hills", "45 non-powered (up to 200 people)", "$18", "No"],
        ],
      }),
      s("The five northern beach campsites", [
        "Waikawau Bay is the one to book first. It is DOC's largest campsite, with a surf beach and a wetland, and DOC says it is very popular over summer and Easter and that about a third of its campers are children. The beachside area is open all year, the bushside paddock only from 15 December to 15 February, and 12 powered sites take caravans and campervans with a current electrical warrant of fitness. Port Jackson sits on a long golden beach, Stony Bay is the quiet east-side option with room for 60 sites, Fletcher Bay is a beachfront campsite in a farm setting, and Fantail Bay is tiny, with 16 sites and one toilet. At all five you book online for your party and pick a spot when you arrive, because DOC does not number the sites.",
        "They share rules that catch people out. There is no rubbish or recycling collection, so everything goes home with you. Open fires and fireworks are banned at all times, and only gas cookers, fridge freezers and lanterns may be used. Dogs and other pets are not allowed in the campsites or in vehicles on DOC land. Stream water needs boiling or treating. The longest stay is 14 days, or 21 days from 20 December to 8 February, followed by a seven-day break, and check-in is from 2 pm with departure by 11 am.",
        "Tents suit all five. A campervan is fine too, but the roads are the catch: the road to Port Jackson, Fantail Bay and Fletcher Bay is unsealed, narrow and winding, and DOC advises a reliable, well maintained 4WD and being ready to reverse if you are towing. There is a ford between Port Jackson and Fletcher Bay that can be hard to cross in heavy rain, and the Port Charles Road to Waikawau Bay and Stony Bay is unsealed too. The nearest public dump station DOC names for Waikawau Bay is at Patukerikeri Reserve in Coromandel, 38 km away.",
      ], ["No dogs at any of the five", "Gas cookers only, no fires or fireworks", "Unsealed roads: allow extra time"]),
      s("Kauaeranga Valley and the forest park", [
        "DOC runs nine campsites beside the Kauaeranga River, 13 km up the valley from Thames and reached by a road that is sealed to the visitor centre and gravel for the next 9 km. Booms Flat has 65 sites and Hotoritori has 15, and they are the only two campsites in the table that take dogs, on a leash. A booking is for the valley, not a particular campsite, so you pick yours on arrival, for up to three weeks in total. There are no showers, fires and fireworks are banned all year, and DOC asks you to wash your gear at the visitor centre to stop kauri dieback spreading.",
        "Kahikatea across the road from the river is for certified self-contained vehicles only. It has 18 powered sites, tents are not allowed, and you collect the power key at the Kauaeranga Visitor Centre before 4 pm, with a current electrical warrant of fitness to show. The visitor centre's listed hours are 8.30 am to 4 pm, though they can be longer in summer, and it is closed on Christmas Day. If you arrive on 24 December, collect the key before 4 pm. If you arrive on 25 December, ring the centre beforehand to arrange the key, which is what DOC asks of anyone arriving outside its hours. On the Tairua side, Broken Hills campsite is beside the river in gold mining country, and DOC tells campers to book before arriving because there is no cell reception there.",
      ], ["Valley booking: choose your site on arrival", "Kahikatea: self-contained only, key by 4 pm", "Visitor centre shut on Christmas Day"]),
      s("Holiday parks by area", [
        "In Coromandel Town, Tasman Holiday Parks Coromandel on Rings Road takes pets on campsites on a lead, and has a dump point and a heated pool. In Whitianga, Mercury Bay Holiday Park on Albert Street has powered sites that average 12 by 9 metres, each with power and water, and takes no pets. Cooks Beach Resort, between Whitianga and Hahei, has powered sites for tents, motorhomes and caravans. Its terms set a six-night minimum from 24 December to the first week of January, and it takes no pets in summer.",
        "Mercury Bay Holiday Park's peak season runs from 20 December to 8 February, and a peak booking cancelled after 31 October is not refundable. Check each park's own booking page for rates, because they change with the dates, and read the cancellation terms before you pay. The guide to camping at Hahei and Hot Water Beach covers the parks there, the tides and Cathedral Cove.",
      ], ["Coromandel Town: pets on a lead", "Whitianga: no pets", "Cooks Beach: six-night Christmas minimum"]),
      s("Freedom camping, in one paragraph", [
        "Thames-Coromandel District Council's bylaw allows freedom camping only in a certified self-contained vehicle, for no more than two consecutive nights, between 5 pm and 9 am, with the vehicle gone by 9 am. That rules out tents. The bylaw also bans it on the roads and council reserves of the Hahei and Hot Water Beach settlements.",
        "Our guide to freedom camping in Thames-Coromandel lists the signed sites and their vehicle limits.",
        "In Mercury Bay, freedom camping in Whitianga covers the two town car parks.",
      ], ["Certified self-contained only", "Two nights, 5 pm to 9 am", "Tents need a campsite or a park"]),
      s("If everything is full", [
        "DOC's rule is blunt: if no availability shows online for your dates, the campsite is fully booked. Same-day bookings are open online until 8 pm if spaces remain, so check again on the morning you travel, because cancellations free up pitches. Try a different campsite on the same road before you drive back, since Waikawau Bay, Port Jackson, Stony Bay and Fantail Bay book separately. The Kauaeranga Valley booking covers nine campsites at once, which makes it the easiest to find a space in.",
        "Then ring a holiday park. Hot Water Beach TOP 10 says on its website that for 26 December 2026 to 9 January 2027 it may have more availability than its online calendar shows, and asks people who cannot find a site to call. Our guide to DOC campsites that sell out in summer covers the wider pattern.",
      ], ["Re-check on the day: same-day booking to 8 pm", "Try the next campsite on the same road", "Call a holiday park rather than trusting its calendar"]),
      s("Getting there", [
        "DOC measures the northern campsites from Coromandel Town: Waikawau Bay is 42 km, Fantail Bay 50 km, Stony Bay 55 km, Port Jackson 58 km and Fletcher Bay 64 km, all via the Colville Road to the Whangaahei Junction, then left for Port Jackson or right for Port Charles. Mercury Bay Holiday Park puts Whitianga about two and a half hours from Auckland, Hamilton and Tauranga. NZTA's journey planner on 22 December listed stop/go traffic management on State Highway 25 at Tairua for bridge repairs, and event traffic holds on SH25 near the Matarangi Road intersection from 3 January.",
        "Allow for slow driving once you leave the seal, and look at DOC's Coromandel alerts page and the NZTA journey planner on the morning you go. Fuel and groceries are in Coromandel Town and Colville, and DOC says the next nearest shops to Waikawau Bay are there.",
      ], ["Gravel from Colville", "Check NZTA and DOC alerts on the day", "Fill up and shop in Coromandel Town"]),
      s("Using KiwiCamping on the Coromandel", [
        "The KiwiCamping map shows every DOC campsite on the peninsula with its fee, dog rule and whether it needs a booking, next to the holiday parks in Coromandel Town, Whitianga, Cooks Beach and Hahei. The Coromandel page on the website lists all the DOC campsites with their fees on one page.",
        "Save a first choice and a back-up as two stops on one night, so that if the first is full the second is already on your trip, with the distance of each leg and the forecast at the far end. KiwiCamping is free, with in-app purchases.",
      ], ["Save a back-up for every night", "Filter by fee and facilities", "Compare each leg's distance"], undefined, true),
    ],
    faq: [
      ["Do I need to book a DOC campsite on the Coromandel in summer?", "Yes. DOC's northern and Kauaeranga campsites all require a booking, open for stays up to 30 June 2027, and DOC says to book well ahead for 1 December to 28 February."],
      ["Can I take my dog camping on the Coromandel?", "Not to the northern campsites, where DOC bans dogs. In the Kauaeranga Valley, dogs on a leash are allowed at Booms Flat and Hotoritori, and Tasman Holiday Parks Coromandel takes pets on campsites on a lead."],
      ["Can I put a tent on a freedom camping spot?", "No. The council's bylaw allows freedom camping only in a certified self-contained vehicle, so a tent needs a DOC campsite or a holiday park."],
      ["What if the campsite I want is full?", "DOC treats no online availability as fully booked and keeps no walk-up spaces, but same-day bookings stay open until 8 pm while spaces remain. Try the next campsite on the road, then call a holiday park."],
    ],
    sources: [
      { label: "DOC: Northern Coromandel campground rules", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/coromandel/places/northern-coromandel/northern-coromandel-campground-rules/" },
      { label: "DOC: Waikawau Bay Campsite", url: "https://www.doc.govt.nz/waikawaucampsite" },
      { label: "DOC: Port Jackson Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/coromandel/places/northern-coromandel/things-to-do/port-jackson-campsite/" },
      { label: "DOC: Kauaeranga and Broken Hills campground rules", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/coromandel/places/coromandel-forest-park/kauaeranga-and-broken-hills-campground-rules/" },
      { label: "DOC: Kahikatea Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/coromandel/places/coromandel-forest-park/things-to-do/campsites/kahikatea-campsite/" },
      { label: "DOC: Kauaeranga Visitor Centre", url: "https://www.doc.govt.nz/footer-links/contact-us/visitor-centres/kauaeranga-visitor-centre/" },
      { label: "DOC: Coromandel alerts", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/coromandel/alerts/" },
      { label: "Thames-Coromandel District Council: Freedom Camping Bylaw", url: "https://www.tcdc.govt.nz/freedomcamping" },
      { label: "Mercury Bay Holiday Park", url: "https://mercurybayholidaypark.co.nz/" },
      { label: "Cooks Beach Resort: terms and conditions", url: "https://cooksbeachresort.co.nz/terms-conditions/" },
      { label: "Tasman Holiday Parks Coromandel", url: "https://tasmanholidayparks.com/north-island/the-coromandel/coromandel/" },
      { label: "NZTA Waka Kotahi: Journey Planner", url: "https://www.journeys.nzta.govt.nz/" },
    ],
  }),

  a({
    slug: "hahei-hot-water-beach-camping",
    publishAt: "2026-12-23",
    title: "Hahei and Hot Water Beach Camping 2027: Where to Stay, Tides and Cathedral Cove",
    description: "Where to camp at Hahei, Hot Water Beach and Cooks Beach for a tent, a campervan, a family or a dog, with Christmas minimum nights, the Hot Water Beach tide window and the current Cathedral Cove access.",
    category: "Camping guides",
    region: "Coromandel",
    places: ["Hahei", "Hot Water Beach", "Cooks Beach", "Whitianga", "Cathedral Cove"],
    imageAlt: "Hahei Beach from the hill above, with turquoise water, a line of sand beside pōhutukawa and houses, and a rocky headland at the far end of the bay",
    related: ["camping-in-coromandel", "freedom-camping-whitianga", "coromandel-rotorua-road-trip", "freedom-camping-thames-coromandel-2026", "wet-weather-camping-new-zealand", "holiday-parks-new-zealand-guide"],
    hubs: ["camping/coromandel"],
    intro:
      "Camp at Hahei to be on the beach and near the Cathedral Cove track, at Hot Water Beach if the hot pools are the point, and at Cooks Beach or Whitianga for more room or a back-up. All of them are holiday parks: there is no DOC campsite at either Hahei or Hot Water Beach and the council bans freedom camping in both settlements, so over Christmas and January you book a park, and book early. The Cathedral Cove track is open, but it can close at short notice, so check DOC's page on the day.",
    sections: [
      s("Where to stay at a glance", [
        "Hahei is the closest to Cathedral Cove, with a beach, a few cafes and the start of the Cove walk within reach on foot or shuttle. Hot Water Beach is a quieter settlement about a 10 minute drive away, and its TOP 10 park is a 700 m walk from the sand. Cooks Beach is a 3 km crescent of sand with one big park, and Whitianga is the town, 40 minutes from Hahei by road according to DOC, with supermarkets.",
        "The table summarises each park's own pages. Dogs are the biggest difference: all four shut them out over the peak weeks.",
      ], ["Hahei: nearest the Cove", "Hot Water Beach: nearest the hot pools", "Whitianga: supermarkets and space"], {
        caption: "Holiday parks around Hahei and Hot Water Beach, from each park's own website, 22 December 2026.",
        head: ["Park", "Tents and vans", "Dogs", "Good to know"],
        rows: [
          ["Tasman Holiday Parks Hahei Beach", "Powered and unpowered beachfront sites, plus campervan hook-up sites", "Outside peak season (mid-October to after Easter), with prior approval", "Beach two minutes' walk"],
          ["Hot Water Beach TOP 10", "Powered and unpowered sites, dump station", "Not over Christmas and New Year to Waitangi weekend, Easter, Labour Weekend or Auckland Anniversary; $2 a night", "700 m to the beach, cashless"],
          ["Cooks Beach Resort", "Powered sites for tents, motorhomes and caravans, dump station", "Not in summer; 1 May to 30 September with approval", "Six-night Christmas minimum"],
          ["Mercury Bay Holiday Park, Whitianga", "Powered sites with water, about 12 by 9 metres", "No pets", "Walk to Whitianga shops"],
        ],
      }),
      s("The parks, and what each is good for", [
        "Tasman Holiday Parks Hahei Beach on Harsant Avenue was long known as Hahei Beach Resort. It has hot showers, a camp kitchen, barbecues, free wifi and a cafe, and campsite check-in is from midday, earlier than the 2 pm for its cabins. Day visitors are welcome and must leave by 9 pm. If you want to walk to a cafe and the beach with the kids and no car, this is the one to book first.",
        "Hot Water Beach TOP 10 is the park for tents and campervans that want facilities. It has a heated pool complex, a pizza bar and a fish and chip shop, a shop and a playground, and it is 700 m from the hot pools. Cooks Beach Resort suits a longer stay on a flat, sheltered beach, hires spades for the hot pools and sets a minimum of six nights from 24 December to the first week of January, with three nights on selected public holiday weekends. Mercury Bay Holiday Park in Whitianga has big sites within a 600 m walk of the shops and beaches, and is the back-up when the beach parks are full.",
        "None of these is cheap to cancel in summer. Hot Water Beach TOP 10's terms charge a $25 fee to cancel up to 15 days before arrival in peak season and the full booking inside 14 days. Cooks Beach Resort's refund rate falls after 1 October and again after 1 December, and Mercury Bay Holiday Park makes peak bookings non-refundable after 31 October. Rates sit behind each park's booking page, so check your dates there and read the terms before you pay.",
      ], ["Tasman Hahei: walk to cafes and beach", "TOP 10: pool and dump station", "Read peak cancellation terms before paying"]),
      s("Cathedral Cove: access now", [
        "DOC's page for the Mautohe Cathedral Cove Track showed it open on 22 December 2026: a 5 km return walk of about 1 hour 30 minutes, Grade 2, no booking needed and no closure notice. It warns that the cove has a history of landslides and rockfall and that the track may close at short notice, that an orange or red weather warning for Hahei closes the track and stops the shuttles, and that nobody should visit during or just after heavy rain. Check the page the morning you go, not a blog or last year's trip.",
        "You cannot park at the track start. The top of Grange Road is a drop-off and pick-up zone only. Park free at Hahei Visitor Car Park, which the council runs and which takes cars and campervans, and either ride the shuttle or walk the Hahei Short Walk, which DOC describes as a 30 minute, 500 m climb from Hahei Beach to the start of the track. The Cathedral Cove Park & Ride shuttle runs daily, including Christmas Day, from 9 am to 6 pm between 1 October and 30 April, with a bus about every 15 minutes. An adult return is $8 and children aged 14 and under are free, and you buy the ticket on the day. There is paid parking at the Cathedral Cove Gateway Trail car park on Lees Road, and boats and kayaks run from Hahei.",
        "Go at low tide if you can, because the beach is wider and easier to keep clear of the cliffs, and the beach can be cut off from the track at high tide. DOC says there is no drinking water on the track, no toilets on the beach and almost no shade, so take one to two litres a person, sun cover and sturdy shoes.",
      ], ["Check DOC's page on the day", "Park at Hahei Visitor Car Park, not Grange Road", "Orange or red warning: closed, no shuttles"]),
      s("Hot Water Beach and the tide window", [
        "The hot water seeps up through the sand for about two hours either side of low tide, so the tide table decides your day. Hot Water Beach TOP 10, Tasman Holiday Parks and Cooks Beach Resort all give that same window. Look up low tide for Whitianga, which is the tide page DOC links from its Cove page, and be on the sand in good time, digging where the water already feels warm. Bring a spade or hire one, since Cooks Beach Resort hires spades for the hot pools and TOP 10 Club members get free spade hire at Hot Water Beach TOP 10.",
        "Pick your day from the tide table, not the other way round. Hot Water Beach TOP 10 says parking in the park is free for guests and that the middle beach car park by the sand is free too, so if you stay there you can leave the car. Do the Cove at low tide on one day and the hot pools on another, rather than squeezing both into one tide.",
      ], ["Window: about two hours either side of low", "Use Whitianga's tide times", "Take a spade or hire one"]),
      s("If everything is full", [
        "Peak weeks sell out. Hot Water Beach TOP 10 says that for 26 December 2026 to 9 January 2027 it may have more availability than its online calendar shows, and asks you to call. Otherwise widen the circle: Mercury Bay Holiday Park in Whitianga is about 40 minutes from Hahei, and the guide to camping in the Coromandel covers Coromandel Town, the Kauaeranga Valley and the five northern DOC campsites, which book separately.",
        "Freedom camping will not rescue the night here. The council's bylaw allows it only in certified self-contained vehicles, and it bans it on the roads and council reserves of the Hahei and Hot Water Beach settlements.",
        "For a night in town, freedom camping in Whitianga covers the two signed car parks.",
        "If it rains, our guide to wet-weather camping has ideas for the day.",
      ], ["Call, don't trust the calendar", "Whitianga is 40 minutes from Hahei", "No freedom camping at Hahei or Hot Water Beach"]),
      s("Using KiwiCamping at Hahei and Hot Water Beach", [
        "The KiwiCamping map puts Hahei Beach, Hot Water Beach, Cooks Beach and Whitianga parks on one screen with their facilities, so you can see which is nearest the sand before you book. Save one as the base for two nights and the other as the back-up.",
        "Add Hahei and Whitianga as stops on a trip and each leg shows its distance, with the forecast at the end of it, which helps you pick the dry day for the Cove. KiwiCamping is free, with in-app purchases.",
      ], ["Save a base and a back-up", "Check the forecast for the Cove day", "Compare park facilities side by side"], undefined, true),
    ],
    faq: [
      ["Can I camp at Cathedral Cove?", "No. There is no campsite at the cove and no freedom camping at Hahei, so stay at a holiday park in Hahei, Hot Water Beach or Cooks Beach and walk or take the shuttle."],
      ["When is the best time to dig at Hot Water Beach?", "For about two hours either side of low tide, which is when the hot water is within reach. Check the tide table for Whitianga on the day, and arrive in good time."],
      ["Is Cathedral Cove open?", "Yes, at the last check, but it can close at short notice and always closes under an orange or red weather warning for Hahei. Check DOC's page before you leave."],
      ["Can I bring my dog to a Hahei or Hot Water Beach park?", "Mostly not over summer. Tasman Holiday Parks Hahei Beach takes dogs on campsites outside peak season, Hot Water Beach TOP 10 does not over Christmas and New Year to Waitangi weekend, and Cooks Beach Resort takes none in summer. Dogs are banned on the Cathedral Cove track."],
    ],
    sources: [
      { label: "DOC: Mautohe Cathedral Cove Track", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/coromandel/places/hahei-area/tracks/mautohe-cathedral-cove-walk/" },
      { label: "Cathedral Cove Park & Ride", url: "https://www.cathedralcoveparkandride.co.nz/" },
      { label: "Tasman Holiday Parks Hahei Beach", url: "https://tasmanholidayparks.com/north-island/the-coromandel/hahei-beach/" },
      { label: "Hot Water Beach TOP 10 Holiday Park", url: "https://hampshireholidayparks.co.nz/hot-water-beach" },
      { label: "Hampshire Holiday Parks: booking terms and conditions", url: "https://hampshireholidayparks.co.nz/terms-conditions" },
      { label: "Cooks Beach Resort: terms and conditions", url: "https://cooksbeachresort.co.nz/terms-conditions/" },
      { label: "Cooks Beach Resort: resort rules", url: "https://cooksbeachresort.co.nz/resort-rules/" },
      { label: "Mercury Bay Holiday Park", url: "https://mercurybayholidaypark.co.nz/" },
      { label: "MetService: Whitianga tides", url: "https://www.metservice.com/marine/regions/coromandel/tides/locations/whitianga" },
      { label: "Thames-Coromandel District Council: Freedom Camping Bylaw", url: "https://www.tcdc.govt.nz/freedomcamping" },
    ],
  }),
];
