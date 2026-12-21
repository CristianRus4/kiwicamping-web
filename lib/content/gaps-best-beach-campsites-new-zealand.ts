import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Beach campsites guide, written on 22 December 2026. Every fee, rule, site count and date is from the
 * official page named in `sources`, read that day; holiday park prices are for two adults on 3 March 2027.
 * docs/growth/seasonal/best-beach-campsites-new-zealand-facts.md records what each page said.
 */
export const faq = [
  ["Can you camp on the beach in New Zealand?", "Almost never on the sand itself. The beach campsites here are on grass or bush behind the beach, and a council or DOC sign settles any other spot. Our guide to parking overnight at a beach explains the rules."],
  ["What is the best beach camping in New Zealand?", "For a quiet beach, book Rarawa in the Far North. For a big family beach camp, book Waikawau Bay on the Coromandel. For a pool and safe swimming with children, take Ōhope Beach TOP 10. In a campervan, choose a holiday park, not a DOC site at the end of a gravel road."],
  ["How much does beach camping cost in New Zealand?", "For two adults on one night in early March 2027, DOC beach camps cost $30 to $40 and holiday park tent sites run from $44 at Matauri Bay to $74 at Tāhuna Beach. Powered sites run from $55 at Ōhope to $119 at Papamoa. Summer holiday dates cost more."],
  ["Can you take a dog to a beach campsite in New Zealand?", "Not to most DOC ones. Anaura Bay and Purakaunui Bay take dogs on a leash, but the other DOC beach camps here do not. Several holiday parks allow dogs outside the summer weeks, often only if you ask first."],
  ["Is Mount Maunganui Beachside Holiday Park open?", "No. It has been closed since the Mauao landslide of 22 January 2026, with no reopening date and no forward bookings. Camp at Papamoa Beach instead, and check the park's own page before you plan around it."],
] as const;

const article = a({
  slug: "best-beach-campsites-new-zealand",
  publishAt: "2027-01-15",
  title: "Best Beach Campsites in New Zealand 2027: Where to Book and What It Costs",
  description: "The beach campsites worth booking in New Zealand, from Tapotupotu and Maitai Bay to Waikawau Bay, Kaiteriteri and Punakaiki, with prices for two adults. DOC beach camps cost $30 to $40 a night.",
  category: "Camping guides",
  region: "New Zealand",
  places: ["Tapotupotu", "Rarawa Beach", "Maitai Bay", "Matauri Bay", "Uretiti", "Waikawau Bay", "Ōhope", "Anaura Bay", "Kaiteriteri", "Tōtaranui", "Punakaiki", "Purakaunui Bay"],
  imageAlt: "Waves washing over a rocky shore at Kaiteriteri in Tasman, with a bush-covered headland, a curve of beach and hazy hills under a cloudy sky",
  related: ["can-i-park-overnight-at-a-beach-in-new-zealand", "can-i-drive-on-the-beach-in-new-zealand", "scenic-campsites-new-zealand", "doc-campsites-sell-out-summer-new-zealand", "camping-in-coromandel", "hahei-hot-water-beach-camping", "nelson-abel-tasman-golden-bay", "punakaiki-oparara-basin-camping"],
  hubs: ["camping"],
  intro:
    "The best beach campsites in New Zealand are the DOC ones with a beach at the end of the grass, such as Rarawa and Maitai Bay in the Far North, Waikawau Bay on the Coromandel and Tōtaranui in Abel Tasman, where two adults pay about $36 a night. Holiday parks such as Ōhope Beach TOP 10, Kaiteriteri and Punakaiki Beach Camp cost more and give you showers and power. Below are the beach camps worth booking, what two adults pay at each, and which ones to leave out if you drive a campervan.",
  sections: [
    s("Can you camp on the beach in New Zealand?", [
      "You camp behind the beach, not on it. The campsites here are on grass or bush behind the sand, and at Tōtaranui DOC keeps the beach side of the camp road for Abel Tasman Coast Track walkers only.",
      "A car park by the sea is a different question. Councils decide it, and our guide to parking overnight at a beach sets out who rules where. Hahei and Hot Water Beach, for example, prohibit freedom camping in both settlements, so there you need a holiday park.",
    ], ["Camp behind the beach, not on it", "Tōtaranui beach side is for walkers", "Hahei and Hot Water Beach prohibit freedom camping"]),
    s("North Island beach camps and what they cost", [
      "For the lowest price take a DOC or council camp, and for showers, power or a pool take a holiday park. If you have a hired campervan, pick a holiday park on a sealed road.",
      "Tent means an unpowered site. Holiday park prices are higher in the summer holidays and some parks set minimum stays then, so treat the table as a guide to the autumn price.",
    ], ["DOC camps: $30 to $40 for two", "Holiday parks: showers and power", "Summer holidays cost more"], {
      caption: "Two adults for one night on Wednesday 3 March 2027, from each operator's rates or booking page, checked in December 2026.",
      head: ["Campsite", "Area", "Two adults a night", "Dogs"],
      rows: [
        ["Tapotupotu and Spirits Bay (DOC)", "Far North", "$36 tent", "No"],
        ["Rarawa Beach (DOC)", "Far North", "$36 tent", "No"],
        ["Maitai Bay (DOC)", "Karikari Peninsula", "$36 tent", "No"],
        ["Matauri Bay Holiday Park", "Northland", "From $44 tent, $58 powered", "Not in peak season"],
        ["Puriri Bay (DOC)", "Whangaruru", "$40 tent", "No"],
        ["Uretiti Beach (DOC)", "Waipū", "$36 tent", "No"],
        ["Tāwharanui Regional Park", "Auckland", "$37 tent", "No"],
        ["Waikawau Bay (DOC)", "Coromandel", "$36 tent, $42 powered", "No"],
        ["Hot Water Beach TOP 10", "Coromandel", "$67 tent, $72 powered", "Not in peak weeks"],
        ["Waihi Beach (Tasman)", "Bay of Plenty", "From $70 powered", "1 Mar to 30 Nov, call first"],
        ["Papamoa Beach (Tasman)", "Bay of Plenty", "$49 tent, $119 powered", "Not 19 Dec to 9 Feb"],
        ["Ōhope Beach TOP 10", "Bay of Plenty", "$50 tent, $55 powered", "Approved sites"],
        ["Anaura Bay (DOC)", "Gisborne", "$30 tent", "On a leash"],
      ],
    }),
    s("The Far North: Tapotupotu to Matauri Bay", [
      "Take Rarawa for white sand and few people, Maitai Bay for a sheltered bay, and Tapotupotu if you want to sleep five minutes from Cape Reinga. These DOC camps cost $18 an adult, and none allows dogs or open fires.",
      "Tapotupotu and Spirits Bay (Kapowairua) each have 45 tent sites, are booked through Ngāti Kuri and do not take the DOC Campsite Pass. Swim in the Tapotupotu lagoon, not the surf: DOC warns of rough seas and strong currents at both beaches, with lifeguards over an hour away. Spirits Bay is 16 km of gravel from Waitiki Landing.",
      "Rarawa has 45 sites by a river, 54 km north of Kaitaia and then 4 km of gravel, and is also booked through Ngāti Kuri. Maitai Bay has 100 sites among pōhutukawa, 44 km north-east of Kaitaia. Top Camp is booked, and Bottom Camp is first come, first served, but the whole campsite is usually full from Christmas through January, so book ahead rather than hope for a space.",
      "Matauri Bay Holiday Park is the choice here if you want power: beachfront sites cost $10 more, dogs are not allowed in peak season, and from 19 December to 8 February the minimum is $70 a site.",
    ], ["Tapotupotu: beside Cape Reinga", "Maitai Bay: book Top Camp", "No dogs or fires at the DOC camps"]),
    s("Whangaruru to Tāwharanui", [
      "Take Puriri Bay for sheltered swimming, Uretiti for a long surf beach, and Tāwharanui for a camp within reach of Auckland. All three are tent or self-reliant camping, without powered sites at the beach.",
      "Puriri Bay has 90 sites overlooking Whangaruru Harbour, with sheltered water for swimming and boating, at $20 an adult and no dogs. Uretiti has 300 sites, 5 km north of Waipū, with coin hot showers and a 3 night minimum from 28 December to 1 January. Bream Bay has rips, so swim at the patrolled section beside Ruakākā.",
      "Tāwharanui Regional Park is run by Auckland Council. The campground is for tents only, has no power, costs $18.50 an adult, allows 7 nights at most and takes no dogs at any time.",
    ], ["Puriri Bay: sheltered water", "Uretiti: swim at Ruakākā patrol", "Tāwharanui: tents only"]),
    s("The Coromandel: Waikawau Bay, Hahei and Hot Water Beach", [
      "Choose Waikawau Bay for the biggest beach camp on the peninsula, and a holiday park at Hahei or Hot Water Beach for the famous sand. Our guide to camping in the Coromandel covers the rest of the peninsula.",
      "Waikawau Bay is DOC's largest campsite, with 120 unpowered and 12 powered sites, at $18 an adult and $21 powered, or $20 and $23 from 26 December to 8 February. Powered sites need a current Electrical Warrant of Fitness, and the road in is unsealed, narrow and winding in places.",
      "Tasman Holiday Parks Hahei Beach starts at $59 for two on an unpowered site and $79 powered in early March. Hot Water Beach TOP 10 is 700 m from the beach, where you dig your pool in the two hours either side of low tide. Cooks Beach Resort charges $66 for a powered site for two and asks for 6 nights from 24 December to early January. Our guide to camping at Hahei and Hot Water Beach has the detail.",
    ], ["Waikawau: gravel road", "Dig two hours either side of low tide", "Cooks Beach: 6 nights at peak"]),
    s("Bay of Plenty and the East Coast", [
      "For swimming with children, take Ōhope. Ōhope Beach TOP 10 is on the beachfront at Port Ōhope, with 11 km of sand on one side and Ōhiwa Harbour on the other, two hydroslides and a pool.",
      "Waihi Beach and Papamoa Beach both have Tasman Holiday Parks. Waihi has no unpowered site in early March, so tents take a powered one. Papamoa has a cheap off-grid tent site at $49 and powered sites from $119. Mount Maunganui's council-run Beachside Holiday Park is closed: it has been closed since the Mauao landslide of 22 January 2026, with no reopening date, so choose Papamoa.",
      "Further round, DOC's Anaura Bay campsite, about 67 km north of Gisborne and then 8.7 km down Anaura Road, is beside the beach at $15 an adult. It has no toilets, so you must bring a chemical toilet, and it closes from the end of Easter until Labour Weekend. The bay can have strong rips.",
    ], ["Ōhope: pool and slides", "Mount Maunganui park is closed", "Anaura Bay: bring a toilet"]),
    s("The South Island: Abel Tasman, Golden Bay, the West Coast and the Catlins", [
      "Take Kaiteriteri for a big camp on a swimming beach, Tōtaranui to wake up in the national park, and Punakaiki for the West Coast. Our Abel Tasman guide covers the park itself.",
      "Kaiteriteri Recreation Reserve camp is right on the beach, and no pets are allowed anywhere in the reserve. Marahau Beach Camp is next to the water taxis and kayak trips. Pōhara Beach TOP 10 opens onto the sand in Golden Bay, and Tāhuna Beach is 4.5 km from Nelson beside Tāhunanui Beach.",
      "Tōtaranui has 269 DOC sites across the camp road from the beach, with a $40 minimum a night from 26 December to 8 February. The last 12 km in is narrow, winding and unsealed. Punakaiki Beach Camp has 30 powered sites and a dump station, a minute's walk from the sea and close to the Pancake Rocks. Skip Purakaunui Bay in a campervan: DOC calls it unsuitable for campervans and heavy vehicles, and there is no mobile coverage.",
    ], ["Kaiteriteri: no pets", "Tōtaranui: unsealed last 12 km", "Purakaunui: tent or car only"], {
      caption: "Two adults for one night on Wednesday 3 March 2027, from each operator's rates or booking page, checked in December 2026.",
      head: ["Campsite", "Area", "Two adults a night", "Dogs"],
      rows: [
        ["Tāhuna Beach Holiday Park", "Nelson", "$74 tent, $80 powered", "Not 20 Dec to 31 Jan"],
        ["Kaiteriteri Recreation Reserve", "Abel Tasman", "From $79 powered", "No"],
        ["Marahau Beach Camp", "Abel Tasman", "$53 tent, $58 powered", "8 Feb to 1 Dec"],
        ["Tōtaranui (DOC)", "Abel Tasman", "$36 tent", "No"],
        ["Pōhara Beach TOP 10", "Golden Bay", "From $70 tent or powered", "1 Mar to 30 Nov"],
        ["Punakaiki Beach Camp", "West Coast", "$52 tent, $64 powered", "Not 20 Dec to 20 Jan"],
        ["Purakaunui Bay (DOC)", "Catlins", "$30 tent", "On a leash"],
      ],
    }),
    s("Booking, dogs and beach safety", [
      "Book DOC beach sites as early as you can, because DOC keeps no spaces for campers without a booking. It asks you to book well ahead from 1 December to 28 February and for public holiday weekends. Our guide to DOC campsites that sell out in summer shows what to do when your dates are gone.",
      "Swim only where it is safe, and ask the camp host if you are unsure. The coast is also exposed to tsunami, so learn the escape route on the site notice when you arrive. Wasps are high from January to April in Te Paki, and DOC suggests carrying antihistamine.",
    ], ["Book before you go", "Learn the tsunami escape route", "Wasps in the Far North"]),
    s("Planning beach camps in KiwiCamping", [
      "KiwiCamping maps DOC campsites, holiday parks and dump stations around the coast, with each site's facilities and fees. Add the beaches you like to a trip and it shows the distance between them and the weather at each stop, which helps when a gravel road is the way in.",
      "It does not take bookings or know about closures, so book with DOC or the park and check the operator's own page first. It is an iPhone app.",
    ], ["Stops in driving order", "Weather at each beach", "Book with the operator"], undefined, true),
  ],
  faq,
  sources: [
    { label: "DOC: Tapotupotu campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/northland/places/te-paki-recreation-reserve/things-to-do/campsites/tapotupotu-campsite/" },
    { label: "DOC: Kapowairua (Spirits Bay) campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/northland/places/te-paki-recreation-reserve/things-to-do/campsites/kapowairua-spirits-bay-campsite/" },
    { label: "DOC: Puriri Bay campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/northland/places/whangaruru-north-head-scenic-reserve/things-to-do/puriri-bay-whangaruru-north-head-campsite/" },
    { label: "DOC: Uretiti Beach campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/northland/places/waipu-area/things-to-do/uretiti-beach-campsite/" },
    { label: "DOC: Anaura Bay campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/east-coast/places/anaura-bay-area/things-to-do/anaura-bay-campsite/" },
    { label: "Auckland Council: Tāwharanui campground", url: "https://www.aucklandcouncil.govt.nz/en/parks-recreation/stay-at-park/find-accommodation/accommodation-details/79.html" },
    { label: "Matauri Bay Holiday Park: season rates", url: "https://matauribayholidaypark.co.nz/wp-content/uploads/2026/12/MBHP-Season-Rates-2026-2027-v3.pdf" },
    { label: "Tasman Holiday Parks: Waihi Beach", url: "https://tasmanholidayparks.com/north-island/bay-of-plenty/waihi-beach/" },
    { label: "Tasman Holiday Parks: Papamoa Beach", url: "https://tasmanholidayparks.com/north-island/bay-of-plenty/papamoa-beach/" },
    { label: "Experience Kaiteriteri: campground", url: "https://experiencekaiteriteri.co.nz/campground" },
    { label: "Pōhara Beach TOP 10: book online", url: "https://poharabeach.com/book-online/" },
    { label: "DOC: Rarawa Beach campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/northland/places/wharekapu-paxton-point-conservation-area/things-to-do/rarawa-beach-campsite/" },
    { label: "DOC: Maitai Bay campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/northland/places/karikari-peninsula/things-to-do/maitai-bay-campsite/" },
    { label: "DOC: Waikawau Bay campsite", url: "https://www.doc.govt.nz/waikawaucampsite" },
    { label: "DOC: Tōtaranui campground", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/nelson-tasman/places/abel-tasman-national-park/things-to-do/campsites/totaranui-campground/" },
    { label: "DOC: Purakaunui Bay campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/otago/places/catlins-coastal-area/things-to-do/purakaunui-bay-campsite/" },
    { label: "Thames-Coromandel District Council: freedom camping", url: "https://www.tcdc.govt.nz/freedomcamping" },
    { label: "Hampshire Holiday Parks: Hot Water Beach TOP 10", url: "https://hampshireholidayparks.co.nz/hot-water-beach" },
    { label: "Tasman Holiday Parks: Hahei Beach", url: "https://tasmanholidayparks.com/north-island/the-coromandel/hahei-beach/" },
    { label: "Cooks Beach Resort: terms and conditions", url: "https://cooksbeachresort.co.nz/terms-conditions/" },
    { label: "Ōhope Beach TOP 10", url: "https://www.ohopebeach.co.nz" },
    { label: "Mount Maunganui Beachside Holiday Park", url: "https://mountbeachside.co.nz" },
    { label: "Tāhuna Beach Holiday Park", url: "https://tahuna.nz/stay/sites/" },
    { label: "Marahau Beach Camp", url: "https://marahaubeachcamp.co.nz/the-beach-camp/" },
    { label: "Punakaiki Beach Camp: campsites", url: "https://www.punakaikibeachcamp.co.nz/campsites/" },
  ],
});

export { article };
export default article;
