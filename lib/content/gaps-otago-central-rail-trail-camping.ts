import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Camping on the Otago Central Rail Trail. Trail facts from DOC and the Otago Central Rail Trail Trust, prices
 * from each campground's own website or booking page, road distances from OSRM routing, all listed in
 * `sources`. Facts file: docs/growth/seasonal/otago-central-rail-trail-camping-facts.md.
 */
export const faq = [
  ["Can you camp on the Otago Central Rail Trail?", "Yes. DOC lists two basic camping areas with toilets on the trail, one between Daisybank and Tiroiti and one between Waipiata and Kokonga, plus campgrounds in Middlemarch, Ranfurly, Omakau, Alexandra and Clyde. The two trailside areas cannot be reached by vehicle."],
  ["How long is the Otago Central Rail Trail?", "152 km between Clyde and Middlemarch, by the Trail Trust's section distances. Most cyclists take 3 to 5 days, and walkers should allow at least 6."],
  ["Where does the Otago Rail Trail start and finish?", "At Clyde and Middlemarch, and you can ride it in either direction or do one section. The Clyde start is at the corner of Springvale Road and the main highway, and the Middlemarch one is 400 m north of the railway station."],
  ["Are dogs allowed on the Otago Rail Trail?", "Yes, on a lead and under control, because much of the trail crosses farmland. Campgrounds set their own rules: Clyde Holiday Park takes no pets, and Omakau Domain allows leashed dogs on site but not in cabins."],
  ["Is the Otago Rail Trail hard?", "It is an easy ride on compacted gravel with railway gradients, though the distance, sun and wind make some days long. Power-assisted bikes of up to 300 watts are allowed."],
  ["When is the best time to ride it?", "Most people ride between September and May. The trail is open all year, but winters are cold and some businesses along it close for those months."],
] as const;

export default a({
  slug: "otago-central-rail-trail-camping",
  publishAt: "2027-02-04",
  title: "Otago Central Rail Trail Camping 2027: Campgrounds, Prices and a Tent Plan",
  description: "You can camp on the Otago Central Rail Trail: two basic trailside areas and campgrounds in five towns. Tent and cabin prices, distances and a 4 day plan for 152 km.",
  category: "Camping guides",
  region: "Otago",
  places: ["Clyde", "Alexandra", "Omakau", "Ranfurly", "Waipiata", "Middlemarch", "Naseby"],
  imageAlt: "The Poolburn Viaduct on the Otago Central Rail Trail, a long red steel truss on tall stone piers across a rocky gully under a blue sky with white cloud",
  related: ["dunedin-to-queenstown-drive-guide", "holiday-park-cabins-new-zealand", "freedom-camping-queenstown-lakes-2026", "freedom-camping-dunedin-2026", "freedom-camping-tent-new-zealand", "new-zealand-camping-packing-list", "dogs-camping-new-zealand", "great-taste-trail-by-bike"],
  hubs: ["freedom-camping/central-otago"],
  intro:
    "You can camp the whole way along the Otago Central Rail Trail, at campgrounds in Clyde, Alexandra, Omakau, Ranfurly and Middlemarch and at two basic trailside areas near Waipiata and Daisybank. The trail runs 152 km from Clyde to Middlemarch, riding it is free, and most cyclists take 3 to 5 days. The one thing to plan around is the 55 km between Omakau and Ranfurly, where the trail map shows places to stay but no campground.",
  sections: [
    s("Where you can camp on the trail", [
      "Camp in one of the five trail towns if you want a shower and a kitchen, or at one of the two basic areas if you want the trail to yourself at night. DOC describes both basic areas as having toilets: one is between Waipiata and Kokonga, the other between Daisybank and Tiroiti.",
      "Treat the trailside areas as carry-everything camping. The Trail Trust says they are for bikers and walkers and cannot be reached by vehicle, so there is no dropping your gear there by car. Fill your bottles in town, bring your own toilet paper, carry rubbish out and light no open fires.",
    ], ["Towns: showers and kitchens", "Trailside areas: toilets, no vehicle access", "No open fires on the trail"]),
    s("Campgrounds and prices", [
      "Budget about $20 to $45 for a tent site and $55 to $75 for a basic cabin for two where prices are published. Clyde and Middlemarch quote on request.",
      "Bedding is the catch for riders travelling light. Ranfurly's cabins hire bedding and towels for $15 a person a night, Clyde supplies only a bottom sheet and pillow, and Alexandra Tourist Park's standard cabins supply no bedding, towels or cooking gear. Middlemarch says its cabins are fully linened with towels.",
      "In Alexandra, the much larger Alexandra Holiday Park has tent sites, powered sites and cabins too, so ask it for a price if the Tourist Park is full or closed.",
    ], ["Tent for two: about $20 to $45", "Check bedding before you book", "Alexandra Tourist Park shuts in May and June"], {
      caption: "Prices for two unless noted, from each campground's website or booking page, read on 23 December 2026. Ranfurly shows Tuesday 16 March 2027. Confirm before you ride.",
      head: ["Campground", "Tent site", "Cabin", "Know before you go"],
      rows: [
        ["Clyde Holiday Park", "Email for price", "Basic cabins, email for price", "$2 showers, no pets"],
        ["Alexandra Tourist Park", "$44 ($22 an adult)", "Standard cabin $60", "250 m from the trail, closed May and June"],
        ["Omakau Domain Camping Ground", "From $20, ask if per person", "From $55, ask if per person", "300 m from the trail, showers from $3"],
        ["Ranfurly Holiday Park", "$40", "$75", "500 m from the town centre"],
        ["Middlemarch Holiday Park", "Ask the park", "Ask the park", "Cabins include linen and towels"],
      ],
    }),
    s("Distances between camping towns", [
      "Plan your nights around Omakau and Ranfurly, because the gap between them is the longest stretch without a campground. The times below are the Trust's estimates at about 10 km an hour on a bike and 4 to 6 km an hour on foot, so add time for photos, tunnels and a headwind.",
      "Walkers cannot cover Omakau to Ranfurly comfortably in one day. Break it at Lauder, Oturehua or Wedderburn, where there is accommodation, and book it, or arrange a shuttle to and from a campground.",
    ], ["Longest gap: Omakau to Ranfurly", "Bikes about 10 km an hour", "Walkers: allow at least 6 days"], {
      caption: "Trail sections added from the Otago Central Rail Trail Trust's distance and time page.",
      head: ["Stretch", "Distance", "By bike", "On foot"],
      rows: [
        ["Clyde to Alexandra", "8 km", "50 min", "1 h 40"],
        ["Alexandra to Omakau", "29 km", "2 h 55", "5 h 50"],
        ["Omakau to Ranfurly", "55 km", "4 h 35", "9 h 10"],
        ["Ranfurly to Middlemarch", "60 km", "6 h 5", "12 h 10"],
      ],
    }),
    s("A four day tent plan", [
      "Ride from Clyde to Middlemarch in four days with nights at Omakau, Ranfurly and Daisybank. It is one sensible way to split the trail, and you can reverse it if the forecast puts the wind behind you the other way.",
      "Day one is Clyde to Omakau, 37 km, with time in Alexandra for food. Day two is the big one, 55 km through the Poolburn Gorge tunnels and viaducts and over the trail's high point near Wedderburn to Ranfurly. Day three is short, about 26 km past Waipiata and Kokonga to the basic area beyond Daisybank. Day four is the last 34 km or so through the Prices Creek tunnel and Hyde to Middlemarch.",
      "If 55 km with a loaded bike is too much, send the camping gear ahead with a luggage transfer or sleep one night in a bed at Lauder or Oturehua. The Trail Trust lists shuttle operators that carry bags and riders.",
    ], ["Nights: Omakau, Ranfurly, Daisybank", "Day two is 55 km", "Luggage transfers lighten the load"]),
    s("With a campervan or car", [
      "Base yourself in one trail town and use a shuttle to ride one way back to your vehicle. Alexandra, Omakau and Ranfurly suit this, and there is car parking at many station sites, at your own risk.",
      "By road, Clyde is about 84 km and 1 h 10 from Queenstown, Middlemarch about 78 km and 1 h 5 from Dunedin, and the two ends about 150 km and 2 h apart, all by car. Allow longer in a campervan. Our Dunedin to Queenstown guide covers the road through the trail country.",
      "Two detours make good rest nights. Naseby Holiday Park is about 14 km from Ranfurly, with powered sites from $44, non powered sites from $40 and cabins from $75 for two. DOC's St Bathans Domain campsite, about 34 km from Omakau, is free, with 9 tent sites, no bookings and no fires at any time. Elsewhere, the council's rules apply: see our guide to freedom camping with a tent.",
    ], ["Ride one way, shuttle back", "Naseby: 14 km from Ranfurly", "St Bathans: free and basic"]),
    s("What to carry", [
      "Carry water, sun protection, a warm layer, a rain jacket, a torch for the tunnels and a bike repair kit. There are taps at the Ranfurly and Oturehua station sites and by the picnic table at Hyde, and some towns restrict water in summer.",
      "Phone coverage is good on much of the trail but weak or missing through the Poolburn Gorge and between Daisybank and Hyde, close to the Daisybank camping area. Tell someone your plan, and save the map before you start. There are no shops or accommodation between Hyde and Middlemarch, so buy dinner and breakfast before the last trailside night.",
      "A packing list for tent nights should add a sleeping bag rated for a frost, a mat and a stove. Our New Zealand camping packing list covers the rest.",
    ], ["Fill bottles at every town", "Torch for the tunnels", "Buy food before the quiet stretch"]),
    s("Weather and when to go", [
      "Expect hot days and cool nights in summer, and frosts outside it. DOC says temperatures can reach 30 degrees, much of the trail has little shelter, and strong winds can arrive at any time of year.",
      "Central Otago is a dry, semi-arid place, but the Trust notes that frost can reach into spring and start again in late autumn. February and March riders should pack for both heat and a cold tent. In winter, check that your campground and food stops are open before you set out.",
    ], ["Up to 30 degrees in summer", "Frosts in spring and late autumn", "Check for winter closures"]),
    s("Planning your rail trail nights in KiwiCamping", [
      "KiwiCamping maps holiday parks, campsites and freedom camping areas around Central Otago, so you can see what lies near each night's stop. Save the campgrounds you want, put them in a trip in riding order with dates and notes, and check the forecast at each one. The distances between stops in the app are not trail distances, so use the table above for the ride.",
      "Trail surface, closures and campground prices change, so check the Trail Trust's trail conditions page and confirm with each park. It is an iPhone app.",
    ], ["Stops in riding order", "Forecast for each night", "Check trail conditions"], undefined, true),
  ],
  faq,
  sources: [
    { label: "DOC: Otago Central Rail Trail", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/otago/places/clyde-middlemarch-area/things-to-do/otago-central-rail-trail/" },
    { label: "Rail Trail Trust: frequently asked questions", url: "https://www.otagocentralrailtrail.co.nz/plan/frequently-asked-questions/" },
    { label: "Rail Trail Trust: distance and time", url: "https://www.otagocentralrailtrail.co.nz/ride/what-youll-need-to-know-on-trail/distance-and-time/" },
    { label: "Rail Trail Trust: weather and trail conditions", url: "https://www.otagocentralrailtrail.co.nz/ride/what-youll-need-to-know-on-trail/weather-and-trail-conditions/" },
    { label: "Rail Trail Trust: trail map", url: "https://www.otagocentralrailtrail.co.nz/assets/Brochures-Maps-and-Passports/Brovhure-WEB-A4.pdf" },
    { label: "Rail Trail Trust: transport and other services", url: "https://www.otagocentralrailtrail.co.nz/ride/transport/" },
    { label: "Clyde Holiday Park", url: "https://clydeholidaypark.co.nz/about/" },
    { label: "Alexandra Tourist Park: accommodation and rates", url: "https://www.alexandratouristpark.co.nz/accommodation-alexandra.html" },
    { label: "Alexandra Holiday Park", url: "https://www.ahp.nz/" },
    { label: "Omakau Domain Camping Ground: booking", url: "https://omakaudomain.co.nz/book" },
    { label: "Ranfurly Holiday Park: online booking", url: "https://ranfurlyholidaypark.co.nz/book-online/" },
    { label: "Middlemarch Holiday Park: facilities", url: "https://www.middlemarchholidaypark.co.nz/Facilities.html" },
    { label: "Naseby Holiday Park: accommodation", url: "https://nasebyhp.nz/accommodation/" },
    { label: "DOC: St Bathans Domain campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/otago/places/st-bathans-area/things-to-do/st-bathans-campsite/" },
    { label: "OSRM routing on OpenStreetMap data (computed 23 December 2026)", url: "https://project-osrm.org/" },
  ],
});
