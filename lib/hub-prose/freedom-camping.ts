import type { HubProse } from "../hub-prose";

const QLDC = {
  label: "Queenstown Lakes District Council responsible camping and freedom camping bylaw",
  url: "https://www.qldc.govt.nz/recreation/responsible-camping",
};

/** Prose for the /freedom-camping/<slug>/ hubs, keyed by hub id ("freedom-camping/<slug>"). See lib/hub-prose.ts. */
export const freedomCampingProse: Record<string, HubProse> = {
  "freedom-camping/central-otago": {
    heading: "What the Central Otago notices cover",
    paragraphs: [
      "Despite the district's name, the notice areas here are spread around Wanaka, Luggate, Makarora and the Crown Range. DOC has 13 current notices on conservation land in this district: 11 rule out camping altogether and only two allow it under conditions. Together they cover 144.6 ha across 10 NaPALIS parcels, and most of that area is two track corridors, the Newcastle Track (81.8 ha) and the Deans Bank, Dublin Bay tracks (51.4 ha).",
      "Away from those tracks, the prohibited areas are mostly car parks and trailheads of a hectare or less. You cannot camp at the Roys Peak Track carpark, the Albert Town Outlet carpark, the Mt Aspiring National Park Visitor Centre in Wanaka or the Diamond Lake notice area near Wanaka. Further up the valleys the bans continue at Motatapu River (6.4 ha), Cameron Flat River Access and the Makarora Bush Nature Walk. The smallest is just 0.1 ha at Hospital Flat, Main Wall Track.",
      "Crown Range Summit is the one notice in the district that opens its 0.6 ha to self-contained vehicles, with a cap of four nights in a calendar month. Raspberry Creek carpark, also 0.6 ha, works differently: its notice sets no vehicle condition but limits camping to the hours between 5 pm and 9 am, so plan to arrive in the evening and be gone by morning.",
      "None of these notices is recent. Seven were issued in 2012 and six in 2017, with DOC notice numbers running from 119 to 290, and two earlier notices for the district are no longer current.",
      "Everything above concerns conservation land only and is not a council bylaw. The streets, lakefront car parks and reserves managed by Queenstown Lakes District Council around Wanaka follow that council's own freedom camping rules, which are published on its responsible camping page. On the ground, a sign posted at the site or a DOC ranger's direction outweighs this summary of the notices.",
    ],
    sources: [QLDC],
  },

  "freedom-camping/wakatipu": {
    heading: "Reading the Wakatipu notices",
    paragraphs: [
      "The Wakatipu district has 29 current DOC notices on conservation land, and 21 of them prohibit camping. Most of the bans line the Queenstown-Glenorchy Road, where Bobs Cove, Twelve Mile Delta, Wilson Bay, Bennetts Bluff, Rat Point, White Point, Seven Mile Creek, Lake Face Creek and TwentyFive Mile Stream each have a notice of their own. These roadside areas are small, between 0.3 ha and 3 ha, so it is easy to stop inside one without realising.",
      "Away from the lake road, camping is also banned at the Routeburn Roadend (6.7 ha), Mt Alfred Carpark, Morning Star Beach, Roaring Meg carpark and picnic area, and the Lake Kirkpatrick notice on Moke Road. The single largest notice area in the district is Oxenbridge Reserve at 8.6 ha, and all current notices together cover 44.6 ha on 21 separate parcels.",
      "Eight notices restrict camping instead of banning it. Across that group, seven insist on a self-contained vehicle and six allow camping only between 5 pm and 9 am. Four of them, at Chinamans Bluff, Glacier Burn, the Greenstone River carpark and the Diamond Lake notice near Glenorchy, carry every condition at once: a self-contained vehicle, no more than four nights in a calendar month, and the evening to morning window.",
      "Of the current notices, 20 date from 2012 and nine from 2017, numbered 121 to 288. Another 13 have lapsed and are counted as historic, which makes this one of the districts where the list has changed most over time.",
      "These are DOC notices, so they say nothing about council land, and no council bylaw is summarised here. Around Queenstown and Glenorchy, the roads, reserves and car parks run by Queenstown Lakes District Council come under that council's freedom camping bylaw, so read its page before you park on council ground. If a sign at the site disagrees with anything here, follow the sign.",
    ],
    sources: [QLDC],
  },

  "freedom-camping/hawkes-bay": {
    heading: "DOC notices across Hawkes Bay",
    paragraphs: [
      "Hawkes Bay has 16 current DOC freedom camping notices: ten prohibit camping and six restrict it. They apply to 27.1 ha of conservation land split across 14 parcels, from the coast at Cape Kidnappers to the ranges at Kuripapango.",
      "By area, the biggest ban is the Cape Kidnappers Track Amenity Area at 11.4 ha. Inland, the Kuripapango Amenity Area and the tiny Lotkow Amenity Area sit on the same land parcel, and both Lake Tutira notices, the amenity area and the boat ramp, rule out camping. Two prohibited areas are inside the city: Humber Street beside the Ahuriri Estuary in Napier, and Otatara Pa at Taradale. Monckton Carpark carries the newest notice, dated 2021-11-13.",
      "Every restricted notice here has the same two conditions: you need a self-contained vehicle, and you may stay no more than four nights in a calendar month. None limits the hours. The six are Balls Clearing Roadend Carpark, Elsthorpe Carpark, Mohi Bush Picnic Area (the largest at 4 ha), Shine Falls Roadend Amenity Area, Tangoio Falls and White Pine Bush Picnic Area. Be careful at Shine Falls, which shares a parcel with Pohokura Roadend Carpark, where camping is banned outright.",
      "All but one notice was issued in 2012, with numbers from 23 to 297, and three older notices are no longer current.",
      "These rules come from DOC for conservation land, and a council bylaw is a different thing. Three councils manage the land around these sites. Napier City Council has a freedom camping bylaw for council land in Napier and Taradale. Hastings District Council, whose area takes in most of the inland and coastal notices, publishes its own rules for overnight parking in self-contained vehicles. Central Hawke's Bay District Council has a freedom camping bylaw covering its land, including around Elsthorpe. If a posted sign says something different, the sign takes priority.",
    ],
    sources: [
      { label: "Napier City Council freedom camping rules", url: "https://www.napier.govt.nz/napier/freedom-camping/information/" },
      { label: "Hastings District Council overnight parking for self-contained vehicles", url: "https://www.hastingsdc.govt.nz/services/parking/overnight-parking-for-self-contained-vehicles/" },
      { label: "Central Hawke's Bay District Council freedom camping", url: "https://www.chbdc.govt.nz/our-district/exploring-central-hawkes-bay/freedom-camping/" },
    ],
  },

  "freedom-camping/new-plymouth": {
    heading: "DOC notices around the mountain",
    paragraphs: [
      "The New Plymouth district has 22 current DOC notices, and most of them fall on a single conservation land parcel, NaPALIS 2792897, which takes in the mountain roads and car parks at North Egmont, Dawson Falls, Stratford Plateau and Lucys Gully. Across the district the notices cover 46.2 ha on six parcels.",
      "Camping is prohibited under 13 notices covering 30.7 ha. The biggest is the Pukerangiora Pa Carpark at 14.8 ha, followed by Gordon Block at 7.4 ha. On the mountain the bans tend to fall on picnic and amenity areas, such as Lower North Egmont Amenity Area, Stratford Mtn House Amenity Area, Rahiri Cottage Amenity Area and the Dawson Falls view carpark, while many nearby car parks are restricted instead.",
      "Nine notices let you camp with conditions, and all nine require a self-contained vehicle and allow no more than four nights in a calendar month. Stratford Plateau Carparks, North Egmont Carparks, Dawson Falls Carparks, Puniho Carpark and Upper Lucys Gully Carpark (5.1 ha, the largest restricted area) belong to this group. Everett Park Carparks and Mangaoraka Carpark add two more conditions: camping only between 5 pm and 9 am, and restrictions that apply from 1 November to 30 April.",
      "All but two notices date from 2012. The exceptions, the Dawson Falls view carpark and Gordon Block, were issued in 2017, and one earlier notice is now historic.",
      "Keep in mind that DOC wrote these notices for conservation land; they are not a council bylaw. New Plymouth District Council has its own freedom camping bylaw for council land in its district. The Stratford side of the mountain lies in Stratford District Council's area, and the Dawson Falls approach reaches a third council further south, so check locally before parking off DOC land there. Notices and signs posted at a site come first.",
    ],
    sources: [
      { label: "New Plymouth District Council freedom camping bylaw", url: "https://www.npdc.govt.nz/leisure-and-culture/freedom-camping/" },
    ],
  },

  "freedom-camping/tongariro": {
    heading: "Where DOC bans and limits camping in Tongariro",
    paragraphs: [
      "Tongariro has 22 current DOC notices covering 103 ha, yet they sit on just four conservation land parcels. Most of them share one parcel that runs from the Whakapapa Village car parks to the Ohakune side of the mountain. Camping is prohibited under 17 notices and restricted under five.",
      "Whakapapa Village is the largest notice area at 43.5 ha, and camping is banned there. The same applies to the car parks around it: Whakapapaiti Carpark, Whakapapanui Track Carpark, Silica Rapids Upper Track Carpark, Mounds Walk Carpark, Tawhai Falls Carpark and Scoria Flat Carpark. Both ends of the walk between Mangatepopo Roadend Carpark (4.5 ha) and Ketetahi Road Carpark (1.4 ha) are prohibited too. To the south, Ohakune Lakes (16.8 ha), the Ohakune Visitor Centre, Waitonga Falls Carpark and the Mangawhero car parks carry bans, as do the Raurimu Spiral Viewpoint and the Dry Lake Picnic Area.",
      "The restricted notices sit toward the edges of the park. At Dominion Rd Carpark, Okupata Caves Carpark, Taurewa Loop Track Carpark and Rangataua Road End Carpark (19.6 ha) you can camp in a self-contained vehicle for up to four nights in a calendar month. Tukino Mountain Road Carpark has the same limits plus an overnight window of 5 pm to 9 am, and its restrictions apply from 1 November to 30 April.",
      "Of the 22 notices, 20 were issued in 2012. Scoria Flat followed in 2015 and the Raurimu Spiral Viewpoint in 2017, and one notice has since become historic.",
      "DOC made these rules, so they are not a council bylaw. On the council side of the boundary, the land nearby, including the streets of Ohakune, is managed by Ruapehu District Council or Taupō District Council, and each sets its own rules for it. Taupō District Council's page itself says its freedom camping rules do not apply to conservation land. Where a sign at the site says otherwise, the sign wins.",
    ],
    sources: [
      { label: "Ruapehu District Council camping", url: "https://www.ruapehudc.govt.nz/our-facilities/parks-reserves-and-camping/camping" },
      { label: "Taupō District Council freedom camping bylaw", url: "https://www.taupodc.govt.nz/recreation/freedom-camping" },
    ],
  },

  "freedom-camping/turangi": {
    heading: "Turangi district notices, from Tokaanu to Huka-Aratiatia",
    paragraphs: [
      "The Turangi district reaches well beyond the town. Its 28 current DOC notices run from the Tokaanu Hot Pools Carparks in the south to the Huka-Aratiatia Amenity Area in the north, on 19 conservation land parcels totalling 342 ha. Camping is prohibited under 21 notices and restricted under seven.",
      "Many of the prohibited areas are small car parks of 0.2 ha to 0.5 ha beside river pools and picnic spots near Turangi: Cliff Pool Carpark, Island Pool Carpark, Major Jones Amenity Area, Totara Bridge Carpark, Stag Pool Carpark and Omori Stream Carpark. Along the lakeshore, camping is banned at both Hatepe notices, Mission Bay Amenity Area, Oruatua Picnic Site, Five Mile Bay Amenity Area and the Taupo Landing and Yacht Club carpark. Larger bans cover Parikarangaranga Picnic Site (14.4 ha) and Awaroa Amenity Area (10.1 ha).",
      "Most of the land under notice is actually restricted rather than banned: 289.7 ha against 52.3 ha prohibited. The reason is Whakaipo Amenity Area, the largest notice area at 281.2 ha, where camping is allowed only in self-contained vehicles for up to four nights in a calendar month. The 15.7 ha lakeshore strip, Whakaipo Amenity Area (Lakeshore), has its own notice and prohibits camping, so where you park matters. Hinemaiaia Reserve Carparks, Pillars of Hercules Carpark, Southern Access Corridor, Umukarikari Carpark and Urchin Carpark carry the same self-contained and four night conditions.",
      "The notices span 2012 to 2021, and ten older ones are no longer current, more than in most districts.",
      "These notices govern conservation land, not council land, and none is a council bylaw. Around Turangi, Taupo and the lake, the streets, reserves and car parks run by Taupō District Council follow that council's freedom camping bylaw, and its own page points out that its rules do not cover conservation land. Any sign at the site overrides this summary.",
    ],
    sources: [
      { label: "Taupō District Council freedom camping bylaw", url: "https://www.taupodc.govt.nz/recreation/freedom-camping" },
    ],
  },

  "freedom-camping/te-anau": {
    heading: "Te Anau and the Milford Road notices",
    paragraphs: [
      "Every one of the 24 current DOC notices in Te Anau prohibits camping, and none restricts it. That makes the rule on these 12 conservation land parcels simple: if you are inside a notice area, you cannot stay the night. The areas are large, too, adding up to 4,046.5 ha.",
      "More than half of that total is a single notice, Patience Bay, Milford Road, at 2,107.6 ha. Along the Milford Road itself, camping is banned at The Divide Carpark, Lake Gunn Walk Carpark, Monkey Creek, The Chasm Carpark and the Homer Nature Walk & Gertrude Valley Track (61.5 ha). The notices also reach side roads and track ends, including Hollyford Roadend and Moraine Creek Carpark, Lake Marian Falls Track Carpark, Mistake Creek Track Carpark, Tutuko Valley Track, Dore Pass Carpark and the Grave Talbot Track.",
      "Closer to town, the bans take in Te Anau AO and Visitor Centre Carparks, Kepler Track and Control Gate Carparks, and Upukerora on Lake Te Anau. Several big blocks of land sit on the approaches: Eweburn (609.3 ha), Queens and Rainbow Reaches carparks (370.2 ha), Margin Forest (181.7 ha), Te Anau Downs and Lake Mistletoe Carparks (148.1 ha), Wilderness Scientific Reserve Carpark (128.8 ha) and Sinclair Road Wetland (72 ha). Deepwater Basin Road and Supply Bay Road Area are also on the list, along with Pearl Harbour on the Waiau River.",
      "All of these notices carry the same date, 2012-12-01, and are numbered 230 to 256.",
      "This is DOC's list for conservation land, and it is no substitute for the council bylaw that governs council land. In Te Anau and the surrounding district that council is Southland District Council, whose freedom camping page notes that its bylaw is under review. Read it before parking on a street, reserve or council car park. A sign at the site or a ranger's instruction should be followed over this summary.",
    ],
    sources: [
      { label: "Southland District Council freedom camping", url: "https://www.southlanddc.govt.nz/services/freedom-camping/" },
    ],
  },

  "freedom-camping/south-westland": {
    heading: "South Westland notices along the highway",
    paragraphs: [
      "South Westland has 18 current DOC notices on conservation land, and all but one prohibit camping. They are spread along the highway from Okarito and the glacier towns south to Haast, and together cover 45 ha on 12 parcels.",
      "Around Franz Josef, the bans cover Franz Josef Glacier Road and Carparks (4.6 ha), the Westland National Park Visitor Centre, Pakihi Walk Carpark, Jetty Bay on Lake Mapourika and MacDonalds Creek, all on the same parcel. Near Fox Glacier, you cannot camp at the Fox Glacier Visitor Centre Carpark, Southside Road, Fox Glacier Carparks, Lake Matheson Carpark, Peak Viewpoint or Canavans Knob Track Carpark. Okarito Recreation Reserve is a larger prohibited block at 9.9 ha.",
      "South of the glaciers the list continues with Knights Point Viewpoint Carparks, Monro Beach Walk Carpark, Ship Creek Amenity Area and Carpark, the Haast Visitor Centre Carpark and the Wharekai -Te Kou Walk Carparks. The biggest notice area in the district is the Roaring Billy Walk carpark at 18.4 ha. The single exception to the bans is Whakapohai Road, South Westland, a restricted 3.1 ha area where a self-contained vehicle may stay no more than four nights in a calendar month.",
      "Of the 18, 15 notices date from 2012 and three from 2021, numbered 84 to 304, and one earlier notice is historic.",
      "This is the conservation land picture only; it is not a council bylaw. Council land through the glacier towns and Haast is managed by Westland District Council, which sets its own freedom camping rules, and its camping page says council reserves are not open to freedom camping. Check that page before you stop on council land, and follow any sign at the site over this summary.",
    ],
    sources: [
      { label: "Westland District Council campgrounds and responsible camping", url: "https://www.westlanddc.govt.nz/recreation/campgrounds-and-responsible-camping/" },
    ],
  },
};
