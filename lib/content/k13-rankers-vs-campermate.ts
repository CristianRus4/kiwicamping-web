import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Rankers Camping NZ vs CamperMate, brand against brand. App facts are from the New Zealand App Store
 * listings read on 21 December 2026 (rating, version, seller, size, privacy label, advertising flag).
 * Ownership history from the 2019 Outdoria merger notice. Android ratings from the Google Play pages
 * on the same day.
 */
export const faq = [
  ["Is Rankers or CamperMate better for New Zealand?", "For a New Zealand-only trip where reviews decide where you sleep, Rankers: it rates 4.7 from about 3,300 New Zealand App Store ratings and every review is read by a person. CamperMate suits trips that also cover Australia, travellers who want the app in another language, and anyone who wants to book holiday parks and activities in the app."],
  ["Is the Rankers app free?", "Yes. Rankers Camping NZ is free to download and use. It earns from bookings, activity deals and referrals, and its App Store listing carries Apple's Contains Advertising label."],
  ["Is there a Rankers membership?", "No. Rankers says there is no sign-up and no membership: its activity deals take 10 to 15% off when you enter the code RANKERS at the operator's checkout. That is different from the NZMCA, whose membership costs money."],
  ["Does CamperMate work offline in New Zealand?", "Its listing says you can download maps and place information for use without internet, and that offline data updates itself with no expiry. Rankers has its campsite information built into the app from the first install and downloads detailed maps over Wi-Fi."],
  ["Who owns CamperMate?", "The App Store lists the seller as Outdoria Pty Ltd. CamperMate merged with Outdoria and GoSeeAustralia across the Tasman in 2019, and the group took the CamperMate name. Rankers is run by Rankers.co.nz Ltd, a small New Zealand-owned team."],
] as const;

export default a({
  slug: "rankers-vs-campermate",
  publishAt: "2027-02-13",
  listicle: true,
  title: "Rankers vs CamperMate NZ 2027: Price, Ads, Offline and Reviews Compared",
  description: "Rankers Camping NZ or CamperMate for a New Zealand trip in 2027? Both free, compared on reviews, places, offline use, ads, privacy, ownership and App Store ratings, checked 21 December 2026.",
  category: "App guides",
  region: "New Zealand",
  places: ["Rankers Camping NZ", "CamperMate", "Freedom camping", "Holiday parks", "Campervan trips"],
  imageAlt: "A row of caravans on grass beside a gravel track at the Lake Clearwater campground in New Zealand, with brown hills and holiday houses behind",
  related: ["rankers-alternatives", "campermate-alternatives", "campermate-vs-wikicamps-nz", "best-nz-camping-apps", "camping-app-prices-new-zealand-2027", "free-camping-apps-new-zealand", "best-dump-station-apps-new-zealand", "freedom-camping-rules-new-zealand"],
  hubs: ["camping"],
  intro:
    "Rankers is the better pick for a New Zealand-only trip led by trusted reviews, and CamperMate is the better pick if the trip also crosses the Tasman, you want the app in another language or you like booking parks and activities in one place. Both are free and both carry Apple's advertising label, but Rankers has about five times as many New Zealand App Store ratings and a lighter privacy label. We compared them on 21 December 2026 using their New Zealand App Store listings and the companies' own pages. We make KiwiCamping, a third app, and say briefly where it fits at the end.",
  sections: [
    s("Rankers vs CamperMate at a glance", [
      "The two apps answer slightly different questions. Rankers asks where you are welcome to stay tonight and what people thought of it; CamperMate asks where you are going, what you can book there and what else is nearby, on both sides of the Tasman.",
      "Neither costs anything to download, so the real choice is about trust in the listings, how much tracking you accept and whether you need Australia. Many campervan travellers keep both on the phone and open whichever suits the moment.",
    ], ["Rankers: NZ only, review led", "CamperMate: NZ and Australia, booking led", "Both free"], {
      caption: "Rankers Camping NZ and CamperMate on the New Zealand App Store, checked 21 December 2026. Ratings are New Zealand App Store averages, with the count in brackets.",
      head: ["", "Rankers Camping NZ", "CamperMate"],
      rows: [
        ["Price", "Free", "Free"],
        ["NZ App Store rating", "4.7 (3,321)", "4.4 (606)"],
        ["Advertising label on the listing", "Yes", "Yes"],
        ["Countries", "New Zealand", "New Zealand and Australia"],
        ["Places", "Over 1,500 places to stay, over 6,600 in all", "Thousands of campsites; no NZ total published"],
        ["Reviews", "Over 108,000, each read by a person", "Traveller reviews and photos"],
        ["Without signal", "Campsite info built in; detailed maps by Wi-Fi download", "Downloadable maps and place info"],
        ["Languages", "English", "English and 26 more"],
        ["Seller", "Rankers.co.nz Ltd (NZ)", "Outdoria Pty Ltd (Australia)"],
        ["Latest version", "2.26.0, 2 December 2026", "5.10.0, December 2026"],
        ["iPhone needs", "iOS 15.6 or later", "iOS 16.4 or later"],
      ],
    }),
    s("Price, ads and how each one pays its way", [
      "Neither app sells a subscription. Rankers says it earns from about 500 bookable campground options and over 150 activity deals with 10 to 15% off under the code RANKERS, where operators pay it a small commission at no extra cost to you. CamperMate sells bookings and deals in the app, and its listing names it the official travel partner of Apollo, Maui, Britz and Mighty Camper.",
      "Both App Store listings carry Apple's Contains Advertising label. The difference shows in the privacy labels: CamperMate's lists device identifiers and advertising data that may be used to track you across other companies' apps and websites, while Rankers lists only data not linked to you, such as coarse location and crash reports.",
    ], ["No subscriptions in either", "Both show the advertising label", "Only CamperMate lists tracking data"]),
    s("Places and reviews: curated against broad", [
      "Rankers lists over 1,500 places to stay and over 6,600 places in all, including dump stations, water refills, LPG, playgrounds, i-SITEs and DOC visitor centres. Its rule is that a camping spot appears only where the local community has officially said yes to overnight stays, so a pin is close to a promise rather than a rumour.",
      "CamperMate covers holiday parks, campgrounds and freedom camping spots in two countries, with toilets, Wi-Fi spots and supermarkets on the same map, and its community can suggest new places and submit updates. That makes it wider, but a traveller-added listing deserves a quick check against the council sign before you pull in for the night.",
    ], ["Rankers: community-approved spots", "CamperMate: wider, traveller-updated", "Check the sign at the entrance"]),
    s("Using them without signal", [
      "Rankers bundles every campsite and its details inside the app, and the download is 804 MB, so it works out of range on day one with nothing to set up. Photos load the first time you view a place online, and its detailed maps are a separate download you do on Wi-Fi.",
      "CamperMate is far smaller at 105.1 MB because you choose what to download. Its listing says offline data updates itself with no expiry, and the December release added New Zealand places to offline search, so set the download up in a holiday park before heading to the Catlins or the West Coast.",
    ], ["Rankers: works offline from install", "CamperMate: download before you go", "Do it on Wi-Fi"]),
    s("Ratings and what recent reviewers say", [
      "On the New Zealand App Store, Rankers averages 4.7 from 3,321 ratings and CamperMate 4.4 from 606. Rankers' visible reviews praise accuracy and depth, though one from November 2025 found reviews harder to reach after an update. CamperMate's reviewers ask for more accurate place details, such as self-contained-only rules on car parks.",
      "On Google Play, Rankers shows 3.7 from about 1,770 reviews and CamperMate 3.9 from about 12,600, so the gap is narrower on Android. CamperMate's iPhone app also runs on Macs with an M1 chip or later.",
    ], ["Rankers 4.7, CamperMate 4.4", "Read reviews from the last few months", "Android: 3.7 and 3.9"]),
    s("Trip planning and booking", [
      "CamperMate is the stronger planner of the two in the app. You can save places to custom lists, share a list with mates, filter the map to show only saved places, check availability and book, and its map now opens on paid campsites with quick links to Instant Book and same-day bookings.",
      "Rankers keeps planning lighter: save favourites to the map, filter for Top Ranked holiday parks, DOC and free sites, then add your own photos and reviews as you go. If you plan the route somewhere else and only want to know which stop is good, that is all you need.",
    ], ["CamperMate: lists, sharing, booking", "Rankers: favourites and filters", "Plan the route in another app"]),
    s("Who owns each app, and accounts", [
      "Rankers is run by Rankers.co.nz Ltd, which describes itself as a small, 100% New Zealand-owned team with no investors, collecting camping and travel knowledge since 2007. Its listing says it does not sell or trade your data and that almost everything works without telling it anything.",
      "CamperMate began on a New Zealand road trip, and in 2019 it merged with Outdoria and GoSeeAustralia across the Tasman, with the group later taking the CamperMate name. The App Store now lists Outdoria Pty Ltd as the seller. Its privacy label lists search history as data linked to you, and names, email addresses, photos and purchase history among the data it may collect.",
    ], ["Rankers: NZ-owned, small team", "CamperMate: Outdoria Pty Ltd", "CamperMate lists device and ad data"]),
    s("Which one should you pick?", [
      "Choose Rankers for a New Zealand-only trip with freedom camping and holiday parks, if the opinion of the last few travellers decides where you stop and you would rather not be tracked. Choose CamperMate if the trip continues to Australia, someone in the van reads better in another language, or you want to book parks and activities as you drive.",
      "If you are still unsure, install both before you leave home: they are free, and the first night with no signal will show which one you reach for. The guides on Rankers alternatives and CamperMate alternatives cover the other apps worth a look.",
    ], ["NZ only and reviews: Rankers", "Two countries or languages: CamperMate", "Try both before you go"]),
    s("Where KiwiCamping fits", [
      "We make KiwiCamping, a map app for New Zealand that sits next to either of these rather than replacing them. It is built on DOC's own records, with 287 DOC campsites, 927 huts and 1,453 tracks in its August 2026 data, plus holiday parks, 262 dump stations and DOC's freedom camping notices, and it puts saved places into a trip with dates and drive times.",
      "It shows no ads and needs no account, and it is free to download with in-app purchases from NZ$3.99. The honest limits: iPhone only on iOS 26 or later, 4 New Zealand ratings averaging 3.8, no traveller reviews, and no offline map, since only place details are stored on the phone.",
    ], ["DOC data and dated trips", "No ads, no account", "Pair it with Rankers for reviews"], undefined, true),
    s("How we compared them", [
      "We read both New Zealand App Store listings on 21 December 2026, including the price, rating, version history, size, advertising label and privacy label, and the companies' own descriptions, plus both Google Play pages for the Android ratings. Ownership history comes from the 2019 merger announcement.",
      "Nobody paid to be in this comparison. We describe features as each company describes them; leaving one out is not a claim that an app lacks it.",
    ]),
  ],
  faq,
  sources: [
    { label: "Rankers Camping NZ", url: "https://www.rankers.co.nz/" },
    { label: "CamperMate", url: "https://campermate.com/" },
    { label: "Rankers Camping NZ: about the app", url: "https://camping-nz.rankers.co.nz/about" },
    { label: "CamperMate: about us", url: "https://campermate.com/en/page/about-us" },
    { label: "Google Play: Rankers Camping NZ", url: "https://play.google.com/store/apps/details?id=nz.co.rankers.freecampingnz" },
    { label: "Google Play: CamperMate", url: "https://play.google.com/store/apps/details?id=nz.co.campermate" },
    { label: "Caravan Industry Association: Outdoria officially merges with CamperMate", url: "https://www.caravanindustry.com.au/outdoria-officially-merges-with-campermate/" },
  ],
});
