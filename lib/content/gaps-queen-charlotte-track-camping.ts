import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Camping on the Queen Charlotte Track, written 23 December 2026. Fees, rules, fares and distances are from the
 * DOC, track cooperative, boat operator and campground pages in `sources`; see
 * docs/growth/seasonal/queen-charlotte-track-camping-facts.md.
 */
export const faq = [
  ["Can you camp on the Queen Charlotte Track?", "Yes. DOC runs six campsites on the track, at Schoolhouse Bay, Camp Bay, Bay of Many Coves, Black Rock, Cowshed Bay and Davies Bay, and all of them must be booked at any time of year. Mistletoe Bay Eco Village has a private campground as well."],
  ["How much does the Queen Charlotte Track cost?", "The track has no booking fee of its own, but two adults pay for the private land pass, camping and boats. Walking it over four nights comes to about $508 for two, before food, using DOC camps, Mistletoe Bay and a boat at $150 an adult."],
  ["Do I need a pass for the Queen Charlotte Track?", "You need a Queen Charlotte Track Land Cooperative pass for the private land between Kenepuru Saddle and Anakiwa. It costs $25 for a day, $50 for up to 5 consecutive days or $75 for a season, and school children walk free."],
  ["How long does it take to walk the Queen Charlotte Track?", "Most walkers take 3 to 5 days for the 73.5 km from Meretoto/Ship Cove to Anakiwa. With DOC campsites, five days and four nights keeps every day to about 7 hours or less."],
  ["Can I take my dog on the Queen Charlotte Track?", "Only between Anakiwa and Davies Bay, on a leash and with a DOC permit from the Nelson Visitor Centre. Dogs are not allowed on the rest of the track."],
] as const;

export default a({
  slug: "queen-charlotte-track-camping",
  publishAt: "2027-01-30",
  title: "Queen Charlotte Track Camping 2027: DOC Campsites, Pass and Boat Costs",
  description: "The Queen Charlotte Track has six DOC campsites at $10 to $15 an adult, all booked ahead. Which to stay at, the land pass, the boats, and what four nights cost two people.",
  category: "Camping guides",
  region: "Marlborough",
  places: ["Meretoto/Ship Cove", "Schoolhouse Bay", "Camp Bay", "Black Rock", "Cowshed Bay", "Mistletoe Bay", "Anakiwa", "Picton"],
  imageAlt: "A turquoise bay in the Marlborough Sounds seen from high on the Queen Charlotte Track, with tree ferns in the foreground and forested ridges behind",
  related: ["picton-to-nelson-drive-guide", "freedom-camping-picton", "cook-strait-ferry-campervan-guide", "freedom-camping-marlborough-2026", "doc-campsite-pass-new-zealand", "doc-campsites-new-zealand-guide", "doc-booking-cancellation-refund-policy-new-zealand", "top-of-the-south-itinerary-nelson-golden-bay-marlborough"],
  hubs: ["camping/marlborough"],
  officialLink: { domain: "doc.govt.nz", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/marlborough/places/queen-charlotte-sound-totaranui-area/things-to-do/tracks/queen-charlotte-track/" },
  intro:
    "You can camp the whole Queen Charlotte Track in the Marlborough Sounds: DOC has six campsites along its 73.5 km, at $10 to $15 an adult a night, and every one has to be booked. A boat takes you from Picton to the start at Meretoto/Ship Cove, and you walk back towards town to Anakiwa.",
  sections: [
    s("Queen Charlotte Track campsites", [
      "Book Bay of Many Coves and Black Rock early, because each has only about 10 tent sites. DOC's six camps all have toilets and a water supply, none has cooking facilities, and no spaces are held for people who turn up without a booking. Camping is not allowed at Meretoto/Ship Cove itself.",
      "Children aged 5 to 17 pay $5 a night at the $10 camps and under 5s are free. At Cowshed Bay adults pay $15, children $5, and there is a cold shower. The DOC Campsite Pass works at all six. Book online, since booking by phone or at a visitor centre adds a $10 fee.",
      "Bay of Many Coves and Black Rock sit up on the ridge. Their water is collected from the shelter roof, is untreated and can run short or run out in a dry summer, so arrive carrying your own.",
      "Mistletoe Bay Eco Village is the comfortable one. It has more than 40 unpowered sites, a camp kitchen and hot showers at $2 for 4 minutes, at $24 an adult and $12 a child aged 5 to 15, with a $48 minimum a site from 15 December to 15 February and on holidays unless you are a solo track walker. It has no power and does not allow dogs.",
    ], ["Book every DOC night", "No camping at Ship Cove", "Carry water to the ridge camps"], {
      caption: "Camps along the track, north to south. Adult fees a night, read on 23 December 2026; tent numbers are DOC's approximate figures. Bags means Beachcomber's boat can drop your luggage there.",
      head: ["Campsite", "Adult a night", "Tent sites", "Cooking shelter", "Bags by boat"],
      rows: [
        ["Schoolhouse Bay (DOC)", "$10", "About 15", "No", "No"],
        ["Camp Bay (DOC)", "$10", "About 20", "Yes", "Yes"],
        ["Bay of Many Coves (DOC)", "$10", "About 10", "Yes", "No"],
        ["Black Rock (DOC)", "$10", "About 10", "Yes", "No"],
        ["Cowshed Bay (DOC)", "$15", "About 30", "Yes", "Yes, by Torea jetty"],
        ["Davies Bay (DOC)", "$10", "About 25", "Yes", "No"],
        ["Mistletoe Bay (private)", "$24", "Over 40", "Camp kitchen", "Yes"],
      ],
    }),
    s("A four-night walking itinerary", [
      "Walk north to south over five days, carrying everything, if you want to sleep in a tent without any huge days. The first day is deliberately short: it leaves time for the boat, for Ship Cove's waterfall walk and for the climb over to Resolution Bay.",
      "Day four is where you can change your mind. Cowshed Bay is a 700 m track down from Torea Saddle and you climb back up in the morning, so carrying on to Mistletoe Bay saves the detour and gets you a hot shower. If you would rather finish on a DOC camp, Davies Bay is about an hour short of Anakiwa and has a safe swimming beach.",
    ], ["Longest day is about 22 km", "Short first day", "You carry your own gear"], {
      caption: "Distances and times from DOC's track page, with day four added up from its sections. DOC says its times lean towards a slow walker.",
      head: ["Day", "Walk", "Time", "Sleep at"],
      rows: [
        ["1", "Ship Cove to Resolution Bay, 4.5 km", "About 2 h", "Schoolhouse Bay"],
        ["2", "Resolution Bay to Camp Bay, 22 km", "About 7 h", "Camp Bay"],
        ["3", "Camp Bay along the ridge to Black Rock", "About 6 h", "Black Rock"],
        ["4", "Black Rock over Torea Saddle to Mistletoe Bay", "About 6 h", "Mistletoe Bay"],
        ["5", "Mistletoe Bay to Anakiwa, 12.5 km", "About 4 h", "Home or Picton"],
      ],
    }),
    s("Walking with a day pack instead", [
      "You can have the boat carry your tent, but only to some camps, and that makes for longer days. Beachcomber transfers bags to Camp Bay, to Cowshed Bay by way of Torea jetty and to Mistletoe Bay, and not to Schoolhouse Bay, Bay of Many Coves, Black Rock or Davies Bay.",
      "The three-night version is Camp Bay, then Cowshed Bay, then Mistletoe Bay. The catch is the first day, about 26.5 km and 9 hours from Ship Cove, followed by about 24.5 km and 8 hours along the ridge. It suits fit walkers who start on the first boat. If that sounds too much, carry your pack and use the plan above.",
      "Beachcomber includes one bag of under 20 kg each with its track pass, moves bags north to south only, and says the service may not run on its reduced winter timetable.",
    ], ["Camp Bay, Cowshed Bay, Mistletoe Bay", "One bag each, under 20 kg", "Bags go north to south"]),
    s("Water taxis: getting to Ship Cove and home", [
      "Take a morning boat from Picton to Ship Cove, about an hour and a half, and book the pick-up from Anakiwa at the same time. There is no road to Ship Cove, so the boat is the one part you cannot skip if you want the full track.",
      "Beachcomber's Great Track and Pack Pass is from $150 an adult and $83 a child aged 5 to 14, with transport both ways and the bag drops above. It leaves Picton at 8 am from 1 October to 30 April, or 9 am year-round, and the listed pick-up leaves Anakiwa at 3.30 pm. Cougar Line's Round Trip Track Pass is $155 an adult and $77.50 a child aged 2 to 15, includes daily bag transfers, and charges $15 each way for a bike.",
      "Anakiwa is also on the road, about 30 minutes' drive from Picton, and regular and on-demand buses run between them. If you are on day five from Mistletoe Bay with a 3.30 pm boat, leave by mid-morning so a slow climb does not cost you the ride.",
    ], ["No road to Ship Cove", "Book both ends together", "Allow 4 hours for the last day"]),
    s("The Queen Charlotte Track pass", [
      "Buy a Queen Charlotte Track Land Cooperative pass before you reach Kenepuru Saddle, because the track crosses private land between there, Torea Saddle, Te Mahia Saddle and Anakiwa. It costs $25 for one day, $50 for up to 5 consecutive days and $75 for a season, and school children walk free.",
      "For the full track the $50 multi-day pass is the one. The pass pays for access and track upkeep, not camping, and boat fares do not include it. You can buy it online or in the cooperative's app, at the Picton i-SITE, from Cougar Line and at some places along the track.",
      "The northern part, from Ship Cove to Kenepuru Saddle, needs no pass, so a day walk from Ship Cove to Endeavour Inlet costs only the boat.",
    ], ["$50 covers up to 5 days", "Free for school children", "Not included in boat tickets"]),
    s("What camping costs two people", [
      "Allow about $508 for two adults on the four-night plan, before food. That is $108 of camping (three DOC nights at $20 for two, and $48 at Mistletoe Bay), $100 for two multi-day land passes and $300 for two Beachcomber track passes.",
      "The three-night plan with bags comes to about $498: $98 of camping, the same $100 of land passes and $300 for the boat. Choosing it saves little money, so choose by how far you want to walk in a day. With Cougar Line's fare either total is $10 higher.",
      "Lodges are the dearer way to do it. Furneaux Lodge, Punga Cove, Ngahere Hou and Portage Resort are among the places along the track with beds, and they set their own prices, so check each one for your dates.",
    ], ["About $508 for two, four nights", "Camping is the small part", "Boats are the big cost"]),
    s("How hard it is, when to go and what to carry", [
      "The track is long rather than steep, and moderate fitness is enough if you give it the days. It tops out below 500 m, but there are rough, rocky and steep downhill stretches, and the clay gets slippery after rain.",
      "It is open all year. Summer is warm, busy and good for swimming, and autumn is warm and quieter. DOC says to book well in advance for 1 December to 28 February and public holiday weekends. Wasps are common on beech trees in late summer and autumn, so take antihistamines if stings are a problem for you.",
      "Treat all water, including from the taps at DOC camps, which DOC says is not safe to drink as it comes: filter it, treat it or boil it for 3 minutes. No open fires are allowed, so bring a portable cooker, and sections can close in extreme fire danger. There are no rubbish bins anywhere on the track.",
      "Mountain bikers take 2 to 3 days. The track's own website says it is open to bikes all year, while DOC's printed brochure shows the Ship Cove to Kenepuru Saddle section closed to bikes from 1 December to 28 February, so ask DOC or the Picton i-SITE before you ride that end in summer.",
    ], ["Treat tap water at DOC camps", "Cooker only, no fires", "Carry your rubbish out"]),
    s("Day walks and where to park the campervan", [
      "If five days is too many, walk Anakiwa to Davies Bay, an easy two hours return on an old bridle path that needs no boat and no pass. For a bigger day, take a boat to Ship Cove and walk to the head of Endeavour Inlet, about 5 and a half hours on foot, or walk from Torea Bay to Mistletoe Bay, about 3 hours, for which you need the pass.",
      "With a campervan, leave it sorted before you sail. Smiths Farm Holiday Park is on Queen Charlotte Drive near the Anakiwa end, lists unpowered sites from $25 and powered sites from $28 a night, and can arrange a ride from the Anakiwa jetty if you ask ahead. DOC's Whatamango Bay campsite, 15 minutes from the ferry terminal, is $15 an adult.",
      "Do not plan on sleeping in a Picton car park, as our freedom camping in Picton guide explains. If you are coming off the ferry, read the Cook Strait ferry guide, and if you are heading west afterwards, the Picton to Nelson drive compares the two roads.",
    ], ["Davies Bay: easy and free of the pass", "Smiths Farm is near Anakiwa", "No sleeping in Picton car parks"]),
    s("Planning the track with KiwiCamping", [
      "KiwiCamping puts the DOC campsites and holiday parks around Picton and the Sounds on one map, so you can see where each night falls. Save them as stops in a trip with dates and notes, such as your boat time and booking numbers, and check the forecast for each place before you go.",
      "It does not take bookings or report track closures, so book camps with DOC and check DOC's track page for slips and alerts the day before. It is an iPhone app.",
    ], ["Camps on one map", "Dates and notes on each stop", "Book DOC sites with DOC"], undefined, true),
  ],
  faq,
  sources: [
    { label: "DOC: Queen Charlotte Track", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/marlborough/places/queen-charlotte-sound-totaranui-area/things-to-do/tracks/queen-charlotte-track/" },
    { label: "DOC: Queen Charlotte Track brochure", url: "https://www.doc.govt.nz/globalassets/documents/parks-and-recreation/places-to-visit/nelson-marlborough/queen-charlotte-track-brochure.pdf" },
    { label: "DOC: Schoolhouse Bay Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/marlborough/places/queen-charlotte-sound-totaranui-area/things-to-do/campsites/schoolhouse-bay-campsite/" },
    { label: "DOC: Camp Bay Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/marlborough/places/queen-charlotte-sound-totaranui-area/things-to-do/campsites/camp-bay-campsite/" },
    { label: "DOC: Bay of Many Coves Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/marlborough/places/queen-charlotte-sound-totaranui-area/things-to-do/campsites/bay-of-many-coves-campsite/" },
    { label: "DOC: Black Rock Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/marlborough/places/queen-charlotte-sound-totaranui-area/things-to-do/campsites/black-rock-campsite/" },
    { label: "DOC: Cowshed Bay Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/marlborough/places/pelorus-and-kenepuru-sounds-area/things-to-do/campsites/cowshed-bay-campsite/" },
    { label: "DOC: Davies Bay Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/marlborough/places/queen-charlotte-sound-totaranui-area/things-to-do/campsites/davies-bay-campsite/" },
    { label: "DOC: Whatamango Bay Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/marlborough/places/queen-charlotte-sound-totaranui-area/things-to-do/campsites/whatamango-bay-campsite/" },
    { label: "Queen Charlotte Track Land Cooperative: buy passes", url: "https://www.qctlc.com/buy-passes" },
    { label: "Queen Charlotte Track: need to know", url: "https://www.qctrack.co.nz/need-to-know" },
    { label: "Beachcomber Cruises: Great Track and Pack Pass", url: "https://mailboat-nz.rezdy.com/122681/great-track-and-pack-pass" },
    { label: "Cougar Line: Round Trip Track Pass", url: "https://www.cougarline.co.nz/queen-charlotte-track/round-trip-track-pass/" },
    { label: "Mistletoe Bay Eco Village: camping", url: "https://www.mistletoebay.co.nz/camping/" },
    { label: "Smiths Farm Holiday Park", url: "https://smithsfarm.co.nz/accommodation/" },
  ],
});
