import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * New Zealand and Australia in one trip, planned from the New Zealand end: order, days, entry rules on both
 * sides, flights, borders and vehicles. Every fee and rule is from the official pages in `sources`, read on
 * 23 December 2026. Facts file: docs/growth/seasonal/new-zealand-and-australia-one-trip-facts.md.
 */
export const faq = [
  ["Can you do New Zealand and Australia in one trip?", "Yes. Fly between them, about 3 hours 35 minutes from Auckland to Sydney, and hire a separate vehicle in each country. Three weeks is a sensible minimum if you want to see more than a city or two in each."],
  ["Should I visit New Zealand or Australia first?", "Let the month decide. If you want the tropical north of Australia, go there in the dry season, roughly May to September. In the southern summer, take New Zealand and southern Australia and leave the north for another time. Outside those, put the country with the fixed bookings first."],
  ["Do I need a visa for both Australia and New Zealand?", "Each country has its own entry rules and one does not cover the other. New Zealand citizens need no visa before travelling to Australia, citizens of Australia need no visa or NZeTA for New Zealand, and most other visitors need permission for each, so check both government sites with your passport."],
  ["Can you travel from New Zealand to Australia by boat or car?", "You cannot drive it, and there is no car ferry across the Tasman. Unless you are on a cruise, you fly."],
  ["Is there a time difference between Australia and New Zealand?", "Yes. New Zealand is usually 2 hours ahead of Sydney. The gap is 3 hours for one week each spring, because New Zealand starts daylight saving a week earlier, and other states keep different time, so check the city you are flying to."],
] as const;

export default a({
  slug: "new-zealand-and-australia-one-trip",
  publishAt: "2027-02-07",
  title: "New Zealand and Australia in One Trip 2027: Order, Days, Visas and Flights",
  description: "Both countries in one trip: Auckland to Sydney is about 3 h 35 by air. Which to visit first, how many days each, NZeTA and entry rules for Australia, biosecurity and vehicles.",
  category: "Trip planning",
  region: "New Zealand",
  places: ["New Zealand", "Australia", "Auckland", "Christchurch", "Sydney"],
  imageAlt: "Surf rolling into Piha Beach on the Tasman Sea, with Lion Rock standing between the water and the black sand under a blue sky",
  related: ["new-zealand-campervan-4-to-6-weeks-itinerary", "new-zealand-three-week-campervan-route", "10-day-campervan-itinerary-new-zealand", "one-week-campervan-itinerary-new-zealand", "new-zealand-biosecurity-camping-gear", "overseas-driver-licence-new-zealand", "campervan-hire-cost-new-zealand-2026"],
  faq,
  intro:
    "Yes, you can see New Zealand and Australia in one trip: Auckland to Sydney is about 3 hours 35 minutes by air, and three weeks is enough to do a fair slice of each. The things that trip people up are not the flights but the two sets of entry rules, two biosecurity borders and a separate vehicle on each side. This is how to put it together from the New Zealand end.",
  sections: [
    s("Can you do both in one trip?", [
      "You can, as long as you treat it as two road trips joined by a flight. There is no road or car ferry across the Tasman, so whatever you hire in New Zealand stays here, and you pick up something else when you land. That is no bad thing: a small car in the city and a campervan for the open country can be two different choices.",
      "What does not work is trying to see all of either country. New Zealand is two main islands with a sea crossing between them, and Australia is a continent. Pick one island or one route here and one stretch of coast or one region there. With two weeks in total, do one country properly and give the other a few days in one city at most.",
    ], ["Two road trips joined by a flight", "A separate vehicle in each country", "Two weeks suits one country, not two"]),
    s("How many days in each country", [
      "Give New Zealand at least 10 days, and split a longer trip about evenly. The table is a starting point for two people who want to drive and camp, not a rule.",
      "Our 1 week itinerary stays in the North Island, the 10 day and 3 week routes show how far you can get with more time, and the 4 to 6 week itinerary covers both islands at an easy pace. Count the day you fly as lost on both sides: by the time you return a vehicle, check in, land, clear the border and collect the next one, there is not much left.",
    ], ["Split a long trip about evenly", "Lose a full day to each flight", "Fewer moves beats more places"], {
      caption: "Suggested splits for one trip covering both countries, not counting long-haul flights to and from home.",
      head: ["Total trip", "New Zealand", "Australia", "What it suits"],
      rows: [
        ["2 weeks", "10 days, one island", "4 days, one city", "A taste of the second country"],
        ["3 weeks", "11 days, one island", "10 days, one route", "A real road trip in each"],
        ["4 weeks", "2 weeks, both islands", "2 weeks, one region", "The classic even split"],
        ["6 weeks", "3 weeks, both islands", "3 weeks, one or two regions", "Room for rest days and weather"],
      ],
    }),
    s("Which country first, and when", [
      "Put the month first and the order second. Summer falls in the same months in New Zealand and southern Australia, but northern Australia runs on a different clock: the Bureau of Meteorology gives its wet season as October to April, with the official tropical cyclone season from 1 November to 30 April. If you want Darwin, Cairns or the Kimberley, go between May and September, and expect New Zealand to be in its cold months then.",
      "If New Zealand is the main trip, think about where you will be tired. Arriving from the northern hemisphere, some people like to shake off the flight in a city across the Tasman and finish here on the road; others drive New Zealand fresh and end somewhere warm. What matters more is bookings. Over Christmas and New Year our campsites fill early, so put the leg with fixed dates first in your planning and fit the other around it.",
    ], ["Northern Australia: May to September", "Southern summer: New Zealand and southern Australia", "Book the fixed-date leg first"]),
    s("Visas and entry rules on both sides", [
      "You need to meet each country's rules separately. Most visitors from visa waiver countries request a New Zealand Electronic Travel Authority (NZeTA), which costs from NZ$17, and pay the NZ$100 International Visitor Conservation and Tourism Levy with it. It is valid for 2 years for most travellers and allows visits of up to 3 months at a time, or 6 months for UK passports, so one covers you if you go across the Tasman and come back.",
      "For Australia, eligible passports apply for an Electronic Travel Authority (subclass 601) in the official ETA app for a AU$20 service charge, and many European passports can use the free eVisitor (subclass 651) instead. Both allow repeat visits in a 12 month period, up to 3 months each. New Zealand citizens do not apply before travelling and are considered for a Special Category visa on arrival. For two adults who need the NZeTA and the ETA app, the entry fees start at about NZ$234 plus AU$40.",
      "Watch the onward ticket rule. Airlines must see that you will leave New Zealand, and Immigration New Zealand says the ticket has to be paid for and go to a country you have the right to enter. If your way out is a flight to Australia, have your permission to enter Australia sorted before you check in for the flight here.",
    ], ["One NZeTA covers a return visit", "Sort the visa for Australia before flying to New Zealand", "Your passport decides which visa: check both sites"], {
      caption: "Entry permission for a holiday, from the two immigration departments, read on 23 December 2026. Other passports and visa types have their own rules.",
      head: ["Your passport", "Into New Zealand", "Into Australia"],
      rows: [
        ["New Zealand", "No visa needed", "No visa before travel; Special Category visa on arrival"],
        ["Australia", "No visa or NZeTA needed", "No visa needed"],
        ["Visa waiver or ETA eligible", "NZeTA from NZ$17 plus NZ$100 levy", "ETA with AU$20 app charge"],
        ["Many European passports", "NZeTA from NZ$17 plus NZ$100 levy if visa waiver", "eVisitor, free"],
      ],
    }),
    s("Flying across the Tasman", [
      "Flights are short. Air New Zealand gives about 3 hours 35 minutes from Auckland to Sydney and about 3 hours 40 minutes from Wellington or Christchurch, and it also flies non-stop to Sydney from Queenstown. Other cities across the Tasman and other airlines widen the choice.",
      "Buy an open-jaw ticket if you can: arrive in one city and leave from another, such as into Auckland, out of Christchurch to Australia, and home from there. It saves driving back to where you started and, on a two-island trip, a second ferry crossing. Price the one-way vehicle fee against that saving. Because both sets of clocks matter, check arrival times in local time: New Zealand is usually 2 hours ahead of Sydney.",
    ], ["Arrive in one city, leave from another", "Compare one-way hire fees", "New Zealand is usually 2 hours ahead of Sydney"]),
    s("Biosecurity and camping gear at both borders", [
      "Clean your gear before every flight and declare it at every border. New Zealand requires everyone to complete a New Zealand Traveller Declaration, and used equipment, including tramping boots, tents and camping gear, must be declared. Failing to declare risk goods, even by accident, can mean an instant fine of NZ$400.",
      "Australia screens arriving travellers as well, and its agriculture department asks you to declare camping equipment and to clean it thoroughly before you travel. Gear that has been in fresh water, such as waders or a kayak, has to be clean and completely dry. Do the cleaning the night before you leave each country, while there is still time for a tent to dry, and leave food behind rather than guessing what is allowed.",
      "Stoves need thought too. Air New Zealand says camping stoves and fuel containers must be completely cleaned and free from fuel vapours, and items that smell of fuel may be refused. Do not pack gas canisters: buy them after you land. Our biosecurity guide goes through what to scrub.",
    ], ["Declare boots and tents both ways", "Clean and dry gear the night before", "Buy gas after you land"]),
    s("Driving and campervans in two countries", [
      "You drive on the left in both, which makes the second leg easier. Check your licence against each set of rules: our overseas licence guide covers New Zealand, and Austroads says visitors to Australia can generally drive on a valid overseas licence, with limits of 3 months in the Northern Territory and 6 months in New South Wales and Victoria.",
      "Hire separately on each side and read both agreements, since road restrictions, insurance excess and one-way fees differ between firms and countries. Camping rules differ too. Here, freedom camping depends on council and DOC rules and often needs a certified self-contained vehicle, so do not assume that what you did across the Tasman is allowed here. Our campervan hire cost guide gives current New Zealand rates.",
    ], ["Left-hand traffic in both", "Read each hire agreement", "Camping rules do not carry across"]),
    s("Health cover, insurance and money", [
      "Buy one travel insurance policy that names both countries. New Zealand's ACC scheme covers everyone injured in an accident here, visitors included, but ACC says you still need travel insurance because it does not cover illness, disrupted plans or emergency travel home.",
      "Across the Tasman, New Zealand citizens and permanent residents visiting Australia can get free emergency treatment at public hospitals under a reciprocal agreement, but there can be charges for some services, such as ambulance transport. Other visitors should check whether their own country has an agreement. For money, the two dollars are different currencies, so set your card to pay in the local one and budget each leg on its own with our New Zealand travel cost guide.",
    ], ["One policy naming both countries", "ACC covers accidents, not illness", "Budget each country in its own dollar"]),
    s("Planning the New Zealand half in KiwiCamping", [
      "Use the app for the leg where you are camping in New Zealand. KiwiCamping maps DOC campsites, huts, holiday parks and dump stations across both main islands, and a trip with ordered stops and dates shows the route distance between them.",
      "Save the camps you want before you leave home, add your flight days as fixed ends, and check each stop's forecast as you get close. Booking and park rules still come from the park or DOC, not the app. It is an iPhone app.",
    ], ["Save camps before you leave", "Put stops in driving order", "Confirm bookings with the operator"], undefined, true),
  ],
  sources: [
    { label: "Immigration New Zealand: NZeTA", url: "https://www.immigration.govt.nz/visas/new-zealand-electronic-travel-authority-nzeta/" },
    { label: "MBIE: visitor levy information for visitors", url: "https://www.mbie.govt.nz/immigration-and-tourism/tourism/tourism-funding/international-visitor-conservation-and-tourism-levy/information-for-visitors" },
    { label: "Home Affairs: New Zealand citizens", url: "https://immi.homeaffairs.gov.au/entering-and-leaving-australia/new-zealand-citizens/overview" },
    { label: "Home Affairs: Electronic Travel Authority (subclass 601)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601" },
    { label: "Home Affairs: eVisitor (subclass 651)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651" },
    { label: "MPI: how to declare items when arriving in New Zealand", url: "https://www.mpi.govt.nz/bring-send-to-nz/bringing-and-posting-items-to-nz/how-to-declare-items-when-arriving-in-nz" },
    { label: "Department of Agriculture, Fisheries and Forestry: advice to travellers", url: "https://www.agriculture.gov.au/biosecurity-trade/travelling/to-australia/advice-to-travellers" },
    { label: "Air New Zealand: restricted items", url: "https://www.airnewzealand.com/en-nz/travel-info/baggage/restricted-items" },
    { label: "Air New Zealand: flights to Sydney", url: "https://www.airnewzealand.com/en-nz/travel-info/destinations/sydney" },
    { label: "Bureau of Meteorology: the monsoon", url: "https://www.bom.gov.au/resources/learn-and-explore/climate-knowledge-centre/climate-factors/monsoon" },
    { label: "Bureau of Meteorology: tropical cyclone season", url: "https://www.bom.gov.au/climate/cyclones/australia/" },
    { label: "Austroads: drivers visiting Australia", url: "https://austroads.gov.au/drivers-and-vehicles/overseas-drivers/visiting-drivers" },
    { label: "ACC: visitors injured in New Zealand", url: "https://www.acc.co.nz/im-injured/what-we-cover/if-youre-a-visitor-injured-in-new-zealand" },
    { label: "MFAT: health for New Zealanders", url: "https://www.mfat.govt.nz/en/countries-and-regions/australia-and-pacific/australia/new-zealand-high-commission-to-australia/living-in-australia/daily-life-in-australia/health" },
    { label: "New Zealand Government: daylight saving", url: "https://www.govt.nz/browse/recreation-and-the-environment/daylight-saving/" },
    { label: "NSW Government: daylight saving", url: "https://www.nsw.gov.au/about-nsw/daylight-saving" },
  ],
});
