import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/** Working holiday insurance searches had no guide; names the exempt schemes and the proof officers ask for. Facts and pages: docs/growth/seasonal/health-insurance-working-holiday-visa-new-zealand-facts.md. */
export const faq = [
  ["Is insurance mandatory for a New Zealand working holiday visa?", "Yes, for most schemes. You need medical insurance with hospital cover for your whole stay. The Ireland, Japan, Malaysia and United Kingdom schemes are not on that list."],
  ["Do UK citizens need insurance for a New Zealand working holiday?", "It is not a condition of the UK scheme. It is still worth having, because the health agreement between the UK and New Zealand does not cover people who are working."],
  ["Do they check insurance at New Zealand immigration?", "They can. An officer may ask for evidence before you travel or on arrival, so carry a certificate that shows your name, the dates and hospital cover."],
  ["What is the best insurance for a New Zealand working holiday?", "The best one lasts for your whole stay, includes hospital care and a medical flight home, and allows the work and sports you plan. Compare quotes for the same dates and excess."],
] as const;

export default a({
  slug: "health-insurance-working-holiday-visa-new-zealand",
  publishAt: "2027-02-20",
  title: "Working Holiday Visa Insurance for New Zealand: What You Must Have",
  description: "Most New Zealand working holiday visas require medical insurance for the whole stay. Which countries are exempt, what the policy needs to include and what officers ask for.",
  category: "Trip planning",
  region: "New Zealand",
  places: ["Working holiday visa", "Medical insurance", "Seasonal work", "ACC"],
  imageAlt: "Ripe kiwifruit hanging from a canopy of vines in a New Zealand orchard, seen from below",
  related: ["do-you-need-travel-insurance-new-zealand", "acc-cover-visitors-new-zealand", "buying-a-campervan-new-zealand-working-holiday", "caravan-motorhome-insurance-new-zealand", "hospital-doctor-costs-visitors-new-zealand", "bringing-medicines-new-zealand-pharmacy"],
  intro: "If you are coming to New Zealand on a working holiday, you most likely need insurance before you land. Immigration New Zealand requires medical cover, including hospital care, for your full stay, unless you applied under the Ireland, Japan, Malaysia or United Kingdom scheme. The policy has to match the length of your stay, so a three month holiday policy will not do. Requirements were read on 26 December 2026.",
  sections: [
    s("Who has to have insurance", [
      "The rule applies to nearly every scheme, including Germany, France, Canada, the Netherlands, Italy, Spain, Sweden and Denmark. It is a condition of the visa, so going without cover is not only a money risk.",
      "People on the Ireland, Japan, Malaysia and United Kingdom schemes are not required to hold it. Check your own scheme's page even so, because the page for Japan says officers may ask for proof of medical insurance once you have applied.",
    ], ["Check the page for your scheme", "Exempt does not mean covered"], {
      caption: "Insurance on New Zealand working holiday schemes. Immigration New Zealand, read 26 December 2026.",
      head: ["Scheme", "Medical insurance", "How long it must last"],
      rows: [
        ["Ireland, Malaysia, United Kingdom", "Not required, still a good idea", "Your choice"],
        ["Japan", "Not on the required list, but proof may be asked for", "Your full stay is safest"],
        ["Germany, France, Canada, Netherlands, Italy, Spain, Sweden, Denmark", "Required", "The whole stay"],
        ["Every other scheme", "Required", "The whole stay"],
      ],
    }),
    s("What the policy must include", [
      "Immigration New Zealand asks for medical insurance with comprehensive hospital cover. A bank card policy or cover that pays only for accidents will not be enough, because ACC already deals with accidents and illness is the part that is missing.",
      "Look for four things: treatment in hospital, transport home for medical reasons, a term as long as the visa you plan to use and no gap between two policies. If you may stay longer than planned, ask how to extend from inside New Zealand.",
    ], ["Hospital cover, not only accidents", "As long as your stay"]),
    s("What proof to carry", [
      "An officer can ask to see the insurance before you travel or when you arrive. Have a certificate or a letter from the insurer that shows your name, the dates and that hospital care is included. An invoice does not show enough.",
      "Keep it with your visa letter and proof of money, which is NZ$4,200 for most schemes, and save copies offline. If the certificate is not in English, ask the insurer for an English version. Most have one ready.",
    ], ["Certificate with your name and dates", "In English", "Saved offline"]),
    s("What about ACC and public hospitals?", [
      "ACC helps with injuries for everyone, including an injury at work. That covers a cut hand in a packhouse or a fall from an orchard ladder. It does not cover glandular fever, a bad tooth or appendicitis.",
      "Public hospital care is free for people whose work visa runs for two years or more, and most working holidays are shorter than that. UK citizens should be careful here, because the health agreement between the two countries is for short visits and leaves out people who are working. The hospital and doctor costs guide shows what each group pays.",
    ], ["Work injuries: ACC", "Illness: your insurance"]),
    s("Choosing between policies", [
      "Prices move with your age, your home country and the add-ons, so compare quotes for the same dates and the same excess. Pay attention to what the policy says about work. Some policies are fine with a café job but exclude fruit picking, farm bikes, chainsaws or work at height.",
      "Ask as well about skiing if you plan a season in Queenstown or Wānaka, about trips home, and about a side trip to Australia or the Pacific. A policy that ends the first time you go home is a bad match for a long stay.",
    ], ["Name the work you will do", "Ask what happens if you go home"]),
    s("The van needs its own insurance", [
      "Medical cover does nothing for a campervan. Insurance on a vehicle is optional by law, and driving without it means paying for any car you hit. Third party cover costs far less than full cover and handles that risk.",
      "Sort it out on the day you buy, not at the end of the week. The motorhome and caravan insurance guide explains the levels and what to say about living in the van.",
    ], ["Insure on the day you buy", "Third party is the minimum to consider"]),
    s("Find a base near work with KiwiCamping", [
      "Seasonal jobs are often outside town, and hostel beds fill up at harvest. KiwiCamping shows holiday parks and campsites with their facilities, so you can check for hot showers and laundry before you accept a job in a new region. The app is for iPhone.",
    ], ["Showers and laundry matter in harvest", "Save a base for each region"], undefined, true),
  ],
  faq,
  sources: [
    { label: "Immigration New Zealand: medical insurance for working holidays", url: "https://www.immigration.govt.nz/formshelp/medical-insurance" },
    { label: "Health New Zealand: who can get publicly funded health services", url: "https://www.healthnz.govt.nz/hospitals-services/eligibility-subsidies/publicly-funded-health-services" },
    { label: "Health New Zealand: reciprocal health agreements", url: "https://www.healthnz.govt.nz/hospitals-services/eligibility-subsidies/reciprocal-health-agreements" },
    { label: "ACC: if you're a visitor injured in New Zealand", url: "https://www.acc.co.nz/im-injured/what-we-cover/if-youre-a-visitor-injured-in-new-zealand" },
  ],
});
