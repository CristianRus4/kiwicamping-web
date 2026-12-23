import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Car hire in New Zealand, with a tent in the boot, written 23 December 2026. Prices, age rules and road limits are
 * from the rental companies', NZTA, DOC and legislation pages in `sources`; see
 * docs/growth/seasonal/car-hire-new-zealand-facts.md.
 */
export const faq = [
  ["How much does it cost to rent a car in New Zealand?", "Apex quoted $66 a day for a Hyundai i30 or similar hatch for a week in Christchurch in July 2027, $99 a day for a week in Auckland in February and $118.80 a day for the same February week in Christchurch. Fuel, ferry fares and extra insurance cover come on top."],
  ["Can you hire a car in New Zealand at 20?", "Yes, at some companies. Ezi Car Rental hires to drivers from 20 with a full licence, while Apex and GO Rentals start at 21 and Budget asks for drivers over 21 who have held their licence for at least 12 months."],
  ["Is there an upper age limit for car hire in New Zealand?", "Not at every company. GO Rentals and Ezi Car Rental say they have no maximum age, GO asks for no medical certificate, and Apex adds no surcharge for drivers over 60. Other companies set their own rules, so read the terms before you pay."],
  ["Can I take a rental car from the North Island to the South Island?", "Usually, but not as one booking with every company. GO Rentals, Apex, Ezi and Budget let the car cross on the ferry. Hertz books each island separately and you swap cars at the Wellington and Picton terminals."],
  ["Can you sleep in a rental car in New Zealand?", "Yes at a campsite or holiday park that allows it, or on private land with permission. An ordinary hire car has no green warrant, so freedom camping in it on council land outside permitted places carries a $400 infringement fee."],
] as const;

export default a({
  slug: "car-hire-new-zealand",
  publishAt: "2027-02-01",
  title: "Car Hire New Zealand 2027: Cost, Age Rules, One-Way and Ferry",
  description: "A hire hatch in Christchurch was quoted at $66 a day for a July week and $118.80 in February. Under 25 and over 70 rules, one-way hires, the ferry, excess and camping.",
  category: "Trip planning",
  region: "New Zealand",
  places: ["Auckland", "Christchurch", "Queenstown", "Wellington", "Picton"],
  imageAlt: "A sealed road with double yellow lines dropping towards Lake Pukaki, with a vehicle ahead and snow-covered Aoraki / Mount Cook at the far end of the lake",
  related: ["campervan-hire-cost-new-zealand-2026", "campervan-vs-car-and-tent-new-zealand", "cook-strait-ferry-campervan-guide", "can-i-sleep-in-my-car-in-new-zealand", "overseas-driver-licence-new-zealand", "left-side-driving-new-zealand", "new-zealand-road-trip-fuel-cost-2026", "holiday-park-prices-new-zealand-2026"],
  intro:
    "Car hire in New Zealand costs about $60 to $120 a day for a small or mid-size car that goes back where you collected it, going by Apex Car Rentals' quotes for 2027 dates, with July at the bottom of that range and February at the top. Dropping the car in another town or on the other island can push it past $160 a day, so where you finish matters as much as when you go.",
  sections: [
    s("How much does it cost to rent a car in New Zealand?", [
      "A week in a mid-size hatch was quoted at $462 in Christchurch in July, $693 in Auckland in February and $831.60 in Christchurch in February. These are single quotes from one company, taken on 23 December 2026, so treat them as a yardstick and price your own dates. Apex adds no booking fee, airport fee or extra driver fee, and includes unlimited kilometres.",
      "Booking longer brought the daily rate down: two February weeks in Auckland came to $91.12 a day against $99 for one. A small SUV cost only about $4 a day more than the hatch in those Auckland and Christchurch quotes, and it is the better pick for two people with a tent, chilly bin and packs.",
      "Fuel is not in any of these figures, so add it from our guide to fuel costs. Ask about road user charges too: JUCY says they are charged separately, while GO Rentals folds them into a $3 a day package with roadside help and tolls.",
    ], ["July quotes were far below February", "Two weeks cost less per day than one", "Returning to the same depot is cheapest"], {
      caption: "Apex Car Rentals online quotes for a Hyundai i30 or similar, read on 23 December 2026. Basic insurance with an excess is included; fuel and extra cover are not.",
      head: ["Hire", "2027 dates", "Per day", "Total"],
      rows: [
        ["Christchurch return, 7 days", "6 to 13 July", "$66.00", "$462.00"],
        ["Auckland return, 7 days", "9 to 16 February", "$99.00", "$693.00"],
        ["Christchurch return, 7 days", "9 to 16 February", "$118.80", "$831.60"],
        ["Christchurch to Queenstown, 7 days", "9 to 16 February", "$165.33", "$1,157.31"],
        ["Auckland return, 14 days", "9 to 23 February", "$91.12", "$1,275.68"],
        ["Christchurch return, 14 days", "9 to 23 February", "$107.40", "$1,503.60"],
        ["Auckland to Christchurch, 14 days", "9 to 23 February", "$163.90", "$2,294.60"],
      ],
    }),
    s("Car and tent or campervan?", [
      "Take a car and a tent if you want the cheaper vehicle, easier parking and narrow roads without worry, and you are happy to sleep at campsites and holiday parks. Take a campervan if you want to cook and sleep under cover in any weather, or to sleep in the vehicle when you freedom camp, which on most council land needs a certified self-contained one. Our campervan hire cost guide has van rates, and campervan vs car and tent sets the two side by side.",
      "Camping fees are the other half of the sum. DOC's standard campsites mostly charge $10 to $20 an adult a night and serviced tent sites $25, with basic sites free, so two people pay up to $40 at a standard camp and about $50 at a serviced one. Seven serviced nights and the Auckland February hatch would come to $1,043 for two before fuel and food.",
      "Some campervan firms rent a station wagon set up for camping. Travellers Autobarn's has an optional kit with a two-person tent, chairs, gas cooker and cooking gear for a $45 fee for two people. It has no bed or mattress, and it is not one of the company's certified self-contained vehicles.",
    ], ["Car and tent: campsites and holiday parks", "Self-contained van: more freedom camping spots", "Standard DOC camp for two: up to $40"]),
    s("Under 25 and over 70: who will hire to you", [
      "Drivers of 21 and over can hire an ordinary car at every company below, and each company sets its own age rules. You need a full licence, not a learner or restricted one, at Apex, GO Rentals and Budget.",
      "Younger than that, Ezi Car Rental starts at 20. Snap Rentals will hire to under-25s on a restricted or P licence if they buy its cover for that at $39 a day, which takes the excess and bond to nothing. Hertz's rental terms add a young driver surcharge for anyone 20 or under.",
      "Older drivers have it simple at GO Rentals, which sets no maximum age, asks for no medical certificate and charges no senior fee. SuperGold cardholders get 10% off standard daily rates at Apex when they show the card at pick-up.",
    ], ["Under 25: check for a daily surcharge", "Restricted licence: very few options", "Over 70: ask before you pay"], {
      caption: "Age and one-way rules as each company published them, read on 23 December 2026.",
      head: ["Company", "Youngest driver", "Older drivers", "One-way fee"],
      rows: [
        ["Apex", "21, no under-25 surcharge", "No senior surcharge", "None, subject to availability"],
        ["GO Rentals", "21, or 25 for an electric car", "No upper limit", "May apply, $100 to $2,000"],
        ["Ezi", "20", "No maximum age", "Charged where it applies"],
      ],
    }),
    s("One-way car hire and the Cook Strait ferry", [
      "You can usually drop a hire car somewhere else, but a one-way trip often costs more even where there is no fee line. Apex charges no one-way fee, yet the Christchurch to Queenstown week was quoted at $165.33 a day against $118.80 for coming back to Christchurch. GO Rentals shows any fee before checkout and sets a minimum of 1 to 7 days, depending on the distance.",
      "Crossing between islands depends on the company. GO Rentals lets any of its cars on the ferry with no surcharge and no break in insurance. Apex's daily rate includes the car's ferry ticket when you book the passenger tickets through Apex, which is part of why the Auckland to Christchurch fortnight in the table costs more. Ezi also lets you keep the car, and lists $247 for the vehicle and $93 an adult a crossing from 1 December 2026 to 31 March 2027 when booked with it. Budget allows it and leaves the ferry booking to you.",
      "Hertz works the other way. You make one booking per island, leave the first car at the Wellington or Picton terminal and collect another across the strait, and its desks there do not meet every sailing. Keeping one Hertz car across and finishing on the other island brings a relocation charge of up to $1,000 plus GST.",
      "Book the Cook Strait ferry early for summer and school holidays. You cannot stay in the car during the crossing of about three and a half hours, so pack a bag for the passenger deck.",
    ], ["Compare return and one-way quotes", "Check the car may go on the ferry", "Put the ferry time in before you book the car"]),
    s("Insurance, excess, bond and tolls", [
      "The quoted rate normally includes basic insurance with an excess, the most you pay toward damage, and often a bond held on your card. Snap's basic level carries a $3,000 excess and a $2,000 bond at no extra cost, $29 a day cuts both to $500 and $34 a day to nothing. Its terms still exclude some damage, including to the roof and underbody.",
      "Apex's excess depends on the car, with paid options to reduce it to $1,000 or to nothing on many vehicle groups. GO Rentals' free basic cover needs a credit card in the main hirer's name, while its top level takes a debit card and no bond. Check which card you are carrying before you fly.",
      "New Zealand has three toll roads you are likely to meet: the Northern Gateway north of Auckland, and Takitimu Drive and the Tauranga Eastern Link at Tauranga. Apex and Budget both expect you to pay your own tolls through NZTA before you drive the road, while GO Rentals' $3 a day package covers them. Parking and speeding fines follow the hirer, usually with an admin fee.",
    ], ["Read the excess before the price", "Credit card for the bond", "Ask who pays the tolls"]),
    s("Roads you cannot take a hire car on", [
      "Sealed roads and ordinary formed gravel roads are generally fine, but beaches, streams and a short list of rough roads are not, and damage there is yours to pay. Lists differ, so read the one in your own agreement. Apex, GO Rentals, Ezi and Hertz all bar Ninety Mile Beach and Skippers Canyon near Queenstown.",
      "Campers run into a few of the others. Ezi bars the Glenorchy to Paradise road beyond the Diamond Lake DOC campsite, the Tapu to Coroglen road in the Coromandel and Tasman Valley Road past the picnic area at Aoraki / Mount Cook. Apex bars Matukituki Road past the Treble Cone turn-off near Wānaka and the road to Macetown.",
      "GO Rentals and Ezi also ban animals in the car, apart from disability assist dogs, so sort this out before you book if your dog is coming. On the roads you can use, give yourself time on gravel and keep in mind that driving on the left takes a day or two to feel normal.",
    ], ["No beaches or river crossings", "Check gravel road limits", "No pets with GO or Ezi"]),
    s("Licence and what to check at pick-up", [
      "You can drive on a current overseas licence, and if you last arrived on or after 1 November 2026 that lasts 12 months. A licence that is not in English needs an accurate translation or an international driving permit, carried with the licence itself. Our overseas licence guide has the detail.",
      "At the counter, have every driver there with their physical licence, plus the card for the bond. Walk round the car, photograph each scratch and the windscreen, note the fuel level and ask which fuel it takes. In winter, ask about snow chains before you leave town.",
    ], ["Bring every driver", "Photograph the car", "Ask about chains in winter"]),
    s("Camping out of a hire car with KiwiCamping", [
      "Plan the nights before the roads, because a car with no green warrant cannot use freedom camping spots that are for self-contained vehicles. Freedom camping rules differ by council, and sleeping in the car does not get around them. KiwiCamping shows DOC campsites and holiday parks on one map, so you can save a stop for each night and see the distance and forecast for each.",
      "It does not book cars, ferries or campsites, so do that with each provider. It is an iPhone app.",
    ], ["One stop for each night", "Book peak sites direct", "Check council rules"], undefined, true),
  ],
  faq,
  sources: [
    { label: "Apex Car Rentals: online booking quotes", url: "https://www.apexrentals.co.nz/" },
    { label: "Apex Car Rentals: rental terms and conditions", url: "https://www.apexrentals.co.nz/rental-info/terms-and-conditions" },
    { label: "Apex Car Rentals: questions and answers", url: "https://www.apexrentals.co.nz/rental-info/frequently-asked-questions" },
    { label: "Apex Car Rentals: excess reduction cover", url: "https://www.apexrentals.co.nz/rental-info/excess-reduction-cover" },
    { label: "Apex Car Rentals: toll roads and infringements", url: "https://www.apexrentals.co.nz/rental-info/toll-roads-and-infringements" },
    { label: "Apex Car Rentals: SuperGold card", url: "https://www.apexrentals.co.nz/rental-info/supergold-card" },
    { label: "Apex Car Rentals: inter-island travel", url: "https://www.apexrentals.co.nz/travel-tips/interisland-travel" },
    { label: "GO Rentals: terms and conditions", url: "https://www.gorentals.co.nz/terms/" },
    { label: "GO Rentals: senior car hire", url: "https://www.gorentals.co.nz/services/senior-car-hires/" },
    { label: "GO Rentals: inter-island car rental", url: "https://www.gorentals.co.nz/services/one-way-car-rental/inter-island/" },
    { label: "GO Rentals: insurance options", url: "https://www.gorentals.co.nz/services/rental-car-insurance/" },
    { label: "Ezi Car Rental: questions and answers", url: "https://www.ezicarrental.co.nz/support-services/faqs/" },
    { label: "Ezi Car Rental: terms and conditions", url: "https://www.ezicarrental.co.nz/terms-conditions/" },
    { label: "Ezi Car Rental: ferry bookings", url: "https://www.ezicarrental.co.nz/support-services/ferry-bookings/" },
    { label: "Budget: requirements for renting", url: "https://www.budget.co.nz/en/customer-care/faqs/nz/requirements-for-renting" },
    { label: "Budget: reservations and rates questions", url: "https://www.budget.co.nz/en/customer-care/faqs/nz/reservations-rates" },
    { label: "Budget: tolls and infringements", url: "https://www.budget.co.nz/en/customer-care/faqs/nz/tolls" },
    { label: "Hertz: terms and conditions of rental", url: "https://images.hertz.com/pdfs/RT_FULL_NZ_EN.pdf" },
    { label: "Hertz: inter-island rentals", url: "https://www.hertz.co.nz/rentacar/productservice/index.jsp?targetPage=NZ_interisland.jsp" },
    { label: "Snap Rentals: questions and answers", url: "https://www.snaprentals.co.nz/faq" },
    { label: "Snap Rentals: under-25 car rental", url: "https://www.snaprentals.co.nz/car-rental-under-25" },
    { label: "JUCY: car hire", url: "https://www.jucy.com/nz/en/cars" },
    { label: "Travellers Autobarn: station wagon hire", url: "https://www.travellers-autobarn.co.nz/campervan-hire-new-zealand/stationwagon" },
    { label: "Travellers Autobarn: campervan questions", url: "https://www.travellers-autobarn.co.nz/campervan-hire-new-zealand/faqs" },
    { label: "NZTA: driving on New Zealand roads", url: "https://www.nzta.govt.nz/travelling-on-our-roads/visitors-and-new-residents/driving-on-nz-roads" },
    { label: "NZTA: toll roads", url: "https://www.nzta.govt.nz/travelling-on-our-roads/toll-roads" },
    { label: "DOC: campsite facilities and fees", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-stay/stay-at-a-campsite/facilities-and-fees/" },
    { label: "New Zealand Legislation: freedom camping infringement regulations", url: "https://www.legislation.govt.nz/regulation/public/2023/0136/latest/LMS853112.html" },
  ],
});
