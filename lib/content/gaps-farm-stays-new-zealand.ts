import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Farm stays and farm camping in New Zealand. Every price, rule and facility is from the farm's own site,
 * Tourism New Zealand's listing for it or WorkSafe, as named in `sources`, read on 23 December 2026.
 * Facts file: docs/growth/seasonal/farm-stays-new-zealand-facts.md.
 */
export const faq = [
  ["How much is a farm stay in New Zealand?", "In the farms here, a room or cottage runs from about $100 to $420 a night, and most sit between $170 and $260. Farm camping is about $40 to $67 a night for two adults."],
  ["Can you stay on a farm in a campervan in New Zealand?", "Yes, where the farm runs a campground or the owner gives permission. Motutara Farm near Whananaki takes campervans on unpowered sites, and Sheepworld in the Dome Valley has powered campervan sites."],
  ["Are farm stays good for kids?", "They usually are, if you watch children closely. WorkSafe says children should not ride on tractors, quad bikes or the back of utes, and should wash and dry their hands after touching animals."],
  ["Do farm stays include meals and a farm tour?", "Some do. Gumtree Farmstay's hosted room includes a continental breakfast and a farm tour, and Shear-Vue's cottage includes both too. Self-contained cottages usually expect you to cook."],
  ["Can I take my dog on a farm stay?", "Only if the farm agrees first. Mahaanui takes pets by approval, while some farm camps and huts take none, and dogs may be refused at lambing."],
  ["When is lambing season on New Zealand farm stays?", "Spring. Paratu Farm, for one, keeps dogs off the property from July to the end of September because of lambing and new lambs, so ask your host about the dates you want."],
] as const;

export default a({
  slug: "farm-stays-new-zealand",
  publishAt: "2027-02-09",
  title: "Farm Stays in New Zealand 2027: Prices, Cottages and Farm Camping",
  description: "New Zealand farm stays: rooms and cottages from about $100 a night, farm camping for two from $40. Real farms in both islands and what to ask before you book.",
  category: "Trip planning",
  region: "New Zealand",
  places: ["Fairlie", "Ōamaru", "Lake Coleridge", "Waipukurau", "Ōtāne", "Tiniroto", "Rotorua", "Whananaki", "Dome Valley"],
  imageAlt: "Ewes and lambs grazing on a bright green paddock in Southland, with a tall shelter hedge, trees and blue hills behind",
  related: ["can-i-camp-on-a-farm-or-private-land-in-nz", "glamping-new-zealand", "holiday-park-cabins-new-zealand", "eco-stays-near-new-zealand-cities", "campervan-holiday-with-kids-new-zealand", "dogs-camping-new-zealand", "freedom-camping-waitaki-2026"],
  faq,
  intro:
    "A farm stay in New Zealand is a room, cottage, shearers' quarters or campsite on a working farm, and for two people it costs about $40 a night to camp and from about $100 to $420 for a roof. Pick a hosted room if you want breakfast and a farm tour, a self-contained cottage if you are a family, and a farm campground if you are travelling with a tent or campervan. Here are real farms in both islands, what each includes and what to ask first.",
  sections: [
    s("What you get on a New Zealand farm stay", [
      "You get one of four things, and the difference matters more than the price. A hosted room is in the family's house, much like a bed and breakfast, often with a farm tour. A self-contained cottage is all yours, with a kitchen. Shearers' quarters are bunk or bedroom blocks built for shearing gangs, roomy and plain, good for groups. Farm camping is a paddock or beachfront flat with basic facilities.",
      "Ask what is included before you compare two prices. One farm folds breakfast and the tour into the room rate, another charges the tour separately, and a third leaves you to bring all your own food because the nearest shop is a long drive away.",
    ], ["Hosted room: breakfast and company", "Cottage: your own kitchen", "Quarters: groups and budget trips", "Camping: take your own gear"]),
    s("What a farm stay costs", [
      "Budget about $170 to $260 a night for two in a farm room or cottage, and more for a big house or a minimum stay. The prices below are the rates each farm or its Tourism New Zealand listing gave on 23 December 2026. Summer, holidays and extra guests change them, so check your dates before you plan around a figure.",
      "For two people on a budget, farm camping at about $40 to $67 a night undercuts every roof here. Cottages get cheaper per head when you fill them: Middle Rock charges $250 for up to three people and $60 for each extra adult.",
    ], ["Most rooms and cottages: $170 to $260", "Camping for two: from about $40", "Check the minimum stay"], {
      caption: "A night's stay for two people unless noted, from each farm's site or its newzealand.com listing, read on 23 December 2026.",
      head: ["Farm", "What you get", "Price a night"],
      rows: [
        ["Gumtree Farmstay, near Ōamaru", "Hosted room with breakfast and farm tour", "$220"],
        ["The Shepherd's Rest, at Gumtree", "Self-catering hut, adults only", "$190 to $200"],
        ["Shear-Vue, near Fairlie", "Cottage with breakfast, spa pool and farm tour", "$170 to $260"],
        ["Middle Rock, Lake Coleridge", "Shearers' quarters, up to 3 people", "$250"],
        ["Paratu Farm, near Waipukurau", "Whole farm cottage", "$190 to $220"],
        ["Ludlow, Ōtāne", "Shearers' cottage with breakfast, 2 night minimum", "$320 to $420"],
        ["Mahaanui, Tiniroto", "Cottage, quarters or river cabin", "$100 to $350"],
      ],
    }),
    s("Farm stays in the South Island", [
      "Canterbury and North Otago are the easiest places to fit a farm night into a South Island loop. Shear-Vue, about 10 minutes from Fairlie and 40 from Tekapō, runs 2,500 sheep and 350 beef cattle on 850 acres. Its two bedroom cottage sleeps six and the stay includes an hour with the farmers feeding sheep, pigs, hens and alpaca. It is the one to book for children on the way to Mount Cook.",
      "Gumtree Farmstay is about 6 km from Ōamaru, close enough to see the blue penguins after the 4 pm farm tour. The hosted Ardgowan room sleeps two, with a second twin room for families. Its separate Shepherd's Rest hut is for two adults, and the farm tour there costs $40 a person. The farm's tour-only visits do not run from August to early October. If you are sleeping free nearby instead, our freedom camping in Waitaki guide has the rules.",
      "Middle Rock is the high country choice: a large sheep farm beside the Rakaia River, about an hour from Christchurch airport and 50 minutes from the Mt Hutt ski area. The quarters sleep 8 to 12 in bedrooms and two outside cabins, with a kitchen, log fire and laundry, so it suits two families or a walking group. Booking direct avoids the booking site fees.",
    ], ["Fairlie: Shear-Vue, good with children", "Ōamaru: Gumtree, penguins nearby", "Lake Coleridge: Middle Rock, groups"]),
    s("Farm stays in the North Island", [
      "Head to Hawke's Bay or Gisborne for working hill and cropping farms. Paratu Farm's cottage, 12 km from Waipukurau, sleeps six, with a kitchen, log burner and walking tracks, plus goats and donkeys to feed and sometimes lambs in spring. The last 3.6 km is gravel. Ludlow, near Ōtāne and about 25 minutes south of Hastings, is a 660 hectare cropping, beef and lamb farm where you stay in a shearers' cottage and can ask for a farm tour.",
      "Mahaanui at Tiniroto, between Gisborne and Wairoa, is remote hill country with a river to swim in. It has a cottage for up to eight, simple quarters for up to ten and an off-grid river cabin for two. In December 2026 its owners said the new Doneraille bridge had opened and ended an 18 km gravel detour. Bring all your food, since the shops are back in Gisborne or Wairoa.",
      "If you want animals without leaving town, Aria's Farm in Rotorua is three acres in the suburbs with farm animals to feed, self-contained houses and a bed and breakfast. It welcomes pets in the self-contained units. Ask for its current rate when you enquire.",
    ], ["Hawke's Bay: Paratu and Ludlow", "Gisborne: Mahaanui, remote and roomy", "Rotorua: a town farm"]),
    s("Camping on a farm with a tent or campervan", [
      "For a proper farm camp, Motutara Farm at Whananaki, about 40 minutes from Whangārei, is the pick. It has over 200 tent sites on two beaches and a quiet estuary, on a working farm that has been in the same family since 1915. Adults pay $20 a night and children aged 5 to 14 pay $10. There is no power and the showers are cold, no fires are allowed, and dogs stay at home.",
      "Sheepworld in the Dome Valley, on State Highway 1 north of Auckland, is an easier overnight stop beside its own farm park. A tent site is $22 a person, and a powered campervan site for two costs $47 with shared bathrooms or $67 with a private ensuite, plus a $4 booking fee. Farm park entry is extra, at $25 an adult and $18 a child aged 4 to 12.",
      "Outside a campground, you need the owner's yes before you park in a paddock. Our guide to camping on a farm or private land explains how to ask.",
    ], ["Motutara: beach camping, no power", "Sheepworld: powered sites on SH1", "A paddock needs permission"], {
      caption: "Camping for two adults for one night, from each farm's own site, read on 23 December 2026.",
      head: ["Farm camp", "Site", "Two adults"],
      rows: [
        ["Motutara Farm, Whananaki", "Tent or campervan, unpowered", "$40"],
        ["Sheepworld, Dome Valley", "Tent", "$44"],
        ["Sheepworld, Dome Valley", "Powered campervan, shared bathrooms", "$47"],
        ["Sheepworld, Dome Valley", "Powered campervan, private ensuite", "$67"],
      ],
    }),
    s("Farm stays with children and dogs", [
      "Children love a farm, and a farm is still a workplace. WorkSafe says young children need close, active adult supervision, that children should not ride on tractors, quad bikes or the back of utes, and that they should wash and dry their hands after touching animals. It names leptospirosis, ringworm and campylobacter as animal diseases children can catch. Ask your host where the water, machinery and stock are before anyone wanders off.",
      "Leave the dog unless the host has said yes. Paratu takes dogs only by prior arrangement, never from July to the end of September, and asks that they are up to date with worming. Mahaanui takes pets by approval and has a fenced dog run at the cottage, while Gumtree's hut takes no pets. For the wider rules, see our guide to camping with a dog.",
    ], ["Watch young children closely", "Wash hands after animals", "Ask before bringing a dog"]),
    s("How to book and what to ask", [
      "Book direct with the farm, early, and ask five things: what is included, the minimum stay, the cancellation terms, the road in, and whether the farm will be busy while you are there. Summer and school holidays fill first, and small places often have one cottage.",
      "Cancellation terms differ a lot. Mahaanui charges the full first night if you cancel within 7 days of arrival, or within 21 days for the summer holidays. Gumtree takes a 10% deposit that is not refunded. Many farm roads are gravel, so check your hire agreement, and our gravel road guide covers how to drive them. Clean your boots before you arrive and leave gates as you find them.",
    ], ["Ask about the road in", "Read the cancellation terms", "Clean boots, leave gates as found"]),
    s("Finding farm stays on your route in KiwiCamping", [
      "Use KiwiCamping to fit a farm night into the rest of your trip. It maps campsites, holiday parks, huts and other places to stay, so you can see what is near a farm before you book it, and keep a fallback for the night after.",
      "Add the farm and your other stops to a trip in order, then check the forecast for each. Book the stay with the farm itself. It is an iPhone app.",
    ], ["See what is near the farm", "Stops in driving order", "Book with the farm"], undefined, true),
  ],
  sources: [
    { label: "Gumtree Farmstay: rates", url: "https://www.gumtreefarmstay.com/rates--availability.html" },
    { label: "Gumtree Farmstay", url: "https://www.gumtreefarmstay.com/" },
    { label: "Tourism New Zealand: Shearvue Farmstay", url: "https://www.newzealand.com/nz/plan/business/shear-vue-farmstay/" },
    { label: "Shear-Vue Farmstay", url: "https://www.shearvuefarmstay.co.nz/" },
    { label: "Middle Rock: farm stay", url: "https://www.middlerock.co.nz/middle-rock-farm-stay/" },
    { label: "Middle Rock: distances", url: "https://www.middlerock.co.nz/" },
    { label: "Paratu Farm: cottage", url: "https://www.paratufarm.co.nz/farm-cottage.html" },
    { label: "Tourism New Zealand: Paratu Farm", url: "https://www.newzealand.com/nz/plan/business/paratu-farm/" },
    { label: "Paratu Farm: activities", url: "https://www.paratufarm.co.nz/experiences.html" },
    { label: "Tourism New Zealand: Ludlow Farmstay", url: "https://www.newzealand.com/nz/plan/business/ludlow-farmstay-and-bandb/" },
    { label: "Mahaanui Farmstay", url: "https://www.mahaanui.co.nz/" },
    { label: "Mahaanui Farmstay: cottage", url: "https://www.mahaanui.co.nz/cottage-farmstay.html" },
    { label: "Mahaanui Farmstay: booking and cancellation", url: "https://www.mahaanui.co.nz/booking--contact.html" },
    { label: "Tourism New Zealand: Mahaanui", url: "https://www.newzealand.com/nz/plan/business/mahaanui-farmstay-experience/" },
    { label: "Aria's Farm, Rotorua", url: "https://ariasfarm.com/" },
    { label: "Motutara Farm: camp information", url: "https://www.campingholiday.co.nz/index.php/camp-info/" },
    { label: "Sheepworld: campground", url: "https://www.sheepworldfarm.co.nz/campground" },
    { label: "Sheepworld: campsite prices", url: "https://app.pitchcamp.me/campground_availability_search?campground_name=sheecamp2508280943&auto_load_dates=true" },
    { label: "Sheepworld: farm park tickets", url: "https://www.sheepworldfarm.co.nz/ticket-prices" },
    { label: "WorkSafe: children and young people on farms", url: "https://www.worksafe.govt.nz/topic-and-industry/agriculture/keeping-safe-on-farms/children-and-young-people-on-farms" },
  ],
});
