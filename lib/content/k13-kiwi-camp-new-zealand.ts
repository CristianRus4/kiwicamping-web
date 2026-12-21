import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * KiwiCamp, the network of low-cost camps run on the Penny key system. Locations, facilities, prices
 * per activation and site rules read on kiwicamp.nz and go-penny.com on 21 December 2026 in the
 * built-in browser; nightly prices are the booking page's quote for the night of 21 December 2026.
 * The Go Penny app's rating is from the New Zealand App Store on the same day.
 */
export const faq = [
  ["What is Kiwi Camp in New Zealand?", "KiwiCamp is a small network of low-cost camps and service hubs for campervans, cars and some tents, run on the Penny key system. You book a site through Penny, then swipe a Penny key to open the gate and pay for showers, power, laundry and cooking as you use them."],
  ["Where are the KiwiCamp locations?", "On 21 December 2026 its site listed seven: Waimarino Park and Ride at National Park village, Hokitika, Blenheim (Riverlands Roadhouse), Waihi Beach Bowentown, TECT Park between Tauranga and Rotorua, Kimihia Lake near Huntly, and Marokopa Holiday Park west of Waitomo."],
  ["How much does Kiwi Camp cost per night?", "The booking page quoted NZ$0 at TECT Park and Waihi Beach Bowentown (no booking needed), NZ$10 for overnight parking at Waimarino (NZ$15 in the gated area), NZ$15 at Blenheim, NZ$20 at Hokitika, NZ$25 at Kimihia Lake and NZ$35 to NZ$45 for a site at Marokopa Holiday Park. Showers, power and laundry are paid on top."],
  ["Is there a Kiwi Camp app?", "Not under the KiwiCamp name. Bookings, keys and top-ups run through Penny, whose Go Penny app is on the App Store. KiwiCamping is a different company: it is our camping map app for New Zealand."],
  ["Do you need a self-contained vehicle at KiwiCamp?", "Only at some sites. Waihi Beach Bowentown takes self-contained vehicles only overnight. The serviced camps with toilets and showers, such as Hokitika, Blenheim and Waimarino, do not ask for it on their pages, but check the site page before you go."],
] as const;

export default a({
  slug: "kiwi-camp-new-zealand",
  publishAt: "2027-01-01",
  title: "Kiwi Camp NZ 2027: Locations, Prices and How the Penny Key Works",
  description: "KiwiCamp in New Zealand: all seven locations from Tongariro to Hokitika, nightly prices from NZ$0 to NZ$45, shower and power prices, the Penny key and app, and the site rules. Checked 21 December 2026.",
  category: "Camping guides",
  region: "New Zealand",
  places: ["Waimarino Park and Ride", "Hokitika", "Blenheim", "Waihi Beach", "TECT Park", "Kimihia Lake", "Marokopa"],
  imageAlt: "Caravans parked on grass beside a gravel road at the Lake Clearwater campsite in New Zealand, with snow-capped mountains and a lake behind",
  related: ["freedom-camping-rules-new-zealand", "self-contained-campervan-green-warrant", "holiday-parks-new-zealand-guide", "doc-campsites-new-zealand-guide", "best-dump-station-apps-new-zealand", "free-camping-apps-new-zealand", "camping-app-prices-new-zealand-2027"],
  hubs: ["camping"],
  intro:
    "KiwiCamp is a small chain of low-cost camps for campervans and cars in New Zealand, with seven locations listed on 21 December 2026 and nightly prices from free to NZ$45. You book through Penny, the key system behind it, then swipe a Penny key to open the gate and pay for each shower, load of washing or hour of power. This guide lists every site with its price and facilities, explains the key, and shows how KiwiCamp compares with DOC campsites, holiday parks and freedom camping. One thing to clear up first: KiwiCamp is not our KiwiCamping app, which is a map of campsites made by a different company.",
  sections: [
    s("What KiwiCamp is", [
      "KiwiCamp describes itself as a network of affordable, eco-friendly campgrounds with modern facilities, aimed at self-contained vehicles, campers and domestic travellers. In practice most sites are a gated gravel or asphalt park next to an ablution block, often on council land, with showers, toilets, laundry, cooktops and caravan power that you pay for by the minute or by the use.",
      "Several sites are run with local councils or trusts: Waimarino lists Ruapehu District Council as its contact, TECT Park and Waihi Beach list Western Bay of Plenty District Council, and Kimihia Lake was created with two local trusts. Marokopa is a small holiday park with cabins and is run by its own managers on the same booking system.",
    ], ["Low-cost camps, not holiday parks", "Pay per service with a key", "Several run with councils"]),
    s("All KiwiCamp locations and prices", [
      "The table shows the seven sites on kiwicamp.nz with the nightly price its booking page quoted for the night of 21 December 2026. Prices can change by date and are for the site, with up to six people on most.",
      "Two sites, TECT Park and Waihi Beach Bowentown, cost nothing and need no booking: you may register a stay, but it does not hold a space.",
    ], ["Free at TECT Park and Waihi Beach", "Most sites NZ$10 to NZ$25", "Prices quoted 21 December 2026"], {
      caption: "KiwiCamp locations, read on kiwicamp.nz on 21 December 2026. Nightly price is the booking page's quote for one night from 21 December 2026.",
      head: ["Location", "Where", "Night", "Good to know"],
      rows: [
        ["Waimarino Park and Ride", "Findlay Street, National Park village, Ruapehu", "NZ$10; NZ$15 gated secure parking", "197 bookable spaces, booking essential, no tents"],
        ["Hokitika", "48 Fitzherbert Street, Hokitika", "NZ$20", "27 sites, 12 powered outlets, gravel, no tents"],
        ["Blenheim", "Riverlands Roadhouse, 3535 State Highway 1", "NZ$15", "20 sites, 4 powered, 10-night maximum"],
        ["Waihi Beach Bowentown", "Seaforth Road car park, near Katikati", "Free, no booking", "Self-contained vehicles only, 100 spaces"],
        ["TECT Park", "18 Whataroa Road, between Tauranga and Rotorua", "Free, no booking", "50 spaces, grass and hard surface"],
        ["Kimihia Lake", "East Mine Road, Huntly", "NZ$25", "Powered and unpowered sites, dogs on a leash"],
        ["Marokopa Holiday Park", "Marokopa, west of Waitomo", "NZ$35 unpowered, NZ$45 powered", "Tents allowed, cabins NZ$50 and pods NZ$60"],
      ],
    }),
    s("How the Penny key works", [
      "Penny is the system that runs the gates and machines. A Penny key is a card or key tag with a chip; you register it to a Penny account, top it up, and hold it to a reader to raise the boom gate, start a shower, switch on power or run a washing machine. Penny says its recommended retail price for a key is NZ$5.",
      "Keys are sold at retailers near the sites, from i-SITE visitor centres and petrol stations to JUCY's rental depots in Auckland and Christchurch, and can be mail ordered from the Penny dashboard. Buy one before you arrive: at gated sites a current booking is what opens the gate, and the vending machine at Riverlands was listed as out of action on 21 December 2026.",
    ], ["Key tag about NZ$5", "Top up, then swipe", "Buy the key before you arrive"]),
    s("What the services cost", [
      "Services are priced per activation and differ by site. A five-minute shower costs NZ$2 at TECT Park, NZ$3 at Hokitika, Blenheim and Waimarino, and NZ$4 at Kimihia Lake, while Marokopa charges NZ$4 for four minutes. Caravan power for 24 hours is NZ$7.50 at Hokitika, NZ$10 at Blenheim and Kimihia Lake, and NZ$12 in the gated area at Waimarino.",
      "Laundry runs NZ$4 to NZ$8 a wash and NZ$4 to NZ$8 a dry. Hot water at the sink and potable water filling are free at some sites and cost from 20 cents to NZ$2 at others, while the water tap at Marokopa is NZ$5 for five minutes, and the dump stations at Blenheim and Waimarino are listed with them. Toilets are free, and wifi is free but limited where offered.",
    ], ["Showers NZ$2 to NZ$4", "Caravan power NZ$7.50 to NZ$12 a day", "Toilets and wifi free"]),
    s("Site rules to know before you go", [
      "Read each site's page, because the rules differ. Waihi Beach Bowentown allows only self-contained vehicles overnight, Blenheim has a 10-night maximum stay, and Hokitika, Blenheim and Waimarino are gravel or asphalt with no space for tent pegs, while Marokopa takes tents on grass. TECT Park closes when a red or orange weather warning is in place.",
      "Most sites allow pets kept under control, and Kimihia Lake asks for dogs on a leash. At Hokitika, caravans are asked to unhitch and park the tow vehicle at the front so one party uses one site. The Marokopa pods do not take children.",
    ], ["Self-contained only at Waihi Beach", "Tents only where there is grass", "TECT closes in red or orange warnings"]),
    s("KiwiCamp compared with DOC campsites and holiday parks", [
      "A KiwiCamp sits between freedom camping and a holiday park. It costs more than a free spot but gives you showers, laundry and power on demand, and it costs less than a powered holiday park site because you pay only for what you switch on. What it lacks is the setting: most sites are car parks beside a building, not the lakes and beaches of DOC campsites.",
      "For a cheap night with a hot shower on a long drive, such as before the Tongariro Alpine Crossing or on the way to Auckland Airport, a KiwiCamp is hard to beat. For a scenic night choose a DOC campsite, and for a family stay with a kitchen and playground choose a holiday park.",
    ], ["Cheaper than a holiday park", "Facilities a free spot lacks", "Choose DOC for scenery"], {
      caption: "KiwiCamp against other places to stay, in general terms. DOC fees are set by campsite category; check each campsite.",
      head: ["", "KiwiCamp", "DOC campsite", "Holiday park", "Freedom camping"],
      rows: [
        ["Typical night", "Free to NZ$45", "Free at basic sites, priced per adult at the rest", "Powered site, usually more", "Free"],
        ["Showers", "Yes, pay per use", "Some", "Yes", "No"],
        ["Booking", "Penny, some sites free", "Some sites", "Yes", "No"],
        ["Vehicle", "Varies by site", "Any", "Any", "Green warrant on most council land"],
      ],
    }),
    s("Is there a Kiwi Camp app?", [
      "There is no app called KiwiCamp. The bookings, keys and top-ups live in Penny, and its Go Penny app was rated 3.3 from 4 New Zealand ratings on 21 December 2026, with the same bookings also open on the Penny website. The Penny system also runs other sites outside KiwiCamp, such as showers in Te Anau and campgrounds in Piopio and Waimate.",
      "People searching for the Kiwi Camp app sometimes land on KiwiCamping instead. That is our app, and it is not connected to KiwiCamp or Penny: it does not sell KiwiCamp nights or keys.",
    ], ["Bookings run through Go Penny", "Penny also runs non-KiwiCamp sites", "KiwiCamping is a different company"]),
    s("Planning the nights around a KiwiCamp", [
      "We make KiwiCamping, a New Zealand camping map built on DOC's records: 287 DOC campsites, 927 huts and 1,453 tracks in its August 2026 data, with holiday parks, dump stations and freedom camping notices beside them. You can save a KiwiCamp night as a stop next to a DOC campsite for the following night and see the drive between them.",
      "It is free to download with in-app purchases, shows no ads and needs no account. It runs on iPhone only, has no traveller reviews, and its map needs a signal, though saved place details stay readable offline.",
    ], ["DOC campsites and huts on one map", "Save stops into a dated trip", "iPhone only; map needs signal"], undefined, true),
    s("How we checked this", [
      "We read every location page, the booking page and the services on kiwicamp.nz, and the key and retailer pages on go-penny.com, on 21 December 2026. The nightly prices are the booking page's quote for that night, and service prices are as each site page listed them. Other directories still list older KiwiCamp sites in Kaikoura and Te Kuiti; they were not on KiwiCamp's own list that day, so we left them out.",
      "KiwiCamp did not pay to be covered, and we are not connected to it. If a price or site has changed, tell us on the support page.",
    ], ["Checked on kiwicamp.nz", "Seven sites listed that day", "Not affiliated"]),
  ],
  sources: [
    { label: "KiwiCamp: locations", url: "https://kiwicamp.nz/explore" },
    { label: "KiwiCamp: about our KiwiCamps", url: "https://kiwicamp.nz/about-our-kiwicamps" },
    { label: "KiwiCamp: Waimarino Park and Ride", url: "https://kiwicamp.nz/explore/waimarino-park-ride-kiwicamp" },
    { label: "KiwiCamp: Blenheim", url: "https://kiwicamp.nz/explore/blenheim-kiwicamp" },
    { label: "KiwiCamp: Hokitika", url: "https://kiwicamp.nz/explore/hokitika-kiwicamp" },
    { label: "KiwiCamp: Waihi Beach Bowentown", url: "https://kiwicamp.nz/explore/waihi-beach-bowentown-kiwicamp" },
    { label: "KiwiCamp: TECT Park", url: "https://kiwicamp.nz/explore/tect-park-kiwicamp" },
    { label: "KiwiCamp: Kimihia Lake", url: "https://kiwicamp.nz/explore/kimihia-lake-kiwicamp" },
    { label: "KiwiCamp: Marokopa Holiday Park", url: "https://kiwicamp.nz/explore/marokopa-holiday-park" },
    { label: "Penny: get a key", url: "https://go-penny.com/keys" },
    { label: "Penny: about", url: "https://go-penny.com/about" },
    { label: "DOC: campsite categories, facilities and fees", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-stay/stay-at-a-campsite/facilities-and-fees/" },
    { label: "KiwiCamp: book a stay", url: "https://kiwicamp.nz/book" },
  ],
});
