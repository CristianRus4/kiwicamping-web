import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/** No guide on ambulance or rescue costs; explains the $800 minimum for visitors, the 24 hour ACC rule and who pays for search and rescue. Facts and pages: docs/growth/seasonal/ambulance-helicopter-rescue-cost-new-zealand-facts.md. */
export const faq = [
  ["How much is an ambulance in New Zealand for tourists?", "You pay the full cost, at least $800, for a medical emergency if you are not eligible for public health care. It is covered by ACC after an accident if you are taken to treatment within 24 hours, and it is free in Greater Wellington and Wairarapa."],
  ["Do you have to pay for helicopter rescue in New Zealand?", "Not usually after an accident, because ACC helps with transport to treatment, and police say rescued people are not expected to pay for a search. A visitor who is flown out because of illness can be charged."],
  ["Is search and rescue free in New Zealand?", "Yes. Police say people who are rescued are not expected to pay. They may lay charges and seek costs if there is evidence of recklessness."],
  ["Does travel insurance cover mountain rescue in New Zealand?", "Many policies cover medical evacuation, but some exclude hiking above a certain height or activities you did not add. Check the wording before you set off."],
] as const;

export default a({
  slug: "ambulance-helicopter-rescue-cost-new-zealand",
  publishAt: "2027-01-08",
  title: "Ambulance, Helicopter and Rescue Costs in New Zealand (2027)",
  description: "An ambulance for illness costs overseas visitors $800 or more, and nothing within 24 hours of an accident. What helicopters and search and rescue cost, and how beacons work.",
  category: "Costs & budget",
  region: "New Zealand",
  places: ["Ambulance fees", "Helicopter rescue", "Search and rescue", "Locator beacons"],
  imageAlt: "A yellow and green Hato Hone St John ambulance parked on a street in Christchurch",
  related: ["acc-cover-visitors-new-zealand", "hospital-doctor-costs-visitors-new-zealand", "emergency-numbers-new-zealand", "do-you-need-travel-insurance-new-zealand", "is-camping-in-new-zealand-safe", "car-accident-new-zealand-visitors"],
  intro: "An ambulance costs most overseas visitors at least $800 when the reason is illness. After an accident it is covered by ACC, as long as it takes you to treatment within 24 hours. In Greater Wellington and Wairarapa the ambulance is free for everybody. If you are lost or stuck in the hills, police say that people who are rescued are not expected to pay. Fees were read on 26 December 2026.",
  sections: [
    s("What an ambulance costs", [
      "Hato Hone St John runs ambulances in most of the country. Its charge depends on who you are and why you called. Locals pay a part charge of $125 for a medical call. Visitors who do not qualify for public health care pay the full cost, and the minimum is $800. St John says a call costs it more than $1,000.",
      "Wellington Free Ambulance covers Greater Wellington and Wairarapa, and charges nobody for emergencies. You can be billed even if a stranger made the call for you, so carry your insurance details.",
    ], ["Illness, most visitors: $800 or more", "Wellington and Wairarapa: free"], {
      caption: "Road ambulance charges, Hato Hone St John and Wellington Free Ambulance, read 26 December 2026.",
      head: ["Situation", "Who", "Charge"],
      rows: [
        ["Accident, taken to treatment within 24 hours", "Everyone", "Covered by ACC"],
        ["Accident, more than 24 hours later", "Eligible for public health care", "$125"],
        ["Medical emergency", "New Zealand citizens and residents, work visas of two years or more", "$125"],
        ["Medical emergency", "UK citizens living in the UK and visiting", "$125"],
        ["Medical emergency", "Other overseas visitors", "Full cost, at least $800"],
        ["Any emergency in Greater Wellington or Wairarapa", "Everyone", "Free"],
      ],
    }),
    s("Australians and ambulances", [
      "Australians often expect the health agreement to include the ambulance. It does not. Health New Zealand says that visitors from Australia are not entitled to publicly funded emergency transport, and Services Australia says the same.",
      "So an Australian with chest pain in Rotorua gets hospital care under the agreement and an invoice for the ride. A policy with medical transport takes care of it, and so do some health funds at home.",
    ], ["Hospital: covered", "Ambulance for illness: not covered"]),
    s("Helicopters", [
      "A rescue helicopter is sent when road crews cannot reach you or time is short. You do not choose it, and nobody asks for a card at the scene. After an accident, ACC looks after transport to treatment in the same way as it does for a road ambulance.",
      "Illness is the weak point. An asthma attack or a heart problem on the Milford or Routeburn Track is not an accident, and a visitor can be charged for being flown out. Being moved to a hospital in your own country is never paid by ACC. Check that your policy says medical evacuation, and read the limit.",
    ], ["Accident: ACC helps", "Illness on a track: check your policy"]),
    s("Who pays for search and rescue", [
      "Search and rescue is paid for by government agencies and run by police, the Rescue Coordination Centre and thousands of volunteers. The police answer to the question of who pays is simple. Rescued people are not expected to, and they do not want anyone to hide or delay a call because of the cost. If someone has been reckless, though, police can lay charges and ask for costs.",
      "That makes the decision easy. If you are lost, hurt or trapped by a river, call early while it is light and the weather holds.",
    ], ["No charge for being rescued", "Reckless behaviour can be charged", "Call early"]),
    s("Locator beacons", [
      "Many tracks and campsites have no phone signal, and a personal locator beacon is the standard answer. When you switch it on, a satellite picks up the signal and the rescue centre starts working on your position. Use it when a life is at risk or somebody is seriously hurt.",
      "Registration is free on the beacons website, and it lets the rescue centre call your contacts to find out where you were heading. You can rent a beacon from outdoor shops and some visitor centres. If you bring one from overseas, check that it is registered in the country it is coded for.",
    ], ["Register it, it costs nothing", "Hire one for a remote tramp"]),
    s("How to avoid needing any of this", [
      "Rivers, weather and falls cause most trouble in the hills. Check the forecast for the mountains and not only for the town, turn back if a river is up, and leave your plan with someone who will raise the alarm. DOC visitor centres know which tracks are damaged.",
      "If you are camped near a road and somebody is ill but stable, call Healthline on 0800 611 116 first. The nurse may tell you that a car trip to an urgent care clinic is enough.",
    ], ["Turn back at a flooded river", "Leave your plan with someone"]),
    s("Leave a clear plan with KiwiCamping", [
      "A trip plan is only useful if it is right. KiwiCamping keeps your stops in order with names and distances, so you can read them to whoever is watching out for you. It cannot send for help, so carry a beacon on remote tracks. KiwiCamping is an iPhone app.",
    ], ["Share the campsite names", "Update your contact when plans change"], undefined, true),
  ],
  faq,
  sources: [
    { label: "Hato Hone St John: ambulance charges explained", url: "https://www.stjohn.org.nz/what-we-do/st-john-ambulance-services/about-emergency-ambulance-services/ambulance-charges-explained/" },
    { label: "Wellington Free Ambulance: our work", url: "https://www.wfa.org.nz/about-us/our-work" },
    { label: "Health New Zealand: reciprocal health agreements", url: "https://www.healthnz.govt.nz/hospitals-services/eligibility-subsidies/reciprocal-health-agreements" },
    { label: "New Zealand Police: will I have to pay for search and rescue?", url: "https://www.police.govt.nz/faq/if-i-get-lost-and-need-search-and-rescue-will-i-have-pay" },
    { label: "Beacons New Zealand", url: "https://www.beacons.org.nz/" },
    { label: "ACC: if you're a visitor injured in New Zealand", url: "https://www.acc.co.nz/im-injured/what-we-cover/if-youre-a-visitor-injured-in-new-zealand" },
  ],
});
