import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/** No guide on what to do after a crash; gives the police deadlines, ACC and who pays for damage. Facts and pages: docs/growth/seasonal/car-accident-new-zealand-visitors-facts.md. */
export const faq = [
  ["What should I do after a car accident in New Zealand?", "Stop, check for injuries, call 111 if anyone is hurt, swap names, addresses and plate numbers, and take photos. Report an injury crash within 24 hours and tell your hire company the same day."],
  ["Is car insurance compulsory in New Zealand?", "No. The law does not make owners insure against damage, so some drivers have no cover. Injuries are dealt with by ACC. Hire vehicles come with basic insurance and an excess."],
  ["Do I have to call the police after a minor crash in New Zealand?", "Not if nobody is hurt and everyone has swapped details. If you damaged property and cannot find the owner, tell the police within 60 hours."],
  ["What is *555 in New Zealand?", "It is a free police number for urgent road problems that are not life-threatening, such as a breakdown or a crash without injuries that is blocking traffic. It works only from a mobile phone."],
  ["Who pays if a tourist causes an accident in New Zealand?", "ACC helps everyone who was injured. The driver, or the driver's insurance, pays for the damage. In a hire vehicle that is normally limited to the excess, if the rental agreement was followed."],
] as const;

export default a({
  slug: "car-accident-new-zealand-visitors",
  publishAt: "2027-02-19",
  title: "Car or Campervan Accident in New Zealand: What to Do and Who Pays",
  description: "What to do after a crash in New Zealand: when to call 111 or *555, the 24 hour rule for injuries, the 48 hour rule for damaged property, and who pays for the van.",
  category: "Rules & safety",
  region: "New Zealand",
  places: ["Road accidents", "Hire vehicles", "Police reports", "ACC"],
  imageAlt: "State Highway 73 curving past a yellow warning sign near Kumara, with bush-covered hills ahead",
  related: ["acc-cover-visitors-new-zealand", "campervan-hire-insurance-excess-new-zealand", "left-side-driving-new-zealand", "wildlife-livestock-road-safety-new-zealand", "overseas-driver-licence-new-zealand", "campervan-breakdown-roadside-assistance-new-zealand"],
  intro: "If you crash in New Zealand, stop, check for injuries and call 111 if anybody is hurt or the road is dangerous. Swap names, addresses and plate numbers, take photos and phone your hire company the same day. Injuries are looked after by ACC, whoever caused the crash. Damage is another matter, since car insurance is not compulsory here. The rules were read on police pages on 26 December 2026.",
  sections: [
    s("First: stop, look after people, make it safe", [
      "Every driver in a crash has to stop and find out if anyone is hurt. Dial 111 for injuries, a trapped person, a fire, or a vehicle blocking a lane on a bend. Many highways here have blind corners and no shoulder, so send someone back along the verge to slow the traffic if it is safe.",
      "If it is a small knock and everything still drives, pull off at the next wide spot. Do not stop on a one-lane bridge or just past a corner to discuss it.",
    ], ["Injury or danger: 111", "Get clear of corners and bridges"]),
    s("What to exchange and record", [
      "Each driver must give a name and address, and the owner's name and address if the vehicle belongs to someone else. Write down the plates, the insurer if there is one, and a phone number for any witness.",
      "Photograph the vehicles where they stopped, the road, the signs and any gravel or ice. Note the name of the road and the nearest place, because state highways can run for hundreds of kilometres. Keep your opinion on who was at fault for the insurer.",
    ], ["Names, addresses, plate numbers", "Photos of the road surface too"]),
    s("When the police need to know", [
      "New Zealand sets clear deadlines. If someone is injured, report it as soon as you can and no later than 24 hours after the crash. If you damaged a parked car, a fence or other property and the owner was not there, tell the owner within 48 hours. If you cannot find the owner, tell the police within 60 hours.",
      "A crash with no injuries where everybody has swapped details does not normally need a police report. Your hire company may want one anyway, so ask when you call.",
    ], ["Injury: within 24 hours", "Ask for the report number"], {
      caption: "Which number to use after a crash in New Zealand. New Zealand Police, read 26 December 2026.",
      head: ["Situation", "Call", "Deadline"],
      rows: [
        ["Someone is hurt, or there is danger", "111", "Straight away"],
        ["No injury, but the road is partly blocked", "*555 from a mobile", "Straight away"],
        ["Injury noticed or reported later", "105, or a police station", "Within 24 hours"],
        ["Damaged property, owner not there", "The owner", "Within 48 hours"],
        ["Damaged property, owner not found", "105, or a police station", "Within 60 hours"],
      ],
    }),
    s("Who pays when somebody is hurt", [
      "ACC helps with treatment for drivers, passengers, cyclists and walkers, including visitors, and it does not ask whose fault it was. Say at the hospital that it was a road crash so that the claim is lodged. An ambulance is covered if it takes you to treatment within 24 hours. For the parts of the bill that stay yours, see the ACC cover guide.",
      "You cannot sue the other driver for your injury, and they cannot sue you. If a driver was careless, police can still take that driver to court. ACC does not fly you home or pay for the rest of the trip, which is where your travel insurance comes in.",
    ], ["ACC covers both sides", "Fault still matters to the police"]),
    s("Who pays for the damage", [
      "In a hire van, you pay up to the excess for damage to the van and to other people's property, unless you bought it down to zero. The company may charge it even when the other driver was at fault and refund it when the money is recovered.",
      "Many cars on the road have no insurance at all, because the law does not require it. If one of them hits a van that you own, you may have to chase the driver yourself. Comprehensive cover saves you from that, and some third party policies pay for damage by an uninsured driver up to a limit.",
    ], ["The excess can be charged first", "The other driver may not be insured"]),
    s("Stock, wildlife and getting moving again", [
      "Hitting a sheep or a cow counts as damaging property, so find the farmer or tell the police. The road safety guide on wildlife and livestock covers how to avoid it and what to do for injured native birds.",
      "Do not accept a tow until you have rung the hire company, since it may only pay for its own provider. Before the van is taken away, collect your passports, medicines, chargers and warm clothes. In smaller places a replacement van can take a day or more to arrive.",
    ], ["Tell the farmer or the police", "Passports and medicines stay with you"]),
    s("Shorten the next leg with KiwiCamping", [
      "After a fright, nobody wants a four hour drive. KiwiCamping can show you the holiday parks and DOC campsites near where you are, and what happens to the rest of the trip if you stay an extra night. It is an iPhone app. For help on the road, use the numbers above.",
    ], ["Stay close and rest", "Move the later stops back"], undefined, true),
  ],
  faq,
  sources: [
    { label: "New Zealand Police: what to do after a minor car crash", url: "https://www.police.govt.nz/faq/what-should-i-do-if-ive-been-involved-in-a-minor-car-crash" },
    { label: "New Zealand Police: *555 and Roadwatch", url: "https://www.police.govt.nz/advice/driving-and-road-safety/report-road-incident-unsafe-driver" },
    { label: "ACC: if you're a visitor injured in New Zealand", url: "https://www.acc.co.nz/im-injured/what-we-cover/if-youre-a-visitor-injured-in-new-zealand" },
    { label: "Hato Hone St John: ambulance charges explained", url: "https://www.stjohn.org.nz/what-we-do/st-john-ambulance-services/about-emergency-ambulance-services/ambulance-charges-explained/" },
    { label: "Britz: liability reduction options", url: "https://www.britz.com/nz/en/travel-info/liability-reduction" },
  ],
});
