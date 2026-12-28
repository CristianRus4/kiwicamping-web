import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/** Town guide for Cromwell, Clyde and Alexandra: uncovered demand (Google Trends, 28 Dec 2026). Facts and pages: docs/growth/seasonal/camping-cromwell-alexandra-clyde-facts.md. */
export const faq = [
  ["Where can you camp for free near Cromwell?", "At Lowburn, Jacksons Inlet, Champagne Gully and Bendigo on Lake Dunstan. The first two do not allow tents. Limits are one or three nights."],
  ["Can I put up a tent at Lake Dunstan?", "Yes, at Bendigo and Champagne Gully. Both have toilets. Lowburn and Jacksons Inlet are for vehicles only."],
  ["Are campfires allowed at Lake Dunstan?", "No. None of the four free sites allows fires. Use a gas cooker and park away from long dry grass."],
  ["Is Cromwell a good base for Queenstown?", "Yes, if you do not mind about 50 minutes each way. It is cheaper, drier and easier to park in, and you can reach Wānaka too."],
  ["When is cherry season in Cromwell?", "Roughly mid December to the end of January, depending on the year. Apricots, peaches and nectarines follow into February."],
] as const;

export default a({
  slug: "camping-cromwell-alexandra-clyde",
  publishAt: "2027-03-26",
  title: "Camping in Cromwell and Alexandra 2027: Free Lake Sites and Parks",
  description: "Camping in Cromwell, Clyde and Alexandra: four free sites on Lake Dunstan with 1 and 3 night limits, holiday parks, fruit season tips and fire rules.",
  category: "Camping guides",
  region: "Otago",
  places: ["Cromwell", "Clyde", "Alexandra", "Lake Dunstan", "Bendigo", "Bannockburn", "Roxburgh"],
  imageAlt: "The Lake Dunstan Trail on a boardwalk fixed to the rock face above the lake",
  related: ["otago-central-rail-trail-camping", "freedom-camping-queenstown-lakes-2026", "camping-in-queenstown", "camping-in-wanaka", "dunedin-to-queenstown-drive-guide", "tekapo-to-queenstown-drive-guide"],
  hubs: ["camping/otago"],
  intro: "Central Otago has something rare: free, legal camping beside a lake, open to anyone at two of the sites, even with a tent. Four reserves on the edge of Lake Dunstan are run by Land Information New Zealand, and the limits are short, one or three nights. For showers and power use the holiday parks in Cromwell, Clyde and Alexandra. It is hot and dry in January, and fires are banned at all of the lake sites.",
  sections: [
    s("Free camping on Lake Dunstan", [
      "These four are first come, first served, with no booking and no fee. Read the row before you go, because the rules differ where it matters: who may pitch a tent, whether there is a toilet, and how long you have.",
      "Bendigo and Lowburn are the ones for more than a night. Jacksons Inlet has no toilet, so it is realistic only for a self-contained van. Arrive by mid afternoon in January, or by lunchtime at Lowburn, which fills first because it is on the way to Wānaka.",
    ], ["No booking, no fee", "Tents at two of the four", "No fires at any"], {
      caption: "Land Information New Zealand sites on Lake Dunstan, from its page updated on 17 November 2026.",
      head: ["Site", "Road", "Limit", "Toilets", "Tents"],
      rows: [
        ["Bendigo", "SH8", "3 nights a month", "Yes", "Yes"],
        ["Lowburn", "SH6", "3 nights", "Yes", "No"],
        ["Champagne Gully", "SH8", "1 night", "Yes", "Yes"],
        ["Jacksons Inlet", "SH8", "1 night", "No", "No"],
      ],
    }),
    s("Which town to base yourself in", [
      "Cromwell is the hub: supermarket, fruit stalls, the old precinct by the water, and Queenstown or Wānaka within an hour. Clyde is the pretty one, with stone buildings, good food and the dam at the end of the street. Alexandra has the biggest camps and the river tracks.",
      "Bannockburn, across the bridge from Cromwell, has the wineries and the sluiced gold workings. It is a half day on a bike from any of them.",
    ], ["Cromwell for location", "Clyde for atmosphere", "Alexandra for space"], {
      caption: "From Cromwell by car without stops, from OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded.",
      head: ["Place", "Distance", "Driving time"],
      rows: [
        ["Lowburn", "About 5 km", "About 5 min"],
        ["Bannockburn", "About 8 km", "About 8 min"],
        ["Champagne Gully", "About 13 km", "About 10 min"],
        ["Bendigo", "About 20 km", "About 25 min"],
        ["Clyde", "About 25 km", "About 20 min"],
        ["Alexandra", "About 33 km", "About 25 min"],
        ["Wānaka", "About 54 km", "About 45 min"],
        ["Queenstown", "About 60 km", "About 50 min"],
        ["Roxburgh", "About 74 km", "About 1 h"],
      ],
    }),
    s("Holiday parks and motor camps", [
      "Alexandra Holiday Park is the big one, close to the river. The Tourist Park is smaller, with tents at $22 an adult and $10 a child, and it shuts in May and June. Clyde's camp is on Whitby Street near the start of the rail trail, and Cromwell's is on the edge of town.",
      "Orchard workers fill long-stay sites from December to February. If you want quiet, say so when booking and ask to be put away from the seasonal rows.",
    ], ["Alexandra has the biggest", "Tourist Park: tents $22", "Ask for a quiet row"]),
    s("Showers, water and dump stations", [
      "Freedom campers can shower at the swim centres in Cromwell and Alexandra for a small charge. Fill drinking water in town, since you should not count on treated water at the lake.",
      "Let the tank go at a public dump station, never into a ditch or the lake. The district's tourism site also asks people not to sleep in the towns themselves, so use the marked sites.",
    ], ["Pool showers in both towns", "Fill water in town"]),
    s("Fruit, bikes and gold", [
      "Stalls sell cherries from mid December and apricots from January. Most let you pick your own.",
      "The Lake Dunstan Trail, from Cromwell to Clyde, clings to the bluffs on boardwalks above the gorge. It is about 40 km one way, so book a shuttle back or charge an e-bike fully. Beginners prefer the flat start of the Otago Central Rail Trail, and we have a separate guide to camping on the rail trail.",
    ], ["Cherries from mid December", "Dunstan Trail: 40 km one way"]),
    s("Heat, frost and fire", [
      "This is the driest corner of the country. January afternoons go past 30 degrees and there is little shade at the lake, while a clear June night can fall well below freezing. Pegs bend in the ground, so bring steel ones and a hammer.",
      "Grass fires start from a hot exhaust as easily as from a barbecue. Park on gravel, cook on gas, and check the fire season status before you light anything, anywhere.",
    ], ["Steel pegs", "Shade is scarce", "Gas only by the lake"]),
    s("Lake Dunstan nights in KiwiCamping", [
      "The four free sites are close together, which makes KiwiCamping useful for a simple plan: try your favourite first, then drive to the next one along. Keep the Clyde or Alexandra park saved for the day you need a wash and a socket.",
      "Turning off to Wānaka or Queenstown changes the rules completely, so check the next district too. KiwiCamping is an iPhone app.",
    ], ["Order the four sites", "Save one park for showers"], undefined, true),
  ],
  faq,
  sources: [
    { label: "Land Information New Zealand: camping at Lake Dunstan", url: "https://www.linz.govt.nz/" },
    { label: "Central Otago District: visitor information", url: "https://centralotagonz.com/" },
    { label: "Alexandra Holiday Park", url: "https://www.alexandraholidaypark.co.nz/" },
    { label: "OSRM routing on OpenStreetMap data (computed 28 December 2026)", url: "https://project-osrm.org/" },
  ],
});
