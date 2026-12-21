import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Camping at and around Gisborne, written on 22 December 2026. Every rule, fee and date is from the
 * pages in `sources`, read that day; distances are OSRM routing on OpenStreetMap data computed that day;
 * temperatures and rainfall are NIWA's 1991 to 2020 normals for Gisborne.
 * docs/growth/seasonal/camping-in-gisborne-facts.md records what each page said and what could not be confirmed.
 */
export const faq = [
  ["Where is the best place to camp in Gisborne?", "For the town, Waikanae Beach TOP 10 on Grey Street, on the beach and a 10-minute walk from the centre. For a cheaper, quieter night, Showgrounds Park Motor Camp at Makaraka or Tatapouri Bay, 14 km up the coast. For a beach on the way up the East Cape, Tolaga Bay or Anaura Bay."],
  ["Can you freedom camp in Gisborne?", "Yes, but only in a certified self-contained vehicle at the council's signed areas, for up to 3 nights, and tents are not allowed. Midway Beach, Kaiti Beach and Bright Street car park are the town ones. Our freedom camping in Gisborne guide has the rules."],
  ["Can you camp in Gisborne with a dog?", "At some camps. Tatapouri Bay calls itself dog friendly and Showgrounds Park welcomes dogs. Tolaga Bay Holiday Park allows them on camping sites with prior approval at $5 a dog a night, and Waikanae Beach TOP 10 takes dogs only by arrangement. Always ask before you book."],
  ["How much does camping in Gisborne cost?", "For two people, about $44 to $76 a night at the holiday parks and motor camps, and $30 at DOC's Anaura Bay campsite. Powered sites at Waikanae Beach, Tolaga Bay and Showgrounds Park are around $60."],
  ["Is there a dump station in Gisborne?", "Yes. The council lists a public dump station at 49 Wainui Road, on the corner of Hirini Street. Waikanae Beach, Showgrounds Park, Tatapouri and Tolaga Bay also have one, and some charge a fee or are for guests only."],
] as const;

export const article = a({
  slug: "camping-in-gisborne",
  publishAt: "2027-01-17",
  title: "Camping in Gisborne 2027: Holiday Parks, Tatapouri, Tolaga Bay and Anaura Bay",
  description: "Where to camp in Gisborne in 2027: Waikanae Beach, the showgrounds, Tatapouri, Tolaga Bay and Anaura Bay, with prices for two from $30, dog rules, dump stations and drive times.",
  category: "Camping guides",
  region: "East Coast",
  places: ["Gisborne", "Waikanae Beach", "Makaraka", "Tatapouri", "Tolaga Bay", "Anaura Bay", "Mōrere"],
  imageAlt: "Wainui Beach near Gisborne from the dunes, with sand and surf curving away to Tuaheni Point under heavy cloud and a surfer walking the shore in the distance",
  related: ["freedom-camping-gisborne", "east-cape-road-trip", "freedom-camping-napier-hastings", "lake-waikaremoana-great-walk-camping-2026-27", "holiday-parks-new-zealand-guide", "dogs-camping-new-zealand", "camping-napier-hawkes-bay"],
  hubs: ["camping/east-coast"],
  intro:
    "Camp at Waikanae Beach TOP 10 if you want to walk into Gisborne, at Showgrounds Park Motor Camp or Tatapouri Bay if you want a cheaper or quieter night, and at Tolaga Bay or Anaura Bay if you are heading up the East Cape. For two people the holiday parks and motor camps cost roughly $44 to $76 a night, and DOC's Anaura Bay campsite is $30. Each camp is listed below with its price, dog rule and drive time, along with what the council allows for self-contained vehicles and tents.",
  sections: [
    s("Which Gisborne camp to choose", [
      "Choose by what you want next to you. Waikanae Beach is for the town and the beach together, the showgrounds for the lowest price near the city, Tatapouri Bay for a beachfront site and a surf break, and Tolaga Bay and Anaura Bay for the road north.",
      "Prices are for two adults on a powered site unless the table says otherwise, as each park showed them on 22 December 2026 for a night in the summer holidays. Peak rates, minimum stays and card fees can change what you pay, so confirm with the park. Drive times are by car from central Gisborne, from OSRM routing on OpenStreetMap data computed that day, rounded. Allow longer in a campervan.",
    ], ["Waikanae Beach: in town, beachfront", "Showgrounds: cheapest near the city", "Tolaga and Anaura Bay: on the road north"], {
      caption: "Camps at and near Gisborne, from each camp's own page, read on 22 December 2026. Prices are for two adults, and drive times are from central Gisborne.",
      head: ["Camp", "Two adults a night", "Drive from the centre", "Dogs"],
      rows: [
        ["Waikanae Beach TOP 10, Grey Street", "Powered $62, beach view $76", "About 2.5 km, 4 min", "By arrangement"],
        ["Showgrounds Park Motor Camp, Makaraka", "Powered $60, unpowered $50", "About 5 km, 8 min", "Welcome, not in cabins"],
        ["Tatapouri Bay, Whangara Road", "Powered $52, unpowered $47.50", "About 14 km, 17 min", "Dog friendly"],
        ["Tolaga Bay Holiday Park, Wharf Road", "Powered $60, unpowered from $50", "About 55 km, 55 min", "Approval, $5 a dog a night"],
        ["Anaura Bay Motor Camp", "Powered $50 to $54, unpowered $44 to $50", "About 75 km, 1 h 20", "Ask the camp"],
        ["Anaura Bay DOC campsite", "$30 ($15 an adult)", "About 75 km, 1 h 20", "On a lead"],
      ],
    }),
    s("In town: Waikanae Beach and the showgrounds", [
      "Waikanae Beach TOP 10 Holiday Park at 280 Grey Street is the one to book if you want to leave the campervan parked. It sits on the beachfront, with the centre a 10-minute walk away, and has powered sites, motels, units and cabins, a communal kitchen, a playground, laundry and a dump station. Check-in is from 2 pm and check-out is 10 am. A powered site was quoted at $62 for two, and a beach view site at $76 for a night in February.",
      "Book early for the holidays. On 22 December 2026 its powered sites showed no availability from 27 December to 1 January, and a minimum stay applied from 2 to 9 January. Dogs are only taken by prior arrangement, so ring before you book.",
      "Showgrounds Park Motor Camp at 20 Main Road, Makaraka, is the cheaper town option, about 5 km and 8 minutes from the centre next to the golf course. It charges per adult, so two people pay $60 for a powered site or $50 for an unpowered one from 1 November to 31 March, and a shower costs a $1 coin. Dogs are welcome on the grounds but not in the cabins, and there is a dump station that non-campers can use for a small charge. The office opens 8.30 am to 3 pm on weekdays, so ring if you will arrive later.",
    ], ["Waikanae: 280 Grey Street, 2 pm check-in", "Showgrounds: $60 powered for two", "Ring about dogs at Waikanae"]),
    s("Tatapouri Bay, 14 km up the coast", [
      "Tatapouri Bay, at 516 Whangara Road, is the camp to pick for a beachfront night close to the city. Its booking page showed a powered site at $52 and an unpowered site at $47.50 for two, with a 10% discount for booking on its own website and a 2.9% card fee. Both sites take up to six people.",
      "It calls itself a dog friendly campground, with dogs on a lead and off the beds, but dogs are not allowed in the beachfront accommodation. Arrivals start at 3 pm there, and you need to be gone by 10 am. The dump station is for guests staying in its accommodation only, so a camper in a van should use another one. Peak and holiday minimum stays can apply, and it was sold out on 29 and 30 December.",
    ], ["$52 powered, $47.50 unpowered", "Dogs on a lead", "Its dump station is for accommodation guests"]),
    s("Tolaga Bay and Anaura Bay", [
      "Tolaga Bay Holiday Park at 167 Wharf Road is the first real stop on State Highway 35, about 55 km and an hour from Gisborne. A powered site was $60 for two and an unpowered one from $50, with a 2% card surcharge. Dogs are allowed on camping sites with prior approval at $5 a dog a night. Check-in is 2 pm to 7 pm, or to 8 pm over Christmas and summer, and the park says minimum stays vary around public holidays and peak periods. The wharf nearby is the long one, but only the first part is open to the public, so follow the signs on the day.",
      "Anaura Bay is 24 km further, about 75 km and 1 h 20 from Gisborne. Anaura Bay Motor Camp reopened for the season on 15 December 2026, and it shuts again after summer, as it did on 8 February last season. It has 69 unpowered and 30 powered sites, 18 of them on the beachfront. Rates are per adult, $22 to $25 unpowered and $25 to $27 powered, so $44 to $54 for two. Children are $13 to $17, there is a camp shop, a communal kitchen, Wi-Fi and kayak hire, and you pay on arrival. Check-in is after 1 pm and check-out is strictly 10 am.",
      "Next door, DOC's Anaura Bay campsite has 81 non-powered sites at $15 an adult, and bookings are required. DOC says water is limited, so bring your own, and there are no toilets, so campers need a chemical toilet. Fires are not allowed. It is open from Labour Weekend to 7 April, takes campervans, cars and caravans, and allows dogs on a lead. Our DOC campsites guide explains how its booking system works.",
    ], ["Tolaga Bay: 55 km, $5 a dog", "Anaura Bay camp: $44 to $54 for two", "DOC Anaura Bay: book, bring a toilet"]),
    s("Freedom camping and summer tent camping", [
      "The council allows freedom camping only at signed areas, and only in a vehicle certified self-contained, with a green warrant displayed. The town areas are the Midway Beach surf club car park, Kaiti Beach and Bright Street car park, parked inside the painted blue lines. Makorori car park and Motu rest area are the others near the coast. The limit is 3 nights, and you can stay no more than 3 nights within 1 km of an area you freedom camped in during the last 4 weeks. The Gisborne urban area, Wainui and Okitu, Makorori Beach and Tolaga Bay are prohibited. Our freedom camping in Gisborne guide has the full list and the fines.",
      "Tents cannot use those areas. The council runs seasonal camping areas with a permit from Labour Weekend to 30 April, at Turihaua, Pouawa, Waihau, Tolaga Bay, Kaiaua and Tokomaru Bay. Overnight camping at Doneraille Park is closed for the 2026/27 summer while its grass recovers, though the reserve is open for day visits. Read the council's summer camping page for the permit before you drive out.",
    ], ["Self-contained only, 3 nights", "Tents need a seasonal permit", "Doneraille Park closed this summer"]),
    s("Dump stations and supplies", [
      "The council's public dump station is at 49 Wainui Road, on the corner of Hirini Street, and its page gives no fee. Campgrounds it lists as having a dump station, where fees may apply, are Waikanae Beach, Showgrounds Park, Tatapouri, Tolaga Bay and the Mayfair Store and Cabins at Tokomaru Bay. The council has said a new dump station is a matter for its next Long Term Plan, so plan on the ones above.",
      "Fill the tank and stock up in Gisborne before heading north, because supplies thin out on State Highway 35. Our East Cape road trip guide covers the route past Anaura Bay.",
    ], ["Wainui Road: public dump station", "Others may charge", "Stock up before State Highway 35"]),
    s("When to camp and what to do nearby", [
      "Gisborne is warmest from December to March and its coldest nights are from June to August. NIWA's averages for Gisborne are a daily high of 25.8 degrees in January and 25.7 in February, with lows of about 14, against highs of about 15 and lows of about 5.5 to 6 in June to August. Rain falls through the year, with about 1,000 mm in all, and June and July the wettest months.",
      "Rere Rockslide, 47 km and an hour from the centre, is free and open all year according to the regional tourism site, with free parking. Mōrere Hot Springs is about 58 km and 46 minutes down State Highway 2 towards Wairoa. DOC lists it open Thursday to Monday, 10 am to 5 pm, closed Tuesday and Wednesday, with adults at $20 and children (5 to 18) at $12. From Gisborne, Napier is about 217 km and 2 h 55 by car, and our Napier guide covers where to stay there.",
    ], ["Warmest December to March", "Rere Rockslide is free", "Mōrere closed Tuesday and Wednesday"], {
      caption: "NIWA climate normals for Gisborne, 1991 to 2020, rounded.",
      head: ["Month", "Average high", "Average low", "Rain"],
      rows: [
        ["January", "25.8 °C", "14.3 °C", "71 mm"],
        ["February", "25.7 °C", "14.7 °C", "66 mm"],
        ["March", "23.8 °C", "12.8 °C", "94 mm"],
        ["June", "15.7 °C", "5.9 °C", "107 mm"],
        ["July", "14.7 °C", "5.5 °C", "119 mm"],
        ["December", "23.8 °C", "13.1 °C", "60 mm"],
      ],
    }),
    s("Planning Gisborne camping in KiwiCamping", [
      "KiwiCamping maps the holiday parks, DOC campsites and dump stations along the East Coast. Add Gisborne, Tolaga Bay and Anaura Bay to a trip in order and it shows the distance between each pair and a forecast for each stop.",
      "The app does not take bookings or know about the council's seasonal closures, so book with the park or DOC and read the council's page before you park. It is an iPhone app.",
    ], ["Stops in driving order", "Forecast at each stop", "Book with the park or DOC"], undefined, true),
  ],
  faq,
  sources: [
    { label: "OSRM routing on OpenStreetMap data (computed 22 December 2026)", url: "https://project-osrm.org/" },
    { label: "Gisborne District Council: freedom camping", url: "https://gdc.govt.nz/recreation/freedom-camping" },
    { label: "Waikanae Beach TOP 10 Holiday Park", url: "https://top10.co.nz/park/central-north-island/waikanae-beach-top-10-holiday-park/" },
    { label: "Showgrounds Park Motor Camp", url: "https://gisborneshow.co.nz/motor-camp" },
    { label: "Tatapouri Bay", url: "https://tatapouri.co.nz/faq/" },
    { label: "Tolaga Bay Holiday Park", url: "https://tolagabayholidaypark.co.nz/about/" },
    { label: "Anaura Bay Motor Camp", url: "https://anaurabaymotorcamp.com/powered-non-powered-sites" },
    { label: "DOC: Anaura Bay Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/east-coast/places/anaura-bay-area/things-to-do/anaura-bay-campsite/" },
    { label: "DOC: Ngā Hua o Mōrere", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/east-coast/places/morere-springs-area/nga-hua-o-morere/" },
    { label: "Tairāwhiti Gisborne: Rere Rockslide", url: "https://tairawhitigisborne.co.nz/listings/operator/1387/rere-rockslide" },
    { label: "NIWA: climate data, Gisborne normals 1991 to 2020", url: "https://niwa.co.nz/climate-and-weather/climate-data-and-activities" },
  ],
});

export default article;
