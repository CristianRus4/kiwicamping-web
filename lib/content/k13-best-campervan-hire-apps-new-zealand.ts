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
  ["Is Mighway still running in New Zealand?", "Camplify bought Mighway and SHAREaCAMPER from Tourism Holdings in 2022 and said it would move their customers and operations onto its own New Zealand platform. Camplify is now the peer-to-peer option to look at."],
] as const;

export default a({
  slug: "best-campervan-hire-apps-new-zealand",
  listicle: true,
  publishAt: "2026-12-30",
  title: "Best Campervan Hire Apps and Sites for New Zealand in 2027: Rentals, Relocations and Peer-to-Peer",
  description: "The best apps and sites to hire or relocate a campervan in New Zealand in 2027: Motorhome Republic, Camplify, Imoova, Transfercar and the big rental brands compared, with the green warrant check that decides where you can camp. Checked 21 December 2026.",
  category: "App guides",
  region: "New Zealand",
  places: ["Campervan hire", "Relocations", "Peer-to-peer hire", "Green warrants", "Auckland", "Christchurch"],
  imageAlt: "A hired campervan parked at a lakeside lookout in the South Island with mountains behind",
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
        ["Motorhome Republic", "Comparison and booking site", "Rental price; no booking fee stated", "Website"],
        ["Camplify", "Peer-to-peer hire", "Owner's rate plus protection level and bond", "4.9 (58)"],
        ["Imoova", "Relocation deals", "From $1 a day plus listed fees and bond", "5.0 (1)"],
        ["Transfercar", "Relocation deals", "From $1 a day; terms by listing", "Website"],
        ["thl Roadtrip (Maui, Britz, Mighty, Apollo)", "Hire companion for thl vans", "Free with a thl hire", "4.6 (124)"],
        ["Jucy, Wilderness and other brands", "Book direct with the operator", "Operator's rates and cover", "Website"],
      ],
    }),
    s("1. KiwiCamping: best for planning where the hired van stays", [
      "We make KiwiCamping, and it does not rent vans. What it does is the job that starts at the depot: showing DOC campsites, holiday parks, dump stations and DOC freedom camping notices on one map, with fees and whether a site suits a self-contained van, so you can line up the nights in a dated trip and see the drive between each one. Its August 2026 data covers 287 DOC campsites and 262 dump stations.",
      "It is an iPhone app (iOS 26 or later) with 4 New Zealand ratings averaging 3.8, and it has no traveller reviews. Place details stay on the phone without signal, but the map, routing, weather and photos need a connection, and there is no offline map. No company on this list paid to be included.",
    ], ["Plan nights before you collect", "See which sites suit your van", "iPhone only; few ratings"], undefined, true),
    s("2. Motorhome Republic: best for comparing many brands in one search", [
      "Motorhome Republic is a booking site that lists vans from many rental companies side by side, including Apollo, Britz and Cheapa Campa in Auckland. Its pages advertise no booking fees, free amendments on most rentals and a price beat promise that it will beat a lower price found after booking by $150, with conditions that apply.",
      "It is useful for seeing which brands have your dates and van size, then reading each brand's own terms. The excess, bond and road rules still come from the rental company, so open that company's conditions before you pay.",
    ], ["Choose it for: a wide first search", "No booking fee stated", "Read the operator's own terms"]),
    s("3. Camplify: best for renting a privately owned van", [
      "Camplify connects owners who rent out their own campervans and motorhomes with hirers, and you search, book, change dates and message the owner in its app. Camplify bought Mighway and SHAREaCAMPER from Tourism Holdings in 2022 and said both would be folded into its New Zealand platform, so it is the main peer-to-peer option today. The app rated 4.9 from 58 New Zealand ratings.",
      "Its New Zealand site says hires include damage protection and 24/7 roadside assistance, with a choice between a higher-excess Risk Taker level and a lower-excess Happy Camper level, and a refundable bond. Owners set their own rates, kilometre limits and rules, so compare two or three listings line by line.",
    ], ["Choose it for: character vans and owners' tips", "Pick a protection level at checkout", "Rules differ by owner"]),
    s("4. Imoova: best app for relocation deals", [
      "Imoova lists vans that hire companies need moved between depots, from $1 a day, across New Zealand, Australia and other countries. Its app listing says that if nothing fits your trip you can join a waitlist and get an SMS and email when a match comes up, which is handy because good New Zealand runs go fast. The app had a single New Zealand rating, of 5.",
      "Read the cost lines on each listing: Imoova relocations we saw add a booking fee, a bond, a set number of days and kilometres with a per-kilometre charge beyond that, and small pick-up charges such as LPG or toilet chemicals. Some include fuel or a ferry ticket, others do not. Our relocations guide covers how the deals work in more detail.",
    ], ["Choose it for: cheap one-way trips", "Join the waitlist for your route", "Add up fees before booking"]),
    s("5. Transfercar: best for browsing the most relocation listings", [
      "Transfercar is the other big relocation site in New Zealand, with cars and campervans from $1 a day and new trips added daily. Its own pages say drivers must be over 18 and hold a full licence valid in New Zealand.",
      "Terms are set by the rental company behind each trip, so insurance, road user charges on diesel vans, fuel help and distance caps vary. Check both Transfercar and Imoova for your route, as the same company may list on one and not the other.",
    ], ["Choose it for: many listings", "18 or over, full licence", "Terms vary by trip"]),
    s("6. The big rental brands and their apps", [
      "Tourism Holdings runs Maui, Britz, Mighty and Apollo, and its free thl Roadtrip app is the companion for those hires, with vehicle videos and nearby campsites, dump stations and fuel; it rated 4.6 from 124 New Zealand ratings. Jucy hires from its Auckland, Christchurch and Queenstown airport branches and takes drivers from 18 with a full licence. Wilderness says all of its motorhomes are certified self-contained.",
      "Booking direct lets you read one company's terms in full, and several brands run their own price match on the same van and dates. Our hire cost guide compares excess, bond and one-way fees across the brands.",
    ], ["thl brands share one app", "Book direct to see full terms", "Compare excess, not just the rate"]),
    s("Green warrants decide where a hired van can sleep", [
      "Since 7 June 2026 only a green warrant counts as self-contained for freedom camping on public land, and rental fleets have needed green certification since 7 December 2024. A hired van without one is legal to drive and to sleep in at a campground, but not at sites restricted to certified vehicles, and doing so can bring a $400 infringement notice.",
      "Before you book, ask whether the exact van carries a green warrant, how many people it is certified for, and whether its toilet is fixed. Smaller budget vans, such as Jucy's Crib, are not self-contained, so every night is a campground or holiday park. Our green warrant guide explains the rules, and the hire agreement may let the company pass a fine on to your card.",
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
    { label: "Camplify New Zealand", url: "https://www.camplify.co.nz/" },
    { label: "Camplify: Mighway and SHAREaCAMPER acquisition", url: "https://www.camplify.co.nz/mighway-shareacamper-acquisition-announcement" },
    { label: "Commerce Commission: Camplify cleared to acquire Mighway and SHAREaCAMPER", url: "https://www.comcom.govt.nz/news-and-media/news-and-events/2022/commission-clears-camplify-to-acquire-thls-mighway-and-shareacamper/" },
    { label: "Imoova", url: "https://www.imoova.com/" },
    { label: "thl Roadtrip", url: "https://www.thlonline.com/" },
    { label: "Transfercar: about us", url: "https://www.transfercar.co.nz/about-us" },
    { label: "Jucy: New Zealand locations", url: "https://www.jucy.com/nz/en/locations/nz-locations" },
    { label: "Wilderness: are your motorhomes suitable for freedom camping", url: "https://www.wilderness.co.nz/en/knowledge/are-your-motorhomes-suitable-for-freedom-camping" },
    { label: "Plumbers, Gasfitters and Drainlayers Board: self-contained vehicles", url: "https://www.pgdb.co.nz/self_contained_vehicles/private_vehicle_owners/" },
    { label: "NZTA: child restraints", url: "https://www.nzta.govt.nz/safety/driving-safely/child-restraints/" },
  ],
});
