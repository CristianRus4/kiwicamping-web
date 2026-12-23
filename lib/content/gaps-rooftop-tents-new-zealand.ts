import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Rooftop tents: where they may sleep, hire and purchase prices, roof load and ferries. The freedom camping
 * answer is MBIE's guidance to councils and the Act and Regulations; every price is from the seller's or hire
 * company's own page in `sources`, read on 23 December 2026.
 * Facts file: docs/growth/seasonal/rooftop-tents-new-zealand-facts.md.
 */
export const faq = [
  ["Can you freedom camp in a rooftop tent in New Zealand?", "Not on most council land. Government guidance treats a rooftop tent as vehicle camping, so the vehicle needs a green self-contained warrant unless the council's bylaw permits uncertified vehicles at that spot."],
  ["How much does it cost to hire a rooftop tent car in New Zealand?", "Indie Campers quotes its two-person 4WD rooftop tent camper from $75 a night in winter, $95 in spring and autumn and $110 in summer, before its protection plan and fees. Off Track Rentals lists a Land Cruiser with one tent at $210 a day."],
  ["How much does a rooftop tent cost to buy in New Zealand?", "Soft shells start around $2,000 and hard shells run from about $3,000 to $9,000, plus roof racks that can carry them."],
  ["Can you take a rooftop tent on the Cook Strait ferry?", "Yes. Interislander asks you to include anything attached to the vehicle when you give its type, height and length, and Bluebridge asks for the correct length."],
  ["Is a rooftop tent worth it?", "It is worth it for couples who move every day and sleep at campsites. It is a poor buy if your plan is free roadside nights or you need a toilet."],
  ["Can you cook inside a rooftop tent?", "No. WorkSafe says never to use gas cookers or other camping appliances in confined spaces such as small tents, because of carbon monoxide."],
] as const;

export default a({
  slug: "rooftop-tents-new-zealand",
  publishAt: "2027-02-10",
  title: "Rooftop Tents in New Zealand 2027: Hire, Prices and Freedom Camping",
  description: "A rooftop tent counts as vehicle camping in New Zealand, so most council freedom camping is out. Hire from $75 a night, buy from about $2,000, and where to sleep.",
  category: "Trip planning",
  region: "New Zealand",
  places: ["Auckland", "Christchurch", "Queenstown", "Wānaka", "Wellington", "Picton"],
  imageAlt: "A holiday park at Haast with red cabins, campervans and a caravan parked beside a lawn, and cloudy mountains behind",
  related: ["camping-without-self-contained-vehicle-new-zealand", "campervan-vs-car-and-tent-new-zealand", "car-hire-new-zealand", "freedom-camping-tent-new-zealand", "can-i-sleep-in-my-car-in-new-zealand", "doc-campsite-pass-new-zealand", "cook-strait-ferry-campervan-guide", "holiday-park-prices-new-zealand-2026"],
  faq,
  intro:
    "You can use a rooftop tent in New Zealand at any holiday park or vehicle campsite that will take your car, but it does not buy you free roadside nights: the law treats it as sleeping in a vehicle, and on most council land that needs a certified self-contained vehicle. Hire starts from $75 a night, and a new tent costs about $2,000 to $9,000. Here is where you can sleep, what it costs and what to check before you bolt one on.",
  sections: [
    s("Can you freedom camp in a rooftop tent?", [
      "Mostly not. The Ministry of Business, Innovation and Employment, which looks after the self-containment rules, told councils that someone sleeping in a rooftop tent is using both a tent and a motor vehicle, so the vehicle rules apply. On council land that means a vehicle with a green self-contained warrant, unless a bylaw names that spot for uncertified vehicles.",
      "A car or 4WD with a tent on top normally has no fixed toilet, so it cannot get the warrant. The fine for freedom camping on council land in an uncertified vehicle where it is not allowed is $400, and it applies to getting ready to camp as well as to sleeping there. A tent standing on the ground away from the car follows different rules, which our guide to freedom camping in a tent covers.",
    ], ["Rooftop tent equals vehicle camping", "Council land: green warrant or a named site", "Fine: $400"]),
    s("Where you can sleep in a rooftop tent", [
      "Sleep at paid campsites and you are fine, because a site where a fee is charged for camping is not freedom camping at all. That covers holiday parks, registered camping grounds and DOC campsites that charge. For two adults, DOC's basic campsites are free, standard sites with toilets and water are mostly $20 to $40 a night, and serviced unpowered sites with hot showers and a kitchen are $50. Some sites differ, and some are reached only by boat or on foot, so check each one.",
      "Public conservation land is run by DOC, not the council, and freedom camping there is allowed except where a notice or sign restricts or prohibits it, with some places kept for self-contained vehicles. Scenic and recreation reserves need a designated campsite. For council spots that take uncertified vehicles, see our guide to camping without a self-contained vehicle.",
    ], ["Paid campsites: no warrant needed", "DOC basic sites: free, check access", "Obey signs on conservation land"]),
    s("Hiring a car with a rooftop tent", [
      "Hire if you are visiting: you get the vehicle, the tent, a mattress and usually cooking gear in one booking. Indie Campers hires a two-person 4WD rooftop tent camper in Auckland, Christchurch and Queenstown, from $75 a night in winter to $110 in summer, with its protection plan, a preparation fee and extras added at checkout. It says most people with no toilet or shower on board book campgrounds or holiday parks.",
      "Off Track Rentals in Wānaka and Queenstown lists a Toyota Land Cruiser with a tent for 2 to 3 at $210 a day, or with a double tent for 4 to 5 at $270, with a four-day minimum. Bedding, a barbecue, pots, table and chairs come with it. Trekker Adventures fits tents to 4WDs picked up in Auckland, Christchurch or Queenstown, and gives prices on request. Compare the daily total with the fees in our car hire guide.",
      "If you want the roof bed and free nights, look at the Britz Voyager instead. It is a self-contained campervan with a fixed double bed below and a pop-top roof tent reached through an internal hatch. It stands 3.05 m closed and 4.30 m with the tent open.",
    ], ["Book summer early", "Ask what the daily price leaves out", "Check the gravel road terms"], {
      caption: "Prices from each company's own pages, read on 23 December 2026. Ask for a quote for your dates.",
      head: ["Company and vehicle", "Pick up", "Price"],
      rows: [
        ["Indie Campers 4WD tent camper, 2 people", "Auckland, Christchurch, Queenstown", "From $75 to $110 a night"],
        ["Off Track Land Cruiser, one tent", "Wānaka or Queenstown", "$210 a day, four-day minimum"],
        ["Off Track Land Cruiser, double tent", "Wānaka or Queenstown", "$270 a day, four-day minimum"],
        ["Trekker Adventures 4WDs", "Auckland, Christchurch, Queenstown", "Quote on request"],
      ],
    }),
    s("Buying a rooftop tent", [
      "Buy if you own a car you will keep and camp several weekends a year. Soft shells are the cheap way in: they fold out from a base under a cover and take longer to pack. Hard shells close into a slim box, open quickly and cost more. Add the price of roof racks rated to carry it, and ask who will fit it.",
      "For scale, RMR soft shells at 4WD Warehouse are $1,999 without an annex and $2,149 with one, and its hard shells are $2,999 to $3,799. Darche lists tents from about $3,499 to $4,999, with a solar model higher, and Thule's hard shells run from $4,999 to $8,999. A ground tent does the same job for a fraction of that, so be honest about how often you will use it.",
    ], ["Soft shell: from about $2,000", "Hard shell: about $3,000 to $9,000", "Budget for racks and fitting"], {
      caption: "New tent prices on the seller's own site, read on 23 December 2026. Sales change them.",
      head: ["Brand and seller", "Type", "Price"],
      rows: [
        ["RMR at 4WD Warehouse", "Soft shell", "$1,999 to $2,149"],
        ["RMR at 4WD Warehouse", "Aluminium hard shell", "$2,999 to $3,799"],
        ["Darche", "Various, without solar", "$3,499 to $4,999"],
        ["Thule", "Hard shell", "$4,999 to $8,999"],
      ],
    }),
    s("Roof load, height and driving", [
      "Check the roof load before you buy, because a hard shell is heavy on its own: Thule's weigh 67 to 80 kg. Read the roof load in your car's manual and the rating of your racks, feet and fit kit, and stay under the lowest. NZTA's road code simply says not to overload your roof rack.",
      "A tent on the roof adds height and wind resistance. Note your new height on a card by the steering wheel and look up at car park barriers, drive-throughs and low branches. Expect to slow down in a crosswind, use more fuel and pack the ladder and bedding before you move.",
    ], ["Stay under the lowest rating", "Know your new height", "Close and latch before driving"]),
    s("Taking it on the Cook Strait ferry", [
      "You can take it on either ferry, but tell them. Interislander asks you to give the vehicle's type, height and total length when you add it to the booking, and to include roof boxes, bike racks and anything else attached. Bluebridge says its vehicle decks are large and height is not really an issue, and asks you to give the correct length.",
      "If you have hired the car, read the hire terms before you book, since some companies do not allow their vehicles on the ferry. Our Cook Strait ferry guide covers booking a vehicle on.",
    ], ["Declare the height and length", "Check the hire terms", "Book summer sailings early"]),
    s("Is a rooftop tent worth it?", [
      "It suits couples who drive every day, sleep at campsites and want to be off the ground on wet or stony sites. Setting up is quick and the mattress travels with you. It suits you less if you want to leave camp without packing the bed, if anyone struggles with a ladder at night, or if your trip depends on free roadside spots, where a certified campervan is the right vehicle.",
      "Cook outside, never in the tent: WorkSafe says most deaths linked to camping appliances in New Zealand have come from carbon monoxide, and never to use camping appliances in confined spaces such as small tents. Open the vents, even on a cold night.",
    ], ["Good: moving daily, campsites", "Less good: free nights, long stays", "Cook outside, vents open"]),
    s("Planning rooftop tent nights in KiwiCamping", [
      "Use the map to line up a legal place for each night. KiwiCamping shows DOC campsites and holiday parks with their facilities and fees, so you can pick ones with a kitchen or showers when your car has neither.",
      "Add the nights to a trip in order and check the forecast before a windy stretch. It is an iPhone app.",
    ], ["Find a campsite for each night", "Check the forecast", "Keep a backup for wet days"], undefined, true),
  ],
  sources: [
    { label: "MBIE: Self-contained Motor Vehicles Legislation Act 2023, guidance for local government", url: "https://www.mbie.govt.nz/dmsdocument/26796-local-government-guidance-pdf" },
    { label: "Freedom Camping Act 2011", url: "https://www.legislation.govt.nz/act/public/2011/0061/latest/whole.html" },
    { label: "Freedom Camping (Penalties for Infringement Offences) Regulations 2023", url: "https://www.legislation.govt.nz/regulation/public/2023/0136/latest/whole.html" },
    { label: "DOC: freedom camping", url: "https://www.doc.govt.nz/freedomcamping" },
    { label: "DOC: campsite categories and fees", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-stay/stay-at-a-campsite/facilities-and-fees/" },
    { label: "Indie Campers: New Zealand hire prices", url: "https://indiecampers.com/discover/en-nz/campervan-hire/new-zealand" },
    { label: "Indie Campers: Adventure Standard rooftop tent camper", url: "https://indiecampers.com/rvs/oc-adventure-tent-2-auto-select" },
    { label: "Off Track Rentals: rooftop tent 4WDs", url: "https://www.offtrackrentals.co.nz/rent-rooftop-tent-4wd-vehicle" },
    { label: "Trekker Adventures", url: "https://www.trekkeradventures.com/" },
    { label: "Britz: 4 berth Voyager", url: "https://www.britz.com/nz/en/campervan-hire/4-berth-voyager-1" },
    { label: "4WD Warehouse: RMR rooftop tents", url: "https://4wdwarehouse.co.nz/collections/roof-top-tents" },
    { label: "Darche: rooftop tents", url: "https://darche.co.nz/collections/roof-top-tents" },
    { label: "Thule New Zealand: rooftop tents", url: "https://www.thule.com/en-nz/rooftop-tents-and-accessories/rooftop-tents" },
    { label: "NZTA: safe loading for light vehicles", url: "https://nzta.govt.nz/roadcode/general-road-code/about-your-vehicle/safe-loading-and-towing-for-light-vehicles/" },
    { label: "Interislander: ferry questions", url: "https://www.interislander.co.nz/about/interislander-ferry-faqs" },
    { label: "Bluebridge: terms and conditions", url: "https://www.bluebridge.co.nz/terms-and-conditions/" },
    { label: "WorkSafe: camping appliance safety", url: "https://www.worksafe.govt.nz/managing-health-and-safety/consumers/safe-living-with-gas/recreational-safety/camping-appliances/" },
  ],
});
