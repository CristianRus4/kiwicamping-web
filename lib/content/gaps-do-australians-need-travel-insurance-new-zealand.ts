import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/** The most searched insurance question from Australians had no guide; sets the health agreement and ACC against what is left to pay. Facts and pages: docs/growth/seasonal/do-australians-need-travel-insurance-new-zealand-facts.md. */
export const faq = [
  ["Do I need travel insurance for New Zealand as an Australian?", "It is not required, but the Australian Government advises it. The health agreement covers urgent hospital care only, so ambulances for illness, GP visits, cancellations, van damage and a medical flight home are up to you."],
  ["Does Medicare cover me in New Zealand?", "Not directly. A reciprocal agreement lets Australians use New Zealand public hospitals for treatment that cannot wait. Show your Australian passport and Medicare card."],
  ["Is an ambulance free for Australians in New Zealand?", "Only after an accident, through ACC, or in Greater Wellington and Wairarapa. For illness elsewhere, St John charges at least $800."],
  ["Is travel insurance from Australia to New Zealand expensive?", "It is usually cheaper than cover for Asia, Europe or the United States. The price depends on your age, the length of the trip and extras such as skiing or campervan excess."],
  ["Are Australians covered by ACC?", "Yes, like every visitor. ACC helps with treatment for accidental injuries while you are in New Zealand, and its support stops when you leave."],
] as const;

export default a({
  slug: "do-australians-need-travel-insurance-new-zealand",
  publishAt: "2027-02-18",
  title: "Do Australians Need Travel Insurance for New Zealand? (2027)",
  description: "Australians get urgent public hospital care in New Zealand but not ambulances, GP visits or a flight home. What the health agreement and ACC cover, and what is left.",
  category: "Trip planning",
  region: "New Zealand",
  places: ["Australian travellers", "Health agreement", "ACC", "Hire vans"],
  imageAlt: "A black Air New Zealand plane on the tarmac at Queenstown Airport with a steep mountain behind",
  related: ["do-you-need-travel-insurance-new-zealand", "acc-cover-visitors-new-zealand", "ambulance-helicopter-rescue-cost-new-zealand", "campervan-hire-insurance-excess-new-zealand", "new-zealand-and-australia-one-trip", "hospital-doctor-costs-visitors-new-zealand"],
  intro: "Australians can visit New Zealand without travel insurance, and they are better protected than most tourists. A health agreement covers hospital treatment that cannot wait, and ACC helps with injuries from accidents. What is left can still be expensive: an ambulance for illness, a GP, a flight home on a stretcher, cancelled bookings and the hire van. The Australian Government's advice is to buy a policy. Details were read on 26 December 2026.",
  sections: [
    s("What Australians are already covered for", [
      "Two things work in your favour. Under the agreement between the two countries, Australians on a visit can get treatment in a public hospital that is needed straight away, as well as maternity care and subsidised medicines. Separately, ACC helps anyone who is injured in an accident in New Zealand.",
      "The table shows how that plays out. The left column is what goes wrong, and the right column is what you would be paying for yourself.",
    ], ["Hospital: covered when it cannot wait", "Accidents: ACC helps"], {
      caption: "What Australians are covered for in New Zealand without insurance. Health New Zealand, ACC, St John and Smartraveller, read 26 December 2026.",
      head: ["What happens", "Covered without insurance?", "What you may pay"],
      rows: [
        ["Emergency hospital care for illness", "Yes, under the agreement", "Nothing for necessary treatment"],
        ["Injury in an accident", "Yes, through ACC", "Part of a GP or physio bill"],
        ["Ambulance for illness", "No", "$800 or more"],
        ["GP visit for illness", "No", "About $145 to $200"],
        ["Medical flight to Australia", "No", "The full cost"],
        ["Cancelled flights, ferry or van", "No", "Whatever is not refundable"],
        ["Hire van damage", "No", "$3,000 to $7,500 excess"],
      ],
    }),
    s("What to carry to prove you qualify", [
      "Bring your Australian passport, or your passport plus proof that you are a permanent resident, and your Medicare card. Show them when you arrive at the hospital, before treatment if you can, and ask to be treated under the reciprocal agreement.",
      "The agreement is for visits. It does not cover a health problem you came to New Zealand to have treated, or ongoing treatment for something you already have, such as dialysis. If you need regular care on the trip, sort it out before you go.",
    ], ["Australian passport", "Medicare card"]),
    s("The ambulance surprise", [
      "Neither country pays for ambulances for the other's visitors. St John charges people who are not eligible the full cost of a medical emergency, with a minimum of $800. In Wellington and Wairarapa the ambulance is free, and after an accident ACC pays if you go to treatment within 24 hours.",
      "State ambulance memberships and health funds in Australia rarely reach across the Tasman. Ring yours and ask, because most people find out when the invoice comes.",
    ], ["St John, illness: from $800", "Ask your fund about overseas trips"]),
    s("When a policy is worth the money", [
      "For a long weekend with cheap flights and a friend's spare room, some people take the risk. For a campervan trip it is harder to justify. The excess on the van alone can be more than the price of several policies, and the ferry, holiday parks and activities are often paid months ahead.",
      "Skiing is the other reason. ACC will help fix a knee, but it does not refund a week of lift passes, fly you home with your leg up, or pay your physiotherapist in Brisbane. Smartraveller puts it bluntly: if you cannot afford insurance, you should not travel.",
    ], ["Campervan trip: get a quote", "Ski trip: add winter sports"]),
    s("What to check in the policy", [
      "Ask for New Zealand, not worldwide, because it is usually one of the cheaper regions. Look for campervan or motorhome excess, a limit that matches your hire contract, and cancellation cover high enough for the bookings you have made.",
      "Then look at your bank card. Many Australian cards include travel insurance, but you may need to activate it, pay for the trip with that card or stay under a number of days. Print the policy schedule, since hire companies and hospitals both ask for it.",
    ], ["Choose New Zealand as the region", "Match the excess limit to the van", "Activate card cover before you fly"]),
    s("Driving and other differences", [
      "Your Australian licence is fine for a holiday, and you drive on the same side. Roads are narrower and slower than the map suggests, so tired drivers get into trouble. Injury claims go through ACC and not through a third party insurer, and you cannot sue the other driver for an injury.",
      "Note that New Zealand does not make owners insure their cars against damage. If an uninsured driver hits your hire van, your excess can still be charged while the company chases them.",
    ], ["No compulsory insurance for damage", "Allow more time for each drive"]),
    s("Fit the trip to your leave with KiwiCamping", [
      "Ten days goes quickly here. KiwiCamping lets you line up campsites, see the distance between them and drop the leg that makes the trip a race. Do it before you book the ferry and the van, while changes are still free. It is an iPhone app.",
    ], ["Test the route before you book", "Drop a leg while it is free"], undefined, true),
  ],
  faq,
  sources: [
    { label: "Smartraveller: New Zealand travel advice", url: "https://www.smartraveller.gov.au/destinations/pacific/new-zealand" },
    { label: "Health New Zealand: reciprocal health agreements", url: "https://www.healthnz.govt.nz/hospitals-services/eligibility-subsidies/reciprocal-health-agreements" },
    { label: "Services Australia: visiting New Zealand", url: "https://www.servicesaustralia.gov.au/reciprocal-health-care-agreements" },
    { label: "ACC: if you're a visitor injured in New Zealand", url: "https://www.acc.co.nz/im-injured/what-we-cover/if-youre-a-visitor-injured-in-new-zealand" },
    { label: "Hato Hone St John: ambulance charges explained", url: "https://www.stjohn.org.nz/what-we-do/st-john-ambulance-services/about-emergency-ambulance-services/ambulance-charges-explained/" },
    { label: "Britz: liability reduction options", url: "https://www.britz.com/nz/en/travel-info/liability-reduction" },
  ],
});
