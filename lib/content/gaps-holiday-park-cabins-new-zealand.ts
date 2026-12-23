import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Holiday park cabins: the cabin types, dated prices and house rules. Every price, inclusion and rule is from the
 * park's own website or booking page, or from WorkSafe and DOC, listed in `sources`. Facts file:
 * docs/growth/seasonal/holiday-park-cabins-new-zealand-facts.md.
 */
export const faq = [
  ["How much does a holiday park cabin cost in New Zealand?", "For two adults on an autumn weeknight in 2027, basic cabins at the parks above ran from $97 at Taupō DeBretts to $215 at Tasman in Wānaka. Kitchen cabins ran from $130 to $200 and cabins with their own bathroom from $150 to $345. Summer, weekends and school holidays can cost more."],
  ["What is a kitchen cabin?", "A cabin with its own cooking corner, usually a fridge, hot plate, kettle, toaster and utensils, while the shower and toilet are still in the park's shared block. Check the listing, because what is in the kitchen differs from park to park."],
  ["Do holiday park cabins have bedding and towels?", "Many include sheets and duvets, but towels vary. Lakes Edge in Tekapō and Tāhuna Beach in Nelson include towels in the cabins described above, while Glendhu Bay near Wānaka includes linen and hires towels for $5 each."],
  ["Can I take my dog into a holiday park cabin?", "Plan on no. Lakes Edge and Creeksyde in Queenstown do not allow dogs inside their accommodation, and Tāhuna Beach limits pets to certain powered sites and motel units from 1 February to 19 December."],
  ["What is the difference between a cabin and a motel unit?", "A basic cabin has beds and sends you to a shared kitchen and bathroom. A motel unit has its own bathroom and usually a kitchen or kitchenette, and costs more: at Taupō DeBretts a standard cabin was $97 and a one bedroom motel $280 for the same night."],
] as const;

export default a({
  slug: "holiday-park-cabins-new-zealand",
  publishAt: "2027-02-03",
  title: "Holiday Park Cabins in New Zealand 2027: Types, Prices and What to Bring",
  description: "A basic holiday park cabin for two cost $97 to $215 a night on autumn 2027 dates at six New Zealand parks. Kitchen and ensuite cabins, linen, dogs and cancellation.",
  category: "Camping guides",
  region: "New Zealand",
  places: ["Taupō", "Rotorua", "Nelson", "Kaikōura", "Wānaka", "Tekapō", "Hāhei"],
  imageAlt: "A row of three small olive-green cabins with a shared veranda, outdoor chairs and a gravel drive at Reefton Motor Camp, in front of tall dark conifers",
  related: ["holiday-park-prices-new-zealand-2026", "holiday-parks-new-zealand-guide", "family-holiday-parks-new-zealand", "accommodation-costs-new-zealand-2026", "wet-weather-camping-new-zealand", "dogs-camping-new-zealand", "camping-in-taupo", "camping-in-kaikoura"],
  hubs: ["camping"],
  intro:
    "A basic holiday park cabin in New Zealand is a private room with beds, a shared kitchen and shared showers, and for two adults on an autumn weeknight in 2027 it cost from $97 at Taupō DeBretts to about $215 in Wānaka and Tekapō. Pay more for a kitchen cabin if you want to cook indoors, or for an ensuite if you do not want the night walk to the toilet block. Below are dated prices from seven towns, what each cabin type includes, what to pack and the rules on dogs, smoking and cancelling.",
  sections: [
    s("Which type of cabin to book", [
      "Book a standard cabin for a cheap dry night, a kitchen cabin for a family or a longer stay, and an ensuite cabin or unit if anyone will be up in the night. Parks use these names loosely, so read the list under the name before you pay.",
      "A standard or basic cabin has beds and usually a heater, sometimes with a fridge, kettle and toaster. You cook in the camp kitchen and shower in the shared block. Sizes vary a lot: the standard cabin at Taupō DeBretts has a single bed and a set of bunks, while Rotorua Thermal Holiday Park has basic cabins that sleep up to six.",
      "A kitchen cabin adds your own cooking corner but still uses the shared bathroom. An ensuite cabin adds a shower and toilet. Above those are units and motels, which have both a bathroom and a kitchen or kitchenette and are priced closer to a motel than a campsite.",
    ], ["Standard: beds, shared kitchen and bathroom", "Kitchen: cooking gear, shared bathroom", "Ensuite or unit: your own bathroom"]),
    s("What a cabin costs for two", [
      "Expect to pay about $100 to $215 for a basic cabin for two in the shoulder season, and more for a kitchen or a bathroom. The table compares one park in each of seven towns, so use it to judge a quote and not as a national average.",
      "Read the base price on a park's cabin page as a starting point. Rotorua Thermal lists its ensuite log cabin with kitchenette from a base of $150, yet its booking page asked $235 for 16 March 2027. More than two people usually pay extra, and a TOP 10 Club card, $55 for two years, takes 10% off accommodation at TOP 10 parks.",
    ], ["Check the price for your own date", "Extra guests usually cost more", "Peak summer costs more"], {
      caption: "A night for two adults on Tuesday 16 March 2027 from each park's booking page, read on 23 December 2026. Rotorua shows the base prices on the park's cabin pages, and Tekapō shows Tuesday 18 May 2027. Prices change with date and demand.",
      head: ["Park and town", "Basic cabin", "Kitchen cabin", "Own bathroom"],
      rows: [
        ["Taupō DeBretts, Taupō", "$97", "$150", "One bedroom motel $280"],
        ["Rotorua Thermal, Rotorua", "$110 to $145", "$130", "Ensuite cabin $150 to $185"],
        ["Tāhuna Beach, Nelson", "$135 to $146", "$192", "Motel units, priced separately"],
        ["Kaikōura TOP 10, Kaikōura", "$150 to $155", "Not priced here", "Standard unit $207"],
        ["Tasman, Wānaka", "$175 to $215", "Not priced here", "Self contained studio $401"],
        ["Tasman, Hāhei Beach", "Not priced here", "$200, sleeps 4", "Villas from $470"],
        ["Lakes Edge, Tekapō", "$214", "Not priced here", "Ensuite cabin $345"],
      ],
    }),
    s("Where the value is", [
      "Taupō and Rotorua gave the cheapest roofed nights here, and Wānaka and Tekapō the dearest basic cabins. A couple touring on a budget does best with the $97 standard cabin at Taupō DeBretts, which also gets discounted entry to the DeBretts hot pools. In Tekapō, price a powered or tent site before you settle on a cabin.",
      "For a family, a kitchen cabin often beats two motel rooms. Rotorua Thermal's sleeps four with linen and towels and the park has free hot pools, Tāhuna Beach in Nelson has one for five near Tāhunanui Beach, and the coastal kitchen cabin at Hāhei on the Coromandel sleeps four. Our family holiday parks guide compares playgrounds and pools, and the holiday park prices guide covers tent and powered sites if a cabin is more than you need.",
    ], ["Cheapest here: Taupō and Rotorua", "Families: kitchen cabins", "Tekapō: budget more"]),
    s("Linen, towels and what to bring", [
      "Bring your own towel and check whether the cabin has pots, because those are the two things that differ most. Sheets and duvets are often supplied, but Hampshire Holiday Parks warns that some of its accommodation options do not include linen and hires extra.",
      "At Lakes Edge in Tekapō the standard cabins come with sheets, duvets, towels, basic cutlery, crockery, pots and pans, plus two free barbecues. Glendhu Bay near Wānaka includes linen but not towels, which are $5 each, and hires a box of kitchen gear for $10 for two people or $20 for four. Tāhuna Beach's basic cabins include bedding and towels, but you bring your own cooking and eating utensils or ask reception for a kitchen pack.",
      "Takapuna Beach Holiday Park in Auckland says its two person cosy cabin has bedding and towels, and you supply the cooking and eating gear. Add jandals for the shower block, a torch for the walk, a bag for wet clothes and your own tea towel. A sleeping bag is useful backup when a listing does not say bedding is included.",
    ], ["Towel unless the listing includes one", "Pots and cutlery or a hired kitchen box", "Jandals and a torch"]),
    s("Cooking, heating and house rules", [
      "Cook in the camp kitchen or on the cabin's own appliances, and keep your gas cooker outside. WorkSafe says to use camping appliances outside whenever possible and never in confined spaces, because without ventilation stoves and lamps can give off carbon monoxide, which has no smell.",
      "Assume every cabin is smoke and vape free. Hampshire Holiday Parks charges a cleaning fee of at least $200 if it finds evidence of smoking, or of a pet where pets are not allowed. Tāhuna Beach also asks guests not to cook very strong smelling food in its units or public kitchens.",
      "Check in is usually from 2 pm and check out by 10 am, which is the rule at Tāhuna Beach and at most Hampshire parks, where Queenstown and Taupō start at 3 pm. Tāhuna Beach also requires every booking to be made by someone aged 18 or over.",
    ], ["Gas cookers stay outside", "No smoking or vaping inside", "Check in from 2 pm, out by 10 am"]),
    s("Dogs and cabins", [
      "Plan on leaving the dog out of the cabin. Lakes Edge in Tekapō allows no dogs in accommodation, says they cannot stay in the car either, and takes no dogs at all from 15 December to 15 January. Creeksyde in Queenstown welcomes pets on its campsites at management's discretion but not in any unit, with a $150 decontamination charge if one gets in.",
      "Tāhuna Beach takes pets from 1 February to 19 December on its Green Zone powered sites and in named motel units, not in cabins, and Taupō DeBretts allows them on campsites outside peak season and public holidays. Ring before you book, and read our guide to camping with a dog for the wider rules.",
    ], ["Dogs are rarely allowed inside", "Summer bans are common", "Ring the park first"]),
    s("Booking and cancelling", [
      "Book summer, long weekend and school holiday cabins months ahead, and read the cancellation rule before you pay the deposit. Autumn is not a safe bet either: on 23 December 2026 Lakes Edge already showed no cabin free for 16 March 2027.",
      "Some cabins carry a minimum stay, such as the two nights Lakes Edge asks for its newer huts on some dates. The rules below are a sample of how differently parks treat a change of plan, and a booking made through a third party can have its own terms.",
    ], ["Book peak dates early", "Look for minimum stays", "Note the last free cancellation date"], {
      caption: "Cancellation terms on each park's website, read on 23 December 2026.",
      head: ["Park", "Free or low cost until", "Late cancellation"],
      rows: [
        ["Tāhuna Beach, Nelson, 26 December to 9 January", "30 days before", "One night's fee"],
        ["Tāhuna Beach, other dates", "3 days before", "One night's fee"],
        ["Lakes Edge, Tekapō", "48 hours before", "100% of the booking"],
        ["Hampshire parks, high and peak season", "15 days before, less $25", "Full tariff within 14 days"],
        ["Hampshire parks, low and shoulder season", "6 days before, less $25", "Full tariff within 5 days"],
        ["Creeksyde, Queenstown", "14 days before, less $50", "First night, or all within 72 hours"],
      ],
    }),
    s("Cabin, motel, DOC cabin or tent", [
      "Choose a holiday park cabin when the forecast is wet, the tent is soaked or you are travelling without one, and a motel when a private bathroom matters more than the price. In a long run of rain, one cabin night to dry gear is often what saves the trip, as our wet-weather camping guide sets out.",
      "DOC also has private lodges, cabins and cottages in scenic places, reached by vehicle, boat or a short walk, which suit families and groups who want quiet more than a camp kitchen. For a wider comparison of hostels, motels and hotels, see our guide to accommodation costs.",
    ], ["Cabin for a wet night", "Motel for a private bathroom", "DOC cabins for quiet and groups"]),
    s("Planning cabin nights in KiwiCamping", [
      "KiwiCamping maps holiday parks beside DOC campsites and huts, so you can see which towns on your route have a park with cabins and what else is nearby. Save a park for the nights you expect to want a roof, add it to a trip with dates and notes, and check the forecast at each stop before you decide between cabin and tent.",
      "Cabin prices and availability change daily, so confirm both with the park when you book. It is an iPhone app.",
    ], ["Save a cabin backup per region", "Check the forecast at each stop", "Book with the park"], undefined, true),
  ],
  faq,
  sources: [
    { label: "Taupō DeBretts: cabins and online booking", url: "https://www.taupodebretts.co.nz/cabins/" },
    { label: "Rotorua Thermal Holiday Park: kitchen cabins", url: "https://rotoruathermal.co.nz/kitchen-cabins/" },
    { label: "Rotorua Thermal Holiday Park: basic cabins", url: "https://rotoruathermal.co.nz/basic-cabins/" },
    { label: "Tāhuna Beach Holiday Park: cabins", url: "https://tahuna.nz/cabins/" },
    { label: "Tāhuna Beach Holiday Park: terms and conditions", url: "https://tahuna.nz/terms-conditions/" },
    { label: "Kaikōura TOP 10: online booking", url: "https://book.hampshireholidayparks.co.nz/?hotel=101209&level=hotel&currency=NZD" },
    { label: "Hampshire Holiday Parks: terms and conditions", url: "https://hampshireholidayparks.co.nz/terms-conditions" },
    { label: "Tasman Holiday Parks, Wānaka: online booking", url: "https://book.tasmanholidayparks.com/wanaka/" },
    { label: "Tasman Holiday Parks, Hāhei Beach: online booking", url: "https://book.tasmanholidayparks.com/hahei-beach/" },
    { label: "Lakes Edge Holiday Park, Tekapō: standard cabins", url: "https://laketekapo-accommodation.co.nz/holiday-park-accommodation/standard-cabins/" },
    { label: "Lakes Edge Holiday Park, Tekapō: online booking", url: "https://fbs.ibexres.com/production/tekapo2/fbs253.html?bc=8387" },
    { label: "Glendhu Bay Hampshire Holiday Park", url: "https://top10.co.nz/park/otago/glendhu-bay-hampshire-holiday-park/" },
    { label: "Takapuna Beach Holiday Park: cosy cabin", url: "https://takapunabeachholidaypark.co.nz/nb_accommodation/cosy-cabin-2/" },
    { label: "Queenstown Holiday Park Creeksyde: accommodation", url: "https://www.camp.co.nz/accommodation" },
    { label: "WorkSafe: camping appliances", url: "https://www.worksafe.govt.nz/managing-health-and-safety/consumers/safe-living-with-gas/recreational-safety/camping-appliances/" },
    { label: "DOC: stay in a lodge, cabin or cottage", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-stay/stay-in-a-lodge-cabin-or-cottage/" },
  ],
});
