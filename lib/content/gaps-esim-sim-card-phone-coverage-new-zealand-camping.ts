import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Visitor SIMs, eSIMs and phone coverage for campers, written 23 December 2026. Prices, satellite terms and
 * emergency calling facts are from the network, DOC, Police, Apple and Telecommunications Forum pages in `sources`;
 * see docs/growth/seasonal/esim-sim-card-phone-coverage-new-zealand-camping-facts.md.
 */
export const faq = [
  ["What is the best SIM card for New Zealand for tourists?", "For camping, a One NZ Travel eSIM is a strong pick if your phone is satellite-ready, because satellite texting is included: $49 buys 10 GB for 60 days. For unlimited data on a short trip, the 2degrees travel SIM is $35 for 7 days or $60 for 14."],
  ["Can I buy a New Zealand eSIM before I arrive?", "Yes. One NZ, Spark and 2degrees all sell visitor eSIMs online. Your phone needs to support eSIM and be unlocked, and you connect to the New Zealand network once you land."],
  ["Is there mobile coverage in the South Island?", "In towns and along many main roads, yes, but not everywhere. Fiordland, mountain valleys, parts of the West Coast and remote campsites can have weak signal or none, so check the coverage map for your network and plan to be without it."],
  ["Is there phone reception at Milford Sound?", "DOC lists reception at Milford Sound, Te Anau Downs, Totara Campsite and The Divide, and says mobile reception along the Milford Road is otherwise limited."],
  ["Can I call 111 with an overseas phone in New Zealand?", "Probably, but not certainly. The networks cannot promise that a phone bought overseas will connect a 111 call since 3G was switched off, so check yours, and carry a distress beacon where coverage is doubtful."],
  ["Can you text by satellite in New Zealand?", "Yes, with an eligible phone, plan and clear view of the sky on One NZ or Spark. An iPhone 14 or later can also text emergency services with Emergency SOS via satellite, without depending on a mobile network."],
] as const;

export default a({
  slug: "esim-sim-card-phone-coverage-new-zealand-camping",
  publishAt: "2027-02-02",
  title: "eSIM and SIM Cards in New Zealand 2027: Coverage for Camping",
  description: "One NZ and Spark visitor eSIMs start at $29. Plans compared, where camps lose signal, satellite texting, and whether your phone can call 111.",
  category: "Trip planning",
  region: "New Zealand",
  places: ["Milford Road", "Tōtaranui", "Catlins", "Westland", "Coromandel"],
  imageAlt: "A mobile phone mast against a clear blue sky in Taradale, Napier",
  related: ["car-hire-new-zealand", "queenstown-to-milford-sound-drive-guide", "kiwicamping-offline-data-guide", "new-zealand-severe-weather-camping", "river-crossing-safety-new-zealand", "doc-campsites-new-zealand-guide", "best-weather-apps-new-zealand"],
  intro:
    "Get a New Zealand eSIM or SIM card if you are here for more than a few days: One NZ and Spark visitor eSIMs start at $29 for 2 GB, and a camper with a recent iPhone does well on a One NZ Travel eSIM because satellite texting comes with it. No plan covers every campsite, so treat your phone as useful rather than as your way out of trouble.",
  sections: [
    s("Which eSIM or SIM card to buy for a camping trip", [
      "Pick One NZ if you want to send texts from places with no cell tower, 2degrees if you want unlimited data for a short trip, and Spark if its coverage map is stronger along your route or you want a plan that runs 90 days from $29. All prices are in New Zealand dollars.",
      "Two travellers do not need matching plans: put one satellite-ready phone on One NZ and choose the other by data and price, which also gives you a second network to try when one has no signal. On a trip of up to 14 days with plenty of streaming, the 2degrees unlimited plan at $60 is simpler than counting gigabytes.",
    ], ["Camping off the main road: One NZ", "Heavy data, short trip: 2degrees", "Check the map along your route"], {
      caption: "Visitor plan prices as each network or its sales partner listed them on 23 December 2026. Check for changes before you buy.",
      head: ["Plan", "Price", "Data", "Lasts"],
      rows: [
        ["One NZ Travel eSIM $29", "$29", "2 GB", "30 days"],
        ["One NZ Travel eSIM $49", "$49", "10 GB", "60 days"],
        ["One NZ Travel eSIM $69", "$69", "40 GB", "90 days"],
        ["One NZ Travel eSIM $99", "$99", "100 GB", "90 days"],
        ["Spark Travel Pack 2 GB", "$29", "2 GB", "90 days"],
        ["Spark Travel Pack 10 GB", "$49", "10 GB", "90 days"],
        ["Spark Travel Pack 50 GB", "$79", "50 GB", "90 days"],
        ["Spark Travel Pack 120 GB", "$129", "120 GB, then slower", "90 days"],
        ["2degrees travel SIM, 7 days", "$35", "Unlimited, fair use", "7 days"],
        ["2degrees travel SIM, 14 days", "$60", "Unlimited, fair use", "14 days"],
        ["2degrees travel SIM, 30 days", "$95", "Unlimited, fair use", "30 days"],
      ],
    }),
    s("Where to get it and what to check first", [
      "Buy the eSIM online before you fly, or pick up a SIM at the airport or in town. One NZ has stores at airports near duty free or arrivals, Spark has kiosks at Auckland and Christchurch airports, and 2degrees sells its travel SIM at select airports, tourist spots and its own stores. One NZ visitors call 777 after landing to activate.",
      "Your phone must be unlocked, and it needs eSIM support if you go that way. Buy and install at home on Wi-Fi if you can, then switch the data line over once you land. Keep your home SIM in the phone if your bank sends codes to it, and turn its data roaming off so it cannot run up charges.",
    ], ["Unlock your phone before you leave", "Install on Wi-Fi", "Roaming off on your home line"]),
    s("Is there mobile coverage where you camp?", [
      "Often in towns and at holiday parks near them, and often not at remote DOC campsites. One NZ says its satellite service takes over where cell towers cannot reach, which it puts at around 40% of the country's land. The networks' headline coverage claims say little about one particular valley, so check the map for where you will sleep.",
      "Read the DOC page for each campsite too, as many say what to expect. The maps predict outdoor coverage and do not promise it, and hills, bush, weather and the inside of a van all make a difference.",
    ], ["Check each network's map", "Read the DOC campsite page", "Download bookings before you leave town"], {
      caption: "What DOC said about mobile coverage at some popular camping areas, on 23 December 2026.",
      head: ["Place", "What DOC says"],
      rows: [
        ["Milford Road", "Limited, with reception at Te Anau Downs, Totara Campsite, The Divide and Milford Sound"],
        ["Purakaunui Bay, Catlins", "No mobile coverage"],
        ["Tōtaranui, Abel Tasman", "Unreliable"],
        ["Otto/MacDonalds, Westland", "Limited, so book before you arrive"],
        ["Broken Hills, Coromandel", "Limited"],
        ["Peel Forest, Canterbury", "Highly variable, with a public card phone on site"],
      ],
    }),
    s("Satellite texting from the back country", [
      "One NZ and Spark both let an eligible phone send texts through Starlink satellites when there is no tower, as long as you can see the sky. On One NZ, the travel eSIMs include satellite TXT on an eligible phone, and a $20 a month add-on brings data for selected apps such as WhatsApp and Google Maps on an iPhone 13 or newer and some Samsung models.",
      "Spark includes satellite data and text on some plans and sells it as an extra from $10 on others, so check your travel pack in the Spark app before you rely on it. 2degrees says satellite data for its customers is due during 2027.",
      "Most Android phones bought overseas will not work with Spark's satellite service, and One NZ warns that they may not work with its own. Trees, buildings and deep gorges can block the signal, so walk into the open and give a message time.",
    ], ["Needs a clear view of the sky", "Overseas Android phones may not work", "2degrees satellite data is due in 2027"]),
    s("Will your phone call 111 here?", [
      "Check it before you rely on it. All of New Zealand's 3G networks closed by 31 March 2026, and calls now need 4G voice calling. Some phones bought overseas cannot make 111 calls on it, even when data and ordinary calls work, and One NZ gives the same warning on its travel eSIM page.",
      "With a New Zealand SIM in the phone, free text 3G to 550 for a check from your provider, and update the software first. 111 calls are free and can work on another network when yours is down, so try even if your phone shows no signal. Satellite texting from a network does not give you a 111 call.",
      "An iPhone 14 or later has Emergency SOS via satellite, which lets you text emergency services with a clear view of the sky. It is free for two years after the phone is activated, and visitors can use it, though it is not offered on iPhones bought in mainland China and a few other places.",
    ], ["Text 3G to 550 to check your phone", "Try 111 even with no signal", "Satellite SOS needs open sky"]),
    s("Carry a distress beacon for remote camps and walks", [
      "A personal locator beacon is the thing to carry where coverage is doubtful, and Police recommend one there. When you set it off, it sends a satellite signal that shows New Zealand's Rescue Coordination Centre roughly where you are, with no need for mobile coverage.",
      "DOC gives $300 to $500 as the price to buy one, and you can hire them from tramping shops and some DOC visitor centres. Register it, and tell someone where you are going and when you will be back. A phone is for planning and chatting; a beacon is for when someone is hurt.",
    ], ["Hire one for a short trip", "Register it", "Leave your plan with someone"]),
    s("Save battery and data on the road", [
      "Run the phone in low power mode, keep it warm on cold nights and charge it in the car as you drive. Turn off automatic photo backup and app updates on mobile data, or a small plan will be gone before you know it. Where you find Wi-Fi, Wi-Fi calling lets you phone home without a mobile signal.",
      "Save your booking confirmations, the next campsite's address and the forecast before you lose signal. If the weather turns, you want them already on the screen.",
    ], ["Power bank in the tent", "Backups on Wi-Fi only", "Forecast before you leave town"]),
    s("Using KiwiCamping with a patchy signal", [
      "Core place details in KiwiCamping stay available without reception, so the campsite you saved still shows when the bars disappear. Live maps, weather, routing and outside web pages can need a connection, so open them while you still have one.",
      "Save your stops as a trip before you leave town, and check DOC's page for anything that changes. It is an iPhone app.",
    ], ["Save stops before you go", "Check weather in town", "Read DOC alerts"], undefined, true),
  ],
  faq,
  sources: [
    { label: "One NZ: travel SIM and eSIM", url: "https://one.nz/travel-sim/" },
    { label: "One NZ: satellite", url: "https://one.nz/why-choose-us/satellite/" },
    { label: "One NZ: satellite questions", url: "https://one.nz/faq/one-nz-satellite-frequently-asked-questions" },
    { label: "Spark: travel packs", url: "https://www.spark.co.nz/online/shop/mobile-plans/travel-pack" },
    { label: "Spark: visiting New Zealand", url: "https://www.spark.co.nz/help/mobile/roaming/visiting-nz" },
    { label: "Spark: satellite", url: "https://www.spark.co.nz/online/shop/mobile-plans/satellite" },
    { label: "Spark: satellite launch and add-on price", url: "https://www.spark.co.nz/online/about/our-company/news/The-best-network-coverage-just-got-better-as-Spark-launches-data-and-text-satellite-to-mobile-services-powered-by-Starlink" },
    { label: "2degrees: unlimited travel SIM", url: "https://www.2degrees.nz/mobile-plans/unlimited-travel-sim" },
    { label: "2degrees travel SIM sales partner: plan prices", url: "https://www.freevisitorsim.com/" },
    { label: "2degrees: satellite partners", url: "https://www.2degrees.nz/mobile-plans/satellite" },
    { label: "2degrees: coverage map", url: "https://www.2degrees.nz/coverage" },
    { label: "One NZ: coverage map", url: "https://one.nz/network/coverage/" },
    { label: "Telecommunications Forum: 3G shutdown", url: "https://www.tcf.org.nz/digital-living/understanding-the-3g-shutdown" },
    { label: "Telecommunications Forum: communications in an emergency", url: "https://www.tcf.org.nz/digital-living/consumer-info-hub/communications-during-an-emergency" },
    { label: "Apple: Emergency SOS via satellite", url: "https://support.apple.com/en-nz/101573" },
    { label: "NZ Police: personal locator beacons", url: "https://www.police.govt.nz/faq/im-going-trampinghuntingboating-do-you-recommend-i-take-personal-locator-beacon" },
    { label: "DOC: distress beacons", url: "https://www.doc.govt.nz/parks-and-recreation/know-before-you-go/distress-beacon/" },
    { label: "DOC: Milford Road", url: "https://www.doc.govt.nz/milfordroad" },
    { label: "DOC: Purakaunui Bay Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/otago/places/catlins-coastal-area/things-to-do/purakaunui-bay-campsite/" },
    { label: "DOC: Tōtaranui Campground", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/nelson-tasman/places/abel-tasman-national-park/things-to-do/campsites/totaranui-campground/" },
    { label: "DOC: Otto/MacDonalds Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/west-coast/places/westland-tai-poutini-national-park/things-to-do/campsites/otto-macdonalds-campsite/" },
    { label: "DOC: Broken Hills Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/coromandel/places/coromandel-forest-park/things-to-do/campsites/broken-hills-campsite/" },
    { label: "DOC: Peel Forest Campground", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/peel-forest-park-scenic-reserve/things-to-do/peel-forest-campground/" },
  ],
});
