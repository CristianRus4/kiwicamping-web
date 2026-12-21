import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Offline map and navigation apps for New Zealand, written 21 December 2026. Prices and ratings from the
 * New Zealand App Store that day; offline behaviour from Google's and Apple's help pages and each
 * developer's own listing.
 */
export const faq = [
  ["What is the best offline map app for New Zealand?", "For driving, Google Maps or Apple Maps with the areas you need downloaded before you leave town. For a free app that searches and routes fully offline, Organic Maps. For tramping, a LINZ topo app such as NZ Topo Maps."],
  ["Does Google Maps work offline in New Zealand?", "Yes, for driving, once you save an offline area. The trip has to start and end inside what you saved, you get no live traffic or detours, and walking and cycling directions need a connection."],
  ["Can Apple Maps work without signal?", "On iOS 17 or later you can download a map area and get turn-by-turn directions and arrival times with no Wi-Fi or mobile data. Apple says offline maps are only available in select areas and do not sync between devices."],
  ["Does KiwiCamping have offline maps?", "No. KiwiCamping keeps place details such as fees and facilities on the phone, but the map, directions, weather and photos need a connection, so pair it with an offline map app."],
] as const;

export default a({
  slug: "best-offline-map-apps-new-zealand",
  listicle: true,
  publishAt: "2026-12-29",
  title: "7 Best Offline Map Apps for New Zealand in 2027: Driving, Campervans and Tramping",
  description: "The best offline map and navigation apps for New Zealand in 2027, for driving, campervans and tramping without signal: Google Maps, Apple Maps, Organic Maps, Guru Maps, NZ Topo Maps and Gaia GPS compared. Checked 21 December 2026.",
  category: "App guides",
  region: "New Zealand",
  places: ["Offline maps", "West Coast", "Milford Road", "Haast Pass", "Topo maps"],
  imageAlt: "A sealed road winding through tussock-covered hills at Lindis Pass in the South Island, with a red car on the road and a blue sky above",
  related: ["road-trip-planner-apps-new-zealand", "best-tramping-great-walks-apps-new-zealand", "kiwicamping-offline-data-guide", "does-wikicamps-nz-work-offline", "best-south-island-road-trip-apps-new-zealand", "new-zealand-driving-day-planner", "best-nz-camping-apps", "best-weather-apps-new-zealand"],
  intro:
    "The best map app for New Zealand is whichever one you have downloaded before the signal goes: for most drivers that means Google Maps or Apple Maps with offline areas saved, and Organic Maps if you want a free app that searches and routes with no connection at all. Trampers need a LINZ topo app on top. We compared seven apps on what they do with no signal, using New Zealand App Store prices and ratings checked on 21 December 2026, and we put KiwiCamping first as the stop planner to pair with them, while saying plainly that it is not an offline map.",
  sections: [
    s("Offline map apps at a glance", [
      "Pick one navigation app for the car and, if you walk, one topo app for the hills, and download both over Wi-Fi at your first holiday park. A camping app tells you where the night ends; the map gets you there when the bars disappear.",
      "Every app below is free to download. The differences are what you pay for later, what keeps working with no connection, and whether the map shows tracks and contours or just roads.",
    ], undefined, {
      caption: "Prices and ratings read from the New Zealand App Store, checked 21 December 2026; offline behaviour from each developer's help pages or listing. Ratings show the average, then how many people rated.",
      head: ["App", "Best for", "Price", "Works with no signal", "NZ rating"],
      rows: [
        ["KiwiCamping", "Choosing tonight's stop", "Free; in-app purchases NZ$3.99 to NZ$18.99", "Place details yes, map no", "3.8 (4)"],
        ["Google Maps", "Driving directions", "Free", "Downloaded areas, driving only", "4.7 (74,539)"],
        ["Apple Maps", "Driving on an iPhone", "Free, built in", "Downloaded areas, iOS 17 or later", "Built into iPhone"],
        ["Organic Maps", "Free fully offline maps", "Free, no ads", "Search and routing offline", "4.8 (103)"],
        ["Guru Maps", "Offline routes with terrain", "Free; Pro NZ$5.49 a month or NZ$55 a year", "Maps and navigation offline", "4.6 (148)"],
        ["NZ Topo Maps", "LINZ topo sheets for tramping", "Free; Multiple Sheets NZ$14.99", "Downloaded sheets", "4.3 (1,775)"],
        ["Gaia GPS", "Backcountry routes and layers", "Free; Premium NZ$99.90", "Offline maps with Premium", "4.7 (88)"],
      ],
    }),
    s("1. KiwiCamping: the stop planner to pair with your offline map", [
      "KiwiCamping is the app we make, and it is here for one job: deciding where you will sleep and what is near it, then saving that plan to the phone before the road leaves coverage. Its August 2026 data holds 287 DOC campsites, 927 DOC huts, 1,453 DOC tracks and 262 dump stations alongside holiday parks, each with fees, facilities and booking notes, and you can put the nights in order with dates and see the drive between them.",
      "Be clear about its limits. KiwiCamping has no offline map: the place details are stored on the phone and open with no signal, but map tiles, directions, weather and photos need a connection. It needs iOS 26 or later, it has no traveller reviews, and it has 4 New Zealand ratings averaging 3.8. Nobody paid to appear on this list.",
    ], ["Plan tonight's stop with signal", "Details open offline, the map does not", "Pair it with any app below"], undefined, true),
    s("2. Google Maps: best for driving directions you already know", [
      "Most visitors already have Google Maps, and its offline areas cover driving well. Google's help pages say offline directions only work when the whole route sits inside a downloaded area, that you lose live traffic and alternative routes, and that walking, cycling and transit directions are not available offline. It rated 4.7 from 74,539 New Zealand ratings.",
      "Downloaded areas also expire. Google says it tries to update an area automatically over Wi-Fi when it is within 15 days of expiring, so on a long trip open the offline maps list now and then and update anything flagged. Download a generous strip along the whole day's drive, not just the destination.",
    ], ["Whole route must be downloaded", "No traffic or detours offline", "Update areas before they expire"]),
    s("3. Apple Maps: best if you want nothing extra on an iPhone", [
      "Since iOS 17, Apple Maps can download an area for use with no Wi-Fi or mobile data, and Apple says that includes turn-by-turn directions, arrival times and place details such as opening hours. You choose and resize the area before downloading, and the file size shows first so you can judge storage.",
      "Apple notes that offline maps are available only in select areas and do not sync across devices, so download on the phone you will drive with. Check the New Zealand regions you need before you fly, while you are still on home Wi-Fi.",
    ], ["iOS 17 or later", "Resize the area before downloading", "Does not sync between devices"]),
    s("4. Organic Maps: best free app that is fully offline", [
      "Organic Maps is free, carries no ads and says it collects no data. Its listing says search and navigation work entirely offline, maps come from OpenStreetMap and are refreshed every two weeks, and it routes for driving, walking, cycling and hiking, with CarPlay support. It rated 4.8 from 103 New Zealand ratings.",
      "Because it uses OpenStreetMap, rural tracks and campsites are often mapped by locals, but there is no live traffic and place details can be thinner than Google's. MAPS.ME and OsmAnd use the same map data with paid extras: OsmAnd lists Maps+ at NZ$19.99 a year and Pro at NZ$59.99 a year, and HERE WeGo offers free region downloads with CarPlay.",
    ], ["Free, no ads", "Search works offline", "No live traffic"]),
    s("5. Guru Maps: best for routes with terrain detail", [
      "Guru Maps downloads OpenStreetMap regions for offline turn-by-turn navigation with lane guidance and rerouting, and adds contour lines, hillshade and elevation profiles. You can build multi-stop routes, record tracks and export GPX. It rated 4.6 from 148 New Zealand ratings.",
      "Pro costs NZ$5.49 a month, NZ$55 a year or NZ$164.99 once on the New Zealand App Store. It suits a driver who also walks, because one app covers the road to the trailhead and a rough picture of the hills.",
    ], ["Offline lane guidance", "Contours and hillshade", "Pro is optional"]),
    s("6. NZ Topo Maps: best for LINZ topo sheets on a tramp", [
      "NZ Topo Maps pulls Topo50 and Topo250 maps straight from the LINZ data service, so you download only the sheets for your walk and delete them after. It also shows DOC huts and campsites with current alerts and DOC recreational hunting areas, and it rated 4.3 from 1,775 New Zealand ratings.",
      "Extra sheets cost NZ$14.99 as one purchase and a Routes option NZ$6.99. MapToaster NZ Topo Maps is another LINZ-based choice, with 1:50,000 coverage at NZ$6.99 per island and a 4.7 rating from 98. Our tramping apps guide goes deeper on trip plans and mountain weather.",
    ], ["Official LINZ maps", "Download only your sheets", "A map for walking, not driving"]),
    s("7. Gaia GPS: best for backcountry layers, at a price", [
      "Gaia GPS is a US-made backcountry navigator sold on the New Zealand App Store, with route planning, track recording and many map layers. Gaia's Premium page lists offline maps with Gaia GPS Premium, which shows at NZ$99.90 on the New Zealand App Store, with a bundle including Outside+ at NZ$149.99. It rated 4.7 from 88 New Zealand ratings.",
      "Its listing leans on national parks, forests and public land, so for New Zealand walking a LINZ topo app gives you the official sheets for less. Gaia makes sense if you already pay for it at home and want one app for every country.",
    ], ["Offline maps need Premium", "Listing leans on public land", "Worth it if you already have it"]),
    s("Download these before you lose signal", [
      "The long gaps on a New Zealand road trip tend to be the scenic ones: the Haast Pass and the West Coast south of Fox Glacier, the Milford Road past Te Anau, the Lewis Pass, the East Cape and much of inland Northland. Download a whole region rather than a corridor where you can, so a slip or a closure that sends you the long way round stays on your map.",
      "Do it on holiday park Wi-Fi the night before, plug the phone in while it navigates, and screenshot the next morning's road status from NZTA Journeys while you still have a connection. Offline maps will not tell you a road has closed since you downloaded them.",
    ], ["Download whole regions on Wi-Fi", "Keep the phone charging", "Check closures before leaving signal"]),
    s("How we compared them", [
      "We looked for apps that keep working in New Zealand with no mobile signal, for driving, campervans and tramping, and checked prices, ratings and descriptions on the New Zealand App Store on 21 December 2026. Offline behaviour for Google Maps and Apple Maps comes from their own help pages; for the rest, from each developer's listing.",
      "Planner-style apps are covered in our road trip planner guide, so they are left out here. A feature we do not mention is not a claim that an app lacks it, and prices can change.",
    ]),
  ],
  sources: [
    { label: "Google Maps Help: download areas and navigate offline", url: "https://support.google.com/maps/answer/6291838" },
    { label: "Apple Support: download maps to use offline on your iPhone", url: "https://support.apple.com/en-nz/105084" },
    { label: "Google Maps", url: "https://www.google.com/maps/about/" },
    { label: "Organic Maps", url: "https://organicmaps.app/" },
    { label: "Guru Maps", url: "https://gurumaps.app/" },
    { label: "MapToaster NZ Topo Maps", url: "https://www.maptoaster.com/" },
    { label: "Gaia GPS", url: "https://www.gaiagps.com/" },
    { label: "Gaia GPS Premium", url: "https://www.gaiagps.com/premium/" },
    { label: "LINZ Data Service", url: "https://data.linz.govt.nz/" },
    { label: "OsmAnd", url: "https://osmand.net/" },
    { label: "NZTA Journeys: road conditions and closures", url: "https://www.journeys.nzta.govt.nz/" },
  ],
});
