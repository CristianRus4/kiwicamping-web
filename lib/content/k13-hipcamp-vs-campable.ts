import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Hipcamp vs Campable in New Zealand, brand against brand. App facts from the New Zealand App Store
 * on 21 December 2026 (Hipcamp's iPhone app did not open in the New Zealand storefront; its AU store
 * listing did). Fees and cancellation terms from Hipcamp's help centre and terms and Campable's
 * payments and cancellation pages; Hipcamp's New Zealand count from its New Zealand camping pages.
 */
export const faq = [
  ["Is Hipcamp or Campable better in New Zealand?", "For a campervan or motorhome, Campable: it is a New Zealand app built for vehicles on private land, charges guests no booking fee and has a New Zealand iPhone app. For tents, glamping, cabins or a wider choice of places, Hipcamp, which lists more than 3,400 New Zealand places on its website."],
  ["Does Hipcamp have an app in New Zealand?", "Hipcamp's iPhone app did not open in the New Zealand App Store when we checked on 21 December 2026, although it is listed in the AU and US stores. In New Zealand you browse and book on hipcamp.com."],
  ["Does Campable charge a booking fee?", "Campable says guests pay no booking fee: the price you see is the price you pay. If you cancel, the card processing fee of about 2.9% plus 30c is not refunded."],
  ["Do I need a self-contained vehicle for Campable or Hipcamp?", "Not always. Campable lets you filter for sites that take vehicles that are not certified self-contained, and for tents. On Hipcamp the host sets the rules, so read each listing. Private land stays are a host's choice, not freedom camping."],
] as const;

export default a({
  slug: "hipcamp-vs-campable",
  publishAt: "2027-02-15",
  listicle: true,
  title: "Hipcamp vs Campable NZ 2027: Fees, Apps and Private Land Camping Compared",
  description: "Hipcamp or Campable for camping on private land in New Zealand in 2027? Listings, guest fees, cancellation, self-containment, apps and ratings compared, checked 21 December 2026.",
  category: "App guides",
  region: "New Zealand",
  places: ["Hipcamp", "Campable", "Private land stays", "Farm stays", "Campervans and tents"],
  imageAlt: "Green paddocks and farm sheds on rolling hills on a farm in the South Island of New Zealand",
  related: ["hipcamp-alternatives", "campable-alternatives", "best-campsite-booking-apps-new-zealand", "camping-app-prices-new-zealand-2027", "self-contained-campervan-green-warrant", "best-nz-camping-apps", "freedom-camping-rules-new-zealand", "holiday-parks-new-zealand-guide"],
  hubs: ["camping"],
  intro:
    "Campable suits campervans and motorhomes that want a quiet night on a New Zealand farm, orchard or vineyard, with no guest booking fee and a New Zealand iPhone app. Hipcamp suits tents, glamping and cabins, with more than 3,400 New Zealand places on its website, but adds a service fee and had no app in the New Zealand App Store when we checked. Below we compare listings, fees, cancellation, vehicle rules and apps, from the New Zealand App Store and each company's own pages, checked on 21 December 2026. We make KiwiCamping, a different kind of app, and say where it fits at the end.",
  sections: [
    s("Hipcamp vs Campable at a glance", [
      "Both are marketplaces where landowners set a price for a patch of their land and you book it ahead. The difference is who they are built for: Hipcamp is a global platform for every kind of outdoor stay, while Campable is a small New Zealand business that grew up around campervans and motorhomes.",
      "That shows in the detail. Campable shows the full price with no fee on top and offers instant booking at many sites, while Hipcamp's range is far larger and covers places a van would never reach, from tent pitches to bell tents and cabins.",
    ], ["Campable: vans first, New Zealand only", "Hipcamp: every kind of stay", "Both: book ahead, pay the host's price"], {
      caption: "Hipcamp and Campable in New Zealand, checked 21 December 2026 on the New Zealand App Store and each company's own pages.",
      head: ["", "Hipcamp", "Campable"],
      rows: [
        ["What it lists", "Private land, campgrounds, glamping, cabins and some holiday parks", "Farms, orchards, vineyards and lifestyle blocks"],
        ["Who it suits", "Tents, glamping, cabins and vans", "Campervans, motorhomes and caravans; some tent sites"],
        ["NZ listings", "More than 3,400 on its NZ pages", "No national total published"],
        ["Guest fee", "Service fee, shown at checkout", "None; price shown is price paid"],
        ["Cancellation", "Host picks a policy, Super Flexible to Super Strict", "Full refund 6+ days out, less card fee"],
        ["iPhone app in NZ", "Not in the NZ App Store", "Free, 4.6 (17)"],
        ["Company", "Hipcamp, Inc (United States)", "Campable 2021 Ltd (New Zealand)"],
      ],
    }),
    s("What each one is", [
      "Hipcamp started in the United States, bought the private land marketplace Youcamp in 2020 and now lists stays on both sides of the Tasman alongside North America. Its New Zealand pages mix hosted farmland and bush blocks with commercial campgrounds and some holiday parks, and they are organised by region, from Northland to Fiordland.",
      "Campable is run by Campable 2021 Ltd, which describes itself as a small Kiwi team. Hosts open a paddock or a row of vines to travellers, and many offer extras such as fresh eggs, a cellar-door tasting, a farm tour or a meal. The host pays a share of each booking; there is no listing fee for them.",
    ], ["Hipcamp: global, US-based", "Campable: NZ-made, host extras", "Both pay hosts per booking"]),
    s("How many places each has", [
      "Hipcamp's main New Zealand camping page counted 3,413 campsites on 21 December 2026, and its category pages break them down, with several hundred glamping sites and cabin rentals among them. Not all of them are private land, since some are campgrounds and parks that also take bookings elsewhere.",
      "Campable does not publish a national total. Its regional pages list around ten to seventeen stays each in Northland, Auckland and Wellington, and its sitemap holds about 170 stay pages, so expect a couple of hundred across the country rather than thousands. Fewer choices, but nearly all of them are quiet private land.",
    ], ["Hipcamp: 3,400+ NZ places", "Campable: no total, regions of 10 to 17", "Compare the map where you are going"]),
    s("Fees and what you actually pay", [
      "Campable says guests pay no booking fee. Prices are per site, not per person, and set by the host, some hosts add charges for extra people or extras, and you see the total before paying by card through Stripe. Instant Book stays are charged 14 days before the stay, or when you book if the stay is sooner.",
      "Hipcamp adds a service fee to every booking that grows with the price, shown at checkout before you pay. Its terms say service fees are non-refundable, so even a full refund under the host's policy is minus the fee, and its help centre says the fee comes back only if the host cancels.",
    ], ["Campable: no guest fee", "Hipcamp: service fee at checkout", "Compare final totals"]),
    s("Cancelling a booking", [
      "Campable treats each night on its own date: cancel six or more days ahead and you get it back less the card fee of about 2.9% plus 30c; one to five days ahead returns half; on the day, nothing. Nights from 20 December to 15 January and on some holiday weekends are stricter, with no refund inside 14 days unless the site rebooks.",
      "On Hipcamp the host chooses the policy. The Flexible policy refunds the booking if you cancel at least 24 hours before check-in, while Moderate needs 3 days, Strict a week or 14 days, and the strictest policies up to 30 days, always minus Hipcamp's fees. Read the policy on the listing before you book a summer weekend.",
    ], ["Campable peak: 20 Dec to 15 Jan", "Hipcamp: policy varies by host", "Book flexible if plans may change"]),
    s("Self-containment and vehicle rules", [
      "Freedom camping rules ask for a certified self-contained vehicle to sleep in a van on most council land, but a night on private land with the owner's permission is the owner's call. Campable's filters show sites that take vehicles that are not certified self-contained, sites that take tents and sites that take dogs, and each host sets house rules.",
      "Hipcamp leaves it to each host, and we found no single New Zealand rule for vans on the platform. Check the listing for toilets, whether a portable toilet is accepted, the access road and the size of vehicle the host can fit.",
    ], ["Private land: the host decides", "Campable has a non-certified filter", "Check access for big rigs"]),
    s("Apps, ratings and using them on the road", [
      "Campable's iPhone app rates 4.6 from 17 New Zealand ratings and was updated in December 2026. The latest versions let you download New Zealand, or one island, so your map, saved places and trip work without signal, and you sign in with a six-digit code from your email. You can message the host, find dump stations and LPG refills, and keep bookings under My Trips.",
      "Hipcamp's iPhone app did not open in the New Zealand App Store on the day; it is listed in the AU store, where it rates 4.8 from about 23,000 ratings. In New Zealand you book on hipcamp.com in a browser, so save the host's directions and arrival notes before you lose signal.",
    ], ["Campable: NZ app with offline maps", "Hipcamp: website in NZ", "Screenshot the arrival notes"]),
    s("Which one should you choose?", [
      "Choose Campable if you travel in a campervan or motorhome, want the price with nothing added, like meeting a local host and want an app that works without signal. Choose Hipcamp for a tent, a glamping weekend, a cabin, or a region where Campable has few sites.",
      "Neither covers DOC campsites or freedom camping, so most travellers use one of them for the occasional special night and something else for the rest of the route. Our Hipcamp alternatives and Campable alternatives guides list the other options.",
    ], ["Campervan: Campable", "Tent or glamping: Hipcamp", "Add something for public sites"]),
    s("Where KiwiCamping fits", [
      "KiwiCamping, which we make, is a map app rather than a booking marketplace, and it covers the public half of a trip that these two leave out: DOC campsites, huts and tracks, holiday parks, dump stations and DOC's freedom camping notices. Saved places become a dated trip that you can plan with a friend through iCloud.",
      "It has no ads and no account, and it is free to download with in-app purchases from NZ$3.99. It does not book private land, works only on iPhone with iOS 26 or later, has 4 New Zealand ratings averaging 3.8, carries no traveller reviews and has no offline map: place details are on the phone, but maps, routing and weather need signal.",
    ], ["Public sites and a dated trip", "No ads, no account", "No private land bookings"], undefined, true),
    s("How we compared them", [
      "We read both companies' New Zealand App Store pages on 21 December 2026, plus Hipcamp's AU App Store listing, Hipcamp's New Zealand camping pages, help centre and terms, and Campable's payments and cancellation pages. Prices, fees and terms change, so check them at checkout.",
      "Nobody paid to appear here. We describe features as each company describes them, and leaving a feature out is not a claim that the service lacks it.",
    ]),
  ],
  faq,
  sources: [
    { label: "Campable", url: "https://www.campable.com/" },
    { label: "Campable: payments, fees and tax", url: "https://campable.com/payments" },
    { label: "Campable: cancellation policy", url: "https://campable.com/cancellation-policy" },
    { label: "Campable: guest FAQs", url: "https://campable.com/faq-guest" },
    { label: "Campable: sitemap", url: "https://campable.com/sitemap.xml" },
    { label: "Hipcamp: camping in New Zealand", url: "https://www.hipcamp.com/en-AU/d/new-zealand/camping/all" },
    { label: "Hipcamp help centre: what is the Hipcamp service fee?", url: "https://support.hipcamp.com/hc/en-us/articles/360025121211-What-is-the-Hipcamp-service-fee" },
    { label: "Hipcamp: terms of use", url: "https://www.hipcamp.com/en-US/terms" },
    { label: "Business Wire: Youcamp joins the Hipcamp family", url: "https://www.businesswire.com/news/home/20200827005260/en/Youcamp-Joins-the-Hipcamp-Family-in-First-Move-to-International-Expansion" },
  ],
});
