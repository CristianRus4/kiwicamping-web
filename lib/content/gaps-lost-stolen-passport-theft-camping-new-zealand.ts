import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/** No guide on lost passports or break-ins; gives the 105 report, the free eVisa transfer and safer parking. Facts and pages: docs/growth/seasonal/lost-stolen-passport-theft-camping-new-zealand-facts.md. */
export const faq = [
  ["What do I do if I lose my passport in New Zealand?", "Report it to the police, then contact your embassy, high commission or consulate for a new one. When it arrives, ask Immigration New Zealand to transfer your visa to it."],
  ["How do I report a theft in New Zealand?", "Call 105 or use the online report if it has already happened. Call 111 if it is happening now or someone is in danger."],
  ["Does it cost money to transfer a New Zealand visa to a new passport?", "No, not for an eVisa. There is a fee only if you want a physical label in the passport."],
  ["Are campervans broken into in New Zealand?", "Yes, it happens, mostly at car parks for walks, beaches and viewpoints. Keep everything out of sight, take valuables with you and use a holiday park for overnight walks."],
] as const;

export default a({
  slug: "lost-stolen-passport-theft-camping-new-zealand",
  publishAt: "2027-02-24",
  title: "Lost Passport or Van Break-in in New Zealand: What to Do",
  description: "What to do if your passport is lost or thieves break into your van in New Zealand: call 105, tell your embassy, move your visa for free and claim on your insurance.",
  category: "Rules & safety",
  region: "New Zealand",
  places: ["Lost passport", "Van break-ins", "105 police line", "eVisa transfer"],
  imageAlt: "Parked cars and a motorhome in the Milford Sound car park, with Mitre Peak behind",
  related: ["emergency-numbers-new-zealand", "is-camping-in-new-zealand-safe", "do-you-need-travel-insurance-new-zealand", "campervan-hire-insurance-excess-new-zealand", "car-accident-new-zealand-visitors", "health-insurance-working-holiday-visa-new-zealand"],
  intro: "Lost your passport, or come back from a walk to a broken window? Report it to the New Zealand police on 105 or online, and get the report number. Your embassy and your insurer will both want it. Once you have the new passport, moving an eVisa to it is free. Call 111 only if the theft is happening now or you are in danger. The steps were checked on 26 December 2026.",
  sections: [
    s("The first things to do", [
      "Make sure nobody is still around, then take photos before you tidy up. Freeze your bank cards, and use another phone or a laptop to lock the one that was stolen. Look in the bushes and bins near the car park, since thieves often keep the cash and throw the rest away.",
      "If you hired the van, ring the rental company as well. It will tell you where to have the window repaired, and whether you can keep driving.",
    ], ["Freeze cards, lock the phone", "Look nearby for the bag"]),
    s("Telling the police", [
      "Use 105 for a theft that is over. You can call at any hour or fill in the report online, and both give you a reference number. A police officer may not come to the car park for a smashed window, but the report is what your insurer needs.",
      "The Smartraveller site warns that thieves in New Zealand target parked vehicles, hire cars and campervans included. Give the police the serial numbers of cameras and laptops, because that is how found property gets back to its owner.",
    ], ["Theft that is over: 105", "Give serial numbers"], {
      caption: "Who to tell about a loss or theft in New Zealand, and when.",
      head: ["Lost or stolen", "Tell first", "Do it"],
      rows: [
        ["Passport", "Police on 105, then your embassy", "The same day"],
        ["Bank card", "Your bank", "Within minutes"],
        ["Things from a hire van", "Police, then the hire company", "The same day"],
        ["Medicine", "A GP or pharmacy", "Before the next dose"],
        ["Something left at a campsite", "The campsite or DOC office", "When you notice"],
      ],
    }),
    s("Replacing the passport", [
      "Immigration New Zealand asks you to do two things: report the loss at a police station, and contact the authority that issued the passport. Most embassies are in Wellington, and some countries have a consulate in Auckland or cover New Zealand from Australia. The Ministry of Foreign Affairs and Trade lists them all.",
      "Ask how long a full passport takes and whether they can issue an emergency one. If you are on the South Island, ask which steps you can do by post or video before you buy a flight to Wellington. Should the old passport turn up, tell the police and the embassy, because it may already be cancelled.",
    ], ["Most embassies are in Wellington", "Ask about an emergency passport"]),
    s("Moving your visa", [
      "Your visa does not disappear with the passport. Ask Immigration New Zealand to transfer it to the new one, which is free for an eVisa. A printed label costs extra, and you do not need one. Include the police report or a letter from the embassy.",
      "If the visa runs out before the new passport arrives, contact Immigration New Zealand before that date. Visitors who came on an NZeTA should check that it matches the new passport before they fly back here from a side trip.",
    ], ["eVisa transfer: free", "Visa ending soon? Call before it does"]),
    s("Making the insurance claim", [
      "Send the police reference, photos of the damage, and proof that you owned each item. Bank statements, emails and photos of you using the camera are all useful. Read the limit for each item and the excess before you spend an evening on it, as a claim for a $150 jacket may pay nothing.",
      "The hire company's insurance is for the van. The window can come off your excess, and the bag inside is not covered at all.",
    ], ["Proof that you owned it", "Check the excess first"]),
    s("Making the van a poor target", [
      "Pack bags out of sight before you reach the car park, not when you get there. Take passports, cards and car keys on the walk. If you will be away overnight on a Great Walk, leave the van at a holiday park or with a shuttle company, and not at the track end.",
      "Popular waterfalls, beaches and lookouts get hit in the middle of the day. If there is broken glass on the ground, choose another spot. Keep copies of your passport and visa in your email so that a bad day stays small.",
    ], ["Broken glass is a warning", "Use secure parking on overnight walks"]),
    s("Leave the van somewhere better with KiwiCamping", [
      "Look for a holiday park near the track and leave the van behind a gate while you walk. KiwiCamping shows what each park offers and how far it is from the start, and it lets you save an extra night there. It is made for iPhone.",
    ], ["Park near people, not at the track end", "Save an extra night in town"], undefined, true),
  ],
  faq,
  sources: [
    { label: "Immigration New Zealand: if your passport is lost or stolen", url: "https://www.immigration.govt.nz/process-to-apply/once-you-have-a-visa/manage-your-visa-and-passport/if-your-passport-is-lost-or-stolen/" },
    { label: "New Zealand Police: 105 non-emergency", url: "https://www.police.govt.nz/use-105" },
    { label: "Smartraveller: New Zealand travel advice", url: "https://www.smartraveller.gov.au/destinations/pacific/new-zealand" },
  ],
});
