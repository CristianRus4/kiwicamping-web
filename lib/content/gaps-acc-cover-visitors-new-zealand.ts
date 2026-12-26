import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/** ACC for visitors was only a passing line in other guides; explains what counts, what you still pay and how to claim. Facts and pages: docs/growth/seasonal/acc-cover-visitors-new-zealand-facts.md. */
export const faq = [
  ["Does ACC cover tourists in New Zealand?", "Yes. Anyone injured by accident in New Zealand can get help with treatment, whatever their nationality or visa. The cover lasts while you are in the country."],
  ["Does ACC cover illness?", "No. Colds, infections, heart problems and other illnesses are not covered. You pay for the care yourself or claim it on travel insurance."],
  ["Do I need travel insurance if ACC covers accidents?", "Yes, it is still worth having. ACC does not pay for illness, a flight home, cancelled bookings, lost bags or treatment after you leave."],
  ["How do I make an ACC claim as a visitor?", "See a doctor, physiotherapist or hospital and tell them it was an accident. They lodge the claim for you. Give them a New Zealand address and keep your receipts."],
  ["Does ACC cover bungy jumping and skiing accidents?", "Yes. An injury from an adventure activity is still an accident. ACC does not cover the cost of the rest of your trip, so check that your insurance includes the activity."],
] as const;

export default a({
  slug: "acc-cover-visitors-new-zealand",
  publishAt: "2027-02-14",
  title: "What ACC Covers for Visitors to New Zealand (2027)",
  description: "ACC helps pay for treatment if a visitor is injured in New Zealand, whoever was at fault. What counts as an accident, what you still pay and how a claim works.",
  category: "Rules & safety",
  region: "New Zealand",
  places: ["ACC claims", "Injuries", "Adventure activities", "Medical treatment"],
  imageAlt: "The Emerald Lakes, Red Crater and Mount Ngauruhoe with patches of snow, seen from the Tongariro Alpine Crossing",
  related: ["do-you-need-travel-insurance-new-zealand", "hospital-doctor-costs-visitors-new-zealand", "car-accident-new-zealand-visitors", "ambulance-helicopter-rescue-cost-new-zealand", "is-camping-in-new-zealand-safe", "dangerous-animals-new-zealand-camping"],
  intro: "ACC is New Zealand's no-fault accident scheme, and it covers visitors as well as residents. If you are hurt in an accident here, it helps pay for your treatment while you stay in the country, even if the accident was your own mistake. It does not cover illness, your lost holiday or anything after you leave. These rules were read on ACC's pages on 26 December 2026.",
  sections: [
    s("What ACC is", [
      "The Accident Compensation Corporation is a government body that pays towards the cost of accidental injuries. It is funded by levies on wages, petrol and vehicle licences, and not by the people who claim. You do not join, sign up or pay anything when you arrive.",
      "There is a trade-off. Because the scheme is no-fault, you normally cannot sue the person or company that caused your injury in New Zealand. Adventure operators explain this in the form you sign before a jump or a jet boat ride.",
    ], ["No sign-up needed", "You cannot sue for the injury"]),
    s("What counts as an accident", [
      "An injury has to come from something that happened, such as a fall, a crash, a cut, a burn from a camp cooker or a knock from a surfboard. Sprains and broken bones from sport are included.",
      "Being unwell is different. The table has examples that catch campers out. Where the answer is not clear, let the doctor lodge the claim and ACC will decide.",
    ], ["A sudden event: probably covered", "A slow or natural problem: probably not"], {
      caption: "Common camping problems and ACC. Examples follow ACC's lists of what it does and does not cover, read 26 December 2026.",
      head: ["What happened", "Covered?"],
      rows: [
        ["Twisted ankle on a track", "Yes"],
        ["Injured in a car or campervan crash", "Yes"],
        ["Burn from a camp cooker", "Yes"],
        ["Broken tooth in a fall", "Yes, treatment for the injury"],
        ["Sunburn", "No"],
        ["Appendicitis or a stomach bug", "No"],
        ["Back pain that came on slowly", "No"],
        ["Injury on the flight here or while boarding it", "No"],
        ["Injury on the cruise ship you arrived on", "No"],
      ],
    }),
    s("What it pays, and what you still pay", [
      "ACC pays all or part of the bill, depending on the treatment. Emergency care in a public hospital for an accident is paid for. For a GP, a physiotherapist or a dentist it pays a share, and you pay the rest, which is called a co-payment. Visitors can be charged the clinic's usual rate for that, so ask first. One Auckland clinic charged $75 for an ACC visit by someone who was not a resident.",
      "An ambulance is covered if it takes you to treatment within 24 hours of the accident. If you wait longer than that, you may be charged, and the ambulance and rescue guide gives the amounts.",
    ], ["Hospital emergency care: paid", "GP and physio: expect a co-payment", "Ambulance within 24 hours: covered"]),
    s("How to make a claim", [
      "You do not fill in the claim yourself. See a doctor, nurse, physiotherapist or hospital, say it was an accident, and tell them how, when and where it happened. They send the claim to ACC. Give them an address in New Zealand, such as your campground, plus an email and phone number that work.",
      "Keep every receipt. If you paid for a prescription or treatment that ACC should cover, you can ask for a refund with a form from its website. Ask for a copy of your medical notes as well. Your insurer and your doctor at home will want them.",
    ], ["The clinic lodges the claim", "Keep receipts and medical notes"]),
    s("What ACC will never cover", [
      "ACC does not pay to change your flights, to fly you home, for a hotel while you recover or for a relative to come and help. It does not replace a broken phone or a damaged bike. Its support ends when you leave New Zealand, so treatment at home is on your own insurance or health system.",
      "Imagine a broken leg on day three of a four week trip. ACC helps with the surgery. You would still lose the van hire, the ferry, the tours and the original flight, and might need two seats to fly with a cast. That is the bill that travel insurance is for.",
    ], ["No help with flights or lost bookings", "Support stops when you leave"]),
    s("If ACC says no", [
      "If ACC decides that your problem is not an injury, the hospital or clinic can bill you as a visitor who is not eligible for public care. You can ask ACC to explain the decision and to review it. Contact your insurer at the same time, because its deadline does not wait for ACC.",
      "It helps to mention both from the start. Tell the hospital that you have travel insurance and give the policy number, even when the injury looks like a clear case for ACC.",
    ], ["Ask for a review", "Tell your insurer straight away"]),
    s("Match the day to your group in KiwiCamping", [
      "Tired, cold or in a hurry is when people get hurt. KiwiCamping shows how far apart your campsites are and what the forecast is at each one, so you can move a long walk to a better day. It is an iPhone app and has no part in ACC claims.",
    ], ["Move the big walk to a dry day", "Shorten the drive after a hike"], undefined, true),
  ],
  faq,
  sources: [
    { label: "ACC: if you're a visitor injured in New Zealand", url: "https://www.acc.co.nz/im-injured/what-we-cover/if-youre-a-visitor-injured-in-new-zealand" },
    { label: "ACC: injuries we don't cover", url: "https://www.acc.co.nz/im-injured/what-we-cover/injuries-we-dont-cover" },
    { label: "ACC: treatment we pay for", url: "https://www.acc.co.nz/im-injured/what-we-cover/treatment-we-pay-for" },
    { label: "ACC: supporting injured international visitors", url: "https://www.acc.co.nz/for-providers/provide-services/supporting-injured-international-visitors" },
    { label: "Hato Hone St John: ambulance charges explained", url: "https://www.stjohn.org.nz/what-we-do/st-john-ambulance-services/about-emergency-ambulance-services/ambulance-charges-explained/" },
  ],
});
