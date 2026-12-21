import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * DOC hut and Great Walk cancellation alert services, written 21 December 2026. Prices and features as
 * each service publishes them on its own site that day; booking rules from DOC's terms. None of these
 * services is run or endorsed by DOC.
 */
export const faq = [
  ["What is the best cancellation alert service for DOC huts?", "For a single trip on a budget, Great Walk Huts charges NZ$10 once for every hut and campsite on your trip. Schnerp suits regular trampers who want text alerts on a monthly plan, and Great Walks Online and HutSnag both have free plans."],
  ["Does DOC have a waitlist or cancellation alert?", "No. DOC's booking terms say no waitlists are held, and a cancelled night goes straight back on sale on DOC's booking site for whoever books it first. Alert services are private and not run by DOC."],
  ["Is there a free way to get Great Walk cancellation alerts?", "Great Walks Online has a free plan that watches up to 3 days with one alert and emails you 4 hours after a match, and Schnerp and HutSnag also list free plans. Checking DOC's booking site yourself is free too, and works best in the days before each cancellation fee step, which for a Great Walk come 14 days and 3 days before arrival."],
  ["Can an alert service book the hut for me?", "No. The services we found only tell you a bed has come free. You book and pay on DOC's own site, and DOC's terms say speculative bookings are not allowed."],
] as const;

export default a({
  slug: "doc-hut-cancellation-alerts-new-zealand",
  listicle: true,
  publishAt: "2026-12-31",
  title: "Best DOC Hut Cancellation Alert Apps and Services in New Zealand (2027)",
  description: "Every DOC hut and Great Walk cancellation alert service we could find for 2027, compared on price, free plans, alert speed and coverage: Great Walk Huts, Schnerp, Great Walks Online, Reserve Nature, HutSnag and more. Checked 21 December 2026.",
  category: "App guides",
  region: "New Zealand",
  places: ["Great Walks", "DOC huts", "Milford Track", "Routeburn Track", "Kepler Track", "Cancellations"],
  imageAlt: "Routeburn Falls Hut on the Routeburn Track, a large wooden hut raised on stilts among mossy beech trees",
  related: ["doc-hut-great-walk-booked-out", "great-walks-2027-28-bookings-new-zealand", "doc-huts-new-zealand-guide", "nz-great-walks-2026-27-huts-campsites-booking-fees", "milford-track-2026-27-huts-booking-fees", "best-tramping-great-walks-apps-new-zealand", "easy-doc-huts-families-first-timers", "doc-campsites-new-zealand-guide"],
  intro:
    "The best budget cancellation alert for DOC huts is Great Walk Huts, at NZ$10 once for a whole trip, while Schnerp is the strongest monthly service for frequent trampers, and Great Walks Online, Schnerp and HutSnag all have free plans, though Great Walks Online sends its free alert four hours late. DOC itself runs no waitlist and sends no alerts, so every service here is a private business watching DOC's booking site for you, and you still book on DOC's site. We compared seven services from their own pages on 21 December 2026; KiwiCamping, which we make, comes first for the backup plan, not for alerts.",
  sections: [
    s("Cancellation alert services at a glance", [
      "If you have one trip and fixed dates, pay once. If you watch several walks through the season, a monthly plan with text alerts and fast checks pays off. If money is tight, use a free plan alongside checking DOC's site yourself at the times below.",
      "Speed matters more than anything else. A bed that reopens on the Milford or Routeburn rarely lasts long, so an alert that arrives hours later is a reminder rather than a chance.",
    ], undefined, {
      caption: "Prices and features as published on each service's own site, checked 21 December 2026. Currencies as stated by each service; none of these is run or endorsed by DOC.",
      head: ["Service", "Best for", "Price", "Alerts by"],
      rows: [
        ["KiwiCamping", "Back-up huts and campsites", "Free; in-app purchases NZ$3.99 to NZ$18.99", "No alerts"],
        ["Great Walk Huts", "One trip on a budget", "NZ$10 once per trip", "Email"],
        ["Schnerp", "Frequent trampers", "Free; Basic NZ$15 or Priority NZ$29 a month", "Email; text on Basic; WhatsApp and push on Priority"],
        ["Great Walks Online", "Free plan", "Free; US$8.99 or US$9.99 per alert", "Email; Telegram and browser on Premium"],
        ["Reserve Nature", "Text or phone call alerts", "$10 per tracker or $15 a month", "Text or call"],
        ["HutSnag", "Whole multi-day routes", "Free; Hiker US$9.99 once", "Email; SMS"],
        ["Spotbagger and NZtracker", "Watching a full trip or specific walks", "Not published on the pages we read", "Not stated"],
      ],
    }),
    s("1. KiwiCamping: best for the back-up plan while you wait", [
      "We make KiwiCamping, and it does not send cancellation alerts or show live hut availability. What it gives you is the plan B: DOC huts, campsites and holiday parks near each Great Walk road end on one map, with fees, bunk numbers, facilities and whether a place is booked or first come. In its August 2026 data, 127 DOC huts and 177 DOC campsites are flagged as bookable, and you can save the fallback nights to a dated trip.",
      "That matters when the alert never comes: a first come hut on a neighbouring track or a road-end campsite keeps the holiday alive. Place details open without signal, but the map, routing, weather and photos need a connection. It needs iOS 26 or later and has 4 New Zealand ratings averaging 3.8, and no service here paid to be listed.",
    ], ["Find back-up huts and campsites", "Fees and booking notes for each", "No alerts or live availability"], undefined, true),
    s("2. Great Walk Huts: best value for a single trip", [
      "Great Walk Huts charges NZ$10 once, with no account and no subscription. One order covers every hut and campsite you add for the trip, and alerts keep running until your last date has passed. It checks DOC's booking system every hour, day and night, and emails you when a sold-out night has space.",
      "A Priority option checks six times more often and adds NZ$10 to the order. The site says more than 5,000 people have used its alerts since 2021. Email only means you need notifications switched on for that inbox.",
    ], ["Choose it for: one trip, one fee", "Covers any DOC hut you add", "Email alerts only"]),
    s("3. Schnerp: best for frequent trampers who want fast text alerts", [
      "Schnerp watches campgrounds and huts in several countries, including DOC's New Zealand booking site. Its free plan allows 1 active request with email alerts, Basic is NZ$15 a month for 3 active requests with email and text alerts, and Priority is NZ$29 a month for 7 requests, adding WhatsApp and push and checking twice as often. Its pricing page shows prices in New Zealand dollars, so confirm the currency at checkout.",
      "Schnerp says DOC documents no email or text alert of its own, and it publishes guides on DOC's cancellation rules. A monthly plan suits a summer of trying different walks.",
    ], ["Choose it for: text alerts, fast checks", "Basic NZ$15, Priority NZ$29 a month", "Free plan: 1 request"]),
    s("4. Great Walks Online: best free plan", [
      "Great Walks Online watches the Great Walks and popular huts. Its free plan needs no card and watches up to 3 days with one active alert, but the email arrives 4 hours after a match. Advanced costs US$8.99 per alert with a 14-day window and instant email, and Premium US$9.99 per alert covers up to 120 days with unlimited alerts by email, Telegram and browser push.",
      "The free plan is fine for a quieter walk such as the Heaphy or Whanganui Journey, where a bed may still be there hours later. For the Milford Track, pay for the instant alert or use another service.",
    ], ["Choose it for: a free start", "Free alerts are 4 hours late", "Paid tiers are per alert"]),
    s("5. Reserve Nature: best if you want a text or a phone call", [
      "Reserve Nature is a New York company that tracks campground and permit availability in several countries, and its blog covers DOC huts and campsites outside the Great Walks. Its pricing lists pay as you go at $10 per tracker and a monthly pass at $15 for 5 trackers without naming the currency, and it offers call and text alerts.",
      "A call wakes you in a way an email does not, which helps when the walk you want sells out in minutes. Check that your hut or track is covered before paying, as its pages do not clearly say the Great Walks are included.",
    ], ["Choose it for: a call when a bed opens", "$10 per tracker or $15 a month", "Currency not stated"]),
    s("6. HutSnag: best for watching a whole route", [
      "HutSnag works differently: instead of a single night, it alerts you when cancellations make your complete multi-day route possible, given your dates, group size and pace. It covers the New Zealand Great Walks along with Tasmania's Overland Track.",
      "Its free plan has 1 active alert and 1 free text, and the Hiker plan at US$9.99 once adds priority monitoring, 3 active alerts and unlimited SMS alerts for 12 months. The route-based approach saves you piecing together hut nights from separate alerts.",
    ], ["Choose it for: full routes", "Free plan: 1 alert", "Hiker US$9.99 once"]),
    s("7. Spotbagger and NZtracker: two more to know", [
      "Spotbagger watches DOC's Great Walks booking pages, including the Milford, Abel Tasman, Heaphy, Rakiura and Whanganui Journey, and alerts you when a full trip opens for your party. NZtracker covers seven Great Walks, including the Milford, Kepler and Routeburn, and notifies you when a hut night reappears. It offers a 110% refund if it finds nothing for your dates.",
      "Neither showed a price on the pages we read, so check before signing up. As with every service here, you complete the booking on DOC's site yourself.",
    ], ["Spotbagger: whole trips for your party", "NZtracker: seven Great Walks", "Prices not published"]),
    s("The free method, and the best strategy", [
      "You can do what the services do by hand. Beds come back most often just before DOC's cancellation fees rise, which for a Great Walk are 14 days and 3 days before arrival, so check the dates you want in the two or three days before each step, morning and evening. Have your DOC account logged in and card ready.",
      "The strongest strategy combines both: book what you can on opening day, which has been in May in recent years, set one paid alert for the walk that matters most, check by hand for the rest, and hold a back-up hut or campsite nearby. Walking a track in the other direction or starting a day later often fits around the nights that did reopen.",
    ], ["Check before 14 and 3 days out", "One paid alert for your top walk", "Keep a back-up plan saved"]),
    s("How we compared them", [
      "We searched app stores, New Zealand media and tramping forums for every service that watches DOC's booking site, and read each one's own pricing and feature pages on 21 December 2026. We found no app in the New Zealand App Store built only for DOC hut alerts; all the services here work through a website.",
      "Prices, currencies and coverage change, and several services did not publish every price. DOC does not run or endorse any of them, and its terms say speculative bookings are not allowed, so only book nights you will walk.",
    ]),
  ],
  sources: [
    { label: "DOC: huts, campsites, Great Walks, cabins and lodges terms and conditions", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-stay/bookings-terms-and-conditions/huts-campsites-cabins-and-lodges-terms-and-conditions/" },
    { label: "DOC: Great Walks", url: "https://www.doc.govt.nz/greatwalks" },
    { label: "Great Walk Huts", url: "https://greatwalkhuts.com/" },
    { label: "Schnerp: pricing", url: "https://www.schnerp.com/pricing" },
    { label: "Schnerp: New Zealand campsite and hut alerts", url: "https://www.schnerp.com/blog/new-zealand-campsite-hut-alerts" },
    { label: "Great Walks Online", url: "https://greatwalks.online/" },
    { label: "Reserve Nature: pricing", url: "https://reservenature.com/pricing" },
    { label: "HutSnag: pricing", url: "https://www.hutsnag.com/pricing" },
    { label: "Reserve Nature: DOC hut and campsite bookings", url: "https://reservenature.com/blogs/doc-hut-and-campsite-bookings" },
    { label: "HutSnag: New Zealand Great Walks alerts", url: "https://www.hutsnag.com/new-zealand" },
    { label: "Spotbagger: Milford Track cancellations", url: "https://spotbagger.com/locations/milford-track" },
    { label: "NZtracker", url: "https://nztracker.nz/" },
  ],
});
