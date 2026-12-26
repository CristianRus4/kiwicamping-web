import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/** No guide on bringing or replacing medicines; gives the three month and one month limits and what to declare. Facts and pages: docs/growth/seasonal/bringing-medicines-new-zealand-pharmacy-facts.md. */
export const faq = [
  ["Can I bring prescription medicine into New Zealand?", "Yes, up to three months' supply that was prescribed to you. Keep it in the original packaging with a prescription or doctor's letter."],
  ["Can I bring codeine or tramadol to New Zealand?", "Take the letter and declare it. Codeine is a controlled drug, so the limit is one month. If you are unsure whether another painkiller counts, treat it as if it does."],
  ["Do I need to declare medicine when I arrive in New Zealand?", "Always declare controlled drugs. Declare other medicines if you have more than three months' supply, if they were not prescribed to you, or if you are not sure."],
  ["Can I use a foreign prescription in New Zealand?", "No. You need a prescription from a New Zealand prescriber. See a GP or an online doctor and bring your old prescription and the box."],
  ["Can I bring Sudafed or other cold medicine to New Zealand?", "If it contains pseudoephedrine, it is a controlled drug. Keep it to a month's supply for yourself, in your hand luggage, and declare it."],
] as const;

export default a({
  slug: "bringing-medicines-new-zealand-pharmacy",
  publishAt: "2027-02-23",
  title: "Bringing Medicines to New Zealand and Using a Pharmacy (2027)",
  description: "You can bring three months of prescription medicine to New Zealand, but only one month of a controlled drug. What to declare and how to get more from a pharmacy.",
  category: "Rules & safety",
  region: "New Zealand",
  places: ["Prescription medicines", "Controlled drugs", "Pharmacies", "NZTD"],
  imageAlt: "The front of a Unichem pharmacy on Willis Street in central Wellington",
  related: ["hospital-doctor-costs-visitors-new-zealand", "do-you-need-travel-insurance-new-zealand", "health-insurance-working-holiday-visa-new-zealand", "emergency-numbers-new-zealand", "acc-cover-visitors-new-zealand", "lost-stolen-passport-theft-camping-new-zealand"],
  intro: "You can bring up to three months' supply of your prescription medicine into New Zealand, or six months of the contraceptive pill. Strong painkillers, ADHD medicine and other controlled drugs are limited to one month and must always be declared. Keep everything in its original packaging, with a prescription or a doctor's letter. The rules were read on the Customs site on 26 December 2026.",
  sections: [
    s("How much you can bring", [
      "The limit depends on the medicine. Ordinary prescription medicine is fine for up to three months. Controlled drugs have a tighter rule, and that group is wider than people expect. It includes morphine, oxycodone, codeine, methylphenidate, diazepam and medicinal cannabis, along with cold tablets that contain pseudoephedrine.",
      "The medicine must be prescribed to you, or to somebody you care for who is travelling with you. You cannot bring a refill for a friend.",
    ], ["Controlled drugs: one month", "Never carry medicine for someone else"], {
      caption: "Medicine limits when you arrive in New Zealand. New Zealand Customs, read 26 December 2026.",
      head: ["Medicine", "Most you can bring", "Declare it?"],
      rows: [
        ["Prescription medicine", "3 months", "Yes, if you have more or it was not prescribed to you"],
        ["Oral contraceptives", "6 months", "Yes, if you have more"],
        ["Controlled drugs, such as strong painkillers or ADHD medicine", "1 month", "Always"],
        ["Cold medicine with pseudoephedrine", "1 month, in hand luggage", "Always"],
      ],
    }),
    s("Declaring it on the NZTD", [
      "The New Zealand Traveller Declaration, or NZTD, asks about medicines. Answer yes for any controlled drug, and for anything that is over the limit or not prescribed to you. When you are not sure, say yes. The officer looks at the box and the letter, and it is over in a few minutes.",
      "Honey, dried herbs, seeds and some traditional medicines are a biosecurity matter, and those have to be declared as well. Fines for not declaring biosecurity goods are given on the spot.",
    ], ["Not sure? Declare it", "Herbs and honey count too"]),
    s("Papers to bring", [
      "Carry a copy of the prescription or a letter from your doctor that gives your name, the name of the medicine, the strength and the dose. For a controlled drug the letter is not optional. Ask for the generic name as well, because brands here are often different.",
      "Leave the pharmacy label on the box, put it all in your cabin bag and keep a photo of each label on your phone. A week's tablets in an unmarked bag are hard to explain.",
    ], ["Name, strength and dose", "Keep the pharmacy label on"]),
    s("Getting more while you are here", [
      "A pharmacy needs a prescription from a prescriber in New Zealand, so a repeat from your doctor at home will not work. Book a GP or an online doctor, show them the box and the letter, and they can prescribe the same or a similar medicine.",
      "Visitors pay the full price of the appointment and the medicine, unless they are eligible for public health care. Travel insurance may pay if you lost the medicine, but rarely if you simply packed too little. Leave a week for it, since a small pharmacy may have to order it in.",
    ], ["See a GP a week ahead", "Expect to pay the full price"]),
    s("What a pharmacist can do for you", [
      "Pharmacists here do more than sell boxes. They can advise on insect bites, blisters, hay fever and upset stomachs, and some can treat simple infections or give vaccinations. The advice is free.",
      "Supermarkets sell paracetamol, ibuprofen, plasters, sunscreen and insect repellent. Codeine needs a prescription. Sandfly bites are the most common complaint from campers, so buy an antihistamine and a repellent in town before you go to Fiordland or the West Coast.",
    ], ["Ask the pharmacist first", "Buy sandfly repellent before the coast"]),
    s("Looking after medicine on the road", [
      "A closed van in January gets hot enough to spoil tablets, and a tent in July can freeze insulin. Keep medicine in the middle of the van, in a bag with some padding. For something that needs a fridge, book powered sites, because a van fridge can cut out when the battery runs low.",
      "Split the supply between two bags, and carry one on the ferry with you, since you cannot go back to the vehicle deck during the crossing.",
    ], ["Away from the windscreen", "Take a dose on the ferry deck"]),
    s("Plan around pharmacies and power with KiwiCamping", [
      "Small towns have small pharmacies, and most close on Sunday. KiwiCamping shows you the towns between your campsites and which holiday parks list powered sites, so a refill or a cold pack does not cost you a day. KiwiCamping runs on iPhone.",
    ], ["Refill in a larger town", "Powered site for a fridge"], undefined, true),
  ],
  faq,
  sources: [
    { label: "New Zealand Customs: prohibited and restricted items, medicines", url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/prohibited-and-restricted-items" },
    { label: "Healthify: buying medicines online", url: "https://healthify.nz/medicines-a-z/m/medicines-buying-online" },
    { label: "Health New Zealand: who can get publicly funded health services", url: "https://www.healthnz.govt.nz/hospitals-services/eligibility-subsidies/publicly-funded-health-services" },
  ],
});
