import { makeArticle as a, section as s, type Article, type ArticleSection, type ArticleTable } from "@/lib/article-model";

/** A section with tips, an optional table and an optional store button, for the city road trips below. */
const sec = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Shared sources of the five road trips rewritten on 28 December 2026 as day-by-day plans (west coast,
 * two weeks, Bay of Islands, Arthur's Pass, Tekapo and Aoraki). Facts and the pages they came from:
 * docs/growth/seasonal/<slug>-facts.md.
 */
const osrm = { label: "OSRM routing on OpenStreetMap data (computed 28 December 2026)", url: "https://project-osrm.org/" };
const nzta = { label: "NZTA Waka Kotahi: Journey Planner", url: "https://www.journeys.nzta.govt.nz/" };
const doc = "https://www.doc.govt.nz/parks-and-recreation/places-to-go/";

export const roadTripArticles: Article[] = [
  a({slug:"coromandel-rotorua-road-trip",hubs:["camping/coromandel"],title:"Coromandel to Rotorua: 5-Day Camping Loop From Auckland",description:"A five-day camping loop from Auckland: Pacific beaches, forest roads and geothermal country on the Coromandel and Rotorua, with drives kept short.",category:"Road trips",region:"Upper North Island",places:["Auckland","Thames","Coromandel Town","Whitianga","Rotorua"],imageAlt:"Coromandel coast seen from a winding road",intro:"Five days is enough to connect the Coromandel Peninsula with Rotorua when the first and last drives stay disciplined. The reward is a route that moves from salt air to native forest and geothermal steam without wasting a day in transit.",sections:[s("Day 1 and 2: into the Coromandel","Leave Auckland outside commuter traffic and use Thames to buy food and fuel before the coast road narrows. The western side is beautiful but slower than the distance suggests, especially for a tall campervan.","Spend the second day around Whangamatā, Hot Water Beach or Cathedral Cove according to current access. Choose a legal campground near the activity rather than crossing the peninsula after sunset."),s("Day 3: cross to the forest","Use Whitianga or Coromandel Town for a proper reset before the inland drive. Kauaeranga Valley camps suit travellers ready for simpler facilities, while holiday parks offer showers, power and an easier wet-weather night.","The peninsula receives heavy rain and slips can affect local roads. Check Waka Kotahi and council updates before committing to a remote approach, then keep a sealed-road alternative saved."),s("Day 4 and 5: Rotorua and return","Rotorua needs a full day for geothermal walks, lakes and cultural experiences. Stay in an authorised campground or holiday park and treat geothermal fences and warning signs as firm boundaries.","Return to Auckland through Waikato or continue south if this loop opens a longer trip. Do not pair a late thermal-pool session with a tired drive through unfamiliar rural roads."),s("Roads that take longer than the map says","The 309 Road across the Coromandel range is unsealed in part and slow, and the coastal route between Thames and Coromandel Town is a narrow shelf road with almost no passing opportunity. Neither is difficult, but both run well over the time a routing app suggests, particularly in a large vehicle.","Allow a full unhurried day for the peninsula rather than treating it as a transit. The reward is the beaches on the east side, and rushing past them to reach Rotorua on schedule removes the point of the loop.",["309 Road is partly unsealed","Thames to Coromandel is narrow and slow","Give the peninsula a whole day"]),s("Cathedral Cove and Hot Water Beach need timing","Hot Water Beach only works around two hours either side of low tide, and the tide table decides your day rather than your itinerary. Check it before you set the order of stops, because arriving at high tide means there is genuinely nothing to do there.","Cathedral Cove access has changed repeatedly after storm damage and slips, and the walking route and parking arrangements have been altered more than once. Check the current DOC status rather than an older blog, and consider the water taxi from Hahei if the track is restricted. Where to stay at Hahei and Hot Water Beach is in our Hahei and Hot Water Beach camping guide."),s("Booking the summer beaches","Between Christmas and late January the east coast campgrounds at Hahei, Hot Water Beach and Ōpoutere fill completely, often booked months ahead. Arriving without a reservation in that window is not a plan, and the freedom camping options on the peninsula are limited and heavily patrolled.","Outside that window the same sites have space a few days out and cost less. If your dates are flexible at all, February and March give you the same beaches without the queue. Waikawau Bay's summer dates and fee tiers are set out in our guide to camping over Christmas and summer 2026-27.",["Peak beaches book months ahead","Freedom camping is limited here","February and March are far easier"]),s("Rotorua earns a slower stop","The geothermal parks, the redwoods and the lake all deserve more than an afternoon, and the holiday parks here are genuinely convenient with the added novelty of thermally heated pools. It is a good place to spend two nights rather than one, particularly if the Coromandel weather has been wet.","The sulphur smell is real and fades from your awareness within a few hours. What does not fade is the effect on silver jewellery, so leave anything precious packed for the stay."),{heading:"Choosing where to base each night",body:["Thames works as a first night if you leave Auckland late, but it is a service town rather than a destination and the peninsula proper starts north of it. Whitianga and Hahei are the natural east coast bases, with Hahei closest to the walks and Whitianga carrying more services and a wider choice of campgrounds. Our guide to camping in the Coromandel compares the peninsula's DOC campsites, holiday parks and freedom camping.","On the Rotorua leg, the lakeside holiday parks put you close to the geothermal parks and the redwoods without needing to drive back into town each morning. Blue Lake and Lake Ōkāreka are quieter than the central options and only a short drive from the attractions.","If the weather turns on the peninsula, the sensible move is to cut a beach day and arrive in Rotorua early. Almost everything there works in rain, which is rarely true of the Coromandel coast. Thames-Coromandel's New Year liquor ban dates are in our guide to New Year's Eve and summer event camping."]},s("Getting out of Auckland","Leaving Auckland southbound on a Friday afternoon or returning on a Sunday evening adds a long time to the drive. Aim to travel against the flow, or leave early enough that the motorway is still moving.","The Hauraki Rail Trail out of Thames is a flat cycle route through the plains and gorge, and bike hire is easy. It works well as a rest day if the peninsula weather is poor.",["Avoid Friday and Sunday motorway peaks","Hauraki Rail Trail is a good wet-day option"])]}),
  a({slug:"northland-cape-reinga-camping-route",hubs:["camping/northland"],title:"Auckland to Cape Reinga Road Trip: 7-Day Camping Route",description:"A 7-day Auckland to Cape Reinga camping route: east coast bays north, the Cape, then Ahipara, the Hokianga and Waipoua south, with DOC campsites and fees.",category:"Road trips",region:"Northland",places:["Whangārei","Paihia","Matauri Bay","Ahipara","Cape Reinga"],imageAlt:"Northland coastline and headland",intro:"The road north is not only a dash to the lighthouse. A week allows time for the Bay of Islands, west-coast forest and the cultural weight of Te Rerenga Wairua, with nights placed where services naturally thin out.",sections:[s("Whangārei to the Bay of Islands","Break the first leg around Whangārei Heads or Tutukaka before reaching Paihia. Holiday parks are convenient around the bay, while smaller coastal camps need closer checks for access, water and booking rules. Whangārei is 165 km and Paihia about 3 hours from Auckland, and the Auckland to Bay of Islands drive guide has the route and the stops between.","Use the passenger ferry to Russell rather than shifting the vehicle for every outing. Waitangi Treaty Grounds deserves unhurried time and should be approached as a living historic place, not a quick photo stop."),s("Across to the west coast","Travel through Kerikeri and Kāeo toward Ahipara, or cross to Waipoua Forest if the route and conditions allow. Follow every kauri hygiene station and keep footwear free of soil between forest walks.","Ninety Mile Beach is officially a road, but it is not an ordinary road. Tides, stream entrances, rental exclusions and soft sand make a coach trip or local advice the sensible choice for many visitors."),s("Cape Reinga and the final night","Carry enough fuel for the northern leg and check campsite details before reception disappears. The DOC campsites nearest the Cape are Tapotupotu, a short gravel-road drive from the car park, and Kapowairua (Spirits Bay), both $18 per adult and $9 per child a night with cold showers and untreated water. As of 22 December 2026 DOC lists both as bookings required, taken on the campsites' own websites run by Ngāti Kuri (DOC lists Tapotupotu as Taputaputa), not through DOC, so book before you drive north; the DOC Campsite Pass does not work at either, and dogs are not allowed. Both are exposed and simple and much better approached before dark.","At Cape Reinga, stay on formed paths and respect the significance of the headland to Māori. Leave the return drive for daylight and avoid turning the lighthouse visit into a race back to Auckland."),s("Ninety Mile Beach is not a road for your vehicle","The beach is legally a road, and it is also where vehicles are regularly caught by the incoming tide and soft sand. Rental agreements commonly prohibit it, insurance will not cover the recovery, and a stuck vehicle on a rising tide is lost quickly.","Take a commercial bus tour if you want to travel the beach. They run to tide windows, carry recovery equipment and know the entry points, and it costs a fraction of an excess claim.",["Rentals are not covered on the beach","Take the bus tour instead","The tide catches vehicles out"]),s("Fuel and supplies thin out north of Kaitaia","Kaitaia is the last large town before Cape Reinga, and the stretch beyond it has limited fuel, few shops and patchy reception. Fill up and restock there rather than assuming something will appear, and check opening hours if you are travelling on a Sunday.","The road to the Cape is sealed the whole way now, which surprises people expecting gravel, but it is still a long out-and-back. Budget most of a day for the return trip from a base around Ahipara or Pukenui."),s("Respect the significance of Te Rerenga Wairua","Cape Reinga is one of the most spiritually significant places in the country for Māori, the departure point of spirits on their journey. DOC asks visitors not to eat any food at the cape (drinking water is fine), and the expectation of quiet respectful behaviour is not a tourism formality. Tapotupotu, a short drive away, is the place for lunch.","Read the signage at the car park before walking down. Observing what is asked costs nothing and matters a great deal to the people whose place it is.",["No food at the cape, water is fine","Read the signage before walking down","Quiet respect is expected"]),s("Kauri dieback governs the forest walks","Waipoua Forest and the northern kauri stands are managed under strict hygiene controls because kauri dieback is spread by soil on footwear. Use every cleaning station, scrub the soil off properly rather than just spraying, and stay on the boardwalks without exception.","Some tracks are closed permanently to protect stands and will not reopen. Check the current DOC status before planning a walk around a specific tree, because the situation changes and old guidance circulates widely."),{heading:"Both coasts are worth doing",body:["Northland has two very different coastlines and the standard mistake is running north on one and straight back down the same road. The east coast has the sheltered bays, the swimming and most of the towns; the west has Ninety Mile Beach, the giant dunes at Te Paki and the kauri forests.","A clean route runs north up the east coast through Whangārei, Paihia and Matauri Bay, out to the Cape, then south down the west through Ahipara, the Hokianga and Waipoua Forest. It costs no extra driving and gives you two entirely different weeks in one.","Sandboarding at Te Paki is genuinely good fun and boards can be hired at the dunes. Wear something you do not mind ruining, and walk up the firm sand at the edge rather than the middle, which is exhausting."]},s("The Hokianga and the kauri forests","The southern half of the west coast route runs through the Hokianga, with the harbour crossing at Rawene by vehicle ferry and the giant dunes at Opononi opposite. It is quieter and more atmospheric than the east coast towns.","Waipoua Forest sits just south of there and holds Tane Mahuta. Allow time for the hygiene stations and note that photography stops and parking are limited, so an early or late visit is considerably better. With only 3 days, drive up the east coast to Paihia on day one, on to Cape Reinga and a booked night at Tapotupotu on day two, and come back the same way on day three; the west coast loop is for the full week.",["Rawene vehicle ferry saves a long drive","Visit Waipoua early or late"])],sources:[{label:"DOC Cape Reinga/Te Rerenga Wairua",url:"https://www.doc.govt.nz/parks-and-recreation/places-to-go/northland/places/te-paki-recreation-reserve/cape-reinga-te-rerenga-wairua/"},{label:"DOC Tapotupotu Campsite",url:"https://www.doc.govt.nz/link/4170df19f7ec4904bd7333f8da2f8fa1.aspx"},{label:"DOC Kapowairua (Spirits Bay) Campsite",url:"https://www.doc.govt.nz/link/e933f73e6bf447348c39246d2fdd72ac.aspx"},{label:"DOC kauri dieback",url:"https://www.doc.govt.nz/nature/pests-and-threats/diseases/kauri-disease/"}]}),
  a({
    slug: "bay-of-islands-camping-week",
    related: ["camping-in-paihia-bay-of-islands", "auckland-to-bay-of-islands-drive-guide", "northland-cape-reinga-camping-route"],
    hubs: ["camping/northland"],
    title: "Bay of Islands Camping: A 7-Day Plan for 2027",
    description: "A week of camping in the Bay of Islands: three nights at Paihia, two on Urupukapuka Island and two north of Kerikeri, with DOC fees, ferries and Waitangi prices.",
    category: "Road trips",
    region: "Bay of Islands",
    places: ["Paihia", "Waitangi", "Russell", "Kerikeri", "Urupukapuka Island"],
    imageAlt: "Boats in a calm Bay of Islands cove",
    intro: "The best campsites in the Bay of Islands are on an island with no cars. Spend three nights at a holiday park near Paihia, take a tent to Urupukapuka Island for two, then finish with two by the beaches north of Kerikeri. In a campervan, skip the island nights and visit by ferry for the day.",
    sections: [
      sec("The week at a glance", [
        "You drive very little, about 150 km in the whole week from Whangārei. From day two to day five the van can stay parked while ferries do the work.",
        "Swap days two and three if the forecast is windy. The Treaty Grounds are a good wet or windy day, and the boats are not.",
      ], undefined, {
        caption: "Driving by car without stops, from OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded.",
        head: ["Day", "Plan", "Driving", "Night"],
        rows: [
          ["1", "Whangārei to Paihia, Kawiti Caves on the way", "70 km, 1 h 5 min", "Paihia"],
          ["2", "Waitangi Treaty Grounds", "3 km, 5 min", "Paihia"],
          ["3", "Russell by passenger ferry", "0 km", "Paihia"],
          ["4", "Ferry to Urupukapuka Island", "0 km", "Urupukapuka"],
          ["5", "Island walks and swimming", "0 km", "Urupukapuka"],
          ["6", "Back to Paihia, then Kerikeri and Matauri Bay", "59 km, 1 h 10 min", "Matauri Bay"],
          ["7", "Beaches to Tauranga Bay", "21 km, 40 min", "Tauranga Bay"],
        ],
      }),
      sec("Three nights at Paihia", [
        "Freedom camping is banned in Paihia, so book a holiday park at Paihia, Waitangi or Haruru Falls. For January, book before you book the boat. In February, watch for Waitangi Day on the 6th, when the whole bay fills.",
        "Leave the van at camp and walk to the wharf. Everything on the water leaves from there: the Russell ferry, the island ferry, dolphin trips and kayaks.",
      ], ["Holiday park, not the roadside", "Walk to the wharf", "Avoid 6 February without a booking"]),
      sec("Two nights on Urupukapuka Island", [
        "DOC has three campsites on the island: Urupukapuka Bay with 55 tent sites, Cable Bay with 20 and Sunset Bay with two. They take tents only, no more than four people to a site, and you must book. Urupukapuka Bay and Cable Bay cost $18 an adult and $9 a child, and Urupukapuka Bay goes up to $20 and $10 from 26 December to 8 February.",
        "There are no fires, no pets and no shop beyond a cafe at Otehei Bay, so carry your food in sealed containers. The ferry from Paihia runs daily in peak summer and water taxis run all year. Ask how much luggage they take. Urupukapuka Bay is a 15 minute walk from the Otehei Bay wharf.",
      ], ["Tents only, booking required", "Carry all your food", "Ask about luggage on the ferry"]),
      sec("Waitangi: what a ticket buys", [
        "Until 30 September 2027 an adult ticket is $78 for overseas visitors and $39 for New Zealand residents. Ages 13 to 17 pay half, and under 13s are free. It covers a guided tour, a cultural performance and two museums, and it is valid for two days in a row.",
        "Use both days. Go mid-morning for the tour and performance, then come back early the next day for the museums and the grounds while they are quiet.",
      ], ["Valid two days in a row", "Under 13s free", "Bring proof you live here"]),
      sec("Russell without moving the van", [
        "The passenger ferry from Paihia takes you straight to the Russell waterfront, and the town is small enough to see on foot. Christ Church, Flagstaff Hill and Long Beach fill a day.",
        "If you want to camp on that side, use the car ferry from Opua to Okiato. It takes ten minutes. The fare is $19.80 for vehicles under 6 m, $33.80 for 6 to 8 m and $41.10 for 8 to 10 m, one way, passengers included.",
      ], ["Passenger ferry for a day trip", "Car ferry only to stay"]),
      sec("Kerikeri and the beaches north", [
        "Kerikeri has the country's oldest stone building, the Stone Store, a waterfall and the last big supermarket. Shop there, then drive to Matauri Bay. The memorial to the Rainbow Warrior is on the headland above the beach, and the view over the Cavalli Islands is worth the climb.",
        "Both Matauri Bay and Tauranga Bay have a holiday park right on the sand. The last roads are narrow and steep, so arrive in daylight. From Tauranga Bay you can carry on to Cape Reinga or turn back south.",
      ], ["Shop in Kerikeri", "Arrive in daylight"]),
      sec("Plan the week in KiwiCamping", [
        "Open the bay in KiwiCamping and you see holiday parks, DOC sites and dump stations together, with the forecast for each. That makes the choice between island days and Waitangi easy.",
        "Save the island campsite and a mainland fallback before you board, in case wind stops the ferry. The app is for iPhone.",
      ], ["Pick island days by the wind", "Keep a mainland fallback"], undefined, true),
    ],
    faq: [
      ["Can you camp on an island in the Bay of Islands?", "Yes. DOC has three tent campsites on Urupukapuka Island, at Urupukapuka Bay, Cable Bay and Sunset Bay. You must book and carry in your own food."],
      ["Can you take a campervan to Urupukapuka Island?", "No. There is no car ferry and the campsites take tents only. Leave the van in Paihia and go for the day or with a tent."],
      ["How many days do you need in the Bay of Islands?", "Three days covers Waitangi, Russell and one boat trip. A week adds two nights on Urupukapuka Island and the beaches north of Kerikeri."],
      ["How much does it cost to visit Waitangi Treaty Grounds?", "Until 30 September 2027, $78 for overseas adults and $39 for New Zealand residents. Children under 13 are free and a ticket lasts two consecutive days."],
    ],
    sources: [
      osrm,
      { label: "DOC: Urupukapuka Island", url: `${doc}northland/places/urupukapuka-island-recreation-reserve/` },
      { label: "Waitangi Treaty Grounds: tickets", url: "https://www.waitangi.org.nz/visit" },
      { label: "Northland Ferries: Bay of Islands vehicle ferry", url: "https://northlandferries.co.nz/bay-of-islands-ferry/" },
      { label: "Far North District Council: responsible camping", url: "https://www.fndc.govt.nz/District/Visiting-the-Far-North/responsible-camping" },
    ],
  }),
  a({slug:"east-cape-road-trip",hubs:["camping/east-coast","huts/east-coast"],title:"East Cape Road Trip: Gisborne to Ōpōtiki Camping Route",description:"The East Cape road trip on State Highway 35 from Gisborne to Ōpōtiki in three days or more: Tolaga Bay wharf, the lighthouse, fuel stops and where to camp.",category:"Road trips",region:"East Cape",places:["Gisborne","Tolaga Bay","Tokomaru Bay","Te Araroa","Ōpōtiki"],imageAlt:"Remote East Cape road beside the Pacific",intro:"The East Cape road trip follows State Highway 35 around the Cape from Gisborne to Ōpōtiki, and it needs three days or more, with nights around Tolaga Bay, Te Araroa and Waihau Bay. It is one of the country's most rewarding slow roads, but fuel, opening hours and storm damage matter more here, so fill up in Gisborne and Ōpōtiki and let daylight and local conditions set the itinerary instead of a fixed arrival time.",sections:[s("Gisborne to Tolaga Bay","Start with a full tank and groceries in Gisborne, then stop at coastal settlements without assuming every service will be open. Tolaga Bay gives the first night an easy landmark and a chance to walk rather than drive.","Ask permission wherever land or beach access is not clearly public. Marae, urupā and working farms are not informal camping grounds, even when an old online comment suggests otherwise."),s("Around the cape","Tokomaru Bay and Te Araroa reward travellers who stay long enough to notice the communities between viewpoints. Drive conservatively through narrow bends and expect livestock, cyclists and road repairs.","The side trip to the East Cape lighthouse includes a long staircase and remote access. Check the road before setting out and do not count on reception for a last-minute campsite search."),s("Finish through Waihau Bay","Waihau Bay and the coast toward Ōpōtiki provide a gentler final leg when weather is settled. Storms can close or damage the highway, so review council and Waka Kotahi notices each morning.","Reach Ōpōtiki with daylight for fuel, supplies and the next decision. If the road has demanded more concentration than expected, stop there instead of continuing tired toward Tauranga or Rotorua."),s("This is a route about slowing down","State Highway 35 around the Cape is one of the few places left in New Zealand where you can drive for an hour and pass almost nobody. There is no headline attraction, and travellers who arrive looking for one are usually disappointed. The road, the bays and the pace are the point.","Give it three days minimum. Done as a two-day dash between Gisborne and Ōpōtiki it becomes a long drive through places you did not stop at, which is the one way to get this route wrong.",["Three days minimum for the Cape","There is no headline attraction","Passing nobody is the appeal"]),s("Services and reception are genuinely sparse","Fuel is available at intervals but not everywhere, opening hours are short, and card facilities occasionally fail. Carry cash, fill up at Gisborne and Ōpōtiki, and top up whenever you pass a station with more than half a tank showing.","Mobile coverage disappears for long stretches. Download what you need, tell someone your rough plan, and do not count on being able to look something up or call ahead from the road."),s("You are travelling through iwi land and small communities","The Cape is predominantly Māori land and the communities along it are small and close. Freedom camping is restricted in many places and the local expectation of respectful behaviour is high, particularly around marae, urupā and access to beaches.","Ask rather than assume, buy from the local shops, and never camp somewhere simply because nobody appeared to stop you. The welcome here is real and it depends on visitors behaving well.",["Ask before camping anywhere unclear","Buy from the local shops","Marae and urupā are not attractions"]),s("East Cape Lighthouse and the first sunrise","The lighthouse walk is roughly 700 steps from the car park at the end of a gravel road, and the reward is the first place on mainland New Zealand to see the sunrise. It is a genuinely worthwhile early start, particularly around the solstice.","The access road is unsealed and can be rough after rain. Check its condition and your rental agreement before committing, and allow considerably longer than the distance suggests."),{heading:"What is actually worth stopping for",body:["Tolaga Bay wharf is the longest in the country at over 600 metres and worth a visit, but access along it is currently restricted for safety reasons, so follow the signs on site. Tokomaru Bay has the ruins of the old freezing works and a genuinely good beach. Te Puia Springs and Waipiro Bay are small and quiet in a way that rewards an unplanned stop.","Tikitiki has St Mary's Church, one of the most remarkable interiors in New Zealand, decorated throughout with carving and tukutuku and built as a memorial to Ngāti Porou soldiers. It is unlocked and free and most people drive past it without knowing.","Hicks Bay and Te Araroa mark the northern end, and the pōhutukawa at Te Araroa is claimed to be the largest in the country. From there it is a short run to the lighthouse road and then west towards Ōpōtiki."]},s("Timing and season","Summer brings the pohutukawa into flower along the coast, which is the classic image of this route, and the small settlements are busiest over the Christmas period. Outside that the road is close to empty.","Winter is quiet and green but services reduce further and daylight is short for a route where the driving is the point. Autumn is the sweet spot for both weather and space.",["Pohutukawa flower in December","Autumn balances weather and quiet"])]}),
  a({slug:"taranaki-forgotten-world-highway",title:"Forgotten World Highway Camping: Taranaki Loop Guide",description:"Drive the Forgotten World Highway from Stratford to Taumarunui through the Moki Tunnel and Whangamōmona, then camp around Mount Taranaki.",category:"Road trips",region:"Taranaki and King Country",places:["New Plymouth","Egmont National Park","Stratford","Whangamōmona","Taumarunui"],imageAlt:"Mount Taranaki above a rural highway",intro:"This loop circles a mountain, then follows State Highway 43 through saddles, farmland and the single-lane Moki Tunnel. Three or four nights creates space for weather around Taranaki and a patient crossing of the Forgotten World Highway.",sections:[s("New Plymouth and the mountain","Use New Plymouth as the reliable base for fuel, food and a coastal day. Mountain cloud changes quickly, so walk the lower tracks when visibility or wind makes exposed routes a poor choice.","Egmont National Park trailheads are not interchangeable campsites. Stay only where overnight use is permitted and use the exact access advice for the track and vehicle."),s("Stratford to Whangamōmona","Fill the tank in Stratford and treat the highway as the day's experience. The sealed and unsealed sections, narrow bridges and tight bends suit a calm pace rather than a target arrival time.","Whangamōmona has limited accommodation and camping capacity. Confirm the night in advance, particularly around events, and carry food for hours when small businesses are closed."),s("Taumarunui and the return","The Tangarakau Gorge and Moki Tunnel demand attention from wide or high vehicles. Know the campervan dimensions and stop before any section that does not provide safe clearance.","Taumarunui restores ordinary services and opens routes toward Tongariro or Waikato. Check fatigue before adding another long leg, because the highway's short distance hides a full day of concentration."),s("The Forgotten World Highway is a commitment","State Highway 43 runs roughly 150 kilometres between Stratford and Taumarunui with no fuel along it, a section of unsealed road through the Tangarakau Gorge, and a single-lane tunnel. It takes far longer than the distance implies and there is no way to shortcut out of the middle.","Fill the tank at either end, carry water and food, and check the road status before setting out. It is a fine drive in reasonable weather and an unpleasant one in heavy rain.",["No fuel for 150 kilometres","Part unsealed, one single-lane tunnel","Check road status before you start"]),s("Whangamōmona is the reason to go slowly","The self-declared Republic of Whangamōmona, with its own passports stamped at the hotel, is the highlight of the route and a genuinely good pub stop. The Republic Day celebration runs biennially and fills the village completely, which is either the reason to go or the reason to avoid those dates.","There is a small camping area and the hotel has rooms. Either is a better plan than trying to drive the whole highway and reach a town at the far end in one day."),s("Mount Taranaki is a serious mountain","The Pouākai Crossing and the summit route look approachable from the road and are not. Taranaki has a high fatality record, weather that changes within an hour, and terrain that becomes genuinely dangerous in cloud. It is not a mountain to attempt casually.","Check the forecast for the mountain rather than New Plymouth, tell someone your plan, and turn back early. The lower walks around Dawson Falls and the Kamahi loop give you the forest and the views without the exposure.",["Forecast the mountain, not the town","Taranaki weather turns within the hour","Lower walks give the views safely"]),s("New Plymouth is underrated as a base","The Coastal Walkway runs 13 kilometres along the waterfront, the Len Lye Centre is genuinely good, and the city has the services to reset a trip properly before or after the highway. It works far better as a two-night base than a single overnight.","Use it to do laundry, restock and check the mountain forecast before deciding which of the Egmont walks to attempt. The weather often makes that decision for you."),{heading:"The Surf Highway and the coast",body:["State Highway 45 loops around the western side of the mountain between New Plymouth and Hāwera, and it is a far easier drive than the Forgotten World Highway with a string of surf beaches along it. Ōakura, Ōpunake and Kina Beach all have camping and the coastline is consistently good.","The contrast is the point of a Taranaki loop: the mountain in the middle, forest and farmland on the eastern side, and a run of black sand surf beaches on the west. Doing both sides makes it a proper circuit rather than an out-and-back.","Cape Egmont lighthouse and the coastal road around Pungarehu give the classic view of the mountain rising straight out of farmland. It is best in the early morning before cloud forms on the summit, which it usually does by late morning."]},s("Rail carts and the tunnel","Operators run rail carts along the disused Stratford to Okahukura line, including through the Hobbits Hole tunnel, which is a genuinely unusual way to see the country the highway passes through.","These need booking ahead and run to a schedule rather than on demand. If it appeals, build the day around the departure time rather than hoping to fit it in.",["Rail carts need booking ahead","Build the day around the departure"])]}),
  a({slug:"wellington-wairarapa-camping-loop",hubs:["huts/wellington-kapiti","huts/wairarapa"],title:"Wellington and Wairarapa: a 4-day camping loop",description:"Harbour hills, vineyard towns and an exposed southern coast within a short circuit.",category:"Road trips",region:"Lower North Island",places:["Wellington","Lower Hutt","Martinborough","Cape Palliser","Greytown"],imageAlt:"Wairarapa coast and lighthouse road",intro:"Four days can move from Wellington's compact centre to Wairarapa wine country and the wild coast at Cape Palliser. The distances are moderate, but wind and the Remutaka road decide how relaxed they feel.",sections:[s("Cross the Remutaka Range","Leave Wellington after the commuter peak and take State Highway 2 toward Featherston. Strong wind, rain and traffic can make the crossing tiring in a high-sided campervan, so slow down or delay rather than fighting the vehicle.","Martinborough and Greytown make practical bases with food, powered sites and short local drives. If wine is part of the day, walk, cycle with care or use a tour instead of moving the vehicle."),s("Cape Palliser day","The road past Lake Ferry narrows and runs close to the sea before Cape Palliser. Check swell, wind and recent road conditions, then leave enough daylight for the return.","Keep distance from fur seals and never block the road or boat access around Ngawi. The lighthouse stairs are steep, and the coast offers little shelter when a southerly arrives."),s("Return through the towns","Use the final morning for the smaller Wairarapa towns or a walk around the wetlands, then cross the range before fatigue and evening traffic combine.","A Wellington-area holiday park can be the smartest last night before a ferry. It gives laundry, power and a predictable departure without adding a city-centre parking problem."),s("The Remutaka Hill Road sets the tone","The road between Upper Hutt and Featherston climbs steeply with tight corners and is exposed to the wind that Wellington is known for. It is fine in a car and demands real attention in a campervan or with a trailer, particularly in a northerly.","Check the road status before crossing, because NZTA closes it in severe wind. The alternative routes are long, so a closure changes the whole day rather than adding twenty minutes.",["Closes in severe wind","Steep with tight corners","Detour routes are long"]),s("Cape Palliser is the best day on the loop","The drive out past Ngawi to the lighthouse takes you along an exposed coast lined with bulldozers used to launch fishing boats, past the largest fur seal colony on the North Island, to 250 steps up to the lighthouse. It feels considerably more remote than its distance from Wellington.","Keep well back from the seals, particularly between pups and the water, and never get between an animal and its escape route to the sea. They move faster than they look and will defend the space."),s("Martinborough works on a bicycle","The wineries sit in a compact grid within easy riding distance of the village square, which makes cycling between them the standard and sensible way to do a tasting day. Bike hire is available in the village and removes the drink-driving question entirely.","Book a table for lunch somewhere in advance on a weekend, because the village is small and fills. Most cellar doors charge a tasting fee that is credited against a purchase.",["Hire bikes, do not drive between wineries","Book weekend lunch ahead","Tasting fees credit against purchases"]),s("Wellington itself needs a plan for the vehicle","Parking a campervan in central Wellington is difficult and expensive, and the height restrictions catch people out in the central car parks. Base yourself in the Hutt Valley or at a coastal campground and use the train or bus into the city.","Te Papa is free and genuinely world class, and the cable car and Zealandia are both worth a half day. None of that requires the van to be anywhere near the centre."),{heading:"Putangirua Pinnacles and the coast road",body:["The Pinnacles are a badlands formation of eroded gravel spires reached by a walk up a streambed, and they were used as the Paths of the Dead in the film trilogy. The valley route is a scramble over loose rock; the ridge track above gives the overview and takes longer.","The road out to Cape Palliser beyond the Pinnacles is unsealed in places and can be affected by slips and by the sea in a big swell. Check conditions before committing, particularly in a large vehicle, because turning around is difficult.","Ngawi, the fishing village with a line of bulldozers on the beach, is the most photographed part of this coast and a good place to stop. There are no services beyond it, so fuel and food come from Martinborough or Featherston."]},s("Zealandia and the city wildlife","Zealandia is a fenced urban sanctuary where kaka, takahe, tuatara and tui are common and visible, and the night tour offers a realistic chance of seeing kiwi close to the city centre.","It books out, particularly the night tour, and it is a much better wildlife experience than most people expect from something inside a capital city.",["Night tour offers a kiwi chance","Book the night tour ahead"])]}),
  a({slug:"north-island-two-week-road-trip",related:["freedom-camping-north-island"],hubs:["camping/coromandel","camping/central-north-island"],title:"North Island Campervan Route: 14 Days, Camps and Drives",description:"Two weeks from Auckland through volcanic country, the capital and the western coast.",category:"Road trips",region:"North Island",places:["Auckland","Coromandel","Rotorua","Tongariro","Wellington","Taranaki"],imageAlt:"Campervan route through the central North Island",intro:"A fortnight cannot cover every corner of Te Ika-a-Māui well. This route chooses a coherent loop, protects two-night stays in the places that need them and leaves Northland or East Cape for another journey.",sections:[s("Auckland to volcanic country","Spend the first night outside Auckland traffic, then give Coromandel and Rotorua two nights each. This creates time for a beach or forest day and a geothermal day without packing camp every morning.","Use Taupō to restock before Tongariro. Alpine plans must follow the forecast, transport arrangements and volcanic or track alerts, with a lower walk ready when conditions are wrong."),s("South to Wellington","Break the central drive around Whanganui or the Kāpiti Coast. Wellington rewards a parked vehicle, and a campground near public transport avoids height limits and expensive central parking.","If a Cook Strait ferry follows, check in according to the vehicle booking and allow for wind disruption. Keep medicines, warm layers and essential documents outside any vehicle deck you cannot access underway."),s("Return through Taranaki","Travel north through the Wairarapa only if time allows; otherwise use the west coast toward Taranaki. New Plymouth provides an easy two-night base for coast and mountain options.","Finish through Waikato with the final night close enough to Auckland for a calm return. Cleaning, fuel and rental handover take longer than the last line on the itinerary suggests."),s("Fourteen days means choosing a side","The common mistake is trying to include Northland, the Coromandel, the central plateau, the East Cape and Taranaki in one fortnight. That produces a driving holiday with no time in any of it. Pick either the northern loop or the eastern and central route and do it properly.","A workable shape is Auckland, Coromandel, Rotorua, Taupō, Tongariro, Napier, Wellington, with two nights in at least two of those. Northland then becomes a separate trip rather than a rushed appendage.",["Do not try to fit Northland in as well","Two nights in at least two places","Choose one loop and do it properly"]),s("Tongariro Alpine Crossing needs a real plan","It is a 19.4 kilometre one-way alpine route, requires shuttle transport at both ends, and there is a parking time limit at Mangatepopo that effectively forces the shuttle. It is also frequently closed or unsafe in wind, cloud or ice, and people get into serious trouble every year.","Book the shuttle, check the DOC forecast on the morning, carry warm and waterproof layers regardless of the sunshine at the car park, and be genuinely willing to abandon it. Leave a spare day in the itinerary so a cancellation is not the end of it."),s("Geothermal country rewards choosing carefully","Rotorua and Taupō have more geothermal attractions than anyone needs, and they are not interchangeable. Wai-O-Tapu, Waimangu, Orakei Korako and Craters of the Moon each offer something different, all charge entry, and pricing varies widely.","Pick one paid park and add Kuirau Park in central Rotorua, a free council park with steaming pools and mud, rather than three paid ones. The novelty wears off faster than the entry fees suggest, and the money is better spent on a lake trip or a day walk.",["One paid park is usually enough","They are not interchangeable","Kuirau Park in Rotorua is free"]),s("Leave the last day soft","If you are flying out of Auckland or catching a ferry from Wellington, do not plan to arrive on the morning of departure. Roadworks, weather and a slow last day are all normal, and the North Island's main routes carry heavy traffic around holidays.","Spend the final night within an hour of the terminal or airport. It converts a stressful morning into an ordinary one and costs nothing more than a slightly duller last campsite."),{heading:"Waitomo, Napier and the stops that get cut",body:["Waitomo's glowworm caves are a genuine highlight and sit awkwardly between Auckland and the central plateau, which is why they often get dropped. The black water rafting is more memorable than the standard walking tour if you have the time and inclination.","Napier's art deco centre is compact enough to see in a morning and pairs well with the Hawke's Bay wineries, most of which are within cycling distance of the city. It works best as a two-night stop rather than a pass-through.","If the fortnight is tight, Napier is the more defensible cut, because Waitomo has no substitute anywhere else on the route while wine regions appear again in Marlborough if you continue south."]},s("Where the driving days bite","Auckland to the Coromandel, and Taupo to Napier over the Titiokura, are the two legs most often underestimated. Both include winding sections that stretch well past their routing estimate.","Break either one with a stop rather than treating it as a transit. The alternative is arriving somewhere good with no energy left to enjoy it.",["Auckland to Coromandel runs long","Taupo to Napier is winding"])],sources:[{label:"DOC: Tongariro Alpine Crossing",url:"https://www.doc.govt.nz/tongarirocrossing"},{label:"NZTA journey planner",url:"https://www.journeys.nzta.govt.nz/"}]}),
  a({slug:"picton-kaikoura-christchurch-route",hubs:["camping/marlborough","camping/canterbury"],title:"Picton to Christchurch via Kaikōura: 4-Day Road Trip",description:"Picton to Christchurch down the east coast in four days: the Sounds, Marlborough vineyards, Kaikōura's marine wildlife and camps along the way.",category:"Road trips",region:"Marlborough and Canterbury",places:["Picton","Blenheim","Kaikōura","Waipara","Christchurch"],imageAlt:"Kaikōura coast with mountains behind the road",intro:"The direct drive is short enough for one day, but four days reveals a far richer coast. The plan gives Picton time to settle after the ferry, Kaikōura a full weather window and North Canterbury a final unhurried stop.",sections:[s("Picton and Marlborough","Do not rush straight from a late ferry onto the coastal highway. Use Picton for the first night, then explore the Sounds or travel through Blenheim after a proper rest.","Cellar doors require a sober driving plan and many operate by booking or seasonal hours. A campsite near Blenheim or Renwick lets the vehicle stay put while a tour handles transport."),s("Two nights in Kaikōura","State Highway 1 is exposed to weather, slips and occasional closures. Check the route before leaving Marlborough, then use the coastal pull-offs only where stopping is clearly safe.","Whale trips depend on sea conditions and may move or cancel. Two nights create a second opportunity, while the peninsula walkway, seal viewing and local food keep the spare day valuable."),s("North Canterbury finish","Waipara offers a slower break before Christchurch, with beaches and small towns nearby. Keep the final day light if city driving in a large vehicle is unfamiliar.","Choose a Christchurch campground based on the next task: airport, rental depot, city visit or inland departure. The best site is the one that removes an unnecessary crossing of the city."),s("The coast road has been rebuilt and still moves","State Highway 1 between Picton and Christchurch was severely damaged in the 2016 Kaikōura earthquake and has been substantially rebuilt, but the coastal section remains prone to slips and closures in heavy rain. Check the NZTA status before committing to it rather than assuming it is open.","When it closes, the inland route via the Lewis Pass is the alternative and adds several hours. That is worth knowing before you book something time-critical at either end.",["Check NZTA before the coast road","Slips still close it in heavy rain","Lewis Pass detour adds hours"]),s("Kaikōura is a booking, not a drive-through","Whale watching, dolphin swimming and albatross trips all run to weather and all book out in season. The whales are resident year-round, which makes Kaikōura unusually reliable, but the sea state cancels trips regularly enough that a single-night stop is a gamble.","Stay two nights and book the trip for the first morning. That gives the operator a second window to reschedule you into rather than refunding you as you drive away."),s("The seal colony and the peninsula walk","The colony at Point Kean is free, accessible and busy with fur seals, and the peninsula walkway above it is one of the better short coastal walks in the country. Keep twenty metres back from the animals and never block their path to the water.","The walkway is tide-dependent on the shore route and unaffected on the clifftop route. Check the tide before choosing which way round, or you will be turning back.",["Twenty metres from the seals","Shore route is tide-dependent","Clifftop route always works"]),s("Blenheim and the Waipara wineries","Marlborough around Blenheim is the country's largest wine region and most cellar doors are within a compact area, which makes a bicycle the sensible way to visit several. Waipara, closer to Christchurch, is smaller, quieter and often more interesting for a single stop.","If the itinerary only allows one wine stop, Waipara fits the route better on this drive and does not require a detour off the highway. Marlborough deserves its own day rather than a rushed afternoon."),{heading:"Queen Charlotte Drive and the Sounds",body:["The road from Picton to Havelock is only 35 kilometres and takes the better part of an hour, with continuous corners, narrow sections and viewpoints worth stopping at. It is the better alternative to the direct highway if you have the time, and a poor choice at dusk when tired.","Anakiwa at the end of the Queen Charlotte Track and the campsites around Momorangi Bay put you on the water and make a good first South Island night. Water taxis from Picton open up the walking track without committing to the full multi-day route.","If you are arriving on an evening sailing, stay in Picton rather than attempting this road in the dark. It is the kind of route where the scenery is the entire reason to take it."]},s("Where to break the drive","Picton to Christchurch is comfortably done in two days with a night in Kaikoura, and uncomfortably in one. The direct run is around five hours before any stops, on a road with plenty worth stopping for.","Waipara and the Hurunui are the natural second break if you have three days, with wineries and the Hanmer Springs detour inland.",["Two days beats one","Hanmer Springs is an easy detour"])]}),
  a({
    slug: "christchurch-tekapo-aoraki-road-trip",
    related: ["christchurch-to-aoraki-mount-cook-drive-guide", "camping-in-tekapo", "camping-in-twizel"],
    hubs: ["camping/canterbury", "huts/canterbury"],
    title: "Christchurch to Mount Cook Road Trip: 5-Day Camping Plan 2027",
    description: "Five days from Christchurch to Tekapo, Aoraki Mount Cook and Twizel: daily drives, camps from free to $86, the new Hooker Valley bridge and parking charges.",
    category: "Road trips",
    region: "Mackenzie Country",
    places: ["Christchurch", "Geraldine", "Lake Tekapo", "Twizel", "Aoraki / Mount Cook"],
    imageAlt: "Road toward Aoraki beside Lake Pūkaki",
    intro: "Five days is the right length for Tekapo and Aoraki Mount Cook from Christchurch. You drive about 700 km in total, sleep four nights and get two chances at a clear day for the Hooker Valley. Camping for two costs from $144 to about $310 for the whole trip, depending on how much power you want.",
    sections: [
      sec("Five days, four nights", [
        "Go up through Geraldine and Fairlie, base two nights under the mountain, then come back by Twizel. If the forecast for day two is poor, swap it with day four. Cloud often sits on Aoraki while Tekapo is in sun.",
        "The drive home on the last day is nearly four hours by car, and longer in a campervan. Do not book a flight for that afternoon.",
      ], undefined, {
        caption: "Driving by car without stops, from OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded.",
        head: ["Day", "Route", "Distance", "Driving", "Night"],
        rows: [
          ["1", "Christchurch, Geraldine, Fairlie, Lake Tekapo", "227 km", "3 h 5 min", "Tekapo"],
          ["2", "Lake Tekapo, Lake Pūkaki, Aoraki", "107 km", "1 h 25 min", "White Horse Hill"],
          ["3", "Hooker Valley and Tasman Glacier", "20 km", "30 min", "White Horse Hill"],
          ["4", "Aoraki, Twizel, Lake Ruataniwha", "66 km", "55 min", "Twizel"],
          ["5", "Twizel, Lake Tekapo, Christchurch", "283 km", "3 h 50 min", "Home"],
        ],
      }),
      sec("Camps on the route and their prices", [
        "White Horse Hill is the one to build the trip around, because the Hooker Valley Track starts at the campsite. It must be booked and is often full, above all from Christmas to mid-February. It has no power and allows no fires or dogs at any time of year.",
        "If it is full, Glentanner is 20 minutes down the valley with power and showers. Freedom camping is banned in Tekapo township.",
      ], ["Book White Horse Hill first", "Glentanner as the fallback", "Lake Poaka to save money"], {
        caption: "Price for two adults for one night. Holiday parks: their booking pages for January 2027, or starting rates, read in December 2026. DOC: adult fees, read on 28 December 2026.",
        head: ["Camp", "Unpowered", "Powered", "Dogs"],
        rows: [
          ["Lakes Edge, Tekapo", "From $64", "From $76", "Ask the park"],
          ["White Horse Hill, Aoraki (DOC)", "$40", "None", "No"],
          ["Glentanner, Lake Pūkaki", "From $74", "From $86", "Ask the park"],
          ["Twizel Holiday Park", "$50", "$60", "Ask the park"],
          ["Lake Ruataniwha, Twizel", "From $48", "$55", "Yes"],
          ["Lake Middleton, Ōhau (DOC)", "$20", "None", "On a lead"],
          ["Lake Poaka, Twizel (DOC)", "Free", "None", "No"],
        ],
      }),
      sec("The Hooker Valley Track and its new bridge", [
        "A 189 m suspension bridge opened in July 2026 in place of the old second bridge. DOC calls it the longest in New Zealand, and the full track to Hooker Lake is open again. Allow about three hours for 10 km return on nearly flat ground.",
        "It is the busiest walk in the park from November to April. Start before nine or after four. If you are short of time, turn back at the first bridge, 15 minutes from the car park.",
      ], ["First bridge: 15 min", "Second bridge: 45 min", "Hooker Lake: 1 h 30 min"]),
      sec("What parking costs now", [
        "The White Horse Hill car park charges $2.50 for each half hour or $25 a day, card only, with 20 minutes free. Campers park in the campsite area and do not pay. The Tasman Glacier car park has cost $2.50 for each half hour or $20 a day since 14 December 2026.",
        "From there it is more than 300 steps and about 15 minutes to the view over the ice and its lake. If you camp at White Horse Hill, this is the only parking you pay for.",
      ], ["Bank card, no cash", "Campers park free at the campsite"]),
      sec("Fuel, food and the wind", [
        "Fill up in Tekapo or Twizel. There is no fuel at Aoraki Mount Cook Village and only a small shop. Fairlie and Geraldine are good for lunch and pies on the way up.",
        "The norwester is the hazard here. It can gust hard along Lake Pūkaki with a clear sky, so take the awning down before bed and hold the door when you open it. In winter, expect ice on State Highway 80 in the mornings.",
      ], ["Fuel in Tekapo or Twizel", "Awning down at night"]),
      sec("Two clear nights of stars", [
        "Tekapo, Twizel and Aoraki sit inside a dark sky reserve. The sky is darkest around the new moon, and White Horse Hill is better than Tekapo for it, since there is no town beside you.",
        "Winter has longer nights and colder ones: Twizel averages a low of -3 °C in July, against 9 °C in January. Bring a warm sleeping bag even in summer.",
      ], ["Plan around the new moon", "Red torch, not white"]),
      sec("Plan the five days in KiwiCamping", [
        "Add White Horse Hill, Glentanner and Twizel to a trip in KiwiCamping and compare the forecast at each. That tells you which day belongs to the mountain.",
        "The app also keeps fees and facilities readable where the signal drops along Lake Pūkaki. It is for iPhone.",
      ], ["Compare forecasts, then pick the day", "Save Glentanner as a backup"], undefined, true),
    ],
    faq: [
      ["How many days do you need for Tekapo and Mount Cook?", "Five days from Christchurch is comfortable, with one night at Tekapo, two at Aoraki and one at Twizel. Three days works if you drop Twizel and the second mountain night."],
      ["Can you camp at Mount Cook?", "Yes, at DOC's White Horse Hill Campsite, where the Hooker Valley Track starts. It costs $20 an adult and $10 a child, and you must book."],
      ["Is the Hooker Valley Track open?", "Yes. The full track to Hooker Lake reopened with a new 189 m bridge in July 2026. Check DOC's alerts before you go, as wind and snow can close it."],
      ["Do you have to pay to park at Mount Cook?", "Yes, at White Horse Hill it is $2.50 for each half hour or $25 a day, with 20 minutes free. Booked campers can park in the campsite without paying."],
    ],
    sources: [
      osrm,
      { label: "DOC: Hooker Valley Track", url: `${doc}canterbury/places/aoraki-mount-cook-national-park/things-to-do/tracks/hooker-valley-track/` },
      { label: "DOC: White Horse Hill Campground", url: `${doc}canterbury/places/aoraki-mount-cook-national-park/things-to-do/white-horse-hill-campground/` },
      { label: "Lakes Edge Holiday Park, Tekapo", url: "https://lakesedgeholidaypark.co.nz/" },
      { label: "Glentanner Park Centre", url: "https://www.glentanner.co.nz/accommodation/power-sites" },
      { label: "Twizel Holiday Park", url: "https://twizelholidaypark.co.nz/accommodation/" },
      { label: "Lake Ruataniwha Holiday Park", url: "https://www.lakerua.co.nz/accommodation-twizel.html" },
      { label: "Mackenzie District Council: camping", url: "https://mackenzie.govt.nz/home/icon-redirects/row-1/camping" },
      nzta,
    ],
  }),
  a({
    slug: "west-coast-south-island-road-trip",
    related: ["freedom-camping-west-coast", "franz-josef-fox-glacier-camping", "wanaka-haast-pass-route"],
    hubs: ["camping/west-coast", "huts/west-coast"],
    title: "West Coast Road Trip, South Island: 7-Day Camping Plan 2027",
    description: "A 7-day West Coast road trip from Westport to Wānaka: driving times for each day, DOC campsites and fees, glacier walks, fuel gaps and what to do when it rains.",
    category: "Road trips",
    region: "West Coast",
    places: ["Westport", "Punakaiki", "Hokitika", "Franz Josef", "Fox Glacier", "Haast"],
    imageAlt: "Rainforest meeting the Tasman Sea on the West Coast",
    intro: "Westport to Wānaka down the West Coast is about 560 km and under eight hours at the wheel, so a week leaves most of every day for walking. The plan below keeps each drive under two and a half hours, puts two nights at a lake near Hokitika and holds a spare day at the glaciers, because rain will want one of them.",
    sections: [
      sec("The seven days at a glance", [
        "Start in Westport if you are coming from Nelson or Picton. From Christchurch, cross Arthur's Pass and join the plan at Hokitika on day two. It also works in reverse from Wānaka.",
        "The longest leg is day six, from Fox Glacier over the Haast River to Pleasant Flat. It has the fewest services, so do it early and with a full tank.",
      ], undefined, {
        caption: "Driving by car without stops, from OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded. Allow longer in a campervan.",
        head: ["Day", "Route", "Distance", "Driving", "Night"],
        rows: [
          ["1", "Westport, Punakaiki, Greymouth", "101 km", "1 h 20 min", "Greymouth"],
          ["2", "Greymouth, Hokitika, Lake Māhinapua", "50 km", "45 min", "Lake Māhinapua"],
          ["3", "Hokitika Gorge and Lake Kaniere", "116 km", "1 h 50 min", "Lake Māhinapua"],
          ["4", "Lake Māhinapua, Franz Josef", "124 km", "1 h 40 min", "Otto/MacDonalds"],
          ["5", "Franz Josef, Fox Glacier, Lake Matheson", "47 km", "50 min", "Fox Glacier"],
          ["6", "Fox Glacier, Haast, Pleasant Flat", "168 km", "2 h 10 min", "Pleasant Flat"],
          ["7", "Pleasant Flat, Blue Pools, Wānaka", "97 km", "1 h 20 min", "Wānaka"],
        ],
      }),
      sec("Where to camp and what it costs", [
        "DOC campsites carry this route. They have toilets and no power, so plan a holiday park in Greymouth or at the glaciers for showers and charging. Otto/MacDonalds and Lake Paringa must be booked, and both are small.",
        "Gillespies Beach, near Fox Glacier, has eight sites and an access road that DOC says does not suit campervans or caravans. Take a tent and a car, or stay in the village.",
      ], ["Book Otto/MacDonalds first", "One powered night in the middle", "Gillespies Beach is for tents"], {
        caption: "DOC fees per person per night, read on 28 December 2026, from north to south.",
        head: ["Campsite", "Adult", "Child", "Sites"],
        rows: [
          ["Lyell, Buller Gorge", "$18", "$9", "18"],
          ["Lake Māhinapua", "$18", "$9", "100"],
          ["Hans Bay, Lake Kaniere", "$15", "$7.50", "40"],
          ["Lake Ianthe", "$10", "$5", "12"],
          ["Otto/MacDonalds", "$18", "$9", "20"],
          ["Gillespies Beach", "$18 to $20", "$9 to $10", "8"],
          ["Lake Paringa", "$18", "$9", "12"],
          ["Pleasant Flat", "$15", "$7.50", "22"],
        ],
      }),
      sec("Punakaiki: tide, swell and paid parking", [
        "The blowholes at the Pancake Rocks need high tide and a westerly swell. Look up the tide in Westport and time the 45 minute drive to it. On a calm low tide the rocks are still worth the walk, but nothing blows.",
        "DOC now charges for the car park: $2.50 for each half hour or $20 a day, card only, with the first ten minutes free. Punakaiki has no petrol station, so fill up in Westport or Greymouth.",
      ], ["Arrive for high tide", "Bring a bank card for parking", "No fuel in Punakaiki"]),
      sec("Glacier country without the old photos", [
        "Both glaciers have shrunk back up their valleys. The Franz Josef walk ends at a valley viewpoint, because the river has cut the path beyond it, and the road can close after heavy rain. The only way onto the ice is by helicopter.",
        "Book a flight for your first morning, so a cancelled one can move to the next day. If cloud wins, walk around Lake Matheson: 1 h 30 min for the 4.4 km circuit, best at dawn or dusk. The Franz Josef car park has the same charges as Punakaiki.",
      ], ["Fly on the first morning", "Lake Matheson at dawn", "Check the road is open"]),
      sec("Rain, rivers and sandflies", [
        "The glacier villages get several metres of rain a year. It falls hard, then clears. Keep one waterproof bag for bedding, camp above the creek and not beside it, and leave a day free before any flight home.",
        "Sandflies bite by day near water, and wind or darkness stops them. Put repellent on before you open the door. After heavy rain, slips can shut State Highway 6 with no short way round, so read NZTA's Journey Planner every morning.",
      ], ["One dry bag for bedding", "Repellent before you get out", "Road report each morning"]),
      sec("Haast Pass to Wānaka", [
        "Fill up at Fox Glacier or Haast. Phone signal is patchy between the two and gone for much of the pass. Pleasant Flat breaks the crossing neatly, with mountains on both sides and Wānaka less than an hour and a half away.",
        "On the last day, the Blue Pools walk is open again: about 30 minutes each way to the bridge, 10 km north of Makarora. The water turns brown after heavy rain. DOC plans to start charging for that car park in January 2027.",
      ], ["Full tank before Haast", "Cross the pass in daylight", "Blue Pools in dry weather"]),
      sec("Plan the West Coast in KiwiCamping", [
        "Add the seven nights to a trip in KiwiCamping before you leave Westport or Christchurch. It shows the distance between stops and the forecast at each camp, which tells you whether to swap the glacier and lake days.",
        "Place details stay readable without signal, and you will be without it often on this road. The app is for iPhone.",
      ], ["Swap days by the forecast", "Save a powered fallback"], undefined, true),
    ],
    faq: [
      ["How many days do you need for the West Coast of the South Island?", "Seven days from Westport to Wānaka is comfortable, with two nights near Hokitika and two at the glaciers. Four days is the minimum if you skip Westport and start in Hokitika."],
      ["How long is the drive from Westport to Wānaka?", "About 560 km and 7.5 hours of driving without stops, on State Highway 6 through Greymouth, Hokitika, Franz Josef, Fox Glacier and Haast."],
      ["Can you walk to Franz Josef Glacier?", "You can walk to a viewpoint in the valley, not to the ice. The river has cut off the track further up, and the only way onto the glacier is by helicopter."],
      ["When is the best time for a West Coast road trip?", "February to April and the middle of winter tend to have the longest dry spells. Expect rain in any month and keep one spare day."],
    ],
    sources: [
      osrm,
      { label: "DOC: Punakaiki Pancake Rocks and Blowholes", url: `${doc}west-coast/places/paparoa-national-park/` },
      { label: "DOC: Westland Tai Poutini National Park", url: `${doc}west-coast/places/westland-tai-poutini-national-park/` },
      { label: "DOC: Mount Aspiring National Park", url: `${doc}otago/places/mount-aspiring-national-park/` },
      nzta,
    ],
  }),
  a({slug:"queenstown-glenorchy-camping",hubs:["camping/otago","freedom-camping/wakatipu"],title:"Queenstown to Glenorchy: a 3-day camping escape",description:"A short road with enough lake, mountain and walking country to fill a long weekend.",category:"Road trips",region:"Whakatipu",places:["Queenstown","Twelve Mile Delta","Bob's Cove","Glenorchy","Paradise"],imageAlt:"Lake Whakatipu road near Glenorchy",intro:"The road to Glenorchy is only about 46 kilometres, but it deserves a full day. Three nights allow Queenstown supplies, a legal lakeside camp and one weather-dependent walk without turning every viewpoint into a hurried stop.",sections:[s("Leave Queenstown prepared","Fuel and shop before leaving town, then confirm the selected campground and its vehicle limits. Twelve Mile Delta is exposed and basic, while commercial options provide more certainty for power and showers.","Pull over only in formed bays on the Glenorchy road. Traffic, cyclists and blind corners make an improvised photo stop dangerous even when the lake appears empty."),s("Glenorchy day","Walk the lagoon boardwalk, visit the waterfront and choose a track that matches the forecast. Rees-Dart, Routeburn and Greenstone access involve different roads, bridges and backcountry preparation.","Glenorchy services are smaller than Queenstown's. Do not arrive expecting late fuel, groceries or an immediate mechanical repair, and carry cash or an alternative payment method."),s("Paradise or a slow return","Roads beyond Glenorchy can be unsealed, narrow and affected by fords or washouts. Rental conditions may prohibit the route, so stop where the vehicle agreement and current conditions stop.","Return with daylight and use Bob's Cove or another formed stop for the final walk. Let the lake road remain the experience instead of squeezing it between Queenstown bookings."),s("The Glenorchy road is the attraction","The 45 kilometres from Queenstown along the lake is one of the great drives in the country, with a series of signed viewpoints that are all worth stopping at. Bennett's Bluff in particular deserves more than a slow drive past.","It is also narrow with tight corners and considerable cyclist and tourist traffic. Allow well over an hour each way with stops, and take particular care in a large vehicle at the pull-offs, which are small.",["Allow over an hour each way","Bennett's Bluff is the stop to make","Pull-offs are small for campervans"]),s("Camping near Queenstown is constrained","Queenstown Lakes District enforces freedom camping restrictions strictly, with defined zones, certification requirements and early morning patrols. This is not a district where an unmarked lay-by is a reasonable gamble, and infringements here are common.","The DOC sites at Twelve Mile Delta and Moke Lake are the practical options close to town and fill early in summer. Both are worth arriving at in the early afternoon rather than at dusk."),s("Paradise and the Dart Valley","Beyond Glenorchy the road turns to gravel and continues towards Paradise and the Dart. It is passable in a normal vehicle in good conditions but includes fords that become impassable after rain, and many rental agreements prohibit it.","Check your agreement and the conditions before going, and turn around at any ford where you cannot see the bottom. The scenery is genuinely exceptional and it is not worth a recovery bill or worse.",["Gravel with fords beyond Glenorchy","Many rentals prohibit this road","Never cross a ford you cannot see into"]),s("Doing Queenstown without the adrenaline budget","The town is built around paid adventure activities and it is easy to spend several hundred dollars a day. It is equally possible to have an excellent few days on the Queenstown Hill and Ben Lomond walks, the lakefront, the Gardens and a swim, none of which cost anything.","If you want one paid activity, the Shotover jet and the gondola are the most reliably weather-independent. Skydiving and paragliding cancel frequently, so book them early in your stay."),{heading:"Walks from Glenorchy",body:["The Routeburn Track starts near Glenorchy and the first section to Routeburn Flats makes an excellent day walk without needing hut bookings. The full crossing is a Great Walk requiring booking well in advance and transport at both ends.","Lake Sylvan and the Rees-Dart valley tracks give quieter options with easier access, and the Glenorchy Walkway around the lagoon is flat, short and has the best views of the head of the lake for minimal effort.","The Routeburn road and the valley roads beyond Glenorchy are gravel and subject to closure and flooding. Check DOC alerts and your rental agreement, and be aware that the Routeburn car park fills early in summer."]},s("Weather and the lake","Lake Wakatipu generates its own wind and the afternoon breeze up the lake is reliable enough to plan around. Mornings are usually calmer, which matters for kayaking, photography and anything on the water.","Winter brings the ski fields and a completely different town, with the Crown Range requiring chains and Glenorchy road conditions worth checking before setting out.",["Mornings are calmest on the lake","Crown Range needs chains in winter"])]}),
  a({slug:"wanaka-haast-pass-route",related:["freedom-camping-wanaka","freedom-camping-west-coast"],hubs:["camping/otago","camping/west-coast"],title:"Wānaka to Haast Pass: Drive, Stops and Camping Guide",description:"Drive Wānaka to Haast over the Main Divide in three days: lakeshore stops, short forest walks, river viewpoints and where to camp along the pass.",category:"Road trips",region:"Otago and Westland",places:["Wānaka","Lake Hāwea","Makarora","Blue Pools","Haast"],imageAlt:"Haast Pass road through native forest",intro:"Wānaka to Haast is a half-day transfer only if nothing is closed and nothing invites a walk. Three days creates room for Makarora, the pass waterfalls and a patient arrival on the wet western side.",sections:[s("Wānaka to Makarora","Leave Wānaka with fuel and groceries, then follow Lake Hāwea and the head of Lake Wānaka without racing the curves. Use signed lookouts, because roadside shoulders disappear quickly.","Makarora offers the natural overnight break and access to short walks or longer backcountry trips. Check sandflies, river conditions and accommodation hours before settling in."),s("Across Haast Pass","The pass road can close for snow, slips, fallen trees or crashes. Review Waka Kotahi updates immediately before departure and keep enough supplies to wait or turn back.","Waterfall and Blue Pools tracks change with maintenance and flood damage. Follow the current DOC notice and barriers rather than assuming a famous stop is open because vehicles are parked nearby."),s("Haast coast","The western side is wetter, greener and more exposed to sandflies. A roofed stay or powered site can be worth the money when several days of rain have soaked the vehicle.","Choose the next move only after checking the coast road north. Haast is a place to reset fuel, food and expectations, not merely the end of the pass."),s("Haast Pass is the lowest of the alpine crossings","At 563 metres it is the lowest road pass over the Southern Alps, which makes it the most reliable of the three in winter. It is still subject to closure from slips and snow, and the western descent is steep with tight corners and frequent one-lane bridges.","Check the NZTA status before crossing, particularly after heavy rain. When it closes there is no short alternative; the detour is back through Wānaka and around, which is most of a day.",["Lowest alpine pass at 563 metres","Steep western descent with tight corners","No short detour when it closes"]),s("The roadside walks are the point","Blue Pools, Fantail Falls, Thunder Creek Falls and the Haast Pass lookout are all short walks close to the road, and together they turn a two-hour drive into a satisfying day. Blue Pools is the standout, with a swing bridge and genuinely startling water clarity.","The Blue Pools bridge and track have been closed for reconstruction at various points, so check the current DOC status. Do not jump from the bridge; it is prohibited and people have been seriously injured doing it."),s("Wānaka is the calmer alternative to Queenstown","An hour from Queenstown with a similar lake and mountains, Wānaka has a fraction of the intensity and noticeably better value. Roys Peak is the famous walk and is a hard six hours return with a queue at the viewpoint in summer.","Diamond Lake and the Isthmus Peak track give comparable views with far fewer people. The lone tree in the lake is five minutes from town and busiest at sunrise, which is also when it is worth seeing.",["Roys Peak is six hard hours","Isthmus Peak has the same views, fewer people","Wānaka is better value than Queenstown"]),s("Sandflies begin at the pass","The eastern side around Wānaka and Hāwea is largely sandfly-free, and the moment you descend the western side that changes completely. Haast and the coast beyond it are serious sandfly country and the transition is abrupt.","Have repellent accessible in the cab rather than packed in the back before you start the descent. Stopping at Thunder Creek Falls without it is a memorable mistake."),{heading:"Lake Hāwea and the Neck",body:["The road runs along Lake Hāwea then crosses the narrow isthmus known as the Neck between the two lakes before following Lake Wānaka north. The viewpoint at the Neck looks down both lakes at once and is one of the better roadside stops in the country.","Hāwea is quieter than Wānaka with a good lakefront campground and considerably fewer people. It works well as a base if Wānaka is full or expensive, and it is only fifteen minutes further on.","Makarora, at the northern end, is the last settlement before the pass and has fuel, a cafe and camping. It is also the departure point for flights and jet boat trips into the Siberia Valley if you want a day out of the vehicle."]},s("Where to stop for the night","Camping options thin out considerably between Makarora and Haast, and the DOC sites along the pass are basic with no reception. Fill water and fuel at Makarora rather than assuming something appears.","Haast township itself has fuel, a shop and accommodation but very little else. Treat it as a service stop rather than a destination.",["Fill up at Makarora","Haast is a service stop, not a destination"])]}),
  a({slug:"southern-scenic-route-camping",hubs:["camping/fiordland","huts/southland"],title:"Southern Scenic Route camping guide",description:"Wild Catlins beaches, southern towns and Fiordland gateways between Dunedin and Queenstown.",category:"Road trips",region:"Southland and Otago",places:["Dunedin","Nugget Point","Curio Bay","Invercargill","Te Anau","Queenstown"],imageAlt:"Catlins coast on the Southern Scenic Route",intro:"The Southern Scenic Route links more than 600 kilometres of coast, forest and lake country. Seven days gives the Catlins two nights, keeps Fiordland from becoming a detour and leaves room for southern weather.",sections:[s("Dunedin through the Catlins","Stock up in Dunedin, then use Balclutha or Owaka as the practical entry to the Catlins. Waterfalls and beaches sit on side roads that turn a short map distance into a full afternoon.","At Nugget Point, Curio Bay and wildlife beaches, follow seasonal access and keep well away from sea lions, penguins and nesting birds. Darkness and wildlife make late coastal driving a poor trade."),s("Invercargill and the south","Invercargill provides repairs, groceries and indoor options after wet days. Bluff adds a satisfying geographic marker, but it should not replace time for local museums, food or a vehicle reset.","If travelling to Rakiura, park or book the vehicle according to ferry arrangements and expect Foveaux Strait weather to change schedules. Keep a flexible mainland night."),s("Te Anau to Queenstown","Use Te Anau for Fiordland rather than driving Milford Sound as a day trip from Queenstown. Fuel, road conditions and avalanche controls need checking before the early start.","Finish via the lakes to Queenstown with enough margin for traffic and roadworks. A shorter last day preserves the concentration needed after a week of narrow roads."),s("The Catlins are the reason to take this route","Between Balclutha and Invercargill the coastline holds Nugget Point, Purakaunui Falls, Cathedral Caves and Curio Bay, and it sees a fraction of the traffic of the main highway. The road includes unsealed sections and everything takes longer than the map suggests.","Give the Catlins two days rather than one. Compressed into a single transit it becomes a series of car park visits, which is exactly what the route is not for.",["Two days for the Catlins","Some sections are unsealed","Far quieter than the main highway"]),s("Cathedral Caves and Curio Bay run on the tide","Cathedral Caves are only accessible around two hours either side of low tide, the access road is privately managed with an entry fee and seasonal opening, and it closes entirely outside the season. Turning up without checking is the standard disappointment here.","Curio Bay's petrified forest is also tide-dependent, and the yellow-eyed penguins come ashore in the evening. Keep well back and behind the roped areas, because disturbance keeps them at sea and away from their chicks."),s("Wildlife here needs distance","Nugget Point has fur seals and sea lions, Curio Bay has hoiho, and sea lions haul out on beaches throughout the region. New Zealand sea lions are large, fast over short distances and will charge if you get between them and the water.","Twenty metres is the minimum for seals and sea lions, and considerably more for penguins coming ashore. Never position yourself between an animal and the sea, and keep dogs away entirely.",["Twenty metres minimum from sea lions","Never block the route to the water","Penguins will not land if you are visible"]),s("Weather from the south","This coast faces the Southern Ocean and gets weather straight off it. It can be genuinely cold and wind-driven at any time of year, and a warm Invercargill afternoon means nothing about conditions at Slope Point an hour later.","Carry warm and windproof layers regardless of the season, and choose sheltered campsites. An exposed pitch on this coast in a southerly is not a good night."),{heading:"The Otago Peninsula and Dunedin",body:["The peninsula east of Dunedin has the world's only mainland royal albatross colony at Taiaroa Head, along with sea lions, fur seals and yellow-eyed penguins. The albatross centre is a paid tour and the birds are visible year-round, with the best flying in windy conditions.","The peninsula road is narrow, winding and slow, hugging the harbour edge with almost no shoulder. It is not a comfortable drive in a large campervan and the high road over the ridge is the easier alternative in either direction.","Dunedin itself has the Otago Museum, Speight's brewery and Baldwin Street, and it is the last full-service city before Invercargill. Restock properly here, because the Catlins have very limited shops."]},s("Invercargill and Bluff","Invercargill is the last full-service city and the natural restock before Fiordland or the ferry to Rakiura. Bluff, half an hour south, is the signpost at the end of the country and the departure point for Stewart Island.","Bluff oysters are in season roughly March to August and are genuinely worth the detour when they are. Outside that, the town is quiet and the drive is mostly about having reached the end.",["Restock in Invercargill","Bluff oysters run March to August"])]}),
  a({slug:"fiordland-camping-road-trip",hubs:["camping/fiordland","huts/fiordland"],title:"Fiordland camping road trip from Te Anau",description:"Deep lakes, rain-fed waterfalls and remote roads built around a stable Te Anau base.",category:"Road trips",region:"Fiordland",places:["Te Anau","Manapouri","Milford Sound","Eglinton Valley","Kepler Track"],imageAlt:"Fiordland mountains reflected in dark water",intro:"Fiordland is easier when the campsite stays put. Base around Te Anau for four nights, then let weather and road conditions decide the order of Milford Sound, Manapouri and the walking days.",sections:[s("Build the base","Choose a Te Anau holiday park for services or an approved DOC campsite that matches the vehicle and water needs. Book summer dates early and never use a trailhead as an improvised overnight site.","Buy food and fuel before each long day. There are no ordinary fuel stations on the Milford Road, and reception is unreliable through much of the national park."),s("Milford Road","Check road status, avalanche controls and weather before leaving. Drive early, use designated stops and remember that the same beautiful waterfalls can signal intense rain and rising water.","A cruise booking does not protect against a closed road. Keep the operator informed, allow generous travel time and accept that Fiordland sometimes replaces the plan with weather."),s("Walking and recovery","Use the Kepler Track edges, lakefront and shorter DOC walks for flexible days. Longer tramps require hut bookings, backcountry equipment and a forecast suited to the full route.","Dry boots, refill water and rest between major outings. Fiordland's scale is best absorbed with spare time, not from a vehicle that returns to Te Anau exhausted every night."),s("The Milford road is a serious drive","State Highway 94 from Te Anau to Milford is 119 kilometres, takes about 2 to 2.5 hours each way without stops, has no fuel, no reception for most of its length, and is subject to avalanche closure in winter and spring. It is also one of the best drives anywhere.","Leave early, fill up in Te Anau, and allow a full day for the return trip with stops at Mirror Lakes, the Chasm and the Eglinton Valley. Do not attempt it as an afternoon addition to another day.",["No fuel and no reception on the road","About 2 to 2.5 hours each way","Full day for the return trip"]),s("Winter avalanche control closes the road","Between roughly May and November the Milford road operates under an avalanche risk programme, with scheduled closures and mandatory chain carriage at times. Closures can be announced at short notice and the road can shut with vehicles at Milford, requiring an overnight stay.","Check the status on the morning you travel, carry chains if required, and never drive past a closure barrier. The avalanche paths above that road are large and the control programme exists because of a genuine history of them."),s("Rain makes Milford better","Milford Sound receives around seven metres of rain a year and the waterfalls that make it extraordinary only run properly when it is raining. A clear day gives you the peaks; a wet day gives you hundreds of temporary falls down the cliff faces.","Book a cruise regardless of the forecast, take a waterproof layer and go outside on the deck. Travellers who cancel because of rain are cancelling the better version of the experience.",["Waterfalls need rain to run","Book the cruise regardless of forecast","Go out on deck, take waterproofs"]),s("Camping and the sandflies","There are DOC campsites through the Eglinton Valley along the road, which are the practical option since accommodation at Milford itself is very limited. Freedom camping near the fiords is not permitted, and the restriction is enforced.","Fiordland sandflies are the worst in the country and Milford's are legendary. Repellent is not optional here, and setting up camp in the Eglinton at dusk without it is genuinely unpleasant."),{heading:"Doubtful Sound and the alternative to Milford",body:["Doubtful Sound is larger, quieter and reached by a boat across Lake Manapouri followed by a bus over Wilmot Pass, which makes it a full day and considerably more expensive than Milford. In exchange you see almost no other vessels.","For travellers who have the time and budget, the overnight cruises on either sound are the version most people remember. They book out well ahead in summer and are weather-dependent like everything else here.","Manapouri itself is a quieter base than Te Anau with a good campground and the Kepler Track trailhead nearby. If Te Anau is full, it is twenty minutes away and usually has space."]},s("Te Anau as a base","Te Anau has the services, the DOC visitor centre for track and weather information, and the accommodation that Milford lacks. Almost everyone bases here and drives out, which is the sensible arrangement.","The Te Anau glow worm caves are a boat trip across the lake and work well as an evening activity, particularly on a day when the weather ruled out something else.",["Base in Te Anau, not Milford","DOC visitor centre for track info"])]}),
  a({slug:"nelson-abel-tasman-golden-bay",hubs:["camping/nelson-tasman","huts/nelson-tasman"],title:"Nelson, Abel Tasman and Golden Bay by Campervan: Route and Camps",description:"A six-day Nelson, Abel Tasman and Golden Bay campervan route: Māpua to Marahau, the Tākaka Hill crossing, Pūponga and Farewell Spit, with tides and water taxis.",category:"Road trips",region:"Tasman",places:["Nelson","Māpua","Marahau","Tākaka","Pūponga"],imageAlt:"Golden beach in Abel Tasman National Park",intro:"Six days gives Nelson one night, Abel Tasman two and Golden Bay enough time to justify crossing Tākaka Hill. The route works best when water transport replaces some road kilometres and the final coast remains flexible.",sections:[s("Nelson to Marahau","Use Nelson for supplies and a city night, then pause in Māpua or Motueka before Marahau. Summer traffic is slow and camps near the national park book early.","Reserve water taxis, campsites and huts through the correct operator or DOC system. Tides affect several coastal track crossings, so the day's schedule should begin with the tide table."),s("Over Tākaka Hill","Fuel in Motueka and cross the hill in daylight. The road is steep, winding and tiring for large vehicles, with winter ice or storm damage possible.","Tākaka makes the practical base for food and weather decisions. Te Waikoropupū Springs has strict contact restrictions that protect its water, and every barrier should be treated as non-negotiable."),s("Golden Bay north","Pūponga and Farewell Spit sit farther from services than they appear. Join an authorised tour where access is restricted and avoid driving onto tidal sand.","Keep the final night near Tākaka if a ferry or flight follows. Crossing the hill and reaching Nelson or Picton under time pressure removes the calm that makes Golden Bay worth visiting."),s("Abel Tasman is a booking exercise","The coast track's 4 huts and 18 campsites must be booked in advance all year round, and they sell out for the summer season well ahead. Great Walk campsites cost $21 per adult a night for New Zealanders and $21 to $31 for international visitors, depending on the season. Water taxis run from Marahau and Kaiteriteri and are the standard way to combine a walk with a return, which also has to be booked.","Decide the shape of your walk before you book anything: one-way with a taxi pickup, a day walk from Marahau, or a multi-day with hut or campsite nights. Each has different booking requirements and they interlock. Tōtaranui's Christmas minimum fee and stay limit are in our guide to camping over Christmas and summer 2026-27.",["Track sites and huts book out early","Water taxis need booking too","Decide the shape before booking"]),s("Tidal crossings are not optional timing","The track crosses tidal estuaries at Torrent Bay, Bark Bay and Awaroa. DOC gives Torrent Bay and Bark Bay a window of 2 hours either side of low tide, with all-tide tracks around both, but Awaroa Inlet has no way round: cross it in daylight, within 1 hour 30 minutes before and 2 hours after low tide. Missing the window means a long wait or a high-tide alternative track, and people are caught out on this regularly.","Get the tide table when you book and plan the day around it rather than around distance. The estuary crossings dictate your start time, not your preference."),s("Tākaka Hill and Golden Bay","The road over Tākaka Hill is steep, winding and slow, and it is the only route into Golden Bay. It takes longer than the distance suggests and is a real workout in a campervan, but the bay on the other side is worth the effort.","Te Waikoropupū Springs are among the clearest freshwater springs measured anywhere and are culturally significant to Ngāti Tama and Te Ātiawa. The water is not to be entered, and the boardwalk keeps you off it.",["Tākaka Hill is the only way in","No entry to the Pupu Springs water","Allow well over the estimated time"]),s("Farewell Spit and the far north of the island","The spit is a wetland of international importance and vehicle access beyond the first section is restricted to a licensed tour operator. Wharariki Beach, reached by a twenty minute walk across farmland, is the more accessible highlight and frequently the better one.","Check the tide for Wharariki, because the arches and the seal pups in the rock pools are only reachable at lower water. The walk crosses private farmland, so keep to the track and close the gates."),{heading:"Nelson and the Great Taste Trail",body:["Nelson is one of the sunniest places in the country, with a substantial arts and food scene, and the Great Taste Trail is a mostly flat cycle route linking wineries, breweries and cafes between the city, Māpua and Motueka. Bike hire and shuttle services make a one-way day easy.","The Saturday market in Nelson is one of the better ones in the country and worth planning around. Māpua wharf, on the trail, has a cluster of good food and a passenger ferry across the estuary.","Nelson also works as the restock point before Golden Bay, since the shops beyond Tākaka are limited and everything has to cross the hill. Do the big shop here rather than in Motueka."]},s("When to go","Abel Tasman is at its best from December to March and is correspondingly full, with track sites booked months ahead. Shoulder season gives you the same coast with availability and cooler water.","Nelson regularly ranks among the sunniest places in New Zealand, so even outside summer the odds of good weather here are better than in most of the South Island.",["Book December to March far ahead","Shoulder season is much easier"])],sources:[{label:"DOC Abel Tasman Coast Track",url:"https://www.doc.govt.nz/parks-and-recreation/places-to-go/nelson-tasman/places/abel-tasman-national-park/things-to-do/tracks/abel-tasman-coast-track/"},{label:"DOC online bookings",url:"https://bookings.doc.govt.nz/"},{label:"DOC Tōtaranui Campground",url:"https://www.doc.govt.nz/parks-and-recreation/places-to-go/nelson-tasman/places/abel-tasman-national-park/things-to-do/campsites/totaranui-campground/"}]}),
  a({
    slug: "arthurs-pass-camping-route",
    related: ["christchurch-to-hokitika-greymouth-road-trip", "camping-in-christchurch", "sandflies-new-zealand-camping"],
    hubs: ["camping/canterbury", "huts/canterbury"],
    title: "Arthur's Pass Camping: 3-Day Route, DOC Sites and Walks 2027",
    description: "Camp your way over Arthur's Pass in three days: six DOC campsites with fees, the best short walks, paid car parks, kea, winter driving and where dogs can stay.",
    category: "Road trips",
    region: "Canterbury and West Coast",
    places: ["Springfield", "Castle Hill", "Arthur's Pass Village", "Otira", "Hokitika"],
    imageAlt: "Mountain road through Arthur's Pass",
    intro: "State Highway 73 from Christchurch to Hokitika is about 250 km and four hours of driving, which most people do in a morning. Give it three days and two nights instead. There are six DOC campsites along the way, from free to $18 an adult, and the walks start beside the road.",
    sections: [
      sec("The three days", [
        "Day one is limestone and lakes, day two is mountains, and day three drops into rainforest. The pass itself is 920 m high, and the steep part is the Otira side.",
        "Buy food and fuel before you go. Springfield is the last easy fuel on the Canterbury side, and the village shop at Arthur's Pass is small and dear.",
      ], undefined, {
        caption: "Driving by car without stops, from OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded.",
        head: ["Leg", "Distance", "Driving", "Stop for"],
        rows: [
          ["Christchurch to Springfield", "66 km", "1 h 5 min", "Fuel and food"],
          ["Springfield to Castle Hill", "30 km", "25 min", "Limestone boulders"],
          ["Castle Hill to Lake Pearson", "22 km", "25 min", "Cave Stream, first night"],
          ["Lake Pearson to Arthur's Pass Village", "34 km", "30 min", "Walks, second night"],
          ["Arthur's Pass Village to Otira", "13 km", "15 min", "Viaduct lookout"],
          ["Otira to Kumara", "59 km", "50 min", "Rainforest and rivers"],
          ["Kumara to Hokitika", "29 km", "25 min", "Beach and driftwood"],
        ],
      }),
      sec("Six DOC campsites, east to west", [
        "Lake Pearson is the pretty one, with grebes on the water and no motorboats. Klondyke Corner is the roomy one, on the river flats 8 km before the village. Avalanche Creek is in the village itself: handy and with flush toilets, but mostly a car park, and trains and trucks pass at night.",
        "Book online, and until 8 pm for the same night. Booking by phone or in person costs $10 more. At the time of writing DOC had opened bookings to 30 June 2027.",
      ], ["Lake Pearson for the view", "Klondyke Corner for space", "Avalanche Creek for flush toilets"], {
        caption: "DOC fees per person per night, read on 28 December 2026. Distances are from Arthur's Pass Village.",
        head: ["Campsite", "Adult", "Child", "Sites", "Distance"],
        rows: [
          ["Mistletoe Flats", "$15", "$7.50", "10", "Craigieburn"],
          ["Lake Pearson / Moana Rua", "$15", "$7.50", "20", "35 km"],
          ["Hawdon Shelter", "$10", "$5", "30", "24 km"],
          ["Andrews Shelter", "Free", "Free", "20", "Mount White Road"],
          ["Klondyke Corner", "$15", "$7.50", "40", "8 km"],
          ["Avalanche Creek", "$18", "$9", "30", "0 km"],
        ],
      }),
      sec("Day 1: Castle Hill and Cave Stream", [
        "Kura Tāwhiti, or Castle Hill, is a field of limestone towers you can wander through for an hour. It is a sacred place for Ngāi Tahu, so eat in the car park and keep off the plants. Parking charges start there in mid-January 2027.",
        "At Cave Stream, take the loop walk above the cave. Going through the cave means deep, cold water in the dark, and people have died there. DOC says recent floods have made it harder than it used to be.",
      ], ["No dogs at Castle Hill", "Walk above Cave Stream"]),
      sec("Day 2: walks from the village", [
        "Devils Punchbowl Falls drops 131 m. The track climbs more than 400 steps through beech forest to a platform that gets soaked when the falls are full. Do not cross Wardens Creek if it is running fast.",
        "Avalanche Peak is a different kind of day: a 1,100 m climb in 2.5 km to a summit at 1,833 m. People have died on it. Go only in clear weather, with an early start and advice from the visitor centre.",
      ], ["Falls walk unless the streams flood", "Avalanche Peak only when clear"]),
      sec("Paid parking, thieves and kea", [
        "Since 14 December 2026 the Devils Punchbowl car park costs $2.50 for each half hour or $20 a day, card only. The first ten minutes are free and you cannot sleep there. If you are camped in the village, walk to the track instead.",
        "DOC warns about break-ins at track car parks, so take valuables with you. Kea will strip window seals, wipers and tent fabric. Do not feed them, close everything, and put boots inside.",
      ], ["Bring a bank card", "Nothing left on the seats", "Boots inside at night"]),
      sec("Winter, wind and dogs", [
        "Snow can close the pass between May and October, and the road may need chains. A norwester makes Porters Pass hard work for a tall van in any season. Check NZTA's Journey Planner before leaving either side.",
        "Dogs are banned in the national park. The one camp on this list that takes them is Mistletoe Flats, on a lead. The next choice is Goldsborough, near Hokitika.",
      ], ["Carry chains in winter", "Dogs: Mistletoe Flats only"]),
      sec("Plan the pass in KiwiCamping", [
        "Save two of the six camps in KiwiCamping while you still have signal in Springfield. You get the fee, the facilities and the forecast for each, and the details open without reception.",
        "If snow or wind is due, move the second night down to Lake Pearson and cross the next day. The app is for iPhone.",
      ], ["Choose in Springfield", "Move a night if wind is due"], undefined, true),
    ],
    faq: [
      ["Where can you camp at Arthur's Pass?", "In the village at Avalanche Creek, 8 km south at Klondyke Corner, or further east at Hawdon Shelter, Andrews Shelter, Lake Pearson and Mistletoe Flats. All six are DOC campsites."],
      ["Is there free camping at Arthur's Pass?", "Yes. Andrews Shelter, on Mount White Road, is free and has 20 sites. You cannot sleep in the village's walking track car parks."],
      ["Is Arthur's Pass hard to drive in a campervan?", "Not in dry weather. The road is sealed all the way, with steep grades on the Otira side. In snow or strong wind, wait a day."],
      ["How long does it take to drive over Arthur's Pass?", "Christchurch to Hokitika is about 250 km and four hours without stops. Christchurch to the village is about two hours."],
    ],
    sources: [
      osrm,
      { label: "DOC: Arthur's Pass National Park", url: `${doc}canterbury/places/arthurs-pass-national-park/` },
      { label: "DOC: Devils Punchbowl Walking Track", url: `${doc}canterbury/places/arthurs-pass-national-park/things-to-do/tracks/devils-punchbowl-walking-track/` },
      { label: "DOC: Kura Tāwhiti (Castle Hill)", url: `${doc}canterbury/places/kura-tawhiti-castle-hill/` },
      { label: "DOC: Cave Stream Scenic Reserve", url: `${doc}canterbury/places/cave-stream-scenic-reserve/` },
      nzta,
    ],
  }),
  a({slug:"banks-peninsula-camping-weekend",hubs:["camping/canterbury"],title:"Banks Peninsula Camping Weekend From Christchurch",description:"A camping weekend on Banks Peninsula from Christchurch: volcanic harbours, steep bays, Akaroa, and the narrow roads to plan around.",category:"Road trips",region:"Canterbury",places:["Christchurch","Lyttelton","Little River","Akaroa","Okains Bay"],imageAlt:"Akaroa Harbour and Banks Peninsula hills",intro:"Banks Peninsula is close enough for a weekend and slow enough to feel farther away. The best route chooses one harbour, one camp and one major walk instead of chasing every steep bay road.",sections:[s("Choose the harbour","Lyttelton and the inner harbour suit a gentle first day, while Akaroa makes the stronger base for the outer peninsula. Leave Christchurch before weekend traffic and expect cyclists on narrow roads.","Little River is the last easy pause before the summit road. Strong wind, fog and stock traffic can make a modest climb demanding in a high-sided campervan."),s("Akaroa base","Park the vehicle and explore Akaroa on foot or by harbour trip. Marine wildlife operators follow different schedules according to sea conditions, so retain a land-based walk as the backup.","Camp only at authorised sites around the harbour and bays. Council restrictions, private property and narrow access remove many places that look possible on a satellite image."),s("Outer bays","Okains Bay and other outer roads involve steep grades and limited turning room. Confirm vehicle suitability and campsite access before descending, because reversing a large rig uphill is not a backup plan.","Return before late Sunday traffic or add another night. A short geographic distance does not guarantee a quick journey across the peninsula."),s("The peninsula roads are steep and narrow","Banks Peninsula is an eroded volcano and the roads reflect that: steep gradients, tight hairpins and narrow shelf sections, particularly on the routes to Okains Bay, Le Bons Bay and over the Summit Road. They are sealed but demanding in a large vehicle.","The Summit Road is the scenic option and considerably slower than the direct route to Akaroa via Little River. Take the highway out and the Summit Road back if you want both without doubling the driving time.",["Steep hairpins and narrow shelf roads","Summit Road is slow but worth it","Highway out, Summit Road back"]),s("Akaroa and the Hector's dolphins","Akaroa Harbour is home to Hector's dolphins, the smallest and one of the rarest marine dolphins in the world, and the harbour cruises are among the more reliable wildlife encounters in the country. They are also weather-dependent and book out when cruise ships are in port.","Check whether a cruise ship is scheduled before planning your day. On those days the village is extremely busy and the harbour trips fill with ship passengers."),s("The bays are better than the town","Okains Bay, Le Bons Bay and Pigeon Bay are quieter than Akaroa, have basic campgrounds, and give you the peninsula the way it is worth experiencing. Okains Bay also has a well-regarded Māori and colonial museum that is worth the stop.","Facilities in the bays are limited and there is no supermarket outside Akaroa. Restock in Christchurch or Akaroa before heading over the hill to a bay for the night.",["Restock before heading to the bays","Okains Bay museum is worth a stop","Bays are quieter than Akaroa"]),s("An easy weekend from Christchurch","The whole peninsula is within ninety minutes of Christchurch, which makes it the standard local weekend and means the campgrounds fill on Friday evenings in summer and over long weekends. Booking ahead matters more than the short distance suggests.","It also works well as the first or last stop of a South Island trip, since it is close enough to the airport to fit either side of a flight without a long drive."),{heading:"Lyttelton and the harbour side",body:["Lyttelton, through the road tunnel from Christchurch, has recovered from the earthquakes into a good small port town with a Saturday market and a working harbour. The Bridle Path over the hill is a solid hour's walk with views over both the city and the harbour.","Governors Bay and Diamond Harbour on the southern side of Lyttelton Harbour are quieter than the Akaroa side and reachable by ferry from Lyttelton as a foot passenger, which avoids the winding road entirely.","The Port Hills between the city and the harbour have extensive walking and mountain biking, and the Summit Road along them gives the overview of the whole peninsula before you commit to driving down into it."]},s("Getting there and the tunnel","The Lyttelton road tunnel is the quick way to the harbour and is closed to vehicles carrying certain goods, with height limits that catch some campervans. The Evans Pass road over the hill is the alternative.","From Christchurch the whole peninsula is within ninety minutes, which makes it the standard local weekend and means Friday evening arrivals compete for sites.",["Tunnel has height and load limits","Friday evenings are competitive"])]}),
  a({
    slug: "south-island-two-week-road-trip",
    related: ["freedom-camping-south-island", "10-day-campervan-itinerary-new-zealand", "west-coast-south-island-road-trip"],
    hubs: ["camping/canterbury", "camping/west-coast", "camping/otago"],
    title: "South Island Road Trip: 14-Day Camping Itinerary 2027",
    description: "A 14-day South Island loop from Christchurch: Tekapo, Aoraki, Wānaka, Milford Sound, the glaciers and Arthur's Pass, with drives, camps and about $685 in site fees.",
    category: "Road trips",
    region: "South Island",
    places: ["Christchurch", "Lake Tekapo", "Wānaka", "Te Anau", "West Coast", "Arthur's Pass"],
    imageAlt: "South Island alpine road and campervan",
    intro: "This loop starts and ends in Christchurch, covers about 2,030 km and crosses the Southern Alps twice by different passes. That is around 30 hours of driving over 14 days, or just over two hours a day. Thirteen nights of camping for two come to about $685 with the camps below.",
    sections: [
      sec("The loop, day by day", [
        "Two days have no driving to speak of, one in Wānaka and one at the glaciers. Treat them as spares: when a pass closes or a cruise is cancelled, they absorb it and the rest of the plan survives.",
        "The heavy days are 6, 7, 9 and 13. DOC advises 2.5 hours each way for the Milford Road, even though the map says less.",
      ], undefined, {
        caption: "Driving by car without stops, from OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded. Allow longer in a campervan.",
        head: ["Day", "Route", "Distance", "Driving"],
        rows: [
          ["1", "Christchurch, Lake Tekapo", "226 km", "3 h"],
          ["2", "Lake Tekapo, Aoraki / Mount Cook", "104 km", "1 h 20 min"],
          ["3", "Hooker Valley Track, Twizel", "65 km", "50 min"],
          ["4", "Twizel, Lindis Pass, Wānaka", "144 km", "1 h 55 min"],
          ["5", "Wānaka", "0 km", "0 min"],
          ["6", "Wānaka, Te Anau", "226 km", "3 h 15 min"],
          ["7", "Te Anau, Milford Sound, Te Anau", "235 km", "5 h"],
          ["8", "Te Anau, Queenstown", "171 km", "2 h 15 min"],
          ["9", "Queenstown, Haast Pass, Pleasant Flat", "165 km", "2 h 30 min"],
          ["10", "Pleasant Flat, Haast, Franz Josef", "190 km", "2 h 35 min"],
          ["11", "Franz Josef", "0 km", "0 min"],
          ["12", "Franz Josef, Hokitika", "134 km", "1 h 45 min"],
          ["13", "Hokitika, Punakaiki, Arthur's Pass", "224 km", "3 h 10 min"],
          ["14", "Arthur's Pass, Christchurch", "148 km", "2 h 5 min"],
        ],
      }),
      sec("Thirteen nights and what they cost", [
        "The mix is deliberate: DOC camps where the scenery is the point, holiday parks every few nights for power, showers and laundry. Holiday park prices rise around Christmas and Easter, so read these as a normal summer night.",
        "To spend less, swap Twizel for DOC's free Lake Poaka and one Te Anau night for Henry Creek at $36. That takes the total to about $585.",
      ], undefined, {
        caption: "Price for two adults for one night. Holiday parks: lowest powered price on their booking pages for January or February 2027, read in December 2026. DOC: adult fees, read on 28 December 2026.",
        head: ["Night", "Camp", "Type", "Per night"],
        rows: [
          ["1", "Lakes Edge, Tekapo", "Holiday park", "$76"],
          ["2", "White Horse Hill, Aoraki", "DOC", "$40"],
          ["3", "Twizel Holiday Park", "Holiday park", "$60"],
          ["4 and 5", "Outlet Camp, Wānaka", "Holiday park", "$50"],
          ["6 and 7", "Te Anau Lakeview", "Holiday park", "$75"],
          ["8", "Creeksyde, Queenstown", "Holiday park", "$85"],
          ["9", "Pleasant Flat, Haast", "DOC", "$30"],
          ["10 and 11", "Otto/MacDonalds, Franz Josef", "DOC", "$36"],
          ["12", "Lake Māhinapua, Hokitika", "DOC", "$36"],
          ["13", "Avalanche Creek, Arthur's Pass", "DOC", "$36"],
        ],
      }),
      sec("Book these four, leave the rest loose", [
        "White Horse Hill fills most of the year and must be booked. So must Otto/MacDonalds, with only 20 sites. Add the Milford cruise and, in January, the Te Anau nights.",
        "Everything else can wait until a few days ahead outside the school holidays. Leaving those nights open is what lets you swap a wet day for a dry one.",
      ], ["White Horse Hill", "Otto/MacDonalds", "Milford cruise", "Te Anau in January"]),
      sec("Days 1 to 5: the dry side", [
        "Tekapo is for stars, so arrive early and rest. At Aoraki, walk the Hooker Valley Track before nine or after four: about 10 km and three hours return, with a new 189 m swing bridge that opened in July 2026. Campers at White Horse Hill avoid the $25 a day car park charge.",
        "The Lindis Pass to Wānaka tops out at 971 m and is easy in summer. Use the free day for Roys Peak, the lake or laundry.",
      ], ["Hooker Valley early or late", "Fuel in Twizel, not at Aoraki"]),
      sec("Days 6 to 8: Fiordland", [
        "There is no fuel between Te Anau and Milford Sound. Leave with a full tank and before eight, stop on the way back instead of the way in, and book a cruise after 11 am to give yourself slack.",
        "Rain does not ruin Milford, it switches on the waterfalls. Slips and avalanche risk are what close the road, so check it before breakfast. DOC's Deepwater Basin car park costs $3.50 a half hour or $35 a day.",
      ], ["Full tank in Te Anau", "Stop on the way back"]),
      sec("Days 9 to 14: the wet side and home", [
        "Haast Pass drops you into rainforest in an hour. Give the glaciers both nights, because flights are cancelled often. Then go north by Punakaiki, where the blowholes work at high tide, and turn inland for Arthur's Pass.",
        "Sleep at Avalanche Creek in the village and walk to Devils Punchbowl Falls, 131 m high, before the last two hours to Christchurch. Kea chew rubber and bags, so leave nothing outside.",
      ], ["Two nights at the glaciers", "Punakaiki at high tide", "Hide your boots from kea"]),
      sec("Plan the loop in KiwiCamping", [
        "Put the thirteen nights in a KiwiCamping trip and the app adds up the route and shows the weather at each stop. Move a night and the distances change with it.",
        "Save a second choice within half an hour of each camp, for the evening the first one is full. Place details open without signal. The app is for iPhone.",
      ], ["One backup per night", "Check the forecast two days out"], undefined, true),
    ],
    faq: [
      ["Is two weeks enough for the South Island?", "Yes, for one loop. Fourteen days covers Tekapo, Aoraki, Wānaka, Milford Sound, the glaciers and Arthur's Pass with two spare days. Leave Nelson, Kaikōura and the Catlins for another trip."],
      ["How many kilometres is a South Island road trip?", "This loop is about 2,030 km and 30 hours of driving. At 12 litres per 100 km, a campervan uses around 245 litres of fuel."],
      ["How much does it cost to camp around the South Island for two weeks?", "About $685 for two adults for 13 nights, with six nights at DOC campsites and seven at holiday parks. Prices are for normal summer nights in early 2027."],
      ["Which way round should I drive the South Island?", "Either way works. Going to Aoraki first gives you settled weather and easy roads while you learn the van, and leaves the West Coast for the end."],
    ],
    sources: [
      osrm,
      { label: "DOC: Aoraki / Mount Cook National Park", url: `${doc}canterbury/places/aoraki-mount-cook-national-park/` },
      { label: "DOC: Milford Road journey tips", url: `${doc}fiordland/places/fiordland-national-park/places-to-go/milford-sound-piopiotahi-area/milford-road-journey-tips/` },
      { label: "DOC: Devils Punchbowl Walking Track", url: `${doc}canterbury/places/arthurs-pass-national-park/things-to-do/tracks/devils-punchbowl-walking-track/` },
      { label: "Twizel Holiday Park", url: "https://twizelholidaypark.co.nz/accommodation/" },
      { label: "Te Anau Lakeview Holiday Park", url: "https://teanauholidaypark.co.nz/about/facilities/" },
      { label: "Queenstown Holiday Park Creeksyde", url: "https://camp.co.nz/" },
      nzta,
    ],
  }),
  a({slug:"new-zealand-three-week-campervan-route",title:"3 Week Campervan Itinerary New Zealand: Both Islands",description:"A 3-week New Zealand campervan itinerary: nine days north, one Cook Strait crossing, eleven days south, with rest days and the 2026 green-warrant rule.",category:"Road trips",region:"New Zealand",places:["Auckland","Rotorua","Wellington","Picton","Aoraki / Mount Cook","Te Anau","Christchurch"],imageAlt:"Campervan beside a New Zealand lake",intro:"Three weeks can connect both main islands, but it cannot absorb every famous detour. This route keeps the north coherent, crosses Cook Strait once and concentrates the South Island on Mackenzie Country, Fiordland and the east coast.",sections:[s("Nine days in the north","Leave Auckland for Coromandel or the Bay of Plenty, then spend two nights around Rotorua. Continue through Taupō and Tongariro with a weather backup before reaching Wellington.","Use holiday parks for occasional laundry, power and long showers, then mix in suitable DOC or council sites. Freedom camping rules are local and vehicle-specific, not a general permission to stop anywhere."),s("Cook Strait and the south","Book the ferry for the correct vehicle length, arrive early and keep disruption margin. Picton deserves a recovery night after a rough crossing or late arrival.","Travel through Kaikōura and Christchurch toward Tekapo and Aoraki. Protect the alpine days from an overfilled schedule, because wind or rain may shift them by 24 hours."),s("Fiordland and finish","Use Wānaka or Queenstown as a transition, then base in Te Anau for Fiordland. Return to Christchurch through the southern route or central Otago only if the remaining days genuinely fit.","Plan the last 48 hours around the rental return, cleaning and fuel. A good three-week trip ends with a calm handover rather than a final overnight drive."),s("Three weeks is the first comfortable length","Twenty-one days is roughly the point where both islands become possible without the trip turning into a driving exercise. It allows around nine days in the North Island, one ferry day and eleven in the South, with two nights in the places that deserve them. For longer trips, our 4 to 6 week itinerary covers the pace and the hire terms.","Resist the temptation to add Northland and Stewart Island at the ends. Either one converts a comfortable trip back into a rushed one, and both are better as their own journey.",["Roughly 8 north, 1 ferry, 12 south","Do not bolt on Northland or Rakiura","Two nights in the places that earn it"]),s("One ferry crossing, booked first","Cross Cook Strait once, southbound, and book it before anything else. A campervan is priced on length, summer sailings fill, and the crossing consumes most of a day once check-in and the drives at either end are counted.","Position the night before near the terminal and leave the day after soft. An evening arrival in Picton followed by a long drive is how people start their South Island leg tired."),s("Where to spend two nights","Rotorua, Aoraki or Tekapo, Te Anau and somewhere on the West Coast are the four places where a second night changes the trip most. Each is either weather-dependent or has more to do than a single afternoon allows.","Single nights work fine for transit stops like Taupō, Blenheim or Greymouth. The mistake is spreading single nights evenly across the whole route, which leaves you packing up every morning for three weeks.",["Two nights: Rotorua, Aoraki, Te Anau, West Coast","Single nights for transit towns","Packing up daily for 21 days is exhausting"]),s("Managing a campervan for three weeks","Over this length the vehicle routine matters: dump and refill on a regular schedule rather than when tanks are full, do laundry every five or six days, and plan a serviced night after each run of freedom camping. Freedom camping in a vehicle on council land needs a certified self-contained vehicle unless the council has set the site aside for vehicles that are not, many DOC notices impose the same condition, and since 7 June 2026 only vehicles with a green warrant count; blue warrants stopped counting, so check the warrant on the van at pickup. Letting these slip is what makes week three uncomfortable.","Keep the gas bottle, tyre pressures and windscreen washer topped up as you go. Small vehicle jobs are easy in a town and difficult on the Milford road."),{heading:"Direction of travel and one-way logistics",body:["Running north to south, picking up in Auckland and dropping in Christchurch or Queenstown, generally works better than the reverse because it puts the more demanding South Island driving at the end when you are used to the vehicle.","One-way rental fees between the islands vary widely and are sometimes waived in the low season when operators need vehicles repositioned. Ask directly rather than assuming the online quote is fixed, because it frequently is not.","The alternative is a round trip from Auckland, which means crossing Cook Strait twice and adds roughly two days of driving and a second ferry fare. It is only worth it if your flights are fixed to Auckland at both ends."]},s("Rest days are part of the plan","Three weeks of moving every day is exhausting, and the trips people remember well usually include two or three days where nobody drives anywhere. Build them in deliberately rather than hoping for them.","Choose places worth staying still in: a lakeside site, a town with good food, somewhere with a walk from the door. A rest day in a transit town is not a rest day.",["Plan two or three no-driving days","Rest somewhere worth staying"])],sources:[{label:"Plumbers, Gasfitters and Drainlayers Board: rental vehicle companies",url:"https://www.pgdb.co.nz/self_contained_vehicles/rental_vehicle_companies/"},{label:"Plumbers, Gasfitters and Drainlayers Board: self-contained vehicles for private owners",url:"https://www.pgdb.co.nz/self_contained_vehicles/private_vehicle_owners/"},{label:"DOC: freedom camping on conservation land",url:"https://www.doc.govt.nz/parks-and-recreation/places-to-stay/stay-at-a-campsite/freedom-camping/"}]}),
  a({slug:"rakiura-stewart-island-camping-guide",hubs:["huts/southland"],title:"Stewart Island Camping Guide: Rakiura Track and Oban",description:"Camping on Stewart Island: Rakiura Track campsites from $19 a night in summer and booked all year, the one-hour Bluff ferry, Ulva Island and wild kiwi.",category:"Road trips",region:"Rakiura",places:["Invercargill","Bluff","Oban","Ulva Island","Rakiura Track"],imageAlt:"Remote beach and native forest on Rakiura",intro:"Rakiura is a trip without the campervan. Leave the vehicle on the mainland, cross with a compact pack and let walking, water taxis and island weather set the pace for three or four nights.",sections:[s("Mainland preparation","Buy specialist food and equipment in Invercargill, then confirm secure parking and check-in at Bluff. Ferry luggage rules and sea conditions deserve attention before the morning of departure.","Foveaux Strait can be rough and services may change. Keep essential medication, warm layers and a flexible mainland booking for any delayed crossing."),s("Oban and Ulva Island","Oban is the service base, not a large town. Book accommodation, camps or track huts in advance and carry what small shops may not stock.","Ulva Island is a predator-free sanctuary reached by water taxi. Clean footwear and bags, follow biosecurity instructions and keep food sealed so the visit does not introduce pests."),s("Tracks and night wildlife","The Rakiura Track requires the correct hut or campsite booking and gear for persistent mud and rain. Shorter Oban walks still need a torch, warm layer and realistic return time.","Kiwi viewing is quiet and patient. Use red light where guides request it, give birds space and never use food or sound to pull wildlife closer."),s("Getting there is a decision in itself","The ferry from Bluff takes about an hour across Foveaux Strait, which has a reputation for being rough that is entirely deserved. The alternative is a short flight from Invercargill, which costs more, carries a strict baggage limit and is weather-dependent.","You cannot take a vehicle. Leave it in secure parking at Bluff or Invercargill and plan to be on foot on the island, which has very few roads and where almost everything is within walking distance of Oban anyway.",["No vehicles on the ferry","Foveaux Strait is genuinely rough","Flights have strict baggage limits"]),s("Kiwi are actually visible here","Rakiura is one of the most reliable places in the country to see wild kiwi, and the Stewart Island tokoeka is active in daylight as well as at night, which is unusual. Guided evening kiwi-spotting trips run from Oban.","Use a red light rather than white, keep quiet and stay on the track. Never approach or follow a bird, and keep well back if one crosses in front of you."),s("Ulva Island is the easy highlight","A short water taxi from Golden Bay wharf reaches Ulva Island, a predator-free open sanctuary where saddleback, robin, kākā and weka are abundant and unafraid. It is the single best few hours available on the island and needs no tramping experience.","Check your bag for rodents and seeds before boarding, which is why the checking stations exist. A single rat reaching Ulva would undo decades of work.",["Check your bag before boarding","Best birdlife you will see anywhere","No tramping experience needed"]),s("Weather, mud and the Rakiura Track","The Rakiura Track is a 32 km Great Walk loop, usually walked in three days. DOC's three campsites on it cost $19 per adult a night for New Zealanders and $28 for international visitors from 1 October to 30 April, and huts $44 and $66; every hut and campsite must be booked in advance all year, with a two-night maximum at each. The North West Circuit beyond it is a serious multi-day route famous for deep mud. Neither should be underestimated because the island is small.","Expect rain on most days, whatever the season. Waterproof boots, gaiters, dry bags and a genuine change of clothes are the difference between an enjoyable walk and a miserable one, and the mud is not an exaggeration."),{heading:"How long to stay",body:["Two nights is the minimum that justifies the crossing, and three or four is better. A single night gives you an evening and a morning, which is not enough for both a kiwi trip and Ulva Island, and leaves you hostage to the ferry schedule.","Oban is the only settlement and has a hotel, a shop, a couple of places to eat and limited accommodation, all of which book out in summer. There are backpacker options, but KiwiCamping's DOC data has no campsite in Oban itself: DOC's campsites on the island are the three on the Rakiura Track. Prices reflect that everything arrives by boat.","Bring cash and anything specific you need, because the shop is small and resupply is not quick. The island runs on a slower rhythm than the mainland and that is largely the point of going."]},s("Booking the crossing and the weather","Ferry sailings are cancelled in poor conditions and the strait is exposed. Build a spare day into the plan at each end rather than connecting the crossing tightly to a flight or another booking.","Take motion sickness medication before boarding rather than after. An hour on Foveaux Strait in a swell is a genuinely uncomfortable experience if you are prone to it.",["Build a spare day at each end","Take medication before boarding"])],sources:[{label:"DOC Rakiura Track",url:"https://www.doc.govt.nz/parks-and-recreation/places-to-go/southland/places/stewart-island-rakiura/rakiura-national-park/things-to-do/rakiura-track/"},{label:"DOC Māori Beach Campsite",url:"https://www.doc.govt.nz/parks-and-recreation/places-to-go/southland/places/stewart-island-rakiura/rakiura-national-park/things-to-do/maori-beach-campsite/"},{label:"RealNZ: ferry to Stewart Island planning guide",url:"https://www.realnz.com/en/blog/ferry-to-stewart-island-planning-guide/"}]}),
  a({
    slug: "auckland-to-taupo-drive-guide",
    title: "Auckland to Taupō Road Trip: Route, Stops and Where to Camp",
    description: "Auckland to Taupō by road: about 275 km and 3.5 hours on State Highway 1 through Hamilton and the Waikato, with geothermal stops, fuel and where to camp at the lake.",
    category: "Road trips",
    region: "Central North Island",
    places: ["Auckland", "Hamilton", "Cambridge", "Tīrau", "Tokoroa", "Taupō"],
    imageAlt: "Lake Taupō under a wide sky, with the shoreline and distant hills behind the water",
    related: ["north-island-two-week-road-trip", "auckland-to-wellington-drive-guide", "freedom-camping-rules-new-zealand", "holiday-parks-new-zealand-guide", "tongariro-northern-circuit-camping-2026-27", "new-zealand-driving-day-planner"],
    hubs: ["camping/central-north-island", "camping/waikato", "freedom-camping/tongariro"],
    intro:
      "Auckland to Taupō is about 275 km on State Highway 1 and takes around 3.5 hours without stops, which makes it the easiest first leg of a North Island trip and a very doable long weekend. The road runs south over the Bombay Hills, across the Waikato on the expressway, then through Cambridge, Tīrau and Tokoroa before the highway drops to the lake. Here are the route, the stops worth a break, fuel, the rules for sleeping at the lake, and a simple one-night or two-night plan.",
    sections: [
      sec("The route and how long it takes", [
        "State Highway 1 is the whole way. From central Auckland you head south past Papakura, climb the Bombay Hills, then follow the Waikato Expressway past Huntly and around the edge of Hamilton. South of Cambridge the highway returns to a normal two-lane road through Tīrau and Tokoroa, then follows the Waikato River down to Atiamuri and Wairakei before the first view of Lake Taupō. Love Taupō lists the drive from Auckland at about 3.5 hours, and most map apps say a little less with no traffic.",
        "Budget four and a half to five hours once you add fuel, lunch and one proper stop. Leaving Auckland on a Friday afternoon or a long weekend can add an hour or more between Papakura and Hamilton, so go before 7 am or after 7 pm if you can. A campervan with a full load is slower on the Bombay Hills and on the long straight sections south of Tīrau, which matters if you are planning the day with the driving day planner.",
      ], ["About 275 km and 3.5 hours", "Leave before 7 am or after 7 pm on a Friday", "Allow 4.5 to 5 hours with stops"]),
      sec("Stops worth the detour", [
        "Hamilton is the natural fuel and food break, and Hamilton Gardens is the easy walk if the kids need to run. Cambridge, 25 minutes further on, has a tree-lined main street and good coffee. Tīrau is the corrugated-iron town you will see from the highway, and it is a quick stop for a pie and a photo.",
        "The geothermal stops come after Tokoroa. Orakei Korako is a geothermal park a short detour off the highway, reached by a short boat ride across the water, and it is quieter than the better-known parks at Rotorua. Closer to Taupō, the Aratiatia Rapids viewpoints and Huka Falls are both a few minutes from town and free to see from the paths. Plan these for the next morning rather than squeezing them in on arrival day.",
      ], ["Hamilton for fuel and a walk", "Orakei Korako is quieter than Rotorua", "Huka Falls and Aratiatia are free to view"], {
        caption: "Approximate distances and driving times from central Auckland on State Highway 1, without stops. Check live traffic before you leave.",
        head: ["Stop", "From Auckland", "What it is good for"],
        rows: [
          ["Hamilton", "About 125 km, 1 hr 30", "Fuel, food, Hamilton Gardens"],
          ["Cambridge", "About 155 km, 1 hr 50", "Coffee and a stroll on the main street"],
          ["Tīrau", "About 185 km, 2 hr 10", "Quick stop and a pie"],
          ["Taupō", "About 275 km, 3 hr 30", "Lake, hot springs, waterfalls"],
        ],
      }),
      sec("Fuel, food and toilets", [
        "Fill up in Hamilton or Cambridge. Tokoroa has fuel and a supermarket, and Taupō has everything, so there is no stretch of this route where you are likely to run dry. The same applies to charging, with fast chargers at the larger towns along the way, so check the NZTA Journey Planner map before a trip in an electric vehicle.",
        "Public toilets are at the main towns and at the lookout and rest areas along the highway, so you rarely have to plan around them. Buy your groceries in Hamilton or Taupō rather than in smaller towns, where the choice is thinner and prices are higher. The resupply guide covers a week's shop for a campervan.",
      ], ["Fuel in Hamilton, Cambridge or Tokoroa", "Fast chargers at the larger towns", "Groceries are cheapest in Hamilton and Taupō"]),
      sec("Where to camp at Taupō", [
        "Taupō is one of the busiest camping towns in the North Island, and the choice runs from holiday parks within walking distance of the lakefront to council freedom camping areas around the district. Holiday parks give you power, showers and a kitchen and are the easy choice for a first night, and they book up around school holidays and long weekends, so reserve ahead. The holiday parks guide explains what to expect.",
        "Taupō District Council sets its own freedom camping rules, and they are stricter for vehicles that are not certified self-contained. Several lakefront reserves are closed to camping, and the areas that are open have a maximum stay and are patrolled in summer. Read the freedom camping rules guide and the Tongariro and Tūrangi hub before you rely on a spot, and use the council's current map on the day.",
      ], ["Book holiday parks for school holidays", "Self-contained vehicles have more options", "Check the council's current map"]),
      sec("One night or two", [
        "With one night, leave Auckland early, stop at Orakei Korako or Hamilton Gardens on the way, reach Taupō in the afternoon, walk to Huka Falls from the lakeside track and soak in a hot pool in the evening. Drive back the next morning via the Aratiatia viewpoint, or return by Rotorua for a different road.",
        "With two nights you can do the Tongariro end of the lake as well. Tūrangi is an hour south, and the Tongariro Alpine Crossing, the Great Lake Trail and the trout rivers all start from there. If you are heading on to Wellington, the Auckland to Wellington drive guide picks up the road from here. Tongariro Northern Circuit camping is covered in its own guide.",
      ], ["One night: Orakei Korako, Huka Falls, hot pool", "Two nights: add Tūrangi or Tongariro", "Continue south with the Wellington guide"]),
      sec("Planning Auckland to Taupō in KiwiCamping", [
        "On the iPhone, KiwiCamping puts the lakefront holiday parks, DOC campsites and huts around Taupō on one map. Pin the nights you want, line them up as a trip, and each leg gets its distance while every stop gets a forecast, which matters when the Desert Road weather turns. Navigation stays with your usual maps app, and the NZTA Journey Planner is the place for roadworks and closures.",
        "Bookings for DOC campsites stay on DOC's own booking pages, and holiday park bookings go through the park.",
      ], ["Save stops in driving order", "Forecast at each stop", "Use your maps app for directions"], undefined, true),
    ],
    sources: [
      { label: "Love Taupō: getting to Taupō and around (driving times)", url: "https://www.lovetaupo.com/en/plan/getting-here-around/" },
      { label: "Love Taupō: where can I camp?", url: "https://www.lovetaupo.com/en/stay/where-can-i-camp/" },
      { label: "DOC: Tongariro National Park", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/central-north-island/places/tongariro-national-park/" },
      { label: "NZTA Journey Planner (highway conditions and EV chargers)", url: "https://www.journeys.nzta.govt.nz/" },
    ],
  }),
  a({
    slug: "auckland-to-tauranga-drive-guide",
    title: "Auckland to Tauranga Road Trip: Route, Stops and Where to Camp",
    description: "Auckland to Tauranga and Mount Maunganui by road: about 210 km and 2.5 to 3 hours via Karangahake Gorge and Waihi, with the Kaimai alternative, stops and camping.",
    category: "Road trips",
    region: "Bay of Plenty",
    places: ["Auckland", "Paeroa", "Karangahake Gorge", "Waihi", "Katikati", "Tauranga", "Mount Maunganui"],
    imageAlt: "Mauao, Mount Maunganui, rising beside the beach and harbour entrance at Tauranga",
    related: ["freedom-camping-tauranga-2026", "coromandel-rotorua-road-trip", "north-island-two-week-road-trip", "holiday-parks-new-zealand-guide", "new-zealand-driving-day-planner", "camping-fees-new-zealand-2026"],
    hubs: ["camping/bay-of-plenty", "camping/coromandel", "huts/bay-of-plenty"],
    intro:
      "Auckland to Tauranga is about 210 km and takes roughly 2.5 to 3 hours, and there are two good ways to do it: the road through Paeroa, Karangahake Gorge and Waihi on State Highways 2 and 25, or the road over the Kaimai Range from Hamilton. The gorge route is the more interesting one and the one this guide follows. It sets out the route and timing, the stops, fuel, how to choose between the roads, and where to camp when you reach the Bay of Plenty.",
    sections: [
      sec("Two routes to Tauranga", [
        "The usual route leaves State Highway 1 at Pokeno and follows State Highway 2 through Mangatawhiri and Paeroa, then runs through Karangahake Gorge to Waihi and on to Katikati and Tauranga. It is around 210 to 235 km depending on where in Auckland you start and takes 2.5 to 3 hours with no stops. The road is a mix of fast sections and winding gorge, and the gorge itself is narrow, so a big motorhome should allow extra time.",
        "The other way is to stay on State Highway 1 to Hamilton, then take State Highway 29 over the Kaimai Range to Tauranga. It is a little longer and busier with trucks, but it is wider and faster, and it suits a night-time arrival or a tall vehicle better than the gorge. The Kaimai route is also the one to take if you are combining Tauranga with Hobbiton or Waitomo. Use a live map on the day, because crashes and roadworks on either road can swing the time by half an hour or more.",
      ], ["Gorge route: Pokeno, Paeroa, Waihi, Katikati", "Kaimai route: Hamilton then State Highway 29", "Both take about 2.5 to 3 hours"]),
      sec("Stops along the way", [
        "Paeroa is the place to buy a coffee and see the giant bottle that marks the town. Karangahake Gorge is the highlight of the drive: an old gold-mining gorge with walking tracks, a long former rail tunnel and the Hauraki Rail Trail running through it, with the walkway managed by DOC. The tunnel loop takes about 45 minutes return, and it is a good break for the legs about 1.5 hours out of Auckland. Stay on the marked tracks, as old mine workings can be hidden by vegetation.",
        "Waihi has a working gold mine you can see from the lookout in town and a surf beach 10 minutes away. Katikati, the next town, is known for its murals, and Mount Maunganui and Papamoa sit just past Tauranga's harbour bridge. Plan to leave the climb up Mauao, the mountain at the end of the Mount's main beach, for the next morning when the air is clear.",
      ], ["Karangahake Gorge for the tunnel loop", "Waihi beach for a surf stop", "Climb Mauao at first light"], {
        caption: "Approximate distances and driving times from central Auckland, without stops. Check live traffic before you leave.",
        head: ["Stop", "From Auckland", "What it is good for"],
        rows: [
          ["Paeroa", "About 110 km, 1 hr 20", "Coffee, fuel, the bottle"],
          ["Karangahake Gorge", "About 140 km, 1 hr 45", "Tunnel walks and the rail trail"],
          ["Waihi", "About 155 km, 2 hr", "Surf beach and the mine lookout"],
          ["Tauranga", "About 210 km, 2 hr 40", "Harbour and the Mount"],
        ],
      }),
      sec("Fuel and food", [
        "Fuel up before Pokeno or at Paeroa, as there is little between Paeroa and Waihi. Tauranga has everything and there are supermarkets at Katikati, Waihi and Paeroa if you need to restock. Fast chargers are at the larger towns on both routes, and the NZTA Journey Planner shows them on a map.",
        "Katikati and Waihi have bakeries and cafes on the main street, and the gorge has a small cafe near the car park that is busy at weekends. The resupply guide explains how to shop for a campervan trip.",
      ], ["Fuel at Pokeno or Paeroa", "Supermarkets at Paeroa, Waihi and Katikati", "Gorge cafe is crowded on weekends"]),
      sec("Where to camp around Tauranga", [
        "Tauranga and Mount Maunganui are among the busiest holiday destinations in the country in summer, and the holiday parks near the beach book out over Christmas and the January school holidays. In the shoulder season you can often find a site a few days out. The camping fees guide shows what holiday parks and DOC sites cost.",
        "The councils around the Bay of Plenty have restrictive freedom camping rules, with most of the popular beachfront banned and a short list of designated sites for certified self-contained vehicles. The Tauranga freedom camping guide sets out the current rules. If you plan to camp in the Kaimai Range or on the Coromandel side, the Bay of Plenty and Coromandel hubs list the DOC campsites that are open.",
      ], ["Book beach parks for summer", "Most beachfront freedom camping is banned", "Shoulder season is much easier"]),
      sec("A weekend plan", [
        "On Saturday leave Auckland early, walk the gorge, then reach Mount Maunganui for a late lunch and a swim. Climb Mauao for sunset and spend the night at a holiday park or a council site.",
        "On Sunday take the road around the harbour to Papamoa or head inland to Rotorua if you have time. Return via Hamilton and the expressway for the quickest way home, or continue to the Coromandel if you want a loop, which the Coromandel to Rotorua route covers.",
      ], ["Saturday: gorge walk, Mount swim", "Sunday: harbour road or Rotorua", "Return via Hamilton for speed"]),
      sec("Planning Auckland to Tauranga in KiwiCamping", [
        "For the Bay of Plenty end of this trip, KiwiCamping maps the DOC campsites, huts and holiday parks from Waihī Beach to Mount Maunganui. Saved places become a trip in the order you choose, with the kilometres between them and a forecast for each beach or town. It is a planner rather than a sat nav, so leave the live driving to Apple Maps or Google Maps.",
        "Book DOC campsites through DOC itself; the holiday parks around Tauranga and the Mount each run their own bookings.",
      ], ["Save stops in driving order", "Forecast at each stop", "Use your maps app for directions"], undefined, true),
    ],
    sources: [
      { label: "DOC: Karangahake Gorge", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/bay-of-plenty/places/kaimai-mamaku-conservation-park/things-to-do/tracks/karangahake-gorge-historic-walkway/" },
      { label: "Hauraki Rail Trail", url: "https://www.haurakirailtrail.co.nz/" },
      { label: "Tauranga City Council: freedom camping", url: "https://www.tauranga.govt.nz/community/community-and-recreation/freedom-camping" },
      { label: "NZTA Journey Planner (highway conditions and EV chargers)", url: "https://www.journeys.nzta.govt.nz/" },
    ],
  }),
  a({
    slug: "auckland-to-waitomo-hobbiton-drive-guide",
    title: "Auckland to Waitomo and Hobbiton: A Two-Day Road Trip",
    description: "Auckland to Hobbiton and the Waitomo Caves in two days: about 2 hours to Matamata, 1.5 hours across to Waitomo, with booking tips, fuel and where to camp in the Waikato.",
    category: "Road trips",
    region: "Waikato",
    places: ["Auckland", "Hamilton", "Matamata", "Te Awamutu", "Ōtorohanga", "Waitomo"],
    imageAlt: "Round hobbit-hole doors set into a green hillside above a garden at the Hobbiton Movie Set in Matamata",
    related: ["north-island-two-week-road-trip", "auckland-to-taupo-drive-guide", "auckland-to-new-plymouth-drive-guide", "holiday-parks-new-zealand-guide", "freedom-camping-rules-new-zealand", "new-zealand-driving-day-planner"],
    hubs: ["camping/waikato", "freedom-camping/waikato", "freedom-camping/king-country"],
    intro:
      "Hobbiton and the Waitomo Caves are the two best-known stops in the Waikato, and they fit neatly into a two-day loop from Auckland: about 2 hours to Matamata, 1.5 hours across to Waitomo, and a straight run home through Hamilton. Both are guided experiences that run on set times, so the trip works best when you book ahead and plan the days around those times. Below are the route, the order that works best, how to book, fuel and food, and where to stay overnight.",
    sections: [
      sec("The route and the best order", [
        "Take State Highway 1 south out of Auckland, follow the Waikato Expressway past Huntly and Hamilton, then turn east towards Matamata. It is about 165 km and a little over 2 hours to Hobbiton. From Matamata, the roads through Te Awamutu and Ōtorohanga take you to Waitomo in around 1.5 hours. Waitomo to Auckland is about 195 km and 2.5 hours back via Hamilton.",
        "Most people go Hobbiton first on day one, spend the night near Waitomo, then do the caves on day two with the drive home in the afternoon. That order works because Hobbiton tours leave through the middle of the day, the caves have a lot of morning slots, and you finish with the shortest drive. If you only have one day, a very early start gets you both, but the day is long and you will be rushing.",
      ], ["Auckland to Matamata: about 165 km, 2 hours", "Matamata to Waitomo: about 1.5 hours", "Hobbiton first, caves the next morning"]),
      sec("Hobbiton: how to book and what to expect", [
        "Hobbiton Movie Set is a working farm outside Matamata, and entry is by guided tour only. Tours run through the day and sell out in the school holidays and in summer, so book before you leave Auckland and pick a time that leaves you an hour's buffer after the drive. Arrive early, because you park on the farm and board a bus to the set.",
        "The tour takes about 2.5 hours, including the coach ride between The Shire's Rest and the set, and covers the whole village at an easy pace, with a drink at the Green Dragon at the end. It is mostly flat but on grass paths, and the weather in the Waikato can turn quickly, so bring a waterproof jacket. There is no camping at the set itself, so plan your night in Matamata or further along the route.",
      ], ["Book before you leave Auckland", "Allow about 2.5 hours for the tour", "Bring a waterproof jacket"]),
      sec("Waitomo: the caves and what else to see", [
        "The Waitomo Caves are limestone caves famous for glowworms, and the main options are a walking tour through the Glowworm Cave, a boat ride under the glowworms, and the longer adventure trips for those who want to abseil or tube through the dark. Tours run all day and the quieter slots are in the early morning. The Waitomo Caves village is small, so book your cave time and your bed ahead.",
        "Away from the caves, Marokopa Falls and Mangapohue Natural Bridge are free walks on the road to the coast, and the Ruakuri track is a short loop through a limestone gorge. Otorohanga, 20 minutes away, has a kiwi house where you can see the native birds. If the weather is wet, the caves are the best option, because you spend the day underground and dry.",
      ], ["Book cave tours and a bed ahead", "Marokopa Falls is a free walk", "Wet day? Do the caves"], {
        caption: "Approximate distances and driving times on the loop, without stops. Check live traffic before you leave.",
        head: ["Leg", "Distance and time", "Notes"],
        rows: [
          ["Auckland to Matamata (Hobbiton)", "About 165 km, 2 hr", "Via the Waikato Expressway"],
          ["Matamata to Waitomo", "About 85 km, 1 hr 30", "Via Te Awamutu and Ōtorohanga"],
          ["Waitomo to Auckland", "About 195 km, 2 hr 30", "Via Hamilton"],
        ],
      }),
      sec("Fuel, food and toilets", [
        "Hamilton is the last big town before both stops, with plenty of fuel and food. Matamata and Te Awamutu have supermarkets, and Ōtorohanga and Te Kūiti have fuel and cafes, so you will not run short. Waitomo village has a small shop and a few places to eat, but it is smaller and pricier than the towns, so stock up beforehand. The resupply guide covers the basics.",
        "Public toilets are at the visitor centres at Hobbiton and Waitomo and at the main towns on the route. The roads between Matamata and Waitomo are quiet and sealed, with the occasional one-lane bridge on the back roads.",
      ], ["Stock up in Hamilton or Te Awamutu", "Waitomo village is small and pricey", "Back roads have one-lane bridges"]),
      sec("Where to stay overnight", [
        "Holiday parks and motels in Matamata, Te Awamutu, Ōtorohanga and Waitomo give you power, showers and a kitchen and take the guesswork out of the night. Waitomo and Hobbiton are busiest from December to February and at Easter, so book early. Our holiday parks guide lists what a powered site usually includes.",
        "For freedom camping, the Waikato and Waitomo district councils set their own rules, and most of the popular spots near the caves are not open to camping. Read the freedom camping rules guide and check the Waikato and King Country hubs before you rely on a roadside spot. There are also a few simple DOC and council campsites in the hills towards Marokopa, which suit campers who are happy with basic facilities.",
      ], ["Book Waitomo early for summer", "Check council rules before freedom camping", "Campsites towards Marokopa are basic"]),
      sec("Planning Auckland to Waitomo and Hobbiton in KiwiCamping", [
        "Matamata, Ōtorohanga and Waitomo all show up in KiwiCamping, an iPhone app with the region's DOC campsites, huts and holiday parks. Add the Hobbiton night and the caves night as stops, and you see how far apart they are and what the weather will do at each. Live traffic and spoken directions are not part of it; your phone's map handles the road.",
        "Tour bookings for Hobbiton and the caves are made with the operators, and DOC campsite bookings stay on DOC's own pages.",
      ], ["Save stops in driving order", "Forecast at each stop", "Book tours with the operators"], undefined, true),
    ],
    sources: [
      { label: "Hobbiton Movie Set: tours and tickets", url: "https://www.hobbitontours.com/" },
      { label: "Waitomo Caves: official visitor site", url: "https://www.waitomo.com/" },
      { label: "Waikato Regional Tourism: Matamata and Hobbiton", url: "https://www.waikatonz.com/" },
      { label: "NZTA Journey Planner (highway conditions and EV chargers)", url: "https://www.journeys.nzta.govt.nz/" },
    ],
  }),
  a({
    slug: "auckland-to-napier-drive-guide",
    title: "Auckland to Napier Road Trip: Routes, Stops and Where to Camp",
    description: "Auckland to Napier by road: about 430 km and 5.5 to 6 hours via Taupō and the Napier-Taupō road, with a Rotorua alternative, fuel stops and camping around Hawke's Bay.",
    category: "Road trips",
    region: "Hawke's Bay",
    places: ["Auckland", "Taupō", "Napier", "Hastings", "Havelock North", "Cape Kidnappers"],
    imageAlt: "Pastel Art Deco buildings on a street in the centre of Napier",
    related: ["wellington-to-napier-drive-guide", "auckland-to-taupo-drive-guide", "north-island-two-week-road-trip", "east-cape-road-trip", "holiday-parks-new-zealand-guide", "new-zealand-driving-day-planner"],
    hubs: ["camping/hawkes-bay", "freedom-camping/hawkes-bay", "camping/central-north-island"],
    intro:
      "Auckland to Napier is about 430 km, and the drive takes 5.5 to 6 hours without stops, which is a long day or an easy two. The usual route runs down State Highway 1 to Taupō, then takes the Napier-Taupō road (State Highway 5) across the central plateau to the coast. A second route goes by Rotorua and Taupō and adds a night of hot springs. Below are the two routes, where to stop, fuel on the empty section, and where to camp when you reach Hawke's Bay.",
    sections: [
      sec("The route and the timing", [
        "From Auckland, follow State Highway 1 to Taupō as in the Auckland to Taupō guide, about 275 km and 3.5 hours. At Taupō turn onto State Highway 5, the Napier-Taupō road, which climbs through forestry and open tussock before dropping through the Esk Valley into Hawke's Bay. The Taupō to Napier leg is about 145 km and takes just over 2 hours, which makes the total about 5.5 to 6 hours of driving.",
        "The other way runs through Rotorua. Leave State Highway 1 at Tīrau, follow State Highway 5 to Rotorua and carry on south on the same highway to Taupō and Napier. It adds around 40 minutes and a very good reason to stop: the geothermal parks, the redwoods and the lake. Whichever way you go, leave Auckland early to beat the traffic over the Bombay Hills.",
      ], ["About 430 km and 5.5 to 6 hours", "Taupō to Napier is about 145 km", "Rotorua route adds around 40 minutes"]),
      sec("Where to break the journey", [
        "Taupō is the natural halfway stop, with a lakeside walk, the Huka Falls and hot pools, and it is a sensible place to refuel. If you want a shorter second day, spend the night at Taupō or Rotorua and arrive in Napier by lunchtime.",
        "The Napier-Taupō road has some very good views and a few places to pull over, including the Waipunga Falls lookout, a short walk from the road. There is very little between Taupō and the Esk Valley, so use the lookouts and rest areas for a break rather than expecting a cafe. The final descent into Hawke's Bay is steep and winding, and trucks are slow, so leave plenty of room.",
      ], ["Taupō is the natural halfway stop", "Waipunga Falls is a short roadside walk", "The descent is steep and slow for trucks"], {
        caption: "Approximate distances and driving times on the main route, without stops. Check live traffic before you leave.",
        head: ["Leg", "Distance and time", "Notes"],
        rows: [
          ["Auckland to Taupō", "About 275 km, 3 hr 30", "State Highway 1"],
          ["Taupō to Napier", "About 145 km, 2 hr 10", "State Highway 5, the Napier-Taupō road"],
          ["Napier to Hastings", "About 20 km, 20 min", "Wine and orchards"],
        ],
      }),
      sec("Fuel, food and conditions", [
        "Fill the tank at Taupō before you turn onto the Napier-Taupō road. There is little or no fuel on the road itself, and cell coverage is patchy in places, so download your maps first. The road is sealed and in good condition, but it crosses high ground and can have frost or snow in winter. Check the NZTA Journey Planner for closures, and read the winter driving guide before an early or late season trip.",
        "In Napier, the city centre has everything you need, and Hastings and Havelock North have more supermarkets, bakeries and farm stalls. Hawke's Bay is orchard and wine country, and the roadside fruit stalls in summer are a good way to restock. See the resupply guide for the basics.",
      ], ["Fill up at Taupō before the plateau", "Download maps before the plateau", "Frost and snow are possible in winter"]),
      sec("What to do in Napier and Hawke's Bay", [
        "Napier rebuilt after the 1931 earthquake in Art Deco style, and the walk around the centre is the easy first stop, followed by a stroll along Marine Parade. The wineries around Hastings and Havelock North are a short drive away, and the cycle trails through the vineyards suit a day off the road. Te Mata Peak above Havelock North has a sealed road to the top and a view over the whole bay.",
        "Cape Kidnappers is the other well-known trip, a walk or a tractor ride along the beach to a gannet colony that is busiest from spring to summer. The walk depends on the tide, so check the tide table before you go. If you plan to carry on to Wellington, the Wellington to Napier drive guide covers the road in the other direction.",
      ], ["Art Deco walk in the centre", "Te Mata Peak for the view", "Cape Kidnappers depends on the tide"]),
      sec("Where to camp in Hawke's Bay", [
        "Holiday parks in Napier, Hastings and Havelock North offer power, showers and a kitchen and are the easy choice, though they book out in January and during the wine and food events. The holiday parks guide explains what to expect.",
        "Freedom camping in the Napier and Hastings areas is restricted to a few designated sites, and most of the waterfront is closed to overnight stays. The Hawke's Bay freedom camping hub lists the current areas, and the council's own pages are the final word on the day. DOC runs some campsites in the hills towards Taupō and Te Urewera, but for the bay itself you will probably end up in a park.",
      ], ["Book holiday parks for January", "Most waterfront is closed to camping", "Check the council's pages on the day"]),
      sec("Planning Auckland to Napier in KiwiCamping", [
        "Between Taupō and Hawke's Bay the KiwiCamping map is dense with holiday parks, DOC campsites and huts. Pick a stop on each side of the Napier–Taupō road, order them as a trip, and the app gives the distance between them plus a forecast for each, worth a look before that exposed stretch. When you are behind the wheel, switch to a navigation app; KiwiCamping does not route you.",
        "DOC bookings stay on DOC's own booking pages.",
      ], ["Save stops in driving order", "Forecast at each stop", "Use your maps app for directions"], undefined, true),
    ],
    sources: [
      { label: "Love Taupō: getting to Taupō and around (driving times)", url: "https://www.lovetaupo.com/en/plan/getting-here-around/" },
      { label: "Hawke's Bay Tourism: Napier", url: "https://www.hawkesbaynz.com/" },
      { label: "Art Deco Napier: the 1931 earthquake and rebuild", url: "https://www.artdeconapier.com/" },
      { label: "NZTA Journey Planner (highway conditions and EV chargers)", url: "https://www.journeys.nzta.govt.nz/" },
    ],
  }),
  a({
    slug: "auckland-to-new-plymouth-drive-guide",
    title: "Auckland to New Plymouth Road Trip: Route, Stops and Camping",
    description: "Auckland to New Plymouth by road: about 370 km and 5 to 5.5 hours on State Highways 1 and 3 through Waitomo, the Awakino Gorge and the Taranaki coast, with stops and camping.",
    category: "Road trips",
    region: "Taranaki",
    places: ["Auckland", "Hamilton", "Te Kūiti", "Awakino", "Mōkau", "Urenui", "New Plymouth"],
    imageAlt: "Snow-dusted Mount Taranaki rising above green farmland under a clear sky",
    related: ["taranaki-forgotten-world-highway", "freedom-camping-new-plymouth-2026", "auckland-to-waitomo-hobbiton-drive-guide", "north-island-two-week-road-trip", "holiday-parks-new-zealand-guide", "new-zealand-driving-day-planner"],
    hubs: ["freedom-camping/new-plymouth", "huts/taranaki", "freedom-camping/king-country"],
    intro:
      "Auckland to New Plymouth is about 370 km and takes around 5 to 5.5 hours without stops, down State Highway 1 to Hamilton and then State Highway 3 through Te Awamutu, Te Kūiti and the Awakino Gorge to the Taranaki coast. It is a long day, so most people split it with a night at Waitomo or on the coast. Below are the route, the stops that earn a break, fuel, a note on the Mt Messenger section, and where to camp around the mountain.",
    sections: [
      sec("The route and how long it takes", [
        "Take State Highway 1 south to Hamilton, then State Highway 3 through Te Awamutu and Ōtorohanga to Te Kūiti, where the road swings west. From Te Kūiti it follows the Mōkau River through the Awakino Gorge to the coast, runs south along the shoreline past Mōkau and Urenui, and arrives in New Plymouth with Mount Taranaki ahead of you. Allow 5 to 5.5 hours of driving.",
        "The gorge and the coast road are narrow and winding, with heavy trucks, and you cannot overtake in many places, so the time on a map is a minimum. Leave Auckland by 8 am to arrive in the afternoon, and do not plan to cover the last stretch in the dark.",
      ], ["About 370 km and 5 to 5.5 hours", "The gorge is slow, narrow and winding", "Do not drive the last stretch in the dark"]),
      sec("A note on Mt Messenger", [
        "State Highway 3 north of Urenui climbs over Mt Messenger, a steep and winding section that has long been a bottleneck. NZTA is building the Mt Messenger Bypass to replace it with a new route and tunnel, so the road you drive may be the old climb or the new bypass depending on when you go. The old road has been closed more than once by slips and flooding.",
        "Check the NZTA Journey Planner for the current state of the road before you leave, and be ready to wait for a single lane if work or a slip is under way. If the road is closed, the alternative is a long detour through Whanganui or the Forgotten World Highway, which is slow but a trip in its own right.",
      ], ["Check the Journey Planner before you leave", "Expect delays at Mt Messenger", "The Forgotten World Highway is the long detour"]),
      sec("Stops along the way", [
        "Hamilton and Te Awamutu are the fuel and food breaks, and Ōtorohanga has the kiwi house and a handful of cafes. Waitomo is about 20 minutes off the highway if you want to see the caves, and the Waitomo guide shows how to fit them in. Te Kūiti, the shearing capital, makes a good lunch stop before the gorge.",
        "In the gorge itself, Awakino and Mōkau are small coastal settlements with a cafe and a pub, and the Mōkau Museum is a short stop. Closer to New Plymouth the Three Sisters and Elephant Rock at Tongaporutu are a short walk on the beach at low tide, so check the tide table before you set out.",
      ], ["Hamilton and Te Awamutu for fuel", "Waitomo is about 20 minutes off the road", "Three Sisters is a low-tide walk"], {
        caption: "Approximate distances and driving times from central Auckland, without stops. Check live traffic before you leave.",
        head: ["Stop", "From Auckland", "What it is good for"],
        rows: [
          ["Hamilton", "About 125 km, 1 hr 30", "Fuel and food"],
          ["Te Kūiti", "About 220 km, 3 hr", "Lunch before the gorge"],
          ["Awakino and Mōkau", "About 290 km, 4 hr", "Coast and the gorge exit"],
          ["New Plymouth", "About 370 km, 5 hr 15", "City, coast and the mountain"],
        ],
      }),
      sec("Fuel, food and toilets", [
        "Fill up in Hamilton, Te Awamutu or Te Kūiti. Beyond Te Kūiti fuel is limited until you reach the New Plymouth area, so do not run the tank down. Awakino and Mōkau have cafes, and Urenui has a small shop, but supplies are limited, so shop in Hamilton or Te Awamutu.",
        "Public toilets are at Te Kūiti, Awakino, Mōkau and Urenui, and at some of the lookout stops along the highway. Cell coverage is patchy in the gorge. Stock up in Hamilton or Te Kūiti; the resupply guide has a campervan shopping list.",
      ], ["Fuel in Te Kūiti before the gorge", "Coastal cafes are small", "Patchy cell coverage in the gorge"]),
      sec("New Plymouth and Mount Taranaki", [
        "New Plymouth has a coastal walkway that runs for kilometres along the waterfront past the Te Rewa Rewa Bridge, Pukekura Park in the middle of town and the Len Lye Centre. The mountain is the reason most people come, and Egmont National Park has short walks from the North Egmont visitor centre and Dawson Falls, and the longer Pouakai Crossing for those with a day to spare.",
        "Mountain weather changes fast, and the summit and upper tracks need proper gear and a check with the visitor centre first. For a gentler day, take the Pouakai Tarns walk for the famous reflection of the cone on a still morning, or drive the loop around the base of the mountain.",
      ], ["Coastal walkway for an easy morning", "North Egmont and Dawson Falls for short walks", "Mountain weather changes quickly"]),
      sec("Where to camp around Taranaki", [
        "Holiday parks and motor camps in New Plymouth, Oakura and Ōpunake give you power, showers and a kitchen, and the ones near the coast book out in summer. The holiday parks guide explains what to expect. DOC runs campsites in Egmont National Park, which are simple and close to the tracks.",
        "New Plymouth District Council has a handful of freedom camping areas for self-contained vehicles, and the beaches closest to the city are mostly closed. The New Plymouth freedom camping guide and the hub list the sites, and the council's own pages are the final word on the day. Booking is wise in summer.",
      ], ["Holiday parks book out in summer", "DOC campsites in Egmont National Park", "Check the council's pages on the day"]),
      sec("Planning Auckland to New Plymouth in KiwiCamping", [
        "KiwiCamping covers the camps around Egmont National Park and the Taranaki coast, from DOC sites to holiday parks with power. Lay out the Waitomo, Mōkau and New Plymouth nights as one trip to read each leg's distance and the mountain's forecast at every stop. For the actual driving and any slips on State Highway 3, check a maps app and the NZTA Journey Planner.",
        "DOC bookings stay on DOC's own booking pages.",
      ], ["Save stops in driving order", "Forecast at each stop", "Use your maps app for directions"], undefined, true),
    ],
    sources: [
      { label: "NZTA: Mt Messenger Bypass project", url: "https://nzta.govt.nz/projects/mt-messenger-bypass" },
      { label: "NZTA Journey Planner (highway conditions and EV chargers)", url: "https://www.journeys.nzta.govt.nz/" },
      { label: "DOC: Egmont National Park", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/taranaki/places/egmont-national-park/" },
      { label: "Venture Taranaki: visit Taranaki", url: "https://www.taranaki.co.nz/" },
    ],
  }),
  a({
    slug: "christchurch-to-franz-josef-drive-guide",
    title: "Christchurch to Franz Josef Road Trip: Arthur's Pass and the West Coast",
    description: "Christchurch to Franz Josef by road: about 430 km and 6 to 6.5 hours over Arthur's Pass and down the West Coast, with stops, fuel, winter notes and where to camp.",
    category: "Road trips",
    region: "West Coast",
    places: ["Christchurch", "Arthur's Pass", "Otira", "Hokitika", "Ross", "Franz Josef"],
    imageAlt: "Franz Josef Glacier curving down a steep valley between forested mountain walls",
    related: ["arthurs-pass-camping-route", "west-coast-south-island-road-trip", "wanaka-haast-pass-route", "south-island-two-week-road-trip", "winter-driving-new-zealand-campervan", "new-zealand-driving-day-planner"],
    hubs: ["camping/west-coast", "freedom-camping/south-westland", "camping/canterbury"],
    intro:
      "Christchurch to Franz Josef is about 430 km and takes 6 to 6.5 hours without stops, over Arthur's Pass on State Highway 73 and then south down the West Coast on State Highway 6. It is one of the great South Island drives, with braided rivers, alpine passes and rainforest, and it is best split over two days. Below are the route and timing, the stops, fuel on the Coast, the winter and weather notes, and where to camp when you reach the glaciers.",
    sections: [
      sec("The route and how long it takes", [
        "Leave Christchurch on State Highway 73 and head west across the Canterbury Plains to Springfield and Porters Pass, then through the Waimakariri Gorge to Arthur's Pass village, about 2 hours from the city. The road then crosses the pass and drops down the Otira Gorge to the West Coast, where you turn south on State Highway 6 through Kumara Junction, Hokitika and Ross to Franz Josef. The total is around 430 km and 6 to 6.5 hours of driving.",
        "The drive is slow in places, with a steep descent through the Otira Gorge and many one-lane bridges on the Coast, and it is a mistake to plan it as a single sprint. A night on the way, at Arthur's Pass or Hokitika, makes it a pleasure rather than a slog. The Arthur's Pass guide covers the pass in detail.",
      ], ["About 430 km and 6 to 6.5 hours", "Arthur's Pass is about 2 hours from Christchurch", "Split it with a night on the way"]),
      sec("Stops worth making", [
        "Castle Hill and the Waimakariri Gorge viewpoint are quick stops on the way up, and Arthur's Pass village has short walks to Devils Punchbowl Falls and a visitor centre where you can check the weather. Keas, the alpine parrots, hang around the car parks near the pass and will take anything left outside, so keep food and shoes inside the vehicle.",
        "On the West Coast side, Hokitika has a good main street and the nearby Hokitika Gorge is a turquoise river with a short walk to a swing bridge. Further south, Lake Mahinapua and the old gold-mining town of Ross are quiet stops, and Franz Josef is the base for the glacier. The Pancake Rocks at Punakaiki are in the opposite direction and need a separate trip north.",
      ], ["Keep food inside the vehicle near the pass", "Hokitika Gorge is worth the short detour", "Check the weather at Arthur's Pass"], {
        caption: "Approximate distances and driving times from central Christchurch, without stops. Check live traffic before you leave.",
        head: ["Stop", "From Christchurch", "What it is good for"],
        rows: [
          ["Springfield", "About 80 km, 1 hr", "Fuel and coffee before the pass"],
          ["Arthur's Pass village", "About 155 km, 2 hr", "Walks and the visitor centre"],
          ["Hokitika", "About 290 km, 4 hr", "Gorge, greenstone and a night's stay"],
          ["Franz Josef", "About 430 km, 6 hr", "The glacier valley"],
        ],
      }),
      sec("Fuel, food and conditions", [
        "Fill up in Christchurch or Springfield before the pass. There is fuel at Arthur's Pass village but at a premium, and again at Hokitika, Ross and Franz Josef, so you will not run dry but you should not let the tank get low. Food is more limited on the Coast, with small shops and a few cafes, so shop in Christchurch or Greymouth if you can.",
        "The West Coast gets a lot of rain, and Arthur's Pass can have snow or ice in winter, and slips and flooding sometimes close the roads. Check the NZTA Journey Planner before you set out, and read the winter driving guide and the severe weather guide if you are travelling in cold or wet months. Sandflies are bad on the Coast, so carry repellent.",
      ], ["Fuel at Springfield, Hokitika or Ross", "Shop before the Coast", "Check closures in winter and heavy rain"]),
      sec("Franz Josef and the glacier", [
        "The Franz Josef Glacier Valley walk takes you through rainforest and along the river to a viewpoint, and the glacier has retreated a long way in recent decades, so the terminal view is not what the old photos show. Walking on the ice is only possible with a guided trip, usually by helicopter. DOC posts the track status, and the valley is closed after heavy rain or slips, so check before you go.",
        "On a clear day the scenic flights and the walks to Roberts Point or Sentinel Rock are the popular options, and on a wet one the hot pools in town are the standard fallback. The township is small, with a handful of cafes and supermarkets, and Fox Glacier is another 25 minutes south if you want a second look.",
      ], ["Check DOC track status before you go", "Guided trips only on the ice", "Hot pools for wet days"]),
      sec("Where to camp", [
        "Holiday parks in Franz Josef, Hokitika and Greymouth offer power, showers and a kitchen and are the easiest choice, but they fill in summer, so book ahead. For what you get at a Coast holiday park, from kitchens to dump points, see the holiday parks guide. DOC runs campsites near Arthur's Pass and along the Coast, from basic sites to larger ones with toilets and water.",
        "Freedom camping on the Coast is restricted. Westland District Council has specific areas for certified self-contained vehicles, and many roadside spots are closed. The Westland freedom camping guide and the South Westland hub list the current sites. The sandflies are fierce at night, so a mesh screen or a repellent is useful.",
      ], ["Book holiday parks in summer", "DOC campsites near Arthur's Pass", "Sandflies are fierce at night"]),
      sec("Planning Christchurch to Franz Josef in KiwiCamping", [
        "Arthur's Pass and the West Coast are well mapped in KiwiCamping, with DOC campsites, huts and the holiday parks at Hokitika and Franz Josef. A trip list of your nights shows how far each hop is and the forecast for every stop, useful when the Coast rain sets in. The app is not a sat nav, and the pass's road status comes from the NZTA Journey Planner.",
        "DOC bookings stay on DOC's own booking pages.",
      ], ["Save stops in driving order", "Forecast at each stop", "Use your maps app for directions"], undefined, true),
    ],
    sources: [
      { label: "DOC: Arthur's Pass National Park", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/arthurs-pass-national-park/" },
      { label: "DOC: Westland Tai Poutini National Park", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/west-coast/places/westland-tai-poutini-national-park/" },
      { label: "Tourism West Coast: plan your trip", url: "https://www.westcoast.co.nz/" },
      { label: "NZTA Journey Planner (highway conditions and EV chargers)", url: "https://www.journeys.nzta.govt.nz/" },
    ],
  }),
  a({
    slug: "christchurch-to-kaikoura-drive-guide",
    title: "Christchurch to Kaikōura Road Trip: Route, Stops and Camping",
    description: "Christchurch to Kaikōura by road: about 180 km and 2.5 to 3 hours on State Highway 1 through Waipara and the coast, with whales, seals, fuel and where to camp.",
    category: "Road trips",
    region: "Canterbury",
    places: ["Christchurch", "Waipara", "Cheviot", "Kaikōura"],
    imageAlt: "The Kaikōura coast, with a rocky shoreline and the Seaward Kaikōura Range rising behind",
    related: ["picton-kaikoura-christchurch-route", "christchurch-to-hanmer-springs-drive-guide", "south-island-two-week-road-trip", "freedom-camping-christchurch-2026", "holiday-parks-new-zealand-guide", "new-zealand-driving-day-planner"],
    hubs: ["camping/canterbury", "freedom-camping/north-canterbury", "camping/marlborough"],
    intro:
      "Christchurch to Kaikōura is about 180 km and takes 2.5 to 3 hours on State Highway 1, which makes it an easy overnight trip and the first leg for anyone heading on to Picton and the ferry. The road runs north through the Waipara wine region, over rolling farmland, then drops to the coast for the last stretch with the sea on one side and the mountains on the other. Below are the route, the stops, fuel, what to do in Kaikōura and where to camp. If you are travelling the other way, the Picton to Christchurch guide picks up from the north.",
    sections: [
      sec("The route and how long it takes", [
        "Take State Highway 1 north out of Christchurch through Amberley and Waipara, then past Cheviot and Parnassus to the coast at Oaro, and on to Kaikōura. It is about 180 km and 2.5 to 3 hours with no stops. The last 50 km hugs the coastline, with narrow sections, tunnels and bridges that were rebuilt after the 2016 earthquake.",
        "Give yourself extra time for the coast. Traffic can bunch up behind trucks, and there are few places to overtake. Roadworks and slips can add delays, and the highway is closed occasionally in severe weather, so check the NZTA Journey Planner before you leave.",
      ], ["About 180 km and 2.5 to 3 hours", "The coast section is slow and narrow", "Check closures in bad weather"]),
      sec("Stops on the way", [
        "Waipara is the first stop, with cellar doors, cafes and the Waipara Valley vineyards a short drive off the highway. Amberley has a bakery and shops, and Cheviot is a small farming town with a pub and a petrol station. In the last stretch, seal colonies lie on the rocks beside the road, and there are pull-offs where you can watch them safely from a distance.",
        "At Kaikōura itself, the seal colony at Ōhau Point, the Peninsula Walkway and the lookout at the end of Fyffe Quay are all short, free stops. Crayfish, the town's namesake, is sold from roadside caravans on the coast, and it is the thing to eat. The Picton to Christchurch guide has more on the northern end of the coast.",
      ], ["Waipara for wine and lunch", "Pull off to watch the seals", "Crayfish from the roadside caravans"], {
        caption: "Approximate distances and driving times from central Christchurch, without stops. Check live traffic before you leave.",
        head: ["Stop", "From Christchurch", "What it is good for"],
        rows: [
          ["Amberley", "About 45 km, 40 min", "Bakery and fuel"],
          ["Waipara", "About 65 km, 55 min", "Wine and lunch"],
          ["Cheviot", "About 110 km, 1 hr 20", "Fuel and a quick break"],
          ["Kaikōura", "About 180 km, 2 hr 40", "Whales, seals and the peninsula"],
        ],
      }),
      sec("Fuel, food and toilets", [
        "Fill up in Christchurch, Amberley or Cheviot. Kaikōura has fuel, supermarkets and plenty of cafes and restaurants, so you can restock when you arrive. There are public toilets at Waipara, Cheviot, the coastal lookouts and in Kaikōura.",
        "Cell coverage is patchy on the coast, so download your maps before you set out. Kaikōura and Cheviot have EV charging, and the NZTA Journey Planner maps the chargers along State Highway 1. For a full campervan shop, see the resupply guide.",
      ], ["Fuel in Amberley or Cheviot", "Restock in Kaikōura", "Download maps before the coast"]),
      sec("What to do in Kaikōura", [
        "Whale watching is the headline, and the boat trips run all year, depending on the sea conditions. Swimming with dolphins and seals is run by separate operators, and both book out in summer, so reserve before you arrive. If you prefer to stay dry, the Peninsula Walkway loops around the headland and passes a colony of fur seals, and the walk takes a few hours.",
        "On a clear day the views of the Seaward Kaikōura Range, with snow into spring, are worth a drive to a lookout. The seals at Ōhau Point and the stream where pups gather are an easy stop on the way north, and the crayfish stalls are open most days. Keep a safe distance from the seals, because they can be aggressive when they feel cornered.",
      ], ["Book boat trips before you arrive", "Peninsula Walkway for a dry day", "Keep your distance from the seals"]),
      sec("Where to camp", [
        "Holiday parks in Kaikōura give you power, showers and a kitchen and are the easy choice, and they book out in summer and at Easter. Booking ahead in summer is wise, and the holiday parks guide covers how that works. DOC runs a few campsites on the coast and in the hills behind, from simple sites to ones with toilets and water.",
        "Freedom camping around Kaikōura is restricted, with a handful of areas for certified self-contained vehicles and most of the waterfront closed. Kaikōura District Council's own pages decide where you can stop; the North Canterbury hub and the freedom camping rules guide summarise them. If you are carrying on to Picton, the Marlborough hub lists the next set of sites.",
      ], ["Book holiday parks in summer", "DOC campsites on the coast", "Check the council's pages on the day"]),
      sec("Planning Christchurch to Kaikōura in KiwiCamping", [
        "Kaikōura's holiday parks, DOC campsites and nearby huts are all in KiwiCamping on the iPhone. Save a night in Kaikōura, maybe one at Goose Bay, and the trip view gives you the kilometres and a coastal forecast for each. For directions and the current state of State Highway 1 along the coast, use your maps app and the NZTA Journey Planner.",
        "DOC bookings stay on DOC's own booking pages.",
      ], ["Save stops in driving order", "Forecast at each stop", "Use your maps app for directions"], undefined, true),
    ],
    sources: [
      { label: "Destination Kaikōura: plan your trip", url: "https://www.kaikoura.co.nz/" },
      { label: "Whale Watch Kaikōura", url: "https://www.whalewatch.co.nz/" },
      { label: "DOC: Kaikōura area", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/" },
      { label: "NZTA Journey Planner (highway conditions and EV chargers)", url: "https://www.journeys.nzta.govt.nz/" },
    ],
  }),
  a({
    slug: "christchurch-to-hanmer-springs-drive-guide",
    title: "Christchurch to Hanmer Springs Road Trip: Route, Stops and Camping",
    description: "Christchurch to Hanmer Springs by road: about 130 km and 1.5 to 2 hours via Waipara and Culverden, with thermal pools, forest walks, winter notes and where to camp.",
    category: "Road trips",
    region: "North Canterbury",
    places: ["Christchurch", "Waipara", "Culverden", "Hanmer Springs"],
    imageAlt: "Autumn trees beside a quiet street in the alpine village of Hanmer Springs with mountains behind",
    related: ["christchurch-to-kaikoura-drive-guide", "arthurs-pass-camping-route", "picton-kaikoura-christchurch-route", "winter-driving-new-zealand-campervan", "holiday-parks-new-zealand-guide", "new-zealand-driving-day-planner"],
    hubs: ["camping/canterbury", "freedom-camping/north-canterbury", "huts/canterbury"],
    intro:
      "Christchurch to Hanmer Springs is about 130 km and takes 1.5 to 2 hours, which makes it the easiest alpine escape from the city and a very good weekend. The road runs north on State Highway 1 to Waipara, then inland on State Highway 7 and State Highway 7A to a village known for its thermal pools, forest walks and quiet streets. Below are the route, the stops, fuel, what to do and where to camp, with the winter notes that matter if you drive in the cold months.",
    sections: [
      sec("The route and how long it takes", [
        "Leave Christchurch on State Highway 1 north through Amberley to Waipara, then turn inland onto State Highway 7 across the plains to Culverden, where State Highway 7A branches off to Hanmer Springs. It is about 130 km and a little under 2 hours. The road is sealed and easy, with long straights and a few slower sections through the hills.",
        "From Hanmer you can carry on across Jacks Pass to the Hurunui and Lewis Pass, a good choice if you are heading to the West Coast without going through Arthur's Pass. The pass roads can have snow or ice in winter, and chains may be required, so check the NZTA Journey Planner and read the winter driving guide before you set off.",
      ], ["About 130 km and 1.5 to 2 hours", "Waipara then State Highway 7", "Snow and ice possible on the passes in winter"]),
      sec("Stops on the way", [
        "Waipara has cellar doors and cafes, and Amberley has a bakery and shops. Culverden is a quiet farming town with fuel and a few places to eat. The Waipara wine region is a good detour if you want to taste on the way, with a designated driver, and the Hurunui district has some pleasant back roads.",
        "The drive itself is the attraction, with the Southern Alps coming into view as you head inland and the Hanmer Basin opening up at the last bend. Allow a quick break at Waikari or Culverden to stretch your legs.",
      ], ["Waipara for wine and lunch", "Culverden for fuel", "Alps appear as you head inland"], {
        caption: "Approximate distances and driving times from central Christchurch, without stops. Check live traffic before you leave.",
        head: ["Stop", "From Christchurch", "What it is good for"],
        rows: [
          ["Amberley", "About 45 km, 40 min", "Bakery and fuel"],
          ["Waipara", "About 65 km, 55 min", "Wine and lunch"],
          ["Culverden", "About 100 km, 1 hr 15", "Fuel and the turn-off"],
          ["Hanmer Springs", "About 130 km, 1 hr 45", "Thermal pools and forest walks"],
        ],
      }),
      sec("Fuel, food and toilets", [
        "Fill up in Christchurch, Amberley or Culverden. Hanmer Springs has a petrol station, a small supermarket and plenty of cafes and restaurants, though prices are higher than in the city. There are public toilets in Hanmer, Culverden and at the larger rest areas on the highway.",
        "Electric campervans can charge in Hanmer Springs and Culverden; the NZTA Journey Planner marks each charger. What to buy before you leave the city is in the resupply guide.",
      ], ["Fuel in Amberley or Culverden", "Hanmer prices are higher", "EV chargers in the larger towns"]),
      sec("What to do in Hanmer Springs", [
        "The thermal pools are the headline, with hot pools of different temperatures, sulphur pools and a spa, and they are open every day. Go early or after dinner to avoid the busiest times, and book ahead on weekends and school holidays.",
        "Beyond the pools, the forest has short walks and mountain bike trails for every level, and the Conical Hill walk gives a view over the village and the basin in about an hour. In winter the nearby ski areas are a day trip, and in summer the Waiau River has rafting and jet boating nearby.",
      ], ["Book the pools on weekends", "Conical Hill is about an hour", "Forest walks and bike trails for every level"]),
      sec("Where to camp", [
        "Holiday parks in Hanmer Springs give you power, showers and a kitchen and are within walking distance of the pools, and they book out in summer, at Easter and on winter weekends. The holiday parks guide has more on facilities and booking. DOC runs campsites in the surrounding hills and towards Lewis Pass, from simple riverside sites to larger ones with toilets.",
        "Freedom camping in Hanmer Springs itself is restricted, and the nearby reserves and roadsides are mostly closed to overnight stays. Hurunui District Council sets the rules in Hanmer, and the North Canterbury hub plus the freedom camping rules guide give the background. If you head up to Lewis Pass, the DOC sites there are a more reliable bet.",
      ], ["Book holiday parks in summer and winter weekends", "DOC campsites towards Lewis Pass", "Check the council's pages on the day"]),
      sec("Planning Christchurch to Hanmer Springs in KiwiCamping", [
        "KiwiCamping shows the camping around Hanmer Springs and over Lewis Pass: holiday parks in the village, DOC campsites in the forest and the huts beyond. Make the Hanmer night a trip stop and you get the distance from Christchurch and a forecast there, handy in the months when snow can reach the pass. Driving directions and chain advice are outside the app, so check the NZTA Journey Planner before you go.",
        "DOC bookings stay on DOC's own booking pages.",
      ], ["Save stops in driving order", "Forecast at each stop", "Use your maps app for directions"], undefined, true),
    ],
    sources: [
      { label: "Visit Hanmer Springs", url: "https://www.hanmersprings.co.nz/" },
      { label: "Hurunui District: visit Hurunui", url: "https://www.visithurunui.co.nz/" },
      { label: "DOC: Canterbury places to go", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/" },
      { label: "NZTA Journey Planner (highway conditions and EV chargers)", url: "https://www.journeys.nzta.govt.nz/" },
    ],
  }),
  a({
    slug: "christchurch-to-te-anau-drive-guide",
    title: "Christchurch to Te Anau Road Trip: A Two-Day Drive to Fiordland",
    description: "Christchurch to Te Anau by road: about 650 km and 8 to 8.5 hours via Lake Tekapo, the Lindis Pass and Queenstown, with a sensible overnight stop, fuel and camping at the Fiordland gateway.",
    category: "Road trips",
    region: "Fiordland",
    places: ["Christchurch", "Lake Tekapo", "Twizel", "Cromwell", "Queenstown", "Te Anau"],
    imageAlt: "Lake Te Anau stretching away to forested hills and mountains under a pale sky",
    related: ["fiordland-camping-road-trip", "kepler-track-camping-2026-27", "south-island-two-week-road-trip", "christchurch-tekapo-aoraki-road-trip", "queenstown-glenorchy-camping", "new-zealand-driving-day-planner"],
    hubs: ["camping/fiordland", "freedom-camping/te-anau", "camping/southland"],
    intro:
      "Christchurch to Te Anau is about 650 km and takes 8 to 8.5 hours of driving, which is too much for one comfortable day, so the sensible plan is two. The route runs inland through Lake Tekapo, Twizel and the Lindis Pass to Queenstown, then south past Lake Wakatipu to the Fiordland gateway. Below are the route and the best place to break the journey, the stops, fuel on the long stretches, and where to camp at Te Anau, the base for Milford Sound, Doubtful Sound and the Kepler Track.",
    sections: [
      sec("The route and where to split it", [
        "Take State Highway 1 south to Temuka, then State Highway 79 and State Highway 8 inland through Geraldine, Fairlie, Burkes Pass, Lake Tekapo and Twizel, and over the Lindis Pass to Cromwell. From Cromwell, follow State Highway 6 to Queenstown and Frankton, then south beside Lake Wakatipu through Kingston and Mossburn to Te Anau. Christchurch to Queenstown is about 6 hours, and Queenstown to Te Anau is another 2 hours.",
        "Splitting the drive is the key. Lake Tekapo or Twizel makes a good first night, about 3 to 4 hours out, with the stars and the lake at Tekapo or the mountain views at Twizel. Queenstown is the other option if you want a longer first day and a shorter second one. The Christchurch to Tekapo and Aoraki guide covers the first half in detail.",
      ], ["About 650 km and 8 to 8.5 hours in all", "Christchurch to Queenstown about 6 hours", "Night at Tekapo or Twizel splits it well"]),
      sec("Stops along the way", [
        "Geraldine and Fairlie are the first coffee and bakery stops, and Burkes Pass is the gateway to the Mackenzie Country. Lake Tekapo has the Church of the Good Shepherd and a very good lakefront, and Lake Pūkaki is the stretch of road with the famous view of Aoraki Mount Cook on a clear day.",
        "The Lindis Pass is the high point, with tawny tussock hills and a lookout. Cromwell has fruit stalls and the Central Otago orchards, and Queenstown is a good place to restock and refuel before the last leg. Between Kingston and Te Anau the road is quiet farmland, with only a few small towns, so plan your breaks.",
      ], ["Pūkaki for the Aoraki view", "Lindis Pass is the high point", "Restock in Queenstown before the last leg"], {
        caption: "Approximate distances and driving times from central Christchurch, without stops. Check live traffic before you leave.",
        head: ["Stop", "From Christchurch", "What it is good for"],
        rows: [
          ["Lake Tekapo", "About 230 km, 3 hr", "Lake, church and stars"],
          ["Twizel", "About 265 km, 3 hr 30", "Fuel and a night's stay"],
          ["Queenstown", "About 480 km, 6 hr", "Restock and fuel"],
          ["Te Anau", "About 650 km, 8 hr", "Fiordland gateway"],
        ],
      }),
      sec("Fuel, food and conditions", [
        "Fill up at Fairlie, Tekapo or Twizel, and again at Cromwell or Queenstown. The stretch from Queenstown to Te Anau has a few places to stop but little in the way of choice, so top up in Queenstown and stock up for Fiordland there, where the supermarkets are bigger than in Te Anau. Shops thin out past Fairlie, and the resupply guide explains what to buy in Christchurch first.",
        "The Lindis Pass and the Mackenzie Country can have snow and ice in winter, and the highways occasionally close. Check the NZTA Journey Planner before you leave and read the winter driving guide if you are travelling in cold months. In summer the roads are busy with campervans, and the one-lane bridges and gravel sections need a bit of care.",
      ], ["Fuel at Tekapo, Twizel and Queenstown", "Supermarkets are bigger in Queenstown", "Snow possible at the Lindis in winter"]),
      sec("Te Anau and Fiordland", [
        "Te Anau is the base for the Milford Road, which runs 120 km north to Milford Sound through the Eglinton Valley, the Homer Tunnel and some of the best scenery in the country. Milford is about 2 to 2.5 hours each way without stops, so plan a full day, or take a cruise from Te Anau and let someone else drive. Doubtful Sound leaves from Manapōuri, 20 minutes from Te Anau, and takes a full day.",
        "The Kepler Track is a Great Walk that starts at Te Anau, and the Kepler guide covers the huts and campsites and how to book. The Te Anau Glowworm Caves are across the lake, and the lakefront walk suits an evening. Weather in Fiordland is very wet and changeable, so check the forecast and allow a spare day.",
      ], ["Milford is about 2 to 2.5 hours each way", "Doubtful Sound leaves from Manapōuri", "Book the Kepler Track early for summer"]),
      sec("Where to camp at Te Anau", [
        "Holiday parks in Te Anau give you power, showers and a kitchen and are the easy choice. They fill in summer and over school holidays, so book ahead. Te Anau fills up in summer, so read the holiday parks guide on booking early. DOC runs a series of simple campsites along the Milford Road and around the lake, many with toilets and water and some with a nightly fee.",
        "Freedom camping around Te Anau is heavily restricted, and most of the lakefront and the roadside areas are closed to overnight stays. Southland District Council and DOC set the rules here; read the Te Anau hub and the freedom camping rules guide, then check the council page before you park. The sandflies in Fiordland are fierce, so carry repellent and a mesh screen.",
      ], ["Book holiday parks in summer", "DOC campsites along the Milford Road", "Sandflies are fierce"]),
      sec("Planning Christchurch to Te Anau in KiwiCamping", [
        "From Te Anau up the Milford Road, KiwiCamping maps the DOC campsites, huts and holiday parks the Fiordland trip depends on. Put the Tekapo, Te Anau and Milford Road nights in order and the app lists each leg's distance and a forecast per stop, which you will want in Fiordland. It will not navigate or show the avalanche-season road status; the NZTA Journey Planner does that.",
        "DOC bookings stay on DOC's own booking pages.",
      ], ["Save stops in driving order", "Forecast at each stop", "Use your maps app for directions"], undefined, true),
    ],
    sources: [
      { label: "DOC: Fiordland National Park", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/" },
      { label: "Fiordland Tourism: plan your trip", url: "https://www.fiordland.org.nz/" },
      { label: "Visit Mackenzie: getting here", url: "https://www.mackenzienz.com/" },
      { label: "NZTA Journey Planner (highway conditions and EV chargers)", url: "https://www.journeys.nzta.govt.nz/" },
    ],
  }),
  a({
    slug: "one-week-campervan-itinerary-new-zealand",
    title: "1 Week Campervan Itinerary New Zealand: A North Island Loop",
    description: "A 7-day New Zealand campervan itinerary: a North Island loop from Auckland through Waitomo, Rotorua and Taupō with short drives, rest time and where to camp each night.",
    category: "Road trips",
    region: "North Island",
    places: ["Auckland", "Waitomo", "Rotorua", "Taupō", "Tauranga", "Hahei"],
    imageAlt: "Champagne Pool at Wai-O-Tapu, an orange-rimmed geothermal pool under steam",
    related: ["10-day-campervan-itinerary-new-zealand", "two-week-camper-itinerary-new-zealand", "north-island-two-week-road-trip", "new-zealand-driving-day-planner", "campervan-budget-new-zealand", "holiday-parks-new-zealand-guide"],
    hubs: ["camping/waikato", "camping/central-north-island", "camping/bay-of-plenty"],
    intro:
      "One week is enough to see a good slice of New Zealand if you pick one island and keep the drives short. This 7-day campervan itinerary is a North Island loop from Auckland: caves and Hobbiton, Rotorua's geothermal parks, Lake Taupō, the Bay of Plenty coast and a last night on the Coromandel, with no day longer than about four hours behind the wheel. Below are the day-by-day plan, how to pick a vehicle and a pick-up point, what to book first, and the version for the South Island.",
    sections: [
      sec("Before you go: pick one island", [
        "Seven days is a short time in New Zealand, and the biggest mistake is trying to cross Cook Strait. The ferry day alone eats most of a day, and the South Island needs at least ten days to feel unhurried. Pick the North Island for a first week if you land in Auckland, and keep the South Island for a trip of ten days or more.",
        "Pick up and drop off at the same place to avoid a one-way fee, and book the vehicle and your first and last nights before you leave home. The campervan budget guide shows what a week costs, and the driving day planner helps you check that each day is realistic for your vehicle.",
      ], ["One island for a one-week trip", "Return the vehicle where you collected it", "Book the first and last nights early"]),
      sec("Days 1 to 3: Waitomo, Hobbiton and Rotorua", [
        "Day 1: collect the vehicle in Auckland, stock up and drive south through the Waikato to Hobbiton, about two hours away. Book the tour ahead and spend the night around Matamata. Day 2: cross to Waitomo for the caves, which take a couple of hours, then drive to Rotorua, about 2 hours, for a night at a holiday park with thermal pools. The Auckland to Waitomo and Hobbiton guide has the details for these two days.",
        "Day 3: spend the day in Rotorua. The geothermal parks, the redwoods and the lakefront all deserve time, and the Māori cultural experiences in the evening are worth booking. Treat geothermal fences as firm boundaries, and keep a second night in Rotorua if the weather turns wet.",
      ], ["Day 1: Hobbiton, night in Matamata", "Day 2: Waitomo caves, night in Rotorua", "Day 3: a full day in Rotorua"]),
      sec("Days 4 to 7: Taupō, the coast and the Coromandel", [
        "Day 4: drive an hour south to Taupō for the lake, Huka Falls and a hot pool, and spend the night there. The Auckland to Taupō guide covers the stops and the camping rules. Day 5: head north-east to Tauranga and Mount Maunganui, about two hours, and climb Mauao for sunset.",
        "Day 6: cross to the Coromandel via Waihi and Karangahake Gorge, and spend the night near Hahei or Whitianga. Day 7: walk to Cathedral Cove if access allows, then drive back to Auckland, about three hours, leaving a buffer before any flight. The Coromandel to Rotorua guide has more on the peninsula.",
      ], ["Day 4: Taupō and Huka Falls", "Day 5: Tauranga and Mauao", "Day 6 and 7: Coromandel and home"], {
        caption: "The loop at a glance, with approximate driving times for each day. Check live traffic before you leave.",
        head: ["Day", "Route", "Driving"],
        rows: [
          ["1", "Auckland to Matamata (Hobbiton)", "About 2 hours"],
          ["2", "Matamata to Waitomo to Rotorua", "About 3 hours"],
          ["3", "Rotorua, no driving", "Local only"],
          ["4", "Rotorua to Taupō", "About 1 hour"],
          ["5", "Taupō to Tauranga", "About 2.5 hours"],
          ["6", "Tauranga to the Coromandel", "About 2.5 hours"],
          ["7", "Coromandel to Auckland", "About 3 hours"],
        ],
      }),
      sec("Where to sleep each night", [
        "Holiday parks are the easy choice in Rotorua, Taupō and Tauranga, with power, showers and kitchens, and they book out in summer and on long weekends, so reserve each one; our holiday parks guide covers what a powered site includes. On the Coromandel, the east coast campgrounds near Hahei fill over Christmas and January, often booked months ahead.",
        "Freedom camping is more limited than people expect, and most popular spots near the towns on this loop are closed or restricted. The freedom camping rules guide and the green warrant guide explain what applies, and each council's own map is the final word. A vehicle that is not certified self-contained has very few options.",
      ], ["Book every holiday park in summer", "Coromandel beaches fill at Christmas", "Check each council's map for freedom camping"]),
      sec("The South Island version", [
        "If you land in Christchurch, the same one-week idea works in the south. Drive to Lake Tekapo and Aoraki Mount Cook on days 1 and 2, cross the Lindis Pass to Wānaka and Queenstown on days 3 and 4, take a day trip to Milford Sound or Te Anau on day 5, then drive back to Christchurch over two days. The Christchurch to Tekapo and Aoraki guide and the Christchurch to Te Anau guide cover most of this.",
        "The South Island drives are longer and the weather less forgiving, so take the ten-day version if you can. The 10-day campervan itinerary adds the West Coast and Arthur's Pass without rushing the days.",
      ], ["Christchurch to Tekapo and Aoraki first", "Lindis Pass to Wānaka and Queenstown", "Take ten days if you can"]),
      sec("Planning your week in KiwiCamping", [
        "For a week in the upper North Island, KiwiCamping keeps the DOC campsites, huts and holiday parks from the Coromandel to Taupō on one iPhone map. Add each night in order and the trip view gives the kilometres between them and a forecast per stop, enough to tell whether the Hahei day or the Rotorua day should come first. For turn-by-turn driving and roadworks, rely on your maps app and the NZTA Journey Planner.",
        "DOC campsites are booked on DOC's site, and each holiday park handles its own reservations directly.",
      ], ["Save stops in driving order", "Forecast at each stop", "Use your maps app for directions"], undefined, true),
    ],
    sources: [
      { label: "Tourism New Zealand: plan your trip", url: "https://www.newzealand.com/" },
      { label: "DOC: places to go in the Central North Island", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/central-north-island/" },
      { label: "NZTA Journey Planner (highway conditions and EV chargers)", url: "https://www.journeys.nzta.govt.nz/" },
    ],
  }),
  a({
    slug: "10-day-campervan-itinerary-new-zealand",
    title: "10 Day Campervan Itinerary New Zealand: A South Island Loop",
    description: "A 10-day New Zealand campervan itinerary: a South Island loop from Christchurch through Tekapo, Queenstown, Fiordland, the West Coast and Arthur's Pass, with drive times and where to camp.",
    category: "Road trips",
    region: "South Island",
    places: ["Christchurch", "Lake Tekapo", "Wānaka", "Queenstown", "Te Anau", "Franz Josef", "Arthur's Pass"],
    imageAlt: "A road crossing tawny tussock hills in the Lindis Pass under a blue sky",
    related: ["one-week-campervan-itinerary-new-zealand", "two-week-camper-itinerary-new-zealand", "south-island-two-week-road-trip", "christchurch-to-te-anau-drive-guide", "christchurch-to-franz-josef-drive-guide", "new-zealand-driving-day-planner"],
    hubs: ["camping/canterbury", "camping/otago", "camping/west-coast"],
    intro:
      "Ten days is the shortest time that makes a South Island loop feel unhurried. This itinerary starts and ends in Christchurch and runs through Lake Tekapo and Aoraki Mount Cook, over the Lindis Pass to Wānaka and Queenstown, down to Te Anau for Fiordland, back over Haast Pass to the glaciers, and across Arthur's Pass home, with one rest day and no leg over about five hours. Below are the day-by-day plan, the nights to book first, and the changes to make in winter.",
    sections: [
      sec("How the ten days fit together", [
        "The loop is about 1,800 km, so the average day is 180 km, and the longest legs are the run from Queenstown to Te Anau with the Milford Road side trip, and the West Coast day from Haast to Franz Josef and on. Starting and ending in Christchurch avoids a one-way fee and gives you the flight home from the same airport. Check the driving day planner before you lock the days in.",
        "Book the nights you cannot move: Te Anau, Franz Josef and Queenstown in summer, and Aoraki Mount Cook if you want the DOC campsite at White Horse Hill. In winter the passes can need chains and the Milford Road can close, so build in a spare day and read the winter driving guide.",
      ], ["About 1,800 km in ten days", "Start and end in Christchurch", "Book Te Anau, Franz Josef and Queenstown early"]),
      sec("Days 1 to 4: Tekapo, Aoraki and the lakes", [
        "Day 1: leave Christchurch and drive to Lake Tekapo, about 3 hours, stopping at Geraldine or Fairlie on the way. Spend the evening at the lake and the stars. Day 2: continue to Aoraki Mount Cook for the Hooker Valley walk, then spend the night at Twizel or in the national park village. The Christchurch to Tekapo and Aoraki guide covers both days.",
        "Day 3: cross the Lindis Pass to Wānaka, about 3 hours, and walk the lake or Roys Peak if the weather is clear. Day 4: drive to Queenstown, about an hour, with a stop in Arrowtown. Use the afternoon in town, and spend the night at a holiday park.",
      ], ["Day 1: Tekapo", "Day 2: Aoraki and the Hooker Valley", "Day 3 and 4: Wānaka, then Queenstown"]),
      sec("Days 5 to 7: Fiordland and the Haast Pass", [
        "Day 5: drive from Queenstown to Te Anau, about 2 hours, and take the afternoon to see the lake and the glowworm caves. Day 6: drive the Milford Road, about 2 to 2.5 hours each way without stops, for Milford Sound, and return to Te Anau. It is a long day, so book a cruise rather than doing the whole drive in a rush. The Fiordland camping road trip guide has the details.",
        "Day 7: drive back to Queenstown and on to Wānaka, then north over Haast Pass to the coast. The Wānaka to Haast Pass guide covers the stops, and the road is slow but beautiful. This is the longest day of the trip, so start early and spend the night at Haast or Fox Glacier, whichever your timing allows.",
      ], ["Day 5: Queenstown to Te Anau", "Day 6: Milford Sound and back", "Day 7: Haast Pass to the coast"], {
        caption: "The loop at a glance, with approximate driving times for each day. Check live traffic before you leave.",
        head: ["Day", "Route", "Driving"],
        rows: [
          ["1", "Christchurch to Lake Tekapo", "About 3 hours"],
          ["2", "Tekapo to Aoraki and Twizel", "About 2 hours"],
          ["3", "Twizel to Wānaka", "About 2.5 hours"],
          ["4", "Wānaka to Queenstown", "About 1 hour"],
          ["5", "Queenstown to Te Anau", "About 2 hours"],
          ["6", "Te Anau to Milford Sound and back", "About 5 hours"],
          ["7", "Te Anau to the West Coast via Haast Pass", "About 6.5 hours"],
          ["8", "Glacier country, short drives", "About 1 hour"],
          ["9", "Franz Josef to Arthur's Pass", "About 4 hours"],
          ["10", "Arthur's Pass to Christchurch", "About 2 hours"],
        ],
      }),
      sec("Days 8 to 10: the glaciers and Arthur's Pass", [
        "Day 8: use the day for Franz Josef and Fox Glacier. The valley walks are short, and the glaciers are best seen on a clear day, with a helicopter or a guided trip if the budget allows. This is also the rest day, so keep the driving short. The Christchurch to Franz Josef guide shows the road from the other direction.",
        "Day 9: head north through Hokitika and Greymouth and then over Arthur's Pass, stopping at the viewpoints and the village. Spend the night at Arthur's Pass, where the keas are curious about your gear. Day 10: drive back to Christchurch, about 2 hours, with a buffer before any flight. The Arthur's Pass guide has the details.",
      ], ["Day 8 is the rest day", "Day 9: Hokitika and Arthur's Pass", "Day 10: home with a buffer"]),
      sec("Where to camp and what to book", [
        "Holiday parks are the easy choice in Tekapo, Wānaka, Queenstown, Te Anau and Franz Josef, with power, showers and kitchens, and they book out in summer, so check the holiday parks guide on reserving early. DOC campsites at Aoraki, along the Milford Road and on the Coast are simpler and cheaper, and the DOC campsites guide covers booking.",
        "Freedom camping is restricted in most of these towns, and the Queenstown Lakes and Westland areas are patrolled. Read the freedom camping rules guide before you rely on a spot, and carry sandfly repellent for the West Coast and Fiordland.",
      ], ["Book holiday parks in summer", "DOC sites are simpler and cheaper", "Sandfly repellent for the Coast"]),
      sec("Planning your ten days in KiwiCamping", [
        "Ten days in the South Island means a lot of nights to line up, and KiwiCamping's iPhone map shows the DOC campsites, huts and holiday parks for every one of them. Once the stops are in order, each leg gets a distance and each place a forecast, which is how you spot a wet Coast day or a snowy pass before you commit. The app plans rather than navigates, so drive with your maps app and check closures on the NZTA Journey Planner.",
        "Reservations for DOC sites go through DOC's own system.",
      ], ["Save stops in driving order", "Forecast at each stop", "Use your maps app for directions"], undefined, true),
    ],
    sources: [
      { label: "Tourism New Zealand: plan your trip", url: "https://www.newzealand.com/" },
      { label: "DOC: Aoraki/Mount Cook National Park", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/aoraki-mount-cook-national-park/" },
      { label: "NZTA Journey Planner (highway conditions and EV chargers)", url: "https://www.journeys.nzta.govt.nz/" },
    ],
  }),
  a({
    slug: "doc-campsites-sell-out-summer-new-zealand",
    title: "DOC Campsites That Sell Out Over Summer (and What to Book Instead)",
    description: "Which DOC campsites book out first over a New Zealand summer: Tōtaranui, Waikawau Bay, Purakaunui Bay and more, when bookings open, how to improve your odds and where to go when they are full.",
    category: "Trip planning",
    region: "New Zealand",
    places: ["Tōtaranui", "Waikawau Bay", "Purakaunui Bay", "Papatowai", "Momorangi Bay", "Kerr Bay"],
    imageAlt: "Totaranui Beach in Abel Tasman National Park, golden sand curving beneath forested hills",
    related: ["christmas-summer-camping-new-zealand-2026-27", "doc-hut-great-walk-booked-out", "doc-campsites-new-zealand-guide", "nz-great-walks-2026-27-huts-campsites-booking-fees", "school-public-holidays-new-zealand-2027", "holiday-parks-new-zealand-guide"],
    hubs: ["camping/nelson-tasman", "camping/coromandel", "camping/southland"],
    intro:
      "A handful of DOC campsites book out first every summer, and the same ones sell out over Christmas, January and Easter year after year: Tōtaranui in Abel Tasman, Waikawau Bay on the Coromandel, and a few busy beach campsites in the Catlins. DOC releases bookings in May for the season ahead, keeps no waiting list, and sells each night first come, first served. Below are the campsites to book first, when to book them, how to improve your odds when they are full, and where to go instead.",
    sections: [
      sec("The campsites that go first", [
        "Tōtaranui is the best known. It has 269 non-powered sites behind one of the best beaches in the country, DOC says to book well in advance for 1 December to 28 February and public holiday weekends, and a minimum fee of $40 per night applies from 26 December to 8 February. Waikawau Bay on the Coromandel is DOC's largest campsite, and DOC says bookings are essential in summer and at Easter.",
        "Other campsites follow the same pattern. Purakaunui Bay and Papatowai in the Catlins need bookings, and the DOC pass that gives discounts is excluded at Tōtaranui, Momorangi Bay, Pelorus Bridge, Peel Forest and Trounson Kauri Park from 26 December to 8 February, a good clue to where the pressure is. Kerr Bay in Nelson Lakes is excluded from 19 October to 30 April for the same reason.",
      ], ["Tōtaranui and Waikawau Bay go first", "Catlins beaches need bookings", "Pass exclusions show the busiest sites"], {
        caption: "Busy DOC campsites and the peak-season notes DOC publishes, as set out in our guide to camping over Christmas. Check each DOC page for the current rule.",
        head: ["Campsite", "Where", "Peak-season note"],
        rows: [
          ["Tōtaranui", "Abel Tasman", "Book well ahead for December to February; minimum fee from 26 December to 8 February"],
          ["Waikawau Bay", "Coromandel", "Bookings essential in summer and at Easter"],
          ["Purakaunui Bay and Papatowai", "The Catlins", "Bookings required"],
          ["Momorangi Bay and Pelorus Bridge", "Marlborough", "Pass excluded over Christmas"],
          ["Kerr Bay", "Nelson Lakes", "Pass excluded 19 October to 30 April"],
        ],
      }),
      sec("When bookings open and how to improve your odds", [
        "DOC opens its campsite bookings for the season in May, with different opening days by region, and bookings run through to the end of June the following year. The best nights go in the first days, so check DOC's opening dates in April and set a reminder. Have your DOC account ready, and pay promptly, because a booking only counts once the payment is confirmed.",
        "If you are late, you still have options. Midweek nights, the shoulder weeks either side of the school holidays and February and March are much easier than the first fortnight of January. Cancellations release beds back onto sale, and the booked-out guide explains how DOC's fees step up before a stay, which is when people cancel. Check the booking site often, especially 15 and 3 days before your date.",
      ], ["Bookings open in May for the season", "Midweek and February are easier", "Check for cancellations 15 and 3 days out"]),
      sec("What to do when your campsite is full", [
        "Look at the next campsite along. The Abel Tasman has other campgrounds and holiday parks in Marahau, Kaiteriteri and Motueka, the Coromandel has other DOC and private sites, and the Catlins has holiday parks in Owaka and Papatowai. The holiday parks guide explains what to expect, and the freedom camping rules guide explains why freedom camping is rarely the answer in the busiest areas.",
        "Campsites that cannot be booked work first come, first served, and DOC advises arriving early in the day. Do not rely on one of these at Christmas without a backup, and have a second option within an hour's drive. A site with no power and few facilities will fill more slowly than one at a beach.",
      ], ["Try the next campsite along", "First come, first served sites fill by lunchtime", "Always have a backup within an hour"]),
      sec("Quieter DOC campsites worth knowing", [
        "Many DOC campsites are far quieter than the famous ones, and the DOC campsites guide explains the categories. Look at the scenic and standard campsites in the hubs for the region you are visiting, which list the sites with their fees and facilities. The quietest are the ones with no road access or a long gravel approach.",
        "Be ready for simpler facilities: a long drop toilet, no power and often no running water. In return you get a site that is cheaper, quieter and often better placed than the crowded ones. The Coromandel, Nelson-Tasman and Southland hubs below list the places to start, and our guide to camping in the Coromandel compares the peninsula's DOC campsites and holiday parks.",
      ], ["Look at the regional hubs", "Gravel roads keep the crowds away", "Expect long drops and no power"]),
      sec("Planning around sold-out sites in KiwiCamping", [
        "When a favourite DOC site is full, KiwiCamping's map shows the other DOC campsites, huts and holiday parks nearby, so the fallback is a tap away. Put the alternative into your trip and you see how far it is from your next stop and what the weather is doing there. Any booking still happens on DOC's site or with the park.",
        "It does not show live availability, so keep the DOC booking site open when you plan.",
      ], ["Save a backup beside each booking", "Forecast at each stop", "Check availability on DOC's site"], undefined, true),
    ],
    sources: [
      { label: "DOC: Tōtaranui campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/nelson-tasman/places/abel-tasman-national-park/things-to-do/campsites/totaranui-campsite/" },
      { label: "DOC: book a campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-stay/stay-at-a-campsite/" },
      { label: "DOC: campsites in New Zealand", url: "https://www.doc.govt.nz/campsites" },
    ],
  }),
  a({
    slug: "franz-josef-fox-glacier-camping",
    title: "Camping at Franz Josef and Fox Glacier: Campsites, Rules and Tips",
    description: "Where to camp at Franz Josef and Fox Glacier: holiday parks in both villages, DOC campsites at Gillespies Beach and Lake Mapourika, the freedom camping bans and the rain and sandfly notes.",
    category: "Camping guides",
    region: "West Coast",
    places: ["Franz Josef", "Fox Glacier", "Gillespies Beach", "Lake Mapourika", "Lake Matheson", "Okarito"],
    imageAlt: "The Southern Alps rising above the West Coast shoreline at Gillespies Beach in warm evening light",
    related: ["christchurch-to-franz-josef-drive-guide", "west-coast-south-island-road-trip", "freedom-camping-westland-2026", "wanaka-haast-pass-route", "sandflies-new-zealand-camping", "new-zealand-severe-weather-camping"],
    hubs: ["camping/west-coast", "freedom-camping/south-westland", "huts/west-coast"],
    intro:
      "Franz Josef and Fox Glacier are 25 km apart on State Highway 6 and have two ways to camp: holiday parks in both villages, and a couple of DOC campsites a short drive away at Gillespies Beach and Lake Mapourika. Freedom camping is banned at the glacier carparks and on the glacier access roads, so plan a proper site for each night. Below are the options, what to do from each base, and what to expect from the rain and the sandflies.",
    sections: [
      sec("Franz Josef and Fox Glacier: which to choose", [
        "Franz Josef is the bigger village, with more cafes, shops and a hot pool complex, and it suits a stay of two nights with a helicopter flight or a guided walk. Fox Glacier is quieter, close to Lake Matheson and with the Gillespies Beach road starting from the village, and it suits a slower pace. The two are 25 minutes apart, so you can stay in one and visit the other.",
        "If you are driving from Christchurch, Franz Josef comes first, and if you are coming over Haast Pass from Wānaka, Fox Glacier does. The Christchurch to Franz Josef drive guide and the Wānaka to Haast Pass guide cover the roads. Most people want a night at each end if they have the time.",
      ], ["Franz Josef: more services", "Fox Glacier: quieter, near Lake Matheson", "25 minutes apart"]),
      sec("Holiday parks in the villages", [
        "Both villages have holiday parks with powered sites, showers, kitchens and a few with a hot tub, and they are the easy choice, especially when it rains. They fill in summer, at Easter and around school holidays, so book ahead for each night, as our holiday parks guide recommends.",
        "In winter many parks keep a quieter schedule and the glaciers are often clear and cold, a good season for a visit. The weather can still close roads, so check the NZTA Journey Planner and read the severe weather guide if heavy rain is forecast.",
      ], ["Book ahead in summer and at Easter", "Winter can be clear and quiet", "Check roads in heavy rain"]),
      sec("DOC campsites near the glaciers", [
        "DOC runs a campsite at Gillespies Beach, reached from Fox Glacier along Cook Flat Road, which is narrow and more than half gravel. It sits near a seal colony and the remains of a gold mining settlement, and DOC says sites are not held for anyone arriving without a booking, so book online before you drive out. The Otto/MacDonalds campsite is on State Highway 6 at the northern end of Lake Mapourika, about 15 km north of Franz Josef, with a lakeside beach popular for swimming.",
        "Both are simpler than a holiday park, with basic facilities and no power, and they suit self-sufficient campers. Check the DOC page for the current fee and facilities, and bring plenty of repellent for the sandflies. If either is full, the next DOC campsites are an hour or more away.",
      ], ["Gillespies Beach: book online first", "Lake Mapourika: lakeside swimming", "Basic facilities, no power"], {
        caption: "Camping options near the glaciers. Check each operator or DOC page for the current rules and fees.",
        head: ["Option", "Where", "Good for"],
        rows: [
          ["Holiday parks", "Franz Josef and Fox Glacier villages", "Power, showers, wet weather"],
          ["Gillespies Beach DOC campsite", "Off Cook Flat Road from Fox Glacier", "Seals, beach and quiet"],
          ["Otto/MacDonalds DOC campsite", "State Highway 6, Lake Mapourika", "Lake swimming and an easy stop"],
        ],
      }),
      sec("Freedom camping at the glaciers", [
        "DOC lists freedom camping as prohibited at the glacier access areas, including the Franz Josef Glacier road and carparks, the Fox Glacier visitor centre carpark, Okarito Recreation Reserve and Jetty Bay on Lake Mapourika. Westland District Council has its own rules and areas, and the penalties for camping in the wrong place are real.",
        "The Westland freedom camping guide and the South Westland hub list the current picture, and the freedom camping rules guide explains what a certified self-contained vehicle can do. If in doubt, pick a holiday park or a DOC campsite and save yourself the risk of a fine.",
      ], ["Glacier carparks and roads are banned", "Check Westland's current map", "A fine is not worth the risk"]),
      sec("What to do and what to expect", [
        "The main walks are the Franz Josef Glacier Valley and Fox Glacier Valley tracks, which lead to viewpoints, and Lake Matheson near Fox, which gives a reflection of the mountains on a still morning. DOC posts the track status, and the valleys close after heavy rain or slips. Guided ice trips and helicopter flights are run by operators and book up in summer.",
        "The West Coast is one of the wettest parts of the country, and a spare day gives you a better chance of a clear view. The sandflies are fierce on still days, so carry repellent and cover up at dusk. The sandfly guide has more. Fuel and food are available in both villages but cost more than in the towns, so fill up in Hokitika or Haast if you can.",
      ], ["Check DOC track status before you go", "Allow a spare day for weather", "Fill up before the villages"]),
      sec("Planning your glacier stay in KiwiCamping", [
        "On the Coast, KiwiCamping maps the DOC campsites at Gillespies Beach and Lake Mapourika along with the huts and the holiday parks in both glacier villages. A trip from Hokitika to Haast, saved in order, shows each leg's length and the rain forecast for every stop. Driving directions and the state of State Highway 6 are for your maps app and the NZTA Journey Planner.",
        "Glacier-area DOC sites are booked through DOC, where booking is needed at all.",
      ], ["Save stops in driving order", "Forecast at each stop", "Use your maps app for directions"], undefined, true),
    ],
    sources: [
      { label: "DOC: Gillespies Beach campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/west-coast/places/gillespies-beach/things-to-do/campsites/gillespies-beach-campsite/" },
      { label: "DOC: Otto/MacDonalds campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/west-coast/places/westland-tai-poutini-national-park/things-to-do/campsites/otto-macdonalds-campsite/" },
      { label: "DOC: conservation areas where freedom camping is prohibited or restricted", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-stay/stay-at-a-campsite/freedom-camping/prohibited-conservation-areas/" },
      { label: "NZTA Journey Planner (highway conditions and EV chargers)", url: "https://www.journeys.nzta.govt.nz/" },
    ],
  }),
  a({
    slug: "great-walks-2027-28-bookings-new-zealand",
    title: "Great Walks 2027/28 Bookings: When They Open and How to Prepare",
    description: "When to expect DOC's 2027/28 Great Walks bookings, what the 2026/27 opening looked like, how to get ready on the day and which walks to book first or leave for later.",
    category: "Trip planning",
    region: "New Zealand",
    places: ["Milford Track", "Routeburn Track", "Abel Tasman", "Kepler Track", "Great Walks"],
    imageAlt: "The Hollyford Valley seen from the Routeburn Track, a wide green glaciated valley between steep mountains",
    related: ["nz-great-walks-2026-27-huts-campsites-booking-fees", "doc-hut-great-walk-booked-out", "doc-campsites-sell-out-summer-new-zealand", "doc-huts-new-zealand-guide", "best-tramping-great-walks-apps-new-zealand", "doc-campsites-new-zealand-guide"],
    hubs: ["huts/fiordland", "huts/nelson-tasman", "camping/fiordland"],
    intro:
      "DOC had not published the 2027/28 Great Walks booking dates when this page was written, but the pattern is clear: DOC confirms the dates in the months before and opens bookings in May for stays from 1 July to 30 June the following year. In 2026 the 10 walks in DOC's system opened between 12 and 21 May, one at a time. Below is what that looked like, how to prepare for the 2027 opening, which walks go first, and where to check for the real dates.",
    sections: [
      sec("What we know about the 2027/28 dates", [
        "The 2027/28 season covers stays from 1 July 2027 to 30 June 2028, and DOC publishes the booking dates on its Great Walks page and in a media release ahead of opening. The dates for 2026/27 were announced in March 2026, so expect the same timing: a notice in March or April 2027 and bookings opening in May 2027. Until DOC confirms the dates, treat any date you see elsewhere as a guess.",
        "The Hump Ridge Track is the exception, as it is booked through its own trust rather than DOC's system, and its bookings open on a different schedule. For fees and the walks side by side, the Great Walks 2026/27 guide shows the current picture, and the fees may change for 2027/28.",
      ], ["Season: 1 July 2027 to 30 June 2028", "DOC announces the dates ahead of May", "Hump Ridge books through its own trust"]),
      sec("How the 2026/27 opening worked", [
        "In 2026 DOC opened the walks one at a time over about ten days. The Paparoa Track opened on 12 May, the Milford Track on 13 May, the Abel Tasman Coast Track on 14 May and the Routeburn Track on 15 May, with the last walks opening on 21 May, and each walk opened at either 9:30 am or 12 pm New Zealand time.",
        "The most popular walks fill quickly. DOC said last year that Milford Track and Abel Tasman Coast Track huts reached about 95 per cent occupancy and the Kepler Track 91 per cent, while the Heaphy, Lake Waikaremoana and Whanganui Journey often have space. Do not assume a walk will be quiet because it is lesser known, and check DOC's own numbers when they are published.",
      ], ["Walks open one at a time over about ten days", "Opening times were 9:30 am or 12 pm NZ time", "Milford and Abel Tasman huts nearly full last year"], {
        caption: "The 2026/27 Great Walks opening, as DOC announced it. The 2027/28 dates were not published when this page was written.",
        head: ["Walk", "2026/27 bookings opened", "Note"],
        rows: [
          ["Paparoa Track", "12 May 2026", "No camping on the track"],
          ["Milford Track", "13 May 2026", "Camping not permitted"],
          ["Abel Tasman Coast Track", "14 May 2026", "Booked all year"],
          ["Routeburn Track", "15 May 2026", "Season runs into April"],
          ["Other walks", "Up to 21 May 2026", "Check each DOC page"],
        ],
      }),
      sec("How to prepare for the opening day", [
        "Make a DOC account now so that booking takes seconds on the day, and check that your payment card works. DOC takes payment in full when you book and the booking only counts once the payment is confirmed, so keep a strong connection and do not lose signal part-way through. A phone or visitor centre booking costs more than booking online.",
        "Decide your dates and a backup before the day. Choose a first-choice start date and two alternatives, and if you are a group, choose which walk matters most. Keep refreshing at the opening time and expect duplicate bookings to drop in the first minutes. The booked-out guide explains how cancellations release beds later.",
      ], ["Make a DOC account and test your card", "Pick a first choice and two backups", "Book online rather than by phone"]),
      sec("Which walks to book first, and which can wait", [
        "Book the Milford Track, the Routeburn Track, the Kepler Track and the Abel Tasman Coast Track on opening day if you want a summer date, because they sell out fastest. The Tongariro Northern Circuit is also popular and its huts and campsites follow the same pattern. If you do not get a hut, a campsite is sometimes available on the walks that allow camping.",
        "The Heaphy Track, Lake Waikaremoana and the Whanganui Journey are more likely to have space later, and autumn and spring dates are much quieter than January. If a Great Walk is booked out, the booking guide and the easy huts guide list other options, and the sell-out campsites guide covers the roadside sites.",
      ], ["Milford, Routeburn, Kepler and Abel Tasman first", "Heaphy and Whanganui more likely to have space", "Autumn and spring are easier than January"]),
      sec("Planning your Great Walk trip in KiwiCamping", [
        "KiwiCamping marks the DOC campsites, huts and holiday parks at each Great Walk trailhead, which helps with the nights before and after the track. Saved in order as a trip, they show the drive between trailheads and a forecast for each. The hut and campsite bookings on the walks themselves are made only with DOC.",
        "Use the app to plan the nights before and after the walk, such as a holiday park at Te Anau or Marahau.",
      ], ["Plan the nights around the walk", "Forecast at each stop", "Book the walk itself on DOC's site"], undefined, true),
    ],
    sources: [
      { label: "DOC: Great Walks", url: "https://www.doc.govt.nz/greatwalks" },
      { label: "DOC: Great Walk hut and campsite bookings open from 12 May (2026 release)", url: "https://www.doc.govt.nz/news/media-releases/2026-media-releases/ready-set-naturing-doc-great-walk-hut-and-campsite-bookings-open-from-12-may/" },
      { label: "DOC blog: your guide to booking a Great Walk", url: "https://blog.doc.govt.nz/2026/05/10/your-guide-to-booking-a-great-walk/" },
    ],
  }),
  a({
    slug: "campervan-relocations-new-zealand",
    title: "Campervan Relocations in New Zealand: How the $1 Deals Work",
    description: "How campervan relocation deals work in New Zealand: the $1 a day rates, fixed dates, kilometre limits, ferry and fuel extras, one-way routes and what to check before you book.",
    category: "Trip planning",
    region: "New Zealand",
    places: ["Auckland", "Christchurch", "Queenstown", "Wellington", "Picton"],
    imageAlt: "Campervans parked beside a quiet road on the New Zealand West Coast",
    related: ["campervan-budget-new-zealand", "campervan-hire-cost-new-zealand-2026", "new-zealand-driving-day-planner", "road-user-charges-campervan-new-zealand", "cook-strait-ferry-campervan-guide", "freedom-camping-rules-new-zealand"],
    intro:
      "A campervan relocation is a hire deal where the company needs a van moved from one depot to another and lets you drive it for a token daily rate, often $1 a day. The catch is that the dates, route and number of days are fixed, and the deals go quickly. They suit travellers with flexible plans who want a one-way trip such as Auckland to Christchurch at a fraction of the usual price. Below is how they work, what is and is not included, what to check in the small print and how to plan the trip.",
    sections: [
      sec("How relocation deals work", [
        "New Zealand has more campervan hire demand in one place than another at any time, so the hire companies have to move vans between depots, mainly between Auckland and Christchurch. A relocation lets you do that driving for a very low daily rate, and the company gets the van where it needs to be. You get a set number of days to complete the trip, often 3 to 7, and sometimes the option to buy extra days.",
        "Deals are listed by the hire companies and by relocation sites, and the best ones are gone within hours of being posted. You usually have little choice over the pick-up date, the vehicle or the route, so you build your plans around the deal rather than the other way round.",
      ], ["Rates of $1 a day are common", "Fixed dates and a fixed route", "The best deals go within hours"]),
      sec("What is included and what is not", [
        "Standard insurance is usually included, but the excess can be high and some companies ask for a bond. Some deals include a fuel allowance or the Cook Strait ferry for the vehicle and driver, so read each offer to see what is covered. Fuel, campsites, food, your flights and any extras such as linen or a second driver are on top.",
        "The distance allowance matters. Some deals cap the kilometres, such as 1,500 km for seven days, so check that the route you want fits the limit. A well-chosen relocation can still cost a quarter of a normal hire, but only if the extras do not add up. The campervan budget guide shows a typical week, and the hire cost guide explains what a normal rental costs.",
      ], ["Check the excess and the bond", "Ferry and fuel are sometimes included", "Check the kilometre limit"], {
        caption: "What to check on a relocation offer. Terms vary by company, so read each one.",
        head: ["Check", "Why it matters"],
        rows: [
          ["Daily rate and extras", "The headline $1 a day can grow with linen, a second driver or heater hire"],
          ["Number of days and dates", "You cannot move them, and late return can cost extra"],
          ["Kilometre allowance", "Some deals cap the distance"],
          ["Ferry and fuel", "Sometimes included, often not"],
          ["Insurance excess and bond", "Can be thousands of dollars unless you pay to reduce it"],
        ],
      }),
      sec("Popular routes", [
        "The most common route is Auckland to Christchurch or the reverse, because most hire companies have depots in both cities, and many include the ferry. Queenstown and Wellington also feature. Occasionally a deal sends you the other way, from the south to the north, which suits anyone who wants to finish in Auckland for a flight.",
        "Plan the days around what the route can offer. A 4-day Auckland to Christchurch trip is a long drive, so choose three or four stops rather than trying to see everything. The driving day planner shows how far a day can reasonably go, and the Cook Strait ferry guide covers the crossing.",
      ], ["Auckland to Christchurch is the classic", "Choose three or four stops", "Use the day planner for the legs"]),
      sec("Rules to remember when you drive", [
        "You need a full driving licence valid in New Zealand and to meet the company's minimum age, which is often 21 and sometimes lower, so check each offer. Traffic keeps left, and the left-side driving guide covers roundabouts and give-way rules. Hire vans are certified self-contained, but the rules on where you can stay overnight still apply, and the freedom camping rules guide explains them.",
        "Return the vehicle on time, with the fuel level and cleanliness the company asks for, as late fees and cleaning charges apply. Road user charges are usually handled by the hire company for a diesel van, and the road user charges guide explains how they work.",
      ], ["Licence valid in New Zealand", "Return on time and clean", "Freedom camping rules still apply"]),
      sec("Planning a relocation trip in KiwiCamping", [
        "Once a relocation is confirmed, KiwiCamping helps you fill the nights: its iPhone map holds DOC campsites, huts and holiday parks in both islands, and a saved trip shows the distance per leg and the forecast at each stop, so you can check the days fit the hire company's limit. Use your normal maps app for the driving itself.",
        "Any DOC nights on a relocation are booked directly with DOC.",
      ], ["Save stops in driving order", "Check the distance against your limit", "Use your maps app for directions"], undefined, true),
    ],
    sources: [
      { label: "NZTA Journey Planner (highway conditions and EV chargers)", url: "https://www.journeys.nzta.govt.nz/" },
      { label: "NZTA: driving in New Zealand as a visitor", url: "https://nzta.govt.nz/driver-licences/driving-as-a-visitor/" },
    ],
  }),
  a({
    slug: "campervan-holiday-with-kids-new-zealand",
    title: "Campervan Holiday With Kids in New Zealand: A Practical Guide",
    description: "Planning a New Zealand campervan trip with children: child seat rules, the right van, short drives, kid-friendly holiday parks and DOC campsites, easy walks and sandfly and sun notes.",
    category: "Trip planning",
    region: "New Zealand",
    places: ["Auckland", "Coromandel", "Rotorua", "Nelson", "Christchurch", "Queenstown"],
    imageAlt: "Cathedral Cove beach on the Coromandel, a sandy cove beneath a rock arch with calm water",
    related: ["easy-doc-huts-families-first-timers", "one-week-campervan-itinerary-new-zealand", "holiday-parks-new-zealand-guide", "campervan-budget-new-zealand", "sandflies-new-zealand-camping", "new-zealand-driving-day-planner"],
    hubs: ["camping/coromandel", "camping/nelson-tasman", "huts/canterbury"],
    intro:
      "A campervan is a good way to travel New Zealand with children, as long as you plan short drives, choose a van with enough seatbelts and keep the nights simple. Children under 7 must be in an approved child restraint by law, and the van you choose has to carry them safely. Below are the rules, how to pick a vehicle, the pace that works, where to camp, easy activities and what to pack, with links to the guides that go into detail.",
    sections: [
      sec("Child seats and seatbelts", [
        "New Zealand law requires children to use an approved child restraint until their seventh birthday, and NZTA strongly recommends one until 148 cm tall. Hire companies supply seats for a fee, and you can bring your own if it meets New Zealand standards. Check that the van has the right anchor points for the seats you need, and that every berth has a seatbelt, because not all beds in a campervan have one.",
        "Count the seatbelts rather than the beds. A four-berth van may only have seatbelts for some of the beds, and the number of seats you can fit varies by model. Tell the hire company the ages of your children when you book so they can match the vehicle.",
      ], ["Approved child restraint until age 7", "Check anchor points and seatbelts", "Count seatbelts, not berths"]),
      sec("Choosing a van and a pace", [
        "A van with a toilet and shower saves stops at night and in the rain, which matters most with young children. A bigger van is more comfortable but slower and more expensive to run, and the road user charges and fuel add up. The campervan budget guide shows what a week costs.",
        "Keep each driving day to two to three hours with a long stop, and add a rest day every few days. Children get restless after an hour, so plan a playground, a beach or a short walk at each break. The driving day planner helps check the legs, and the one-week itinerary is a gentle starting point.",
      ], ["A van with a toilet helps", "Two to three hours a day is plenty", "Add a rest day every few days"]),
      sec("Where to camp with children", [
        "Holiday parks are the easiest choice, with playgrounds, jumping pillows, pools, kitchens and laundry, and many have cabins in case the weather turns. Book ahead in summer and school holidays; the holiday parks guide covers booking and the school holidays guide has the dates.",
        "DOC campsites are cheaper and closer to nature, with beaches, rivers and bush walks on the doorstep, but facilities are simpler, with long drop toilets and often no showers. Many are suitable for families, and the easy huts guide has easy huts for a first overnight. Freedom camping is more limited than people expect, so check the rules.",
      ], ["Holiday parks have playgrounds and pools", "DOC campsites are cheaper but simpler", "Book ahead in school holidays"]),
      sec("Easy things to do", [
        "Choose short walks that end somewhere interesting: a beach, a waterfall, a lookout or a swing bridge. Cathedral Cove and Hot Water Beach on the Coromandel, the geothermal parks at Rotorua, the glowworm caves at Waitomo and the Abel Tasman beaches near Nelson all suit children. Plan wet-weather activities too, such as hot pools, museums and cafes with a play area.",
        "Water safety needs attention. New Zealand rivers and surf beaches have strong currents, so swim at patrolled beaches and watch children closely near water. Take care near geothermal areas, where ground can be hot and fenced areas are not optional.",
      ], ["Short walks that end somewhere good", "Swim at patrolled beaches", "Keep children away from geothermal edges"], {
        caption: "Kid-friendly stops and what they are good for. Check opening times and access before you go.",
        head: ["Stop", "Where", "Good for"],
        rows: [
          ["Hot Water Beach and Cathedral Cove", "Coromandel", "Beaches and rock pools"],
          ["Waitomo Caves", "Waikato", "Glowworms and a boat ride"],
          ["Rotorua geothermal parks", "Bay of Plenty", "Steam, mud pools and a short walk"],
          ["Abel Tasman beaches", "Nelson-Tasman", "Sand, kayaks and calm water"],
        ],
      }),
      sec("Sand flies, sun and packing", [
        "The sun is strong in New Zealand, even on cloudy days, so pack sunscreen, hats and rash vests. Sandflies are a nuisance on the West Coast and in Fiordland, so take repellent and cover up at dusk. The sandfly guide explains what works.",
        "Pack warm layers whatever the season, as the weather changes fast, plus a few games and books for wet days. Bring a small first aid kit with children's pain relief, because small towns can be far from a chemist. Buy groceries in the larger towns, where prices are lower.",
      ], ["Sunscreen and hats all year", "Repellent for the West Coast", "Warm layers and games for wet days"]),
      sec("Planning a family trip in KiwiCamping", [
        "With children aboard, short legs matter, and KiwiCamping's iPhone map of DOC campsites, huts and holiday parks makes them easy to plan. Save the family-friendly stops in order and the trip shows each day's distance and a forecast for every place. It is not a navigator, so keep a maps app for the road.",
        "Family nights at DOC campsites are booked with DOC.",
      ], ["Save stops in driving order", "Keep an eye on the distances", "Forecast at each stop"], undefined, true),
    ],
    sources: [
      { label: "NZTA: child restraints", url: "https://nzta.govt.nz/vehicles/child-restraints/" },
      { label: "DOC: places to stay", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-stay/" },
      { label: "NZTA Journey Planner (highway conditions and EV chargers)", url: "https://www.journeys.nzta.govt.nz/" },
    ],
  }),
  a({
    slug: "waterfalls-lakes-campgrounds-new-zealand",
    title: "Campgrounds at New Zealand's Lakes and Waterfalls: Where to Stay",
    description: "DOC campsites beside lakes and near waterfalls: Lake Rotoroa, Kerr Bay, Lake Māhinapua, Lake Ōkareka and Lake Waikaremoana, plus the Catlins and Waitomo falls, with fees, bookings and access notes.",
    category: "Camping guides",
    region: "New Zealand",
    places: ["Lake Rotoroa", "Kerr Bay", "Lake Māhinapua", "Lake Ōkareka", "Lake Waikaremoana", "Purakaunui Falls", "McLean Falls"],
    imageAlt: "Purakaunui Falls in the Catlins, a tiered waterfall dropping through green forest",
    related: ["doc-campsites-new-zealand-guide", "scenic-campsites-new-zealand", "doc-campsites-sell-out-summer-new-zealand", "lake-waikaremoana-great-walk-camping-2026-27", "franz-josef-fox-glacier-camping", "sandflies-new-zealand-camping"],
    hubs: ["camping/nelson-tasman", "camping/west-coast", "camping/bay-of-plenty", "camping/southland"],
    intro:
      "Some of the best DOC campsites in New Zealand sit on a lake shore or a short walk from a waterfall, and a few of them are far quieter than the famous beach sites. This guide picks the ones worth planning a night around: Lake Rotoroa and Kerr Bay in Nelson Lakes, Lake Māhinapua on the West Coast, Lake Ōkareka near Rotorua, the Lake Waikaremoana campsites, and the waterfalls of the Catlins and Waitomo. Fees and rules change, so each entry says what DOC listed when we checked in November 2026, with notes on access and booking.",
    sections: [
      sec("Lake campsites in the South Island", [
        "Nelson Lakes has two good ones. Lake Rotoroa campsite is beside the lake edge in native bush, with an adult fee of $15 a night, and it is quiet and simple. Kerr Bay is beside Lake Rotoiti, just off State Highway 63, open all year, and bookings are required all year. It costs more, around $25 to $27 a night depending on the season, and DOC's campsite pass does not apply there from 19 October to 30 April.",
        "On the West Coast, Lake Māhinapua campsite sits in a scenic reserve about 10 km south of Hokitika, with an adult fee of $18 a night. It is pack in, pack out, so take your rubbish with you. Lake Mapourika's Otto/MacDonalds campsite is on State Highway 6 near Franz Josef, and the Franz Josef and Fox Glacier camping guide covers it with the Gillespies Beach site.",
      ], ["Lake Rotoroa: simple and quiet", "Kerr Bay: book all year", "Lake Māhinapua: pack in, pack out"]),
      sec("Lake campsites in the North Island", [
        "Lake Ōkareka campsite is a lakeside DOC site only 15 minutes from Rotorua, a quieter alternative to the town parks. Fires are not allowed there at any time. It makes a good base if you want the geothermal parks by day and a calm lake by night.",
        "Lake Waikaremoana in Te Urewera is the big one, with four huts and five campsites on the Great Walk, such as Korokoro. These must be booked in advance, and camping on the track is only allowed at the designated campsites. The Lake Waikaremoana guide has the dates and fees, and the Great Walks 2027/28 guide covers when bookings open.",
      ], ["Lake Ōkareka is 15 minutes from Rotorua", "No fires at Ōkareka", "Waikaremoana sites are booked in advance"], {
        caption: "Lake campsites at a glance, from DOC's campsite pages, November 2026. Check each page for current fees and rules.",
        head: ["Campsite", "Where", "What to know"],
        rows: [
          ["Lake Rotoroa", "Nelson Lakes", "Adult fee about $15, native bush, simple"],
          ["Kerr Bay", "Nelson Lakes", "Bookings required all year, no pass in summer"],
          ["Lake Māhinapua", "Near Hokitika", "Adult fee about $18, pack in, pack out"],
          ["Lake Ōkareka", "Near Rotorua", "15 minutes from town, no fires"],
          ["Lake Waikaremoana", "Te Urewera", "Great Walk campsites, book in advance"],
        ],
      }),
      sec("Waterfalls with a campsite nearby", [
        "In the Catlins, Purakaunui Falls are a short walk from a car park with toilets and a picnic area, and the track is suitable for wheelchairs to the top viewing platform. DOC's Purakaunui Bay campsite is nearby, with bookings made online. The access road is narrow gravel and DOC says the campsite is unsuitable for campervans and heavy vehicles, so check before you go. McLean Falls, a 22 metre waterfall on the Tautuku River, is a longer walk and a different stop in the same area.",
        "Near Waitomo, Marokopa Falls and Mangapohue Natural Bridge are free walks on the road to the coast, and the Auckland to Waitomo and Hobbiton guide has the camping options. Near Taupō, the Huka Falls are a short stroll from the Taupō holiday parks, covered in the Auckland to Taupō guide.",
      ], ["Purakaunui Falls: short walk, wheelchair access", "Purakaunui Bay is unsuitable for campervans", "Marokopa Falls: a free walk near Waitomo"]),
      sec("Practical notes", [
        "Lakes mean sandflies, especially on still evenings, so take repellent and cover up. Lake and river water can be cold and fast, so swim with care and keep an eye on children. The sandfly guide explains what works.",
        "Many of these campsites have no power and basic toilets, so bring water and a way to carry out your rubbish. The busiest ones need booking in summer, and the sell-out campsites guide explains how DOC's bookings work. In wet weather, check river levels and the forecast before you commit to a remote lakeside site.",
      ], ["Repellent for still evenings", "Bring water and carry out rubbish", "Check river levels in wet weather"]),
      sec("Planning lake and waterfall stops in KiwiCamping", [
        "Lakeside and waterfall campsites stand out on KiwiCamping's map, alongside the huts and holiday parks near them. Build a trip from the ones you like and you get the kilometres between them and the forecast at each, worth checking before a swim or a long walk to the falls. Bookings for DOC sites remain on DOC's pages.",
        "For the drive to each lake or waterfall, follow your phone's maps app, since KiwiCamping does not give live directions.",
      ], ["Save stops in driving order", "Forecast at each stop", "Book DOC sites on DOC's site"], undefined, true),
    ],
    sources: [
      { label: "DOC: Lake Rotoroa campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/nelson-tasman/places/nelson-lakes-national-park/things-to-do/campsites/lake-rotoroa-campsite" },
      { label: "DOC: Lake Māhinapua campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/west-coast/places/mahinapua-scenic-reserve/things-to-do/campsites/lake-mahinapua-campsite/" },
      { label: "DOC: Lake Ōkareka campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/bay-of-plenty/places/lake-okareka-scenic-reserve/things-to-do/lake-okareka-campsite/" },
      { label: "DOC: Purakaunui Bay campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/otago/places/catlins-coastal-area/things-to-do/purakaunui-bay-campsite/" },
      { label: "DOC: Purakaunui Falls walk", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/otago/places/catlins-coastal-area/things-to-do/purakaunui-falls-walk/" },
    ],
  }),
  a({
    slug: "wet-weather-camping-new-zealand",
    title: "Wet Weather Camping in New Zealand: Rain, Rivers and Staying Dry",
    description: "How to camp in rain in New Zealand: reading the forecast and warnings, choosing a safe site away from rivers, staying dry in a van or tent, the wettest regions and what to do on a rainy day.",
    category: "Trip planning",
    region: "New Zealand",
    places: ["Fiordland", "West Coast", "Nelson", "Hawke's Bay", "Waitomo"],
    imageAlt: "A rainbow over the Routeburn Track valley after rain, with cloud on the mountains and green forest below",
    related: ["new-zealand-severe-weather-camping", "winter-camping-new-zealand", "river-crossing-safety-new-zealand", "sandflies-new-zealand-camping", "holiday-parks-new-zealand-guide", "one-lane-bridges-gravel-roads-new-zealand"],
    hubs: ["camping/west-coast", "camping/fiordland", "camping/nelson-tasman"],
    intro:
      "Rain is part of a New Zealand trip, and a wet day does not have to ruin it if you pick the right site and keep your gear dry. The West Coast and Fiordland are among the wettest places in the country, while Nelson, Marlborough, Hawke's Bay and Central Otago are often much drier. Below are how to read the forecast and warnings, where not to camp in heavy rain, how to stay dry in a van or a tent, which regions to head for when the weather turns, and what to do on a wet day.",
    sections: [
      sec("Read the forecast and the warnings", [
        "Check the forecast every morning and again before you drive to a new site, using MetService and the weather forecast in your phone. A watch means heavy rain is possible and a warning means it is expected, and an orange or red warning is a reason to change plans, not to sit it out in a tent. The severe weather guide explains the warning levels.",
        "Rain in the mountains arrives in rivers a few hours later, so a clear sky at your site does not mean the river is safe. Check river levels and the forecast for the whole catchment, and read the river crossing guide before driving through a ford or crossing a stream on foot.",
      ], ["Check the forecast morning and evening", "Orange or red warning: change plans", "Rivers rise after rain upstream"]),
      sec("Where not to camp in heavy rain", [
        "Do not camp beside a river or a stream in heavy rain, or in a dip where water collects. Pick a site on higher, well-drained ground, away from steep slopes that can slip and from trees with dead branches. Flooding and slips close roads and cut off campsites, so check the NZTA Journey Planner and local council updates before you move.",
        "Gravel roads become slippery and slow in the wet, and one-lane bridges need care. The gravel roads guide explains how to drive them. If you are on a remote DOC campsite and heavy rain is forecast, move to a holiday park or a higher site for the night rather than risk being stuck.",
      ], ["Avoid river banks and hollows", "Higher, well-drained ground", "Move early if heavy rain is forecast"]),
      sec("Staying dry and comfortable", [
        "In a campervan, wet clothes and cooking bring condensation, so crack a window or roof vent and keep a towel for the windows. Dry boots and jackets near the heater and keep a separate bag for wet gear. A small clothes rack or line makes a big difference over several days of rain.",
        "In a tent, pitch with the door away from the wind, use a groundsheet that does not collect water under the tent and keep the sleeping area away from the fly. A tarp over the cooking area gives you somewhere dry to sit. If a campsite is flooding, do not stay to save a night's fee.",
      ], ["Ventilate to reduce condensation", "Keep a dry bag and a wet bag", "A tarp makes a dry cooking area"]),
      sec("Where to go when it rains", [
        "The weather in New Zealand varies a lot by region, and the Southern Alps make a rain shadow on the east side. When the West Coast or Fiordland is wet, Nelson, Marlborough, Hawke's Bay and Central Otago are often drier, and a half-day drive can change the day. The reverse is true in a southerly or easterly, so check the forecast for both sides.",
        "Holiday parks with a camp kitchen and a lounge are the best choice for a wet night, and they are easy to find in the larger towns. Our holiday parks guide explains the facilities, and the winter camping guide covers cold wet weather.",
      ], ["West Coast and Fiordland are the wettest", "Nelson and Central Otago are often drier", "Camp kitchens make wet nights easier"], {
        caption: "General guide to wetter and drier regions. Always check the forecast for the day.",
        head: ["Region", "Usually", "Notes"],
        rows: [
          ["West Coast and Fiordland", "Wet", "Heavy rain, slips and flooded rivers"],
          ["Bay of Plenty and Coromandel", "Mixed", "Heavy downpours in summer storms"],
          ["Nelson and Marlborough", "Drier", "More sunshine than most of the country"],
          ["Hawke's Bay and Central Otago", "Drier", "Often dry when the west is wet"],
        ],
      }),
      sec("What to do on a wet day", [
        "Wet days are good for the activities that work in the rain: the Waitomo caves, geothermal parks and hot pools in Rotorua and Taupō, museums in the larger towns and cafes with a view. Many short walks are even better in the rain, as waterfalls are at their best, but take care on wet tracks and stay off those with stream crossings.",
        "Use the day for a rest, a laundry and a restock too. A rain day is a good moment to dry out gear and plan the next few days. The sandflies are also fewer in heavy rain, though they return as soon as it clears.",
      ], ["Caves and hot pools in the rain", "Waterfalls are at their best", "Use the day to dry out and restock"]),
      sec("Planning around the weather in KiwiCamping", [
        "KiwiCamping is an iPhone app that maps DOC campsites, huts and holiday parks, and it shows a forecast at every place on your list. Save a holiday park and a drier backup beside each remote campsite, put them in order as the stops of a trip, and the app shows the distance between each pair of stops. It does not give live traffic or turn-by-turn directions, so use your maps app and the NZTA Journey Planner for road conditions.",
        "Wet-weather DOC options are booked through DOC as usual.",
      ], ["Save a backup beside each campsite", "Forecast at each stop", "Check road conditions with NZTA"], undefined, true),
    ],
    sources: [
      { label: "MetService: New Zealand weather and warnings", url: "https://www.metservice.com/" },
      { label: "NZ Civil Defence: get ready for severe weather", url: "https://www.civildefence.govt.nz/" },
      { label: "NZTA Journey Planner (highway conditions and EV chargers)", url: "https://www.journeys.nzta.govt.nz/" },
    ],
  }),
];
