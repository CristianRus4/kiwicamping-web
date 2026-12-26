import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/** KiwiCamping had no hire insurance guide; compares excess, daily prices and exclusions by company. Facts and pages: docs/growth/seasonal/campervan-hire-insurance-excess-new-zealand-facts.md. */
export const faq = [
  ["What is the excess on a campervan in New Zealand?", "Usually between $3,000 and $7,500 on the standard level. Britz has $5,000 for its smaller vans and $7,500 for its larger ones. You can pay a daily fee to lower it."],
  ["Is it worth paying for zero excess on a campervan?", "It is worth it if you plan to drive on gravel, have not driven a large van or could not afford the excess. On a long trip, compare it with a travel policy that covers campervan excess, which can cost less."],
  ["Do I need rental car insurance in New Zealand?", "Basic cover is included by the hire companies. You choose whether to lower the excess with them or with your own policy. Injuries to people are dealt with by ACC."],
  ["Can I drive a hire campervan on gravel roads in New Zealand?", "Often yes on normal public roads, but not at every company or on every level of cover. Some roads, such as Skippers Canyon and Ninety Mile Beach, are banned by several rental companies."],
  ["Does credit card insurance cover campervans in New Zealand?", "Many card policies cover cars but leave out campervans and motorhomes. Ask the card's insurer in writing before you turn down the hire company's cover."],
] as const;

export default a({
  slug: "campervan-hire-insurance-excess-new-zealand",
  publishAt: "2027-02-17",
  title: "Campervan Hire Insurance and Excess in New Zealand (2027)",
  description: "The standard excess on a New Zealand campervan is $3,000 to $7,500. What it costs a day to cut it to zero, what is never covered, and when travel insurance is cheaper.",
  category: "Costs & budget",
  region: "New Zealand",
  places: ["Hire excess", "Bond", "Gravel roads", "Hire companies"],
  imageAlt: "A straight gravel road leading to snowy mountains on Potts Road, Canterbury",
  related: ["campervan-hire-cost-new-zealand-2026", "car-hire-new-zealand", "do-you-need-travel-insurance-new-zealand", "car-accident-new-zealand-visitors", "one-lane-bridges-gravel-roads-new-zealand", "campervan-breakdown-roadside-assistance-new-zealand"],
  intro: "Every hire campervan in New Zealand comes with basic cover, and it leaves you paying the first $3,000 to $7,500 of any damage. You can pay the company $40 to $67 a day to bring that to nothing, use a travel insurance policy that pays the excess, or carry the risk yourself. The best choice depends on how long you hire for and which roads you plan to drive. Prices were read on 26 December 2026.",
  sections: [
    s("Excess, bond and liability in plain words", [
      "The excess is the most you pay for one incident. Some companies call it the liability. It includes damage to somebody else's car or fence, and not only to the van.",
      "The bond is money held on your card so that the company can collect the excess. It may be blocked or really charged, and it can take days to come back. Check that your card has room for it on top of your holiday spending, and ask whether they accept a debit card.",
    ], ["The excess applies per incident", "The bond uses up your card limit"]),
    s("What the companies charge", [
      "The table shows four companies with public prices. They all sell the same idea under different names: a free basic level with a high excess, and a daily fee that lowers it. Most stop charging after 50 days, which helps on a long trip.",
      "Jucy also charges a $125 fee for handling a claim at every level. Spaceships adds a $100 administration fee to its two lower levels, and with those a van that is written off can cost you up to $18,000 on the classic range.",
    ], ["Compare the total for your trip", "Ask about claim fees"], {
      caption: "Standard excess and the daily price of the zero excess option. Britz and Spaceships read 26 December 2026, Jucy and Travellers Autobarn read 21 October 2026.",
      head: ["Company and van", "Standard excess or bond", "Price a day for zero excess"],
      rows: [
        ["Britz HiTop and Voyager", "$5,000", "$57"],
        ["Britz Venturer, Wanderer, Odyssey and Navigator", "$7,500", "$67"],
        ["Jucy Crib", "$3,000", "$50"],
        ["Travellers Autobarn", "$3,500", "$30 to $35"],
        ["Spaceships classic range", "$5,000", "$40"],
      ],
    }),
    s("What is not covered, even at the top level", [
      "Zero excess does not mean zero risk. Britz lists what you still pay for in full: damage when you break the rental agreement, careless driving, water damage, getting a bogged van out, the wrong fuel, your belongings and damage by a pet. Tyres and the windscreen need its most expensive pack.",
      "The lower levels leave out much more. On the basic and partial levels at Spaceships you are not covered for accidents with no other vehicle, for rolling the van, for the roof, the underbody, windows or tyres, or for gravel roads. That describes most campervan accidents, so read the list before you take the cheap option.",
    ], ["Wrong fuel and water: always yours", "Check roof, underbody and gravel"]),
    s("Company cover or travel insurance?", [
      "Do the sum for your own dates. At $57 a day, 14 days of the Britz option costs $798. A travel policy that covers the hire excess may cost less for the entire trip and covers your health and bookings too.",
      "It works differently, though. With company cover, you hand back the van and walk away. With travel insurance, the company charges your card for the excess first, and you claim it back with the invoice, the photos and the incident report. The policy must name campervans or motorhomes and its limit must be at least as high as the excess. Some companies also sell towing or roadside help with their cover that a travel policy does not replace.",
    ], ["Two weeks of Britz cover: $798", "Insurance pays you back later"]),
    s("How to avoid a claim", [
      "Three things cause most of the damage: low branches and roofs, reversing, and loose gravel. Know the van's height and write it on a sticker on the dashboard. Have someone stand behind you when you back into a campsite. On gravel, slow down, leave a gap and move left for traffic coming the other way.",
      "Take a slow video of the van at pick-up, with the roof, the windscreen, the wheels and underneath the bumper, and do it again when you return it. Tell the staff about old damage before you drive off.",
    ], ["Know the height", "Use a spotter to reverse", "Film the van at both ends"]),
    s("What to do if you damage the van", [
      "Call the company the same day, even for a small scrape, and before you have anything repaired. Fill in its incident form, take photos and get the other driver's details. If you wait until drop-off, you may lose the cover you paid for.",
      "If someone is hurt, the accident guide explains when the police need to know. For breakdowns that are not an accident, look at the breakdown and roadside guide, because a different part of the contract applies.",
    ], ["Report it the same day", "No repairs without approval"]),
    s("Choose campsites that suit your cover with KiwiCamping", [
      "If your contract says no gravel, some DOC campsites are off the list. With KiwiCamping you can look at where a campsite sits, check its facilities and pick another nearby before you commit to the drive. It is an iPhone app, and it does not know the terms of your hire contract.",
    ], ["Look for sealed access first", "Have a second choice close by"], undefined, true),
  ],
  faq,
  sources: [
    { label: "Britz: liability reduction options", url: "https://www.britz.com/nz/en/travel-info/liability-reduction" },
    { label: "Spaceships: insurance options", url: "https://spaceshipsrentals.co.nz/vehicles/insurance" },
    { label: "JUCY: rental terms and conditions", url: "https://www.jucy.com/nz/en/terms-and-conditions" },
    { label: "Travellers Autobarn: campervan questions", url: "https://www.travellers-autobarn.co.nz/campervan-hire-new-zealand/faqs" },
    { label: "ACC: if you're a visitor injured in New Zealand", url: "https://www.acc.co.nz/im-injured/what-we-cover/if-youre-a-visitor-injured-in-new-zealand" },
  ],
});
