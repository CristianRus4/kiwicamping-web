import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * A 4, 5 and 6 week campervan route, written 22 December 2026. Entry rules from Immigration New Zealand,
 * ferry and hire terms from the operators' own pages, DOC Campsite Pass terms from DOC. No distances or drive
 * times are quoted: the day-by-day detail lives in the linked route guides. Facts file:
 * docs/growth/seasonal/d22-three-guides-2026-12-22-facts.md.
 */
export const faq = [
  ["How long should a campervan trip in New Zealand be?", "Four weeks is the shortest trip that covers both islands with no driving leg over about 4½ hours, but it trades routes: it has Nelson, Abel Tasman, the West Coast and the glaciers, where our 3 week route has Kaikōura, Aoraki and Fiordland. Five weeks puts Fiordland back, and six weeks adds Northland and a rest day in every week."],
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
    "Four weeks is the shortest campervan trip that covers both islands without a driving leg over about 4½ hours, but it swaps places with our 3 week route: four weeks adds Nelson, Abel Tasman, the West Coast and the glaciers, and drops Kaikōura and Fiordland. Five weeks puts Fiordland back, and six weeks adds Northland and is the first length with a rest day in every week. All three fit inside the 3 months a visit on an NZeTA allows, or 6 months for UK passports, so your hire dates and budget set the length, not your entry paperwork.",
  sections: [
    s("What the extra weeks buy", [
      "Our 3 week itinerary spends its South Island on Kaikōura, Mackenzie Country and Fiordland, about 1,750 km, and leaves out Nelson, Abel Tasman and the West Coast. Four weeks here is a different trip, not a longer copy: it keeps the north and takes the South Island down the top and the West Coast to the glaciers, about 1,630 km, so Kaikōura and Fiordland drop out. The 1 week guide is the North Island loop if you only have a short trip, and the 2 week guide is one route through both islands.",
      "Past that, each extra week takes distance out of a week that was too full. On four weeks the last two weeks cover about 685 km and then about 945 km, so the spare days there go on walks and sightseeing, not rest.",
    ], ["Four weeks swaps Fiordland for the West Coast", "Cross Cook Strait once on any one-way trip", "Keep the last two days soft"], {
      caption: "What each trip length gives you, for a one-way hire from Auckland to Christchurch. The 3 week row follows our 3 week itinerary.",
      head: ["Length", "What it buys", "What does not fit"],
      rows: [
        ["2 weeks", "Both islands as a single route", "Almost everything else"],
        ["3 weeks", "Both islands with Kaikōura, Aoraki and Fiordland", "Nelson, Abel Tasman, the West Coast and the glaciers"],
        ["4 weeks", "Both islands with Nelson, Abel Tasman, the West Coast, the glaciers and Aoraki, no leg over about 4½ hours", "Fiordland and Kaikōura, unless you swap, and a rest day in weeks 3 and 4"],
        ["5 weeks", "Fiordland added back, with Aoraki kept", "Northland and Kaikōura"],
        ["6 weeks", "Northland added and a rest day every week", "Napier, East Cape, Taranaki and Kaikōura"],
      ],
    }),
    s("Week by week for 4, 5 and 6 weeks", [
      "Read the table down a column for one trip length. Every route runs Auckland to Wellington, crosses Cook Strait once, then goes down the South Island to Christchurch, and each longer trip adds a week where the shorter one was full. Where a place has its own guide, that guide has the camps, rules and day-by-day detail.",
      "On four weeks, reach Wellington by day 13 and cross on the last day of week 2, so week 3 starts in Picton. Week 3 takes in Nelson, Abel Tasman and the West Coast as far as Franz Josef, and week 4 runs Franz Josef, Wānaka, Queenstown, Aoraki and Christchurch. Fiordland is the stop that is left out: Queenstown to Te Anau and back is another 343 km. Napier, East Cape, Taranaki and Kaikōura do not fit at any of these lengths.",
      "If you want Fiordland on four weeks, swap it for Aoraki and for Nelson and Abel Tasman. Finish week 4 at Te Anau and drive to Christchurch by Dunedin, 290 km and then 360 km, instead of Queenstown to Aoraki to Christchurch (262 km and 329 km). That makes week 4 about 1,175 km with a 5 hour leg at the end. To make room, go from Picton straight to Westport, 286 km, which takes week 3 down to about 560 km and frees two or three days for week 4. Without the second swap the week is too full.",
      "Five weeks keeps weeks 1 to 3 and splits the old week 4: Franz Josef to Fiordland in week 4, then back through Queenstown and Aoraki to Christchurch in week 5. Six weeks puts Northland in front of everything, so the ferry moves to the end of week 3 and every week has room for a rest day. On six weeks the last week can finish by the Catlins and Dunedin instead of Aoraki, at about the same distance.",
    ], ["Four weeks leaves out Fiordland, or swap it for Aoraki and Nelson", "Five weeks buys Fiordland, six buys Northland", "Cross on the last day of week 2 (week 3 on six weeks)"], {
      caption: "Week by week for a one-way hire, Auckland to Christchurch. Distances are OSRM car routing between town centres on 22 December 2026, rounded to the nearest 5 km, using Whitianga for the Coromandel and Marahau for Abel Tasman. The longest single leg is Aoraki to Christchurch at about 330 km and 4 h 20.",
      head: ["Week", "4 weeks", "5 weeks", "6 weeks"],
      rows: [
        ["Week 1", "Auckland, Coromandel, Rotorua (about 435 km)", "Auckland, Coromandel, Rotorua (about 435 km)", "Northland: Bay of Islands and back (about 450 km)"],
        ["Week 2", "Taupō, Tongariro, Wellington; ferry on the last day (about 500 km)", "Taupō, Tongariro, Wellington; ferry on the last day (about 500 km)", "Auckland, Coromandel, Rotorua (about 435 km)"],
        ["Week 3", "Picton, Nelson, Abel Tasman, West Coast, Franz Josef (about 685 km)", "Picton, Nelson, Abel Tasman, West Coast, Franz Josef (about 685 km)", "Taupō, Tongariro, Wellington; ferry on the last day (about 500 km)"],
        ["Week 4", "Franz Josef, Wānaka, Queenstown, Aoraki, Christchurch (about 945 km)", "Franz Josef, Wānaka, Queenstown, Te Anau (about 525 km)", "Picton, Nelson, Abel Tasman, West Coast, Franz Josef (about 685 km)"],
        ["Week 5", "Trip over", "Queenstown, Aoraki, Christchurch (about 760 km from Te Anau)", "Franz Josef, Wānaka, Queenstown, Te Anau (about 525 km)"],
        ["Week 6", "Trip over", "Trip over", "Te Anau to Christchurch by Queenstown and Aoraki, or by the Catlins and Dunedin (about 760 to 780 km)"],
      ],
    }),
    s("Where to slow down on a long trip", [
      "On four weeks there is a clear rest day in weeks 1 and 2 only, because week 1 is about 435 km and week 2 about 500 km. Weeks 3 and 4 are the driving weeks at about 685 km and 945 km, and their spare days are the ones you will want for Abel Tasman, the glaciers, Queenstown and Aoraki. If you want a true rest day there, drop a stop. From five weeks only the West Coast week stays full, and six weeks has room in every week.",
      "Two nights beats one almost everywhere: Rotorua, Abel Tasman, the glaciers, Wānaka and Fiordland repay it most. Over four weeks or more the vehicle routine matters as much as the route. Empty the waste and refill the water on a schedule, not when you are desperate, and plan a holiday park night with laundry and power after each run of nights off the grid. Our driving days guide shows how far a day should be, and the biggest day here is the 330 km from Aoraki to Christchurch.",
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
