import { makeArticle as a, type Article, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Hot pools and hot springs you can camp at or near, written on 22 December 2026. Prices, hours and
 * closures are from each operator's own page; the safety wording is Health NZ's and DOC's. Everything is in
 * docs/growth/seasonal/hot-pools-hot-springs-camping-new-zealand-facts.md with the page it came from.
 */
export const article: Article = a({
  slug: "hot-pools-hot-springs-camping-new-zealand",
  publishAt: "2027-01-10",
  title: "Hot Pools and Hot Springs for Campers in New Zealand 2027: Free Soaks, Paid Pools and Where to Camp",
  description: "Free hot stream soaks at Taupō and Kerosene Creek, plus Waikite Valley, Athenree, Ngāwhā, Mōrere, Polynesian Spa, Hanmer, Tekapo and Welcome Flat: prices for two, where to camp and the amoeba rule.",
  category: "Camping guides",
  region: "New Zealand",
  places: ["Taupō", "Rotorua", "Waikite Valley", "Athenree", "Miranda", "Parakai", "Ngāwhā", "Mōrere", "Hanmer Springs", "Lake Tekapo", "Lewis Pass", "Copland Track"],
  imageAlt: "The Waikato River at Spa Thermal Park in Taupō, calm and green between pines and bush, with flax and grass in the foreground and a few people far off on the bank",
  related: ["thermal-explorer-highway-camping-guide", "hahei-hot-water-beach-camping", "camping-in-taupo", "freedom-camping-taupo", "christchurch-to-hanmer-springs-drive-guide", "camping-in-tekapo", "volcanic-safety-new-zealand-travel"],
  intro:
    "For a hot soak with a bed attached, camp at Waikite Valley near Rotorua, where a site for two costs from $65 a night and the pools are included in the fee. For a free soak, go to the Otumuheke Stream at Spa Thermal Park in Taupō. In the south, Hanmer Springs and Tekapo Springs charge $42 to $43 for an adult, and Maruia Springs on Lewis Pass has an unpowered campground beside its pools. Whichever you choose, keep your head above the water: Health NZ says natural geothermal pools can carry an amoeba that causes amoebic meningitis, and the risk is highest in pools where soil is in direct contact with the water.",
  sections: [
    s("Which hot pool to choose", [
      "Choose by what you want out of it. A free soak is a stream or a beach, with no one to check the water. A pool with a campground attached is the easy night: you park, soak and sleep in one place. A big resort pool is a day out, not a camp. The two tables give each place by island, what two adults pay and the nearest bed.",
      "Prices and hours are from each operator's or DOC's own page on 22 December 2026, so check before you drive a long way.",
    ], ["Free: Taupō, Kerosene Creek, Hot Water Beach", "Camp and soak: Waikite, Athenree, Miranda, Maruia", "Day out: Hanmer, Tekapo, Polynesian Spa"], {
      caption: "North Island hot pools for campers with the adult price for two, from each operator's own page, 22 December 2026.",
      head: ["Place", "Two adults", "Where to camp", "Notes"],
      rows: [
        ["Otumuheke Stream, Spa Thermal Park, Taupō", "Free", "Taupō holiday parks, or freedom camping where the council allows", "Park gates locked 8 pm to 7 am"],
        ["Te Ranga (Kerosene Creek), south of Rotorua", "DOC lists no fee", "Waikite Valley, or Rotorua holiday parks", "Toilets and car park; natural creek"],
        ["Hot Water Beach, Coromandel", "Beach, at low tide", "Hot Water Beach TOP 10, 700 m away", "Dig your own pool; tides decide"],
        ["Waikite Valley Hot Pools, near Rotorua", "$55", "Campground on site, from $65 for two", "Pools included for campers; closed 9 to 23 February 2027"],
        ["Athenree Hot Springs, near Waihi Beach", "$24", "Holiday park on site", "Public from 10 am; may be park guests only on public holiday weekends"],
        ["Kaipātiki Hot Springs (formerly Parakai Springs), north-west of Auckland", "$70", "None on site; use an Auckland-area holiday park", "Open daily, 10 am to 8 pm Sunday to Thursday, to 9 pm Friday and Saturday"],
        ["Miranda Holiday Park, Firth of Thames", "Check with the park", "Park on site, powered and unpowered sites", "Heated mineral pool at 36 to 38°C"],
        ["Polynesian Spa, Rotorua", "$110 (Pavilion adult pools)", "Rotorua holiday parks or council sites", "Pavilion is 12 and over; no camping on site"],
        ["Ngāwhā Springs, near Kaikohe", "$80 (Wednesday to Sunday)", "None on site; use a Northland holiday park", "Booked sessions of about 2 hours; $40 for two on Monday and Tuesday at Ngā Puna"],
        ["Ngā Hua o Mōrere, SH2", "$40", "None listed by DOC", "Closed Tuesday and Wednesday; 52 km south of Gisborne"],
      ],
    }),
    s("Free soaks: Taupō, Kerosene Creek and Hot Water Beach", [
      "The Otumuheke Stream in Spa Thermal Park is the easiest free soak in the North Island, because it is a short drive from Taupō town centre, the car park is free and the stream runs beside the Waikato River. Taupō District Council says the park gives access to the Otumuheke Stream hot pools and a lookout, and that the vehicle gates are locked between 8 pm and 7 am. Destination Great Lake Taupō adds that you can soak under a waterfall or in natural rock pools. The guide to camping in Taupō lists the holiday parks, and the freedom camping in Taupō guide covers the council's rules.",
      "Te Ranga, better known as Kerosene Creek, is a naturally warm creek off State Highway 5 south of Rotorua. DOC's page lists toilets, a car park and an information shelter, and tells bathers to check the temperature before getting in. It lists no campsite there, so sleep at Waikite Valley or in Rotorua.",
      "At Hot Water Beach on the Coromandel you dig your own pool in the sand at low tide, which is why the tide table matters more than the clock. The guide to camping at Hahei and Hot Water Beach covers the tide window, the parks and the rules. Hot Water Beach TOP 10 is 700 m from the beach and has a heated pool complex of its own.",
    ], ["Taupō: free, gates locked 8 pm to 7 am", "Kerosene Creek: check the temperature first", "Hot Water Beach: go at low tide"]),
    s("North Island pools with a campground or a bed nearby", [
      "Waikite Valley is the one to book. It is a 30 minute drive from Rotorua and 45 minutes from Taupō, and its own site says the water you bathe in has been cooled but not treated in any way. Entry is $27.50 for an adult, $14.20 for a child aged 5 to 15 and $73.50 for a family of four. The campground charges from $65 a night for two people, whether tent, campervan or roof-top tent, and $76 for a powered site. The fee includes the pools, with early entry before the public. There is no dump station, so empty at Rotorua or Taupō first. Waikite closes for annual maintenance from 9 to 23 February 2027 and reopens on 24 February.",
      "Athenree Hot Springs & Holiday Park, at the northern end of Tauranga Harbour near Waihi Beach, has two mineral pools at 33 to 35°C and 38.5 to 40°C, fed from an aquifer 250 metres down and emptied and cleaned daily. Staying guests soak at no extra charge. The public pay $12 an adult, $8 for a child and $35 for a family, from 10 am, and the park says that on public holiday weekends the pools may be for staying guests only. Miranda Holiday Park on the Firth of Thames, run by Tasman Holiday Parks, has a heated mineral pool at 36 to 38°C and powered and unpowered sites, but its page gives no price for visitors.",
      "In Rotorua, Polynesian Spa is the lakefront name. Its Pavilion Pools are for ages 12 and over at $54.95 each, with Priest Spring acidic pools at 39 to 41°C and Rachel Spring alkaline pools at 38 to 40°C. There is no camping there, so stay at a Rotorua holiday park or a council site from the freedom camping in Rotorua guide.",
      "Kaipātiki Hot Springs at Parakai, formerly Parakai Springs, is the Auckland option, open every day, with an adult entry of $35, $26 each for groups of 20 or more, and $18 for a child aged 5 to 15. Its site describes no camping, so base yourself at a holiday park nearby. Up north, Ngāwhā Springs near Kaikohe is run by the Parahirahi Ngāwhā Waiariki Trust. It has 16 geothermal pools at Ngā Waiariki, open Wednesday to Sunday in booked sessions of about 2 hours at $40 for an adult, and a quieter 8-pool complex, Ngā Puna, open Monday and Tuesday at $20. Northland residents pay less. Its site says to wear togs or shorts and that old swimwear is best, as the smell can stay in fabric.",
      "On the East Coast, Ngā Hua o Mōrere, run jointly by Rongomaiwahine, Rākaipaaka and DOC at the Mōrere Springs Scenic Reserve on SH2, has salt water hot springs, and charges an adult $20 and a child $12. DOC lists it open Thursday to Monday, 10 am to 5 pm, and closed Tuesday and Wednesday, with no lifeguards on duty. It is 52 km south of Gisborne and 40 km north-east of Wairoa, so sleep in either town.",
    ], ["Waikite: from $65 for two, pools included", "Athenree: $12 an adult for visitors", "Ngāwhā and Mōrere: closed on set days"]),
    s("The South Island pools: Hanmer, Tekapo, Maruia and Queenstown", [
      "Hanmer Springs is the largest, with a complex of thermal pools, hydroslides and a spa. From 1 December 2026 a single adult entry is $43 and a child aged 5 to 17 is $25, with a mini group of two adults and up to three children at $115, and the pools are open to 9 pm this summer, closed on Christmas Day. Hanmer Springs TOP 10 Holiday Park is in the same alpine village, minutes from the pools. The Christchurch to Hanmer Springs drive guide covers the road.",
      "Tekapo Springs has three hot pools at 36.5 to 38.5°C with views of the lake and mountains. An all-day adult pass is $42, a senior or student $37, a child $25 and a family of two adults and two children $112. It is open from 10.30 am to 8.30 pm daily until 7 February, with a guided stargazing tour that runs from the pools. The guide to camping in Tekapo lists the parks and the other places to stay.",
      "Maruia Springs is the one with a campground beside the pools, on Lewis Pass about 2.5 hours from Christchurch by its own reckoning. The campground is unpowered and on DOC land, and dogs are not allowed in it. Its four natural pools run from 38 to 42°C, and general admission was $65 for up to three hours on its FAQ page. Check opening hours with Maruia Springs before you drive out.",
      "Queenstown's Onsen Hot Pools are private cedar-lined pools you book by session, and its site says availability is released to 31 May 2027. Its site lists no camping, so check the price and sessions there.",
      "Hanmer and Tekapo are resort pools with children's areas, which suits families better than a stream.",
    ], ["Hanmer: $43 adult, open to 9 pm", "Tekapo: $42 all-day adult pass", "Maruia: check hours first"], {
      caption: "South Island hot pools for campers with the adult price for two, from each operator's or DOC's own page, 22 December 2026.",
      head: ["Place", "Two adults", "Where to camp", "Notes"],
      rows: [
        ["Hanmer Springs Thermal Pools", "$86", "Hanmer Springs TOP 10 Holiday Park", "Open to 9 pm this summer"],
        ["Tekapo Springs", "$84", "Tekapo holiday parks", "Open 10.30 am to 8.30 pm until 7 February"],
        ["Maruia Springs, Lewis Pass", "$130", "Unpowered campground on site", "Check opening hours before you drive out"],
        ["Welcome Flat hot pools, Copland Track", "$80 hut or $30 campsite, per night", "Hut or campsite, booked with DOC", "18 km and about 7 hours each way"],
        ["Onsen Hot Pools, Queenstown", "Check its site", "Queenstown parks", "Private pools, booked by session"],
      ],
    }),
    s("Welcome Flat: the walk-in hot pools", [
      "The wild one is Welcome Flat on the West Coast. DOC says the Copland Track is 18 km and about 7 hours one way from the road end, with two active landslide areas to cross and unbridged streams that can flood in heavy rain. The hot pools are a short stroll from the hut, which is a serviced hut with 31 bunks and bookings required. DOC asks you not to use soap or shampoo or dig more pools, because the pools are fragile.",
      "DOC's fees are an adult $38 a night on a weekday and $40 on a weekend from 1 December to the end of February, half that for a child. The campsite outside the hut is $15 an adult, with 8 non-powered sites, and it also needs a booking all year. A phone or visitor centre booking carries a $10 service fee. There is no camping at the road end, and heavy rain can close the track at short notice, with refunds issued, so check DOC and the forecast, and carry extra food in case the track shuts behind you. It is a trip for people with tramping experience, not a casual soak.",
    ], ["Hut $38 to $40, campsite $15, per adult", "Bookings required all year", "No soap, no digging"]),
    s("Amoebic meningitis: keep your head above the water", [
      "Amoebic meningitis is very rare in New Zealand, but Health NZ says it almost always ends in death. The amoeba usually lives in warm soil and can get into a pool when soil touches the water, is washed or blown in, or is carried in on feet. If you put your head under, it can in rare cases enter the nose and reach the brain.",
      "Health NZ's advice is to keep your head above the water at all times and never jump, dive, splash or duck. Natural outdoor pools do not have to meet the safety standard, so the amoeba can survive in them. Commercial pools that comply with the New Zealand Standard are very unlikely to carry it, and the operator or council can tell you how a pool is treated.",
      "Symptoms usually start 3 to 7 days after swimming in a geothermal pool: headache, fever and vomiting. If you get them, see your doctor immediately.",
    ], ["Head above water, always", "No jumping, diving or splashing", "See a doctor at once if symptoms follow"]),
    s("Joining the pools into a trip", [
      "In the North Island, the Thermal Explorer Highway camping guide covers the Auckland to Rotorua to Taupō to Napier route, and Athenree, Waikite Valley and Spa Thermal Park fit on it with one night each. Add Hot Water Beach if you have time for the Coromandel and the tide suits you.",
      "In the South Island, Hanmer Springs and Tekapo are east of the Southern Alps, Maruia Springs is on the Lewis Pass road across them and Welcome Flat is on the West Coast, so treat them as separate trips.",
    ], ["North: Athenree, Waikite, Taupō", "South: Hanmer, Maruia, Tekapo", "Hanmer and Tekapo are separate trips"]),
    s("Planning hot pools in KiwiCamping", [
      "KiwiCamping maps the holiday parks and DOC campsites near the geothermal areas, including Rotorua, Taupō, the Coromandel and Hanmer Springs. Add each night to a trip as an ordered stop and it shows the distance and drive time between them, with a forecast for each place.",
      "It does not know pool opening hours, prices or closures, so check each operator's page on the day. It is an iPhone app.",
    ], ["Stops in driving order", "Forecast for each place", "Check pool hours with the operator"], undefined, true),
  ],
  faq: [
    ["Are there free hot springs in New Zealand?", "Yes. Taupō District Council says Spa Thermal Park gives access to the Otumuheke Stream hot pools, and its vehicle gates are locked from 8 pm to 7 am. DOC's page for Te Ranga (Kerosene Creek) near Rotorua lists a car park and toilets and no fee. Both are natural water, so keep your head above it."],
    ["Can I camp at a hot pool in New Zealand?", "Yes at Waikite Valley, where a campsite from $65 for two includes the pools, at Athenree Hot Springs & Holiday Park, where staying guests soak at no extra charge, at Miranda Holiday Park, and at Maruia Springs on Lewis Pass. At Hanmer Springs and Hot Water Beach you camp at a nearby TOP 10 holiday park."],
    ["Is it safe to put your head under water in a hot pool?", "No. Health NZ says to keep your head above the water at all times in any geothermal pool, natural, commercial or private, because an amoeba that causes amoebic meningitis can live in them."],
    ["How much do hot pools cost in New Zealand?", "From free at Taupō's stream to $12 an adult at Athenree, $20 at Mōrere, $27.50 at Waikite Valley, $35 at Kaipātiki, $40 at Ngāwhā, $42 at Tekapo Springs, $43 at Hanmer Springs, $54.95 at Polynesian Spa and $65 at Maruia Springs, from each operator's page on 22 December 2026."],
    ["What are the best hot pools in the South Island?", "Hanmer Springs and Tekapo Springs are the big resort pools, Maruia Springs on Lewis Pass has a campground beside its pools, and Welcome Flat on the Copland Track is the walk-in natural pool. Hanmer suits a family day out, Tekapo a stargazing evening."],
  ],
  sources: [
    { label: "Health NZ: Keep your head above water (HE1243), reviewed December 2023", url: "https://www.healthed.govt.nz/resource/keep-your-head-above-water" },
    { label: "DOC: Maunga Kākaramea mountain biking loop, with Te Ranga (Kerosene Creek)", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/bay-of-plenty/places/maunga-kakaramea-and-waiotapu-scenic-reserves/things-to-do/maunga-kakaramea-mountain-biking-loop/" },
    { label: "DOC: Copland Track to Welcome Flat Hut", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/west-coast/places/westland-tai-poutini-national-park/things-to-do/tracks/copland-track-to-welcome-flat-hut/" },
    { label: "Destination Great Lake Taupō: Spa Thermal Park and Otumuheke Stream", url: "https://www.lovetaupo.com/en/scenic-attractions/spa-thermal-park/" },
    { label: "Taupō District Council: Spa Thermal Park", url: "https://www.taupodc.govt.nz/recreation/parks-and-reserves/spa-thermal-park" },
    { label: "DOC: Ngā Hua o Mōrere hot springs", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/east-coast/places/morere-springs-area/morere-hot-springs/" },
    { label: "Kaipātiki Hot Springs (formerly Parakai Springs): opening hours and prices", url: "https://kaipatikihotsprings.co.nz/" },
    { label: "Ngāwhā Springs: booking info and prices", url: "https://ngawha.nz/booking-info.html" },
    { label: "Polynesian Spa: Pavilion Pools", url: "https://www.polynesianspa.co.nz/bathing/pavilion-pools/" },
    { label: "Tasman Holiday Parks: Miranda", url: "https://tasmanholidayparks.com/nz/miranda/3" },
    { label: "Maruia Hot Springs: camping, FAQs and contact", url: "https://www.maruiahotsprings.nz/accommodation/camping/" },
    { label: "Onsen Hot Pools, Queenstown", url: "https://www.onsen.co.nz/" },
    { label: "DOC: Welcome Flat Hut", url: "https://www.doc.govt.nz/welcomeflathut" },
    { label: "DOC: Welcome Flat Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/west-coast/places/westland-tai-poutini-national-park/things-to-do/campsites/welcome-flat-campsite/" },
    { label: "Waikite Valley Hot Pools: public hot pools", url: "https://www.hotpools.co.nz/soak/hot-pools/" },
    { label: "Waikite Valley Hot Pools: campground", url: "https://www.hotpools.co.nz/camp/" },
    { label: "Athenree Hot Springs & Holiday Park: hot pools", url: "https://www.athenreehotsprings.co.nz/hot-pools" },
    { label: "Hanmer Springs Thermal Pools and Spa: pricing", url: "https://hanmersprings.co.nz/pricing/" },
    { label: "Tekapo Springs: prices", url: "https://tekaposprings.co.nz/our-prices/" },
    { label: "Hot Water Beach TOP 10 Holiday Park", url: "https://hampshireholidayparks.co.nz/hot-water-beach" },
    { label: "Hanmer Springs TOP 10 Holiday Park", url: "https://hanmerspringstop10.co.nz/" },
  ],
});

export const faq = article.faq;
