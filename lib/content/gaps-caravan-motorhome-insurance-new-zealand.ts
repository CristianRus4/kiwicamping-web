import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/** Caravan insurance cost was a top suggested search with no guide; explains cover levels and limits. Facts and pages: docs/growth/seasonal/caravan-motorhome-insurance-new-zealand-facts.md. */
export const faq = [
  ["Is caravan insurance compulsory in New Zealand?", "No. Neither caravans nor motorhomes have to be insured by law. Without a policy, you pay for damage to other people's property and for your own losses."],
  ["How much is caravan insurance in New Zealand?", "It depends on the value, the age, where it is kept and the excess you choose, and insurers do not publish a standard price. Get three quotes with the same agreed value and excess."],
  ["Can I insure a campervan in New Zealand as a tourist?", "Yes, with some insurers. They will ask for your licence, driving history and a local address, and you should tell them that you will sleep in the van."],
  ["Does car insurance cover a caravan in New Zealand?", "Usually it covers only damage that the caravan does to others while you tow it. Damage to the caravan needs its own policy."],
] as const;

export default a({
  slug: "caravan-motorhome-insurance-new-zealand",
  publishAt: "2027-02-21",
  title: "Caravan and Motorhome Insurance in New Zealand (2027)",
  description: "Motorhome and caravan insurance is optional in New Zealand. What comprehensive and third party cover include, typical limits, and how to insure a van you live in.",
  category: "Costs & budget",
  region: "New Zealand",
  places: ["Caravan insurance", "Motorhome insurance", "Buying a van", "Contents cover"],
  imageAlt: "Two retro caravans, one blue and one green, parked at a camping ground in Matatā, Bay of Plenty",
  related: ["buying-a-campervan-new-zealand-working-holiday", "wof-registration-campervan-new-zealand", "campervan-breakdown-roadside-assistance-new-zealand", "car-accident-new-zealand-visitors", "health-insurance-working-holiday-visa-new-zealand", "campervan-hire-insurance-excess-new-zealand"],
  intro: "New Zealand law does not make you insure a caravan, campervan or motorhome. Injuries are handled by ACC, but if you scrape a parked car or lose the van in a fire, the cost is yours unless you have a policy. Motorhome owners choose between comprehensive and third party cover, and caravans have policies of their own. Cover levels here were read on 26 December 2026.",
  sections: [
    s("Do you have to insure it?", [
      "No. A vehicle on the road needs a warrant or certificate of fitness and a current licence label, and insurance is not on the list. Part of what you pay for the licence goes to ACC, which deals with people who are hurt.",
      "That leaves property. A new ute can cost more than your van, and a driver without cover pays for it out of their own pocket. If you finance the van, the lender will normally insist on comprehensive cover as well.",
    ], ["Not required by law", "A lender may insist on it"]),
    s("Comprehensive or third party for a motorhome", [
      "Comprehensive pays for your van and for the damage you do to others. Third party pays only for others. AA Insurance sells both for motorhomes, and the table shows what it lists for each.",
      "For an old van worth $6,000, third party can be the sensible pick. For a self-contained motorhome that is also your savings, it is not. In between, compare the price difference with what it would cost to replace the van.",
    ], ["Old van: look at third party", "Newer motorhome: comprehensive"], {
      caption: "What AA Insurance lists for motorhomes and caravans, read 26 December 2026. Other insurers differ.",
      head: ["Cover", "Motorhome comprehensive", "Motorhome third party", "Caravan policy"],
      rows: [
        ["Damage to your own van", "Yes", "No", "Yes, up to the agreed value"],
        ["Damage to other people's property", "Yes", "Yes", "Yes, up to $20 million"],
        ["Contents kept in the van", "Up to $3,000", "No", "Up to $3,000"],
        ["Somewhere to stay after an accident", "Up to $500 per event", "No", "Up to $500"],
        ["Towing and storage after an accident", "Yes", "No", "Yes"],
      ],
    }),
    s("Caravans", [
      "A caravan that is parked still faces wind, fire, theft and falling branches, and that is most of what a caravan policy is for. While you tow it, your car insurance may cover damage the caravan does to others, but ask, because the caravan itself is almost never included.",
      "Tell the insurer where it is kept. A van that stays on one site all year, or an awning left up over winter, can need different cover from one that goes home to a garage.",
    ], ["Ask your car insurer about towing", "Say where it is stored"]),
    s("Agreed value, contents and extras", [
      "With agreed value, you and the insurer fix the payout at the start. It is the better choice for a converted van, because a market price will not count the bed, the solar panels or the self-containment work. Send photos and receipts, and update the figure when you add something.",
      "The $3,000 limit for contents above is for things that stay in the van. Bikes, laptops, cameras and kayaks are easy to value at more than that. A home contents or travel policy might already include them, so check before you add cover.",
    ], ["Value the conversion too", "Expensive gear may need its own cover"]),
    s("If you live in the van or come from overseas", [
      "Tell the insurer that you sleep in it and for how many months. Insurers see full-time living as a different risk from holidays, and a claim can be turned down if you did not mention it. Ask them to confirm the answer by email.",
      "Travellers on a working holiday can get cover, but not from everyone. Have ready your licence, your driving history, a New Zealand address for letters, the plate number and details of self-containment. A membership club for motorhome owners may offer its own insurance scheme too, which is worth a quote for a long stay.",
    ], ["Say that you live in it", "Get the answer by email"]),
    s("What stops a claim", [
      "Most refusals come down to a few points: no current warrant, a driver who is not allowed to drive that weight, bald tyres, gas or electrical work that nobody certified, or a trip on a beach the policy excludes. The WOF and registration guide explains how to keep the van legal.",
      "Keep a folder with the warrant, the self-containment certificate, service records and photos of the inside. If you ever have to claim for a total loss, it turns weeks of questions into days.",
    ], ["Keep the warrant current", "Photograph the inside once a year"]),
    s("Give the van a quiet place to sleep with KiwiCamping", [
      "Where you park matters to you and to your insurer. KiwiCamping shows holiday parks and DOC campsites with their facilities and rules, so you can choose a staffed park in a city and a simple campsite in the hills. It is an iPhone app.",
    ], ["Staffed park in the city", "Check vehicle limits first"], undefined, true),
  ],
  faq,
  sources: [
    { label: "AA Insurance: motorhome insurance", url: "https://www.aainsurance.co.nz/motorhome-insurance" },
    { label: "AA Insurance: caravan insurance", url: "https://www.aainsurance.co.nz/caravan-insurance" },
    { label: "Ministry of Transport", url: "https://www.transport.govt.nz/assets/Uploads/Report/Vehicle-insurance-in-New-Zealand.pdf" },
    { label: "ACC: what we cover", url: "https://www.acc.co.nz/im-injured/what-we-cover" },
  ],
});
