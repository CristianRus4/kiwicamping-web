import { makeArticle as a, type Article, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * New Zealand in January, February and March, written on 22 December 2026 around Earth Sciences New
 * Zealand (NIWA)'s December 2026 to February 2027 seasonal outlook. Every fact is in
 * docs/growth/seasonal/new-zealand-in-january-february-march-camping-facts.md with the page it came from.
 */
export const article: Article = a({
  slug: "new-zealand-in-january-february-march-camping",
  publishAt: "2027-01-09",
  title: "New Zealand in January, February and March 2027: Weather, Where to Camp and What to Pack",
  description: "Daily highs of 20 to 25°C in January and February from Kaitaia to Te Anau, with average lows and rain for ten places, swimming advice and what a very strong El Niño changes in 2027.",
  category: "Trip planning",
  region: "New Zealand",
  places: ["Hawke's Bay", "Bay of Plenty", "Coromandel", "Nelson", "Fiordland", "West Coast", "Central Otago"],
  imageAlt: "A wide sandy beach at Mount Maunganui on a clear summer afternoon, with Moturiki Island covered in bush beyond the water, pine trees and grass on the right and a few people far along the sand",
  related: ["christmas-summer-camping-new-zealand-2026-27", "school-public-holidays-new-zealand-2027", "best-time-camping-new-zealand", "wet-weather-camping-new-zealand", "new-zealand-severe-weather-camping", "campfire-rules-new-zealand"],
  intro:
    "Yes, it is warm: NIWA's 1991 to 2020 averages put the daily high at 20 to 25°C in January and February at every one of the ten places in the table below, and February is the warmest month at six of them. Nights are where the country differs, from 16°C at Kaitaia to 8°C at Manapouri, and so is rain: about 40 mm a month at Christchurch, 190 to 260 mm at Hokitika. You can swim from January to March on the beaches that Surf Life Saving New Zealand patrols, and the sea is typically at its warmest in February. A very strong El Niño peaking this summer tilts the odds towards a hotter, drier east and north and a wetter far south and west. Choose February for warm days and fewer families than January, and March for space, bearing in mind Easter weekend on 26 to 29 March.",
  sections: [
    s("Average highs, lows and rain, January to March", [
      "Pick the place by what the nights and the rain do, not by the daytime high, because the highs are close. NIWA's mean daily maximum peaks in January at Napier, Christchurch, Queenstown and Manapouri, and in February at the other six. Hokitika, Wellington and Manapouri are the coolest by day, and Napier, Tauranga and Kaitaia the warmest. In the mountains and the south, temperatures fall about 0.7°C for every 100 metres you climb and nights cool quickly: Queenstown's March low is 7°C against 14°C at Tauranga.",
      "Rain is the other split. Hokitika gets 190 to 260 mm in each of the three months, against 40 to 45 mm at Christchurch and 54 to 64 mm at Napier. Wellington's February is its driest of the three and its March the wettest. Te Anau has no station of its own, so Manapouri, the nearest on NIWA's list, stands in for Fiordland.",
    ], ["Highs are close, nights and rain are not", "Hokitika: wet in every month", "Christchurch and Napier: driest"], {
      caption: "Mean daily high and low (°C) and rainfall (mm) for each month, 1991 to 2020 averages from Earth Sciences New Zealand (NIWA), rounded. Manapouri is the nearest station to Te Anau.",
      head: ["Place", "January", "February", "March"],
      rows: [
        ["Kaitaia", "24 / 15°C, 75 mm", "24 / 16°C, 86 mm", "23 / 14°C, 85 mm"],
        ["Tauranga", "24 / 15°C, 76 mm", "24 / 16°C, 83 mm", "23 / 14°C, 95 mm"],
        ["Rotorua", "23 / 13°C, 94 mm", "23 / 13°C, 100 mm", "21 / 11°C, 100 mm"],
        ["Napier", "25 / 15°C, 64 mm", "24 / 15°C, 54 mm", "23 / 13°C, 62 mm"],
        ["Wellington", "20 / 14°C, 79 mm", "21 / 14°C, 56 mm", "19 / 13°C, 100 mm"],
        ["Nelson", "22 / 14°C, 73 mm", "23 / 14°C, 63 mm", "21 / 12°C, 71 mm"],
        ["Hokitika", "20 / 12°C, 257 mm", "20 / 12°C, 192 mm", "19 / 11°C, 213 mm"],
        ["Christchurch", "22 / 12°C, 42 mm", "22 / 12°C, 40 mm", "20 / 10°C, 45 mm"],
        ["Queenstown", "22 / 10°C, 72 mm", "22 / 10°C, 51 mm", "19 / 7°C, 49 mm"],
        ["Manapouri (for Te Anau)", "21 / 9°C, 89 mm", "20 / 8°C, 85 mm", "18 / 6°C, 83 mm"],
      ],
    }),
    s("What the El Niño changes this summer", [
      "NIWA's December to February outlook, published on 1 December 2026, says a very strong El Niño will peak during the period. That means more westerly winds: temperatures above average across the North Island and the east of the South Island, rainfall below normal in the north and east of the North Island and above normal in the west of the South Island, with a raised risk of heavy rain in Southland, southern Westland and Fiordland. It also expects temperatures to be more variable than usual.",
      "Read the averages above as the baseline, then lean the plan: hotter and drier in Hawke's Bay and Gisborne, wetter in Hokitika and Manapouri. NIWA publishes a new outlook each month, so look for the January to March one when it comes out. Everything here is the picture on 22 December 2026.",
    ], ["Very strong El Niño peaking now", "Dry and hot east, wet south and west", "More variable than usual"]),
    s("Can you swim from January to March?", [
      "Yes, and February is the best bet. NIWA says February and August are typically the warmest and coolest months for sea surface temperature, and its December 2026 to May 2027 forecast puts the sea near Coromandel Town 0.3 to 0.4°C above the 1993 to 2016 average in January, February and March, and Golden Bay about 0.1°C above. NIWA gives sea temperature as a difference from average, not in degrees, so there is no official figure to quote for a particular beach.",
      "Where you swim matters more than the month. Surf Life Saving New Zealand says surf lifeguards patrol 93 locations in summer, from Ahipara in Northland to Oreti in Southland, and put the red and yellow flags in the safest place to swim. Check Safeswim, which shows patrol times, hazards and warnings for each beach, and swim between the flags. SLSNZ's other rules are to know how to float, take care of others, and if in doubt, stay out.",
      "SLSNZ says the patrols run in summer, and the dates and hours differ by beach, so check Safeswim for the ones at yours before you rely on a patrol in March.",
    ], ["Swim between the flags", "Check Safeswim for patrol times", "February is typically the warmest sea"]),
    s("January, February and March compared", [
      "NIWA's overview of the climate says the warmest month is usually January or February. The real difference between the three months is people and daylight. Choose January only if you have booked, February if you can pick any month, and March if you want space.",
    ], ["January: busiest", "February: best balance", "March: quiet until Easter"], {
      caption: "What changes across the three months. Holiday dates are Employment New Zealand's, read on 22 December 2026; sunsets are computed for the 15th of each month from the NOAA solar equations, to the nearest 5 minutes, in New Zealand daylight time.",
      head: ["Month", "What to expect", "Dates that fill campsites", "Sunset in Auckland and Queenstown"],
      rows: [
        ["January", "Longest days, heat spells in the east; most people on the road until schools go back", "Wellington Anniversary Monday 25 January", "About 8.40 pm and 9.30 pm"],
        ["February", "Still warm, fewer families; February and March are normally the driest months for Nelson and Tasman", "Auckland and Nelson Anniversary Monday 1 February; Waitangi Day Saturday 6 February (Monday 8 February for those who do not work Saturdays)", "About 8.20 pm and 9.00 pm"],
        ["March", "Cooler nights, quietest campsites until Easter", "Taranaki Anniversary Monday 8 March; Otago Anniversary Monday 22 March; Good Friday 26 March to Easter Monday 29 March; Southland Anniversary Tuesday 30 March", "About 7.40 pm and 8.10 pm"],
      ],
    }),
    s("Where to go: the dry east, the sunny Bay, the wet south", [
      "For the most reliable weather, pick the Bay of Plenty, the Coromandel and the top of the South Island. NIWA describes the Bay of Plenty as one of the sunniest and least windy parts of the country, with some of the calmest and warmest seas, and its outlook puts Tasman, Nelson and Marlborough at near-average or above-average temperatures with drier conditions favoured. The Hahei and Hot Water Beach camping guide and the guide to camping in the Coromandel cover the beach parks, and Nelson and Abel Tasman is the South Island pick.",
      "Go to the east for heat, but go prepared. Hawke's Bay and Gisborne are the places NIWA is most confident will be dry, so choose a site with shade and power for a fan, drink more water than you think you need, and check fire restrictions before you light anything. In Central Otago, NIWA's climate overview says summer maximums can exceed 30°C inland and the region gets under 400 mm of rain a year.",
      "In Fiordland, on the West Coast and in Southland, expect rain whichever month you go. NIWA calls the West Coast the wettest region in the country, and this summer's outlook tilts further that way. Keep two spare days in the plan, stay at a holiday park with a kitchen you can shelter in, and read the guide to wet-weather camping before you commit to a long drive in the rain.",
    ], ["Bay of Plenty, Coromandel and Nelson for steady weather", "East for heat: shade, water, fire rules", "Fiordland and West Coast: spare days"]),
    s("Heat, sun and fire", [
      "The sun is the most common problem in January and February. SunSmart says to protect yourself from September to April, especially between 10 am and 4 pm, with clothing, shade, a broad-brimmed hat, sunglasses and a broad-spectrum, water-resistant sunscreen of at least SPF 30 put on 20 minutes before going out and reapplied every two hours or after swimming. NIWA says the midday summer UV index is often very high and can be extreme in northern New Zealand and in the mountains, so the Sun Protection Alert on SunSmart's website is worth checking each morning.",
      "Heat and dry soil also mean fire. NIWA's outlook expects dry spells and drying soils in the north and east of the North Island. Check the fire season where you are camping with Fire and Emergency New Zealand, and read the guide to campfire rules for what it means at a campsite. If you have a gas cooker, use it and leave the wood fire alone.",
    ], ["SPF 30 or more, every two hours", "Check the Sun Protection Alert", "Gas cooker, not a wood fire"]),
    s("Cyclones and wet spells", [
      "The Southwest Pacific tropical cyclone season runs from November to April. NIWA's October outlook expects normal to above normal activity for the region, but a normal risk for New Zealand, and says that on average at least one ex-tropical cyclone passes within 550 km of the country each year. It says the chance of an interaction is greater in late summer and autumn than before the new year, and that if one does come close it is more likely to track to the north or west of the North Island.",
      "For a camper that means February and March are when to keep an eye on the MetService warnings, particularly in the north and on the coast. Move away from rivers and low camps when a heavy rain warning is out, and read our guide to severe weather camping before you go. A road can be shut by a slip or a flooded river long before a campsite is affected, so check NZTA's Journey Planner on the morning of a long leg.",
    ], ["Season runs November to April", "Late summer and autumn carry more risk", "Check warnings and road status daily"]),
    s("Daylight, crowds and bookings", [
      "The days are long. In mid-January the sun sets at about 8.40 pm in Auckland and 9.30 pm in Queenstown, which means a late arrival at a campsite is easy in January and a real risk by March, when sunset is nearer 7.40 pm and 8.10 pm. Aim to be parked up with an hour of light left, especially on gravel roads and at campsites you have not seen before.",
      "January and the long weekends are when sites sell out. The guide to DOC campsites that sell out in summer covers the booking rules, and the 2027 school and public holiday guide lists the dates each school term. For February and March, the weekends to book ahead are the anniversary Mondays above and Easter. Outside those weekends you will find it easier to arrive without a booking, though not on a sunny weekend at a beach site.",
    ], ["Be parked an hour before sunset", "Book for anniversary weekends and Easter", "Midweek in March is easiest"]),
    s("What to pack for a trip that swings from hot to wet", [
      "Pack for hot and wet in the same week. A broad-brimmed hat, sunglasses and SPF 30 sunscreen come first, then a rain jacket, a warm layer for cold nights in the mountains and an insect repellent for the sandflies on the West Coast and in Fiordland. Our packing list covers the rest.",
      "In the van, bring a way to shade it, a gas cooker, a fan for powered sites in the east, and plenty of water, since NIWA's outlook expects lower river flows and drier soils in the north and east of the North Island. A wet-weather plan matters as much as a hot-weather one.",
    ], ["Hat, sunglasses, SPF 30", "Rain jacket and a warm layer", "Fan, shade and spare water"]),
    s("Planning January to March in KiwiCamping", [
      "KiwiCamping shows holiday parks, DOC campsites and dump stations across the country, with a forecast for each place. Add your nights to a trip as ordered stops and it works out the distance between them and shows the forecast at each one, which helps when you are choosing between the dry east and the wet west.",
      "It does not know about fire restrictions, road closures or cyclone warnings, so check those with Fire and Emergency, NZTA and MetService on the day. It is an iPhone app.",
    ], ["Stops in driving order", "Forecast for each place", "Check warnings with the agencies"], undefined, true),
  ],
  faq: [
    ["Is it warm in New Zealand in January?", "Yes. NIWA's 1991 to 2020 averages put the daily high at 20 to 25°C across ten places from Kaitaia to Manapouri, with lows from 9 to 15°C. In summer 2026-27 NIWA expects above-average temperatures across the North Island and the east of the South Island."],
    ["Can you swim in New Zealand in February?", "Yes. NIWA says February is typically the warmest month for the sea. Swim at a beach Surf Life Saving New Zealand patrols, between the red and yellow flags, and check Safeswim for patrol times and warnings."],
    ["Is February or March better for camping in New Zealand?", "February is warmer and has more daylight, but it has two anniversary Mondays and Waitangi Day. March is quieter and cooler, apart from Easter weekend on 26 to 29 March 2027. Pick February for swimming and March for space."],
    ["Is New Zealand hot in March?", "It is mild. Days are shorter and nights cooler, and sunset is about 7.40 pm in Auckland by mid-March. SunSmart still says to protect your skin until April."],
    ["Is cyclone season a problem for camping in New Zealand?", "The Southwest Pacific season runs from November to April, and NIWA's outlook puts the risk for New Zealand at normal. Late summer and autumn carry more risk than before the new year, so watch MetService warnings in February and March."],
    ["Do I need a warm sleeping bag in January?", "In the mountains and Central Otago, yes, because temperatures fall about 0.7°C for every 100 metres you climb and nights can be cold even when days exceed 30°C. On the coast a light bag is enough."],
  ],
  sources: [
    { label: "Earth Sciences New Zealand (NIWA): Seasonal Climate Outlook, December 2026 to February 2027", url: "https://niwa.co.nz/climate-and-weather/seasonal-climate-outlook/seasonal-climate-outlook-december-2026-february-2027" },
    { label: "Earth Sciences New Zealand (NIWA): Southwest Pacific Tropical Cyclone Outlook, October 2026", url: "https://niwa.co.nz/climate-and-weather/southwest-pacific-tropical-cyclone-outlook/southwest-pacific-tropical-cyclone-outlook-october-2026" },
    { label: "Earth Sciences New Zealand (NIWA): Overview of New Zealand's climate", url: "https://www.niwa.co.nz/education-and-training/schools/resources/climate/overview" },
    { label: "Earth Sciences New Zealand (NIWA): regional climatologies", url: "https://niwa.co.nz/climate-and-weather/regional-climatologies" },
    { label: "Earth Sciences New Zealand (NIWA): mean daily maximum, mean daily minimum and mean monthly rainfall, 1991 to 2020", url: "https://www.niwa.co.nz/edu/resources/climate/" },
    { label: "Earth Sciences New Zealand (NIWA): The climate and weather of New Zealand (sea surface temperature)", url: "https://webstatic.niwa.co.nz/static/web/NZ_Climate-NIWA.pdf" },
    { label: "Earth Sciences New Zealand (NIWA): Sea surface temperature forecast, December 2026 to May 2027", url: "https://niwa.co.nz/climate-and-weather/sea-surface-temperature-update/sea-surface-temperature-forecast-december-2026-may-2027" },
    { label: "Surf Life Saving New Zealand: find a lifeguarded beach", url: "https://www.surflifesaving.org.nz/stay-safe/find-a-lifeguarded-beach/" },
    { label: "Surf Life Saving New Zealand: beach safety messages", url: "https://www.surflifesaving.org.nz/stay-safe/five-beach-safety-messages/" },
    { label: "SunSmart: Be SunSmart", url: "https://www.sunsmart.org.nz/be-sunsmart/" },
    { label: "SunSmart: Sun Protection Alert", url: "https://www.sunsmart.org.nz/resources/sun-protection-alert/" },
    { label: "Employment New Zealand: public holidays and anniversary dates", url: "https://www.employment.govt.nz/leave-and-holidays/public-holidays/public-holidays-and-anniversary-dates" },
    { label: "NOAA: solar calculation equations (sunset times computed 22 December 2026)", url: "https://gml.noaa.gov/grad/solcalc/calcdetails.html" },
  ],
});

export const faq = article.faq;
