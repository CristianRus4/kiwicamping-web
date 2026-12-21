import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * A 4, 5 and 6 week campervan route, written 22 December 2026. Entry rules from Immigration New Zealand,
 * ferry and hire terms from the operators' own pages, DOC Campsite Pass terms from DOC. No distances or drive
 * times are quoted: the day-by-day detail lives in the linked route guides. Facts file:
 * docs/growth/seasonal/d22-three-guides-2026-12-22-facts.md.
 */
export const faq = [
  ["How long should a campervan trip in New Zealand be?", "Four weeks is the length where both islands stop feeling like a compromise: you can rest one day in seven and have no day that is only driving. Three weeks works with tight planning, and five or six weeks let you add Northland and slow down."],
  ["Can I stay 6 weeks in New Zealand without a visa?", "If your passport lets you travel on an NZeTA, yes. Immigration New Zealand says an NZeTA allows visits of up to 3 months at a time, or up to 6 months for UK passport holders, and the NZeTA is valid for 2 years. Check whether you need a visa or an NZeTA for your own passport on Immigration New Zealand's site."],
  ["Do I cross Cook Strait once or twice?", "Once, for any one-way trip, which is why a one way hire from Auckland to Christchurch or the reverse suits 4 to 6 weeks. A round trip from one city means two crossings and a second ferry fare."],
  ["Is it cheaper to hire a campervan for longer?", "Sometimes. Britz was offering 5% off the daily rate for hires of 21 days or more on 22 December 2026, for bookings and travel before 31 March 2027, and other operators have their own long-hire offers. Ask for the one way fee and the long hire discount in the same quote."],
] as const;

export default a({
  slug: "new-zealand-campervan-4-to-6-weeks-itinerary",
  publishAt: "2027-01-08",
  title: "4, 5 and 6 Weeks in New Zealand by Campervan: Route, Pace and Hire Terms (2027)",
  description: "Week-by-week campervan routes for 4, 5 and 6 weeks across both islands, what each extra week buys over 2 and 3 weeks, the ferry, long hire terms and NZeTA length.",
  category: "Road trips",
  region: "New Zealand",
  places: ["Both islands", "Northland", "Rotorua", "Wellington", "Abel Tasman", "West Coast", "Queenstown", "Fiordland", "Christchurch"],
  imageAlt: "A white campervan parked on a pebble beach beside a turquoise lake, with two folding chairs and a table in front and mountains behind",
  related: ["new-zealand-three-week-campervan-route", "two-week-camper-itinerary-new-zealand", "one-week-campervan-itinerary-new-zealand", "campervan-budget-new-zealand", "campervan-relocations-new-zealand", "north-island-vs-south-island-campervan", "new-zealand-driving-day-planner", "doc-campsite-pass-new-zealand"],
  intro:
    "Four weeks is where a New Zealand campervan trip stops being a compromise: both islands, a rest day in most weeks and no day that is only driving. Five weeks adds Northland at the start, and six weeks lets you stay two or three nights in almost every place and still cross Cook Strait once. All three fit inside the 3 months a visit on an NZeTA allows, or 6 months for UK passports, so your hire dates and budget set the length, not your entry paperwork.",
  sections: [
    s("What the extra weeks buy", [
      "Our 2 week and 3 week itineraries are routes: they pick the places that fit and leave the rest. Past three weeks the question changes from what to cut to what to add, and the answer is mostly time in the places you already pass through. The table shows what each length gives you, and the 1 week guide is the North Island loop if you only have a short trip.",
      "The gain is not more kilometres. It is fewer one-night stops, a rest day you can spend where you like, and a buffer for the weather, the ferry and a closed road.",
    ], ["Extra weeks add stops and rest, not just distance", "Cross Cook Strait once on any one-way trip", "Keep the last two days soft"], {
      caption: "What each trip length gives you, for a one-way hire from Auckland to Christchurch.",
      head: ["Length", "What it buys", "Where the time goes"],
      rows: [
        ["2 weeks", "Both islands as a single route", "Few stops, long driving days, no spare day"],
        ["3 weeks", "A comfortable two-island trip", "Two nights in the four places worth it"],
        ["4 weeks", "A rest day most weeks", "Two nights in more places and a rest day each week"],
        ["5 weeks", "Northland added", "Bay of Islands and the Far North before Rotorua"],
        ["6 weeks", "Slow travel", "East Cape or Taranaki, Dunedin and the Catlins"],
      ],
    }),
    s("Week by week for 4, 5 and 6 weeks", [
      "Read the table down a column for one trip length. The routes share a spine, Auckland to Wellington, the ferry, then the South Island to Christchurch, and each longer trip adds weeks in front of or inside it. Where a place has its own guide, that guide has the camps, the rules and the day-by-day detail, so this page does not repeat it.",
      "Four weeks is the baseline. Week 1 takes in Auckland, the Coromandel and Rotorua, week 2 runs through Taupō and Tongariro to Napier and Wellington, week 3 starts with the Cook Strait ferry and runs through Marlborough, Nelson and Abel Tasman to the West Coast, and week 4 covers the glaciers, Wānaka, Queenstown, Fiordland and Aoraki before Christchurch. Add two nights wherever the weather decides.",
      "Five weeks puts Northland in week 1 and moves everything else along a week, so Rotorua and the Coromandel no longer share a week with the drive out of Auckland. Six weeks keeps that and spends the extra week on East Cape or Taranaki before Tongariro, and on Dunedin and the Catlins at the end. Stewart Island is the one extra that needs its own days and is best kept for a trip with the slack.",
    ], ["Weeks 1 to 4 are the same route at every length", "Northland is the best first addition", "Six weeks adds East Cape or Taranaki, and the Catlins"], {
      caption: "Week-by-week stops for a one-way hire, Auckland to Christchurch. Places are in the order you reach them.",
      head: ["Week", "4 weeks", "5 weeks", "6 weeks"],
      rows: [
        ["Week 1", "Auckland, Coromandel, Rotorua", "Northland: Bay of Islands and the Far North", "Northland: Bay of Islands and the Far North"],
        ["Week 2", "Taupō, Tongariro, Napier, Wellington", "Coromandel and Rotorua", "Coromandel, Hahei and Rotorua"],
        ["Week 3", "Ferry, Marlborough, Nelson, Abel Tasman, West Coast", "Taupō, Tongariro, Napier, Wellington", "East Cape or Taranaki, then Taupō and Tongariro"],
        ["Week 4", "Glaciers, Wānaka, Queenstown, Fiordland, Aoraki, Christchurch", "Ferry, Marlborough, Nelson, Abel Tasman, West Coast", "Napier, Wellington, ferry, Marlborough, Nelson"],
        ["Week 5", "Trip over", "Glaciers, Wānaka, Queenstown, Fiordland, Aoraki, Christchurch", "Abel Tasman, West Coast, glaciers, Wānaka, Queenstown"],
        ["Week 6", "Trip over", "Trip over", "Fiordland, the Catlins, Dunedin, Aoraki, Christchurch"],
      ],
    }),
    s("Where to slow down on a long trip", [
      "Two nights beats one almost everywhere, and a long trip lets you do that in the places that repay it: Rotorua, Abel Tasman, the glaciers, Wānaka and Fiordland. Spread single nights over transit towns and keep the second night for places with a walk from the door.",
      "Over four weeks or more the vehicle routine matters as much as the route. Empty the waste and refill the water on a schedule, not when you are desperate, and plan a serviced holiday park night with laundry and power after each run of nights off the grid. Our driving days guide shows how far a day should be, and the distances in it are the ones to keep each week to.",
    ], ["Two nights in the best places", "A holiday park night every 5 or 6 days", "Rest days belong in places worth staying still"]),
    s("The ferry on a longer trip", [
      "Cross Cook Strait once, southbound, and book it first. Interislander says its sailing time is 3.5 hours, and Bluebridge asks you to declare your vehicle's length so it can reserve the space. Neither is a quick hop for a campervan, because the check-in and the drives at both ends fill the day, which is why the Cook Strait ferry guide says to treat it as a travel day.",
      "Maui says most of its motorhomes can travel on the Interislander or Bluebridge but that height and length limits apply and peak-season space is limited, so tell the hire company your itinerary and book early. Wilderness lets you add ferry tickets to your hire booking. Check the same point with any company before you pay, since it changes the price of a long trip.",
    ], ["Book the ferry before the nights around it", "Tell the hire company you will cross", "Declare the exact vehicle length"]),
    s("Hire terms for a 4 to 6 week rental", [
      "Jucy charges campervans by the calendar day and counts the day you collect the van as day one, whatever time you pick it up, and the day you return it as the last, so collecting on a Monday and returning on the Monday six weeks later is charged as 43 days. Britz was offering 5% off the daily rate for hires of 21 days or more on 22 December 2026, on bookings and travel before 31 March 2027, so ask for the long hire discount in the quote, and for the one way fee at the same time. Jucy says the one way fee is added to your quote and every one way hire is approved at booking, subject to availability.",
      "A one way trip from Auckland to Christchurch, or the reverse, avoids a second ferry crossing and a return leg. Our relocations guide covers the $1 one way deals, which fix the dates and the number of days, so they suit a short leg of a long trip better than the whole of it. For the licence, Wilderness says an overseas licence is valid for one year from the date you enter New Zealand, and Jucy and Wilderness both say a licence not in English needs an International Driving Permit or a translation. Our overseas licence guide covers the rest, and the campervan hire cost guide has rates and excess.",
    ], ["Ask for the one way fee and long hire discount together", "Collection day and return day both count", "Carry an IDP if your licence is not in English"]),
    s("Visa, NZeTA and money for 4 to 6 weeks", [
      "Immigration New Zealand says an NZeTA lets you visit for up to 3 months at a time, or up to 6 months at a time for UK passports, travel multiple times while it is valid, and is valid for 2 years for most travellers. Your departure date must be within 3 months of arrival, or 6 months for UK passports, and you must show a ticket out of New Zealand when you check in for your flight. Your passport must be valid for at least 3 months after you plan to leave.",
      "If your passport needs a visitor visa instead, Immigration New Zealand says you can stay for up to 6 or 9 months, with processing busiest between September and March, so apply early for a summer trip. It also says visitors must have at least NZD 1,000 a month, or NZD 400 a month if accommodation is already paid for, and may be asked to prove it when they arrive. Check which of these your passport falls under on the Immigration New Zealand site before you book flights.",
    ], ["NZeTA: 3 months a visit (6 for UK passports)", "A ticket out is checked at check-in", "Apply for a visa well before September to March"]),
    s("Booking and costs on a long trip", [
      "DOC's Great Walks page says bookings are open for stays up to 30 June 2027, so a walk later than that cannot be booked yet, and our Great Walks guides have the dates. For camping, DOC's Campsite Pass is valid for one year from the start date you pick, which must fall within 30 days of buying it, and DOC's terms limit it to 7 nights in 30 days at any one campsite. Our DOC Campsite Pass guide works out whether it pays for your trip.",
      "Petrol or diesel and the daily spend are what grow with the weeks, so build them from our campervan budget guide instead of multiplying a two week total. A long trip also gives you room to book one thing ahead and leave the rest open: the ferry, the nights over Christmas or Easter, and any walk, and nothing else.",
    ]),
  ],
  sources: [
    { label: "Immigration New Zealand: NZeTA", url: "https://www.immigration.govt.nz/visas/new-zealand-electronic-travel-authority-nzeta/" },
    { label: "Immigration New Zealand: Visitor Visa", url: "https://www.immigration.govt.nz/visas/visitor-visa/" },
    { label: "Interislander", url: "https://www.interislander.co.nz/" },
    { label: "Bluebridge: vehicle types", url: "https://www.bluebridge.co.nz/" },
    { label: "Maui: New Zealand motorhome hire", url: "https://www.maui-rentals.com/nz/en/" },
    { label: "Britz: campervan hire in New Zealand", url: "https://www.britz.com/nz/en/" },
    { label: "Jucy: campervan hire terms and conditions", url: "https://www.jucy.com/nz/terms-and-conditions/" },
    { label: "Wilderness: motorhome hire", url: "https://www.wilderness.co.nz/" },
    { label: "DOC: Great Walks", url: "https://www.doc.govt.nz/greatwalks" },
    { label: "DOC: Campsite Pass terms and conditions", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-stay/bookings-terms-and-conditions/campsite-pass-terms-and-conditions/" },
  ],
});
