import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/** No guide on whether visitors need travel insurance; compares ACC with a policy. Facts and pages: docs/growth/seasonal/do-you-need-travel-insurance-new-zealand-facts.md. */
export const faq = [
  ["Is travel insurance mandatory for New Zealand?", "No, not for visitors. It is required for most working holiday visas, which need medical insurance for the whole stay. The government strongly recommends it for everyone else."],
  ["Do tourists get free health care in New Zealand?", "Only in part. ACC helps with injuries from accidents for all visitors, and Australians and UK residents with UK citizenship can get urgent hospital treatment. Other visitors pay the full price when they are ill."],
  ["Does travel insurance cover skiing and hiking in New Zealand?", "Not always. Many policies want you to add skiing, mountain biking or multi-day hikes above a certain height. Check the activity list before you buy."],
  ["Do I need travel insurance for New Zealand from the UK?", "It is not required, but it is a good idea. UK citizens who live in the UK can get urgent hospital care, while cancellations, stolen bags and a medical flight home are only covered by insurance."],
  ["Can I buy travel insurance after arriving in New Zealand?", "Some insurers allow it, usually with a short waiting period before illness is covered. Your choice is wider if you buy before you leave home."],
] as const;

export default a({
  slug: "do-you-need-travel-insurance-new-zealand",
  publishAt: "2027-01-02",
  title: "Do You Need Travel Insurance for New Zealand in 2027?",
  description: "Travel insurance is not required for most visitors to New Zealand, and ACC covers accidents. What it leaves out: illness, an ambulance from $800, your van and the flight home.",
  category: "Trip planning",
  region: "New Zealand",
  places: ["Travel insurance", "ACC", "Visa rules", "Road trips"],
  imageAlt: "Queenstown Airport and its runway below green hills, seen from the road up to The Remarkables",
  related: ["acc-cover-visitors-new-zealand", "hospital-doctor-costs-visitors-new-zealand", "do-australians-need-travel-insurance-new-zealand", "campervan-hire-insurance-excess-new-zealand", "health-insurance-working-holiday-visa-new-zealand", "is-camping-in-new-zealand-safe"],
  intro: "Most visitors can enter New Zealand without travel insurance, but going without it is a gamble on staying healthy. ACC, the national accident scheme, helps pay for treatment if you are injured here. It does nothing if you get sick, lose your bags or need to fly home early. Most working holidaymakers have no choice, because their visa requires full medical insurance. Rules and prices were read on official pages on 26 December 2026.",
  sections: [
    s("Is travel insurance mandatory for New Zealand?", [
      "Not if you come on a visitor visa or an NZeTA. The government strongly recommends comprehensive travel insurance that includes health cover, and leaves the choice to you.",
      "Working holiday visas are stricter. Everyone except people applying under the Ireland, Japan, Malaysia and United Kingdom schemes must hold medical insurance, including hospital care, for the whole stay. An officer can ask for proof before you travel or when you land. Our working holiday insurance guide covers that rule.",
    ], ["Visitors: recommended", "Most working holidays: required"]),
    s("What ACC pays for and what it does not", [
      "ACC covers every person who is injured by accident in New Zealand, whatever their passport and whoever was at fault. If you break an ankle on the Tongariro Alpine Crossing or get hurt in a crash, ACC helps with treatment while you are here. What it leaves out is listed in the ACC cover guide.",
      "The gap is everything that is not an accident. A burst appendix, a chest infection, a heart problem and sunburn are not covered. Nor are cancelled plans, an emergency flight home or treatment once you are back. The table puts the two side by side.",
    ], ["Injury: ACC helps", "Illness: you pay"], {
      caption: "ACC compared with a typical travel policy with medical cover. ACC's visitor pages, read 26 December 2026.",
      head: ["What happens", "ACC", "Travel insurance"],
      rows: [
        ["You are injured in an accident here", "Helps pay for treatment in New Zealand", "Can pay what is left over"],
        ["You get sick", "Nothing", "Usually covered"],
        ["Flight home for treatment", "Nothing", "Usually covered"],
        ["Trip cancelled or cut short", "Nothing", "Covered for listed reasons"],
        ["Stolen bags or passport", "Nothing", "Covered up to a limit"],
        ["Damage to a hire van", "Nothing", "Sometimes, for the excess"],
      ],
    }),
    s("What getting sick costs", [
      "Public hospitals treat urgent cases first and send the invoice later if you do not qualify for free care. RNZ reported in August 2025 that an emergency visit started at $566.72 for someone on a short visa, and at least $1,768.47 when it lasted more than ten hours. A GP in Queenstown charges overseas visitors $200.",
      "An ambulance for a medical emergency costs at least $800 for a visitor who is not eligible for public health care. In Wellington and Wairarapa it is free. The hospital costs and ambulance guides give the details.",
    ], ["GP visit in Queenstown: $200", "Ambulance for illness: from $800"]),
    s("Who has help from an agreement", [
      "Australians and UK citizens who live in the UK can use public hospitals for treatment that cannot wait, under reciprocal agreements. Those deals are narrower than they sound. They do not pay a GP's full fee, an ambulance for Australians or a trip home.",
      "Everybody else, including visitors from the United States, Canada, Germany, France and most of Asia, has ACC for accidents and nothing for illness.",
    ], ["Australia and the UK: hospital care", "Everyone else: accidents only"]),
    s("What to look for in a policy for a camping trip", [
      "Look for high medical cover, transport home and cancellation. Then check the things people come here to do. Bungy jumping, skiing, jet boating, multi-day tramping and mountain biking may each need to be named or added. ACC will help with the injury, but not with the holiday you lose.",
      "Next, search the document for the word campervan. A policy that pays the excess on a hire car can leave out motorhomes, and the standard excess on a hire van here is often between $5,000 and $7,500. Check gravel roads as well, since many campsites are at the end of one.",
      "Tell the insurer about any health condition before you pay. It is the most common way for a claim to go wrong.",
    ], ["Name your activities", "Search for the word campervan", "Declare health conditions"]),
    s("When to buy, and what if you are already here", [
      "The best day to buy is the day you pay for your flights, because cancellation cover starts straight away. Look at your credit card too. Some include a policy if you paid for the trip with the card, but many of them limit the days or leave out campervans.",
      "If you have already landed, a few insurers will still sell you a policy, often with a wait of some days before illness is covered. That is better than nothing on a long trip.",
    ], ["Buy when you book the flights", "Check the card's day limit"]),
    s("Plan the trip your policy covers with KiwiCamping", [
      "Once you know which roads and activities are covered, plan around them. KiwiCamping shows DOC campsites and holiday parks on one map, with the distance and forecast for each stop, so you can keep a sealed road option ready. It is an iPhone app and it does not sell insurance.",
    ], ["Check the road to each campsite", "Keep a backup stop"], undefined, true),
  ],
  faq,
  sources: [
    { label: "ACC: if you're a visitor injured in New Zealand", url: "https://www.acc.co.nz/im-injured/what-we-cover/if-youre-a-visitor-injured-in-new-zealand" },
    { label: "Health New Zealand: who can get publicly funded health services", url: "https://www.healthnz.govt.nz/hospitals-services/eligibility-subsidies/publicly-funded-health-services" },
    { label: "Health New Zealand: reciprocal health agreements", url: "https://www.healthnz.govt.nz/hospitals-services/eligibility-subsidies/reciprocal-health-agreements" },
    { label: "Immigration New Zealand: medical insurance for working holidays", url: "https://www.immigration.govt.nz/formshelp/medical-insurance" },
    { label: "Hato Hone St John: ambulance charges explained", url: "https://www.stjohn.org.nz/what-we-do/st-john-ambulance-services/about-emergency-ambulance-services/ambulance-charges-explained/" },
    { label: "RNZ: emergency medical care in New Zealand", url: "https://www.rnz.co.nz/news/chinese/568664/what-you-need-to-know-about-emergency-medical-care-in-new-zealand" },
    { label: "Healthpoint: Te Kaika Queenstown fees", url: "https://www.healthpoint.co.nz/gps-accident-urgent-medical-care/gp/te-kaika-queenstown/" },
  ],
});
