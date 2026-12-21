import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Apps and sites for hiring or relocating a campervan in New Zealand, written 21 December 2026. Ratings
 * from the New Zealand App Store that day; offers and terms as each company describes them on its own
 * site; self-containment rules from the existing green warrant guide and the PGDB.
 */
export const faq = [
  ["What is the best app to hire a campervan in New Zealand?", "It depends on how you want to hire. Motorhome Republic compares many rental companies in one search, Camplify rents privately owned vans, and Imoova and Transfercar list relocation deals from $1 a day. Once you have the van, a planner such as KiwiCamping helps decide where to stay."],
  ["Can you still get a $1 a day campervan in New Zealand?", "Yes. Imoova and Transfercar both list relocations from $1 a day, but the dates and route are fixed, and fees, a bond, fuel and kilometre limits vary by listing."],
  ["Does a hired campervan let me freedom camp?", "Only if it carries a green self-containment warrant. Since 7 June 2026 only a green warrant counts for freedom camping on public land, and a van without one has to use campgrounds, holiday parks or sites open to non-self-contained vehicles."],
  ["Is Mighway still running in New Zealand?", "Camplify completed its purchase of Mighway and SHAREaCAMPER from Tourism Holdings in May 2022 and moved their owners' listings onto its own platform, so Camplify is now the peer-to-peer option to look at."],
] as const;

export default a({
  slug: "best-campervan-hire-apps-new-zealand",
  listicle: true,
  publishAt: "2027-01-04",
  title: "Best Campervan Hire Apps and Sites for New Zealand in 2027: Rentals, Relocations and Peer-to-Peer",
  description: "The best apps and sites to hire or relocate a campervan in New Zealand in 2027: Motorhome Republic, Camplify, Imoova, Transfercar and the big rental brands compared, with the green warrant check that decides where you can camp. Checked 21 December 2026.",
  category: "App guides",
  region: "New Zealand",
  places: ["Campervan hire", "Relocations", "Peer-to-peer hire", "Green warrants", "Auckland", "Christchurch"],
  imageAlt: "A white rental campervan driving along a two-lane road with a snow-covered mountain behind it",
  related: ["campervan-hire-cost-new-zealand-2026", "campervan-relocations-new-zealand", "best-campervan-apps-new-zealand", "self-contained-campervan-green-warrant", "campervan-holiday-with-kids-new-zealand", "freedom-camping-rules-new-zealand", "cook-strait-ferry-campervan-guide", "campervan-vs-car-and-tent-new-zealand"],
  intro:
    "The quickest way to hire a campervan in New Zealand is a comparison site such as Motorhome Republic, which searches many rental brands at once; the cheapest is a relocation from Imoova or Transfercar at $1 a day if your dates are flexible; and Camplify is the main way to rent a privately owned van. Whichever you use, check for a green self-containment warrant before you pay, because it decides where the van can spend the night. We compared the options on 21 December 2026 from each company's own pages and the New Zealand App Store, and we put KiwiCamping first because it is the app we make for the part after pick-up.",
  sections: [
    s("Campervan hire apps and sites at a glance", [
      "Use a comparison site to see the market, check the same van on the rental brand's own site, and look at relocations if you can bend your dates. For a peer-to-peer hire, read each owner's listing as carefully as a contract, because every van and its rules are different.",
      "Only some of these have an app. Several do everything on the website, which is fine for a booking you make once.",
    ], undefined, {
      caption: "Checked 21 December 2026 on each company's own site and the New Zealand App Store. Ratings are New Zealand App Store averages with the number of ratings, where an app exists.",
      head: ["App or site", "Type", "What it costs you", "NZ rating"],
      rows: [
        ["KiwiCamping", "Planning stays once you have the van", "Free; in-app purchases NZ$3.99 to NZ$18.99", "3.8 (4)"],
        ["Motorhome Republic", "Comparison and booking site", "Rental price; no booking fee", "Website"],
        ["Camplify", "Peer-to-peer hire", "Owner's rate plus optional excess reduction", "4.9 (58)"],
        ["Imoova", "Relocation deals", "From $1 a day plus listed fees and bond", "5.0 (1)"],
        ["Transfercar", "Relocation deals", "From $1 a day; no joining or booking fee", "Website"],
        ["thl Roadtrip (Maui, Britz, Mighty, Apollo)", "Travel companion app from thl", "Free", "4.6 (124)"],
        ["Jucy, Wilderness and other brands", "Book direct with the operator", "Operator's rates and cover", "Website"],
      ],
    }),
    s("1. KiwiCamping: best for planning where the hired van stays", [
      "We make KiwiCamping, and it does not rent vans. What it does is the job that starts at the depot: showing DOC campsites, holiday parks, dump stations and DOC freedom camping notices on one map, with fees and whether a site suits a self-contained van, so you can line up the nights in a dated trip and see the drive between each one. Its August 2026 data covers 287 DOC campsites and 262 dump stations.",
      "It is an iOS app (iOS 26 or later) with 4 New Zealand ratings averaging 3.8, and it has no traveller reviews. Place details stay on the phone without signal, but the map, routing, weather and photos need a connection, and there is no offline map. No company on this list paid to be included.",
    ], ["Plan nights before you collect", "See which sites suit your van", "Needs iOS 26; few ratings"], undefined, true),
    s("2. Motorhome Republic: best for comparing many brands in one search", [
      "Motorhome Republic is a booking site that lists vans from 34 rental brands for New Zealand side by side, including Britz, Mighty and Travellers Autobarn. Its pages say it adds no booking fees or service charges, though a payment fee of up to 3.5% can apply depending on how you pay, most bookings can be cancelled free up to 64 days before pick-up, and a price beat guarantee offers a better price if you find a lower one for the same hire before you book, with conditions that apply.",
      "It is useful for seeing which brands have your dates and van size, then reading each brand's own terms. The excess, bond and road rules still come from the rental company, so open that company's conditions before you pay.",
    ], ["Choose it for: a wide first search", "No booking fee", "Read the operator's own terms"]),
    s("3. Camplify: best for renting a privately owned van", [
      "Camplify connects owners who rent out their own campervans and motorhomes with hirers, and you request a booking with no upfront payment, then collect the van from the owner or arrange airport pickup or campsite delivery. Camplify completed its purchase of Mighway and SHAREaCAMPER from Tourism Holdings in May 2022 and moved their owners' listings across, so it is the main peer-to-peer option today. The app rated 4.9 from 58 New Zealand ratings.",
      "Its New Zealand site says every hire includes accidental damage cover and 24/7 nationwide roadside assistance, that you stay responsible for the excess, and that excess reduction packages start from $5 a day. Hirers must be over 21, and some vans set a higher minimum age. Owners set their own rates, kilometre limits and rules, so compare two or three listings line by line.",
    ], ["Choose it for: character vans and owners' tips", "Look at excess reduction", "Rules differ by owner"]),
    s("4. Imoova: best app for relocation deals", [
      "Imoova lists vans that hire companies need moved between depots, from $1 a day, in New Zealand and several other countries. Its app listing says that if nothing fits your trip you can join a waitlist and get an SMS and email when a match comes up, which is handy because good New Zealand runs go fast. The app had a single New Zealand rating, of 5.",
      "Read the cost lines on each listing for the fees, bond, number of days and kilometres included, and what happens beyond that, and check whether fuel or a ferry ticket is included. Our relocations guide covers how the deals work in more detail.",
    ], ["Choose it for: cheap one-way trips", "Join the waitlist for your route", "Add up fees before booking"]),
    s("5. Transfercar: best for browsing the most relocation listings", [
      "Transfercar is the other big relocation site in New Zealand, founded in New Zealand in 2008, with cars and campervans from $1 a day, new trips added daily and no joining or booking fee. Its homepage says you can book if you hold a valid licence and meet the rental company's basic requirements.",
      "Terms are set by the rental company behind each trip, so age limits, insurance, fuel help and distance caps vary. Check both Transfercar and Imoova for your route, as the same company may list on one and not the other.",
    ], ["Choose it for: many listings", "No joining or booking fee", "Terms vary by trip"]),
    s("6. The big rental brands and their apps", [
      "Tourism Holdings runs Maui, Britz, Mighty and Apollo, and its free thl Roadtrip app is a travel companion with how-to videos for the vehicles and nearby campsites, dump stations and fuel; it rated 4.6 from 124 New Zealand ratings. Jucy hires from its Auckland, Christchurch and Queenstown airport branches. Wilderness says all of its motorhomes are certified self-contained.",
      "Booking direct lets you read one company's terms in full. Our hire cost guide compares excess, bond and one-way fees across the brands.",
    ], ["thl brands have one app", "Book direct to see full terms", "Compare excess, not just the rate"]),
    s("Green warrants decide where a hired van can sleep", [
      "Since 7 June 2026 only a green warrant counts as self-contained for freedom camping on public land, and rental fleets have needed green certification since 7 December 2024. A hired van without one is legal to drive and to sleep in at a campground, but not at sites restricted to certified vehicles, and doing so can bring a $400 infringement notice.",
      "Before you book, ask whether the exact van carries a green warrant, how many people it is certified for, and whether its toilet is fixed. A van without a green warrant has to stay at campgrounds and holiday parks. Our green warrant guide explains the rules.",
    ], ["Ask for the green warrant", "Check certified occupancy", "No warrant means campgrounds"]),
    s("Choosing a layout for a family", [
      "For children, count seats with seatbelts before berths: a six-berth van may not have six belted travel seats, and New Zealand law requires children under 7 to travel in an approved child restraint. Ask the company which seats take a child seat, and book the seats with the van.",
      "A separate bed that stays made, such as an over-cab bunk, saves converting the dining table every night, and a fixed toilet matters more with small children than with adults. Our campervan holiday with kids guide covers the days on the road.",
    ], ["Count belted seats, not berths", "Book child seats in advance", "A fixed bed saves daily set-up"]),
    s("How we compared them", [
      "We included the sites and apps people use to hire or relocate a campervan in New Zealand today, and checked offers and terms on each company's own pages and ratings on the New Zealand App Store on 21 December 2026. Peer-to-peer and relocation terms change by listing, so treat the figures as examples, not quotes.",
      "We describe each service as it describes itself. A feature we do not mention is not a claim that a company lacks it.",
    ]),
  ],
  sources: [
    { label: "Motorhome Republic: New Zealand motorhome rental", url: "https://www.motorhomerepublic.com/new-zealand-motorhome-rental" },
    { label: "Motorhome Republic: why book with us", url: "https://www.motorhomerepublic.com/why-book-with-us" },
    { label: "Motorhome Republic: price beat guarantee", url: "https://www.motorhomerepublic.com/price-beat-guarantee" },
    { label: "Motorhome Republic: changes and cancellations", url: "https://www.motorhomerepublic.com/help/changes-and-cancellations" },
    { label: "Camplify New Zealand", url: "https://www.camplify.co.nz/" },
    { label: "Camplify: hirer damage protection", url: "https://www.camplify.co.nz/insurance" },
    { label: "Camplify: Mighway and SHAREaCAMPER acquisition", url: "https://www.camplify.co.nz/mighway-shareacamper-acquisition-announcement" },
    { label: "Commerce Commission: Camplify cleared to acquire Mighway and SHAREaCAMPER", url: "https://www.comcom.govt.nz/news-and-media/news-and-events/2022/commission-clears-camplify-to-acquire-thls-mighway-and-shareacamper/" },
    { label: "Imoova", url: "https://www.imoova.com/" },
    { label: "1News: vehicle camping warrants are changing", url: "https://www.1news.co.nz/2026/06/03/vehicle-camping-warrants-are-changing-what-you-need-to-know/" },
    { label: "DOC: freedom camping", url: "https://www.doc.govt.nz/parks-and-recreation/things-to-do/camping/freedom-camping/" },
    { label: "thl Roadtrip", url: "https://www.thlonline.com/" },
    { label: "Transfercar", url: "https://www.transfercar.co.nz/" },
    { label: "Transfercar: about us", url: "https://www.transfercar.co.nz/about-us" },
    { label: "Jucy: New Zealand locations", url: "https://www.jucy.com/nz/en/locations/nz-locations" },
    { label: "Wilderness: are your motorhomes suitable for freedom camping", url: "https://www.wilderness.co.nz/en/knowledge/are-your-motorhomes-suitable-for-freedom-camping" },
    { label: "Plumbers, Gasfitters and Drainlayers Board: self-contained vehicles", url: "https://www.pgdb.co.nz/self_contained_vehicles/private_vehicle_owners/" },
    { label: "NZTA: child restraints", url: "https://www.nzta.govt.nz/safety/driving-safely/child-restraints/" },
  ],
});
