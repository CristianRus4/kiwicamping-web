import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/** No guide on what hospitals and doctors cost visitors; uses the eligibility rules of 1 December 2026. Facts and pages: docs/growth/seasonal/hospital-doctor-costs-visitors-new-zealand-facts.md. */
export const faq = [
  ["Is health care free in New Zealand for tourists?", "No, not in general. ACC helps with accidental injuries for everyone. Hospital care for illness is free only for eligible people, which includes visitors from Australia and UK citizens living in the UK when treatment cannot wait."],
  ["How much does it cost to see a doctor in New Zealand without insurance?", "Clinics charge visitors roughly $145 to $200 for a standard GP visit. A Queenstown clinic lists $200 for overseas visitors. Night and weekend visits can cost more."],
  ["How much is an emergency room visit in New Zealand?", "RNZ reported fees from $566.72 for people on short visas in August 2025, and at least $1,768.47 for more than ten hours. Scans and treatment were extra. Injuries from accidents go to ACC."],
  ["Can UK citizens use the NHS agreement in New Zealand?", "Yes, if they live in the UK and are on a short visit. It covers treatment that is needed promptly. It does not cover people who are working or studying in New Zealand."],
  ["Does New Zealand have free health care for working holiday visas?", "Usually not. A work visa must be for two years or more to give access to publicly funded care, so most working holidaymakers rely on their insurance and on ACC."],
] as const;

export default a({
  slug: "hospital-doctor-costs-visitors-new-zealand",
  publishAt: "2027-01-03",
  title: "Hospital and Doctor Costs for Visitors to New Zealand (2027)",
  description: "What a GP, urgent care clinic and public hospital cost visitors in New Zealand, who gets free treatment since the December 2026 rule change, and where to go first.",
  category: "Costs & budget",
  region: "New Zealand",
  places: ["Public hospitals", "GP fees", "Healthline", "Urgent care"],
  imageAlt: "The tall buildings of Wellington Hospital with houses on the hills behind",
  related: ["acc-cover-visitors-new-zealand", "do-you-need-travel-insurance-new-zealand", "ambulance-helicopter-rescue-cost-new-zealand", "bringing-medicines-new-zealand-pharmacy", "do-australians-need-travel-insurance-new-zealand", "emergency-numbers-new-zealand"],
  intro: "New Zealand's public hospitals are free for residents and for some visitors, but not for most tourists who fall ill. An injury from an accident is different, because ACC helps to pay for it whoever you are. For illness, expect about $150 to $200 to see a GP and a bill of several hundred dollars or more from an emergency department. New eligibility rules started on 1 December 2026, and these details were read on 26 December 2026.",
  sections: [
    s("Who can use public hospitals for free", [
      "Since 1 December 2026 the rules are in the Healthy Futures (Pae Ora) (Eligibility) Regulations 2026. New Zealand citizens, residents, Australian citizens and permanent residents, and people with a work visa for two years or more are eligible for publicly funded care.",
      "Visitors come under two agreements. People from Australia can get hospital treatment that is needed straight away, and maternity care. UK citizens who live in the UK can get hospital care on a short stay if they became ill here, or if something they already had got suddenly worse. The UK agreement does not cover UK citizens who are working or studying in New Zealand.",
    ], ["Bring your passport", "A UK passport alone is not enough if you live elsewhere"], {
      caption: "Who pays when you are ill or injured in New Zealand. Health New Zealand and ACC, read 26 December 2026.",
      head: ["You are", "Accident", "Illness, public hospital", "Illness, GP"],
      rows: [
        ["Visiting from Australia", "ACC helps", "Free when it cannot wait", "You pay"],
        ["A UK citizen living in the UK, on a short visit", "ACC helps", "Free when it cannot wait", "Subsidised casual rate"],
        ["On a work visa of two years or more", "ACC helps", "Free", "Subsidised"],
        ["On a working holiday or other work visa under two years", "ACC helps", "You pay", "You pay"],
        ["Any other visitor", "ACC helps", "You pay", "You pay"],
      ],
    }),
    s("What a hospital visit costs", [
      "Hospitals set their own fees for people who are not eligible. RNZ quoted Healthpoint, the national service directory, in August 2025: an emergency visit from $566.72, at least $1,768.47 for a stay of more than ten hours, and a CT scan from $1,156.21. A night on a ward, an operation or intensive care is charged on top.",
      "Auckland City Hospital says it treats acute and urgent patients whether they are eligible or not, and bills those who are not. If your problem came from an accident, staff lodge an ACC claim whatever visa you hold. Should ACC turn the claim down, the bill comes to you.",
    ], ["Urgent care is given first", "Say if it was an accident"]),
    s("What a GP or urgent care clinic costs", [
      "Clinics charge visitors their casual, unsubsidised price. Te Kaika in Queenstown lists $200 for an overseas visitor, compared with $67 for an enrolled local adult. A North Shore clinic in Auckland listed $145 for a standard visit by someone who is not a resident.",
      "Urgent care clinics, sometimes called accident and medical clinics, take people without an appointment and open late. They are the right place for a cut that needs stitches or an ear infection on a Sunday. A phone or video appointment can be cheaper, and it saves the drive.",
    ], ["Queenstown GP: $200", "Ask for the casual or visitor price"]),
    s("Call Healthline before you drive anywhere", [
      "Healthline is free on 0800 611 116, at any hour. Nurses and paramedics listen to the symptoms and tell you whether to stay put, find a clinic, or go to hospital. You can send them a photo or video from your phone, and interpreters are available.",
      "Dial 111 instead for chest pain, trouble breathing, a severe allergic reaction, heavy bleeding or someone who will not wake up. The emergency numbers guide lists the rest.",
    ], ["Healthline: 0800 611 116", "Emergency: 111"]),
    s("Small towns and long distances", [
      "Large hospitals with every specialist are in the main cities. Places such as Te Anau, Wānaka, Twizel and Kaikōura have medical centres, and serious cases are taken by road or helicopter to a bigger hospital.",
      "If you have a condition that can flare up, plan your route with that in mind. Know the opening hours of the medical centre in the next town, and do not leave a worsening infection until you come out of a three day tramp.",
    ], ["Medical centres close at night", "Get infections seen before a long walk"]),
    s("Paying the bill and claiming it back", [
      "Ask for an itemised invoice and the clinical notes. Call your insurer's helpline as soon as a hospital stay looks likely, because they may pay the hospital directly and may insist on approving treatment that is not urgent.",
      "If the bill is more than you can pay, speak to the hospital's accounts team before you fly out and ask for a payment plan. Leaving without paying can cause trouble with a later visa application.",
    ], ["Call the insurer early", "Ask about a payment plan"]),
    s("Stay within reach of a clinic with KiwiCamping", [
      "When somebody in the van is not well, a holiday park in town beats the quiet bay. KiwiCamping has both on its map, along with the driving distance between them, so you can change tonight's stop without starting the whole plan again. It runs on iPhone.",
    ], ["Swap a remote night for a town", "Check the drive before dark"], undefined, true),
  ],
  faq,
  sources: [
    { label: "Health New Zealand: who can get publicly funded health services", url: "https://www.healthnz.govt.nz/hospitals-services/eligibility-subsidies/publicly-funded-health-services" },
    { label: "Health New Zealand: reciprocal health agreements", url: "https://www.healthnz.govt.nz/hospitals-services/eligibility-subsidies/reciprocal-health-agreements" },
    { label: "Health New Zealand: Healthline", url: "https://www.healthnz.govt.nz/online-phone-healthcare/healthline" },
    { label: "Healthpoint: Auckland City Hospital emergency department", url: "https://www.healthpoint.co.nz/public/emergency/emergency-department-auckland-te-toka-tumai/" },
    { label: "Healthpoint: Te Kaika Queenstown fees", url: "https://www.healthpoint.co.nz/gps-accident-urgent-medical-care/gp/te-kaika-queenstown/" },
    { label: "RNZ: emergency medical care in New Zealand", url: "https://www.rnz.co.nz/news/chinese/568664/what-you-need-to-know-about-emergency-medical-care-in-new-zealand" },
    { label: "ACC: if you're a visitor injured in New Zealand", url: "https://www.acc.co.nz/im-injured/what-we-cover/if-youre-a-visitor-injured-in-new-zealand" },
  ],
});
