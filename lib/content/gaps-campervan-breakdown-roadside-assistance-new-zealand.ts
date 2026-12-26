import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/** No guide on breakdowns; gives AA prices for visitors, the free overseas club card and what hire firms leave out. Facts and pages: docs/growth/seasonal/campervan-breakdown-roadside-assistance-new-zealand-facts.md. */
export const faq = [
  ["Who do I call if my campervan breaks down in New Zealand?", "Call the hire company if it is a rental. For your own van, call the AA on 0800 500 222 or your insurer's roadside number. Call 111 if you are in danger."],
  ["Can tourists use AA roadside assistance in New Zealand?", "Yes. Members of many overseas motoring clubs get a free temporary card for up to six months. Others can pay $99 for six months at an AA Centre, or join from the roadside for $209 to $219."],
  ["How much does AA membership cost in New Zealand?", "A standard membership starts at $89, with a wait of 24 hours before you can use it. Joining when you have already broken down costs a visitor $209 in Auckland and $219 in the rest of the country."],
  ["Does campervan hire include roadside assistance in New Zealand?", "It includes help with mechanical faults. Flat tyres, lost keys, flat batteries and empty tanks often cost extra unless you bought a higher pack."],
] as const;

export default a({
  slug: "campervan-breakdown-roadside-assistance-new-zealand",
  publishAt: "2027-02-22",
  title: "Campervan Breakdown in New Zealand: Who to Call and What It Costs",
  description: "What to do when a campervan breaks down in New Zealand, AA prices to join at the roadside from $209, free help for overseas club members, and what hire firms charge for.",
  category: "Rules & safety",
  region: "New Zealand",
  places: ["Roadside assistance", "AA membership", "Hire campervans", "Remote roads"],
  imageAlt: "A narrow bend with a yellow bridge sign between tree ferns and thick bush on State Highway 43, the Forgotten World Highway",
  related: ["campervan-hire-insurance-excess-new-zealand", "wof-registration-campervan-new-zealand", "buying-a-campervan-new-zealand-working-holiday", "one-lane-bridges-gravel-roads-new-zealand", "emergency-numbers-new-zealand", "car-accident-new-zealand-visitors"],
  intro: "When a hire campervan breaks down in New Zealand, call the company's roadside number before anyone else. If the van is yours, the AA answers day and night on 0800 500 222, and visitors who are not members can join from the roadside for $209 in Auckland or $219 elsewhere. Members of many overseas motoring clubs get help free for six months. Prices were read on 26 December 2026.",
  sections: [
    s("Get the van out of danger", [
      "Roll as far left as you can, past the corner and off the bridge if there is any speed left. Turn on the hazard lights. If the van is stuck where traffic can hit it, get everybody out on the side away from the road and call 111.",
      "For a breakdown that is a hazard but not an emergency, dial *555 from a mobile. It is free, and the police can warn other drivers.",
    ], ["Hazard lights on", "Stuck in a live lane: 111", "Blocking the road: *555"]),
    s("What AA help costs", [
      "The AA covers the person, not the vehicle, so your membership works in a friend's car or a van you bought yesterday. A normal membership starts at $89, but you have to wait 24 hours before you can use it. Joining at the roadside costs more because help comes straight away.",
      "If you are travelling for several months in your own van, join before you need it. It costs less than half the price of doing it on the side of the road.",
    ], ["Join a day before the trip", "It follows you, not the van"], {
      caption: "Ways to get AA roadside help in New Zealand, read 26 December 2026.",
      head: ["Who you are", "What you pay", "When it starts"],
      rows: [
        ["New standard member", "From $89", "After 24 hours"],
        ["Visitor joining at the roadside in Auckland", "$209", "Straight away"],
        ["Visitor joining at the roadside elsewhere", "$219", "Straight away"],
        ["Member of an overseas FIA club, here for less than six months", "Free with your club card or letter", "Once you have the temporary card"],
        ["Other overseas visitors, at an AA Centre", "$99 for six months", "Ask at the centre"],
      ],
    }),
    s("Do you belong to a club at home?", [
      "Many national motoring clubs are part of the FIA network, including the big ones in Germany, the Netherlands, Australia and the United States. The AA gives their members a temporary card for stays of up to six months at no cost. Take your membership card or a letter from the club to an AA Centre when you arrive.",
      "It takes ten minutes in a city and is hard to arrange from a lay-by in Haast. If your club is not on the list, the visitor subscription is $99 for six months.",
    ], ["Bring the card or a letter", "Do it in your first city"]),
    s("What hire companies charge you for", [
      "Your hire price includes help with a mechanical fault. It does not usually include a problem you caused. Britz, for example, puts lockouts, jump starts, changing a flat tyre and fuel delivery in its most expensive pack, and gets you to pay for pulling a bogged van out whatever cover you have.",
      "Ask for the after-hours number and store it. Then ask what happens after 24 hours without the van, and whether a motel is included. If the answer is no, a travel policy with travel delay cover may help.",
    ], ["A bogged van is always your cost", "Ask about the 24 hour rule"]),
    s("Remote roads", [
      "Some of the best campsites are on roads where a tow truck is hours away. The Forgotten World Highway, Molesworth, the Catlins and the road past Glenorchy all have long parts with no signal. Tell someone where you are going, carry water, food and warm clothes, and stay with the van if it stops.",
      "Tow trucks charge for distance once you pass the limit in your cover. A tow from a DOC campsite up a gravel valley can cost more than the campsite, the fuel and the membership together.",
    ], ["Stay with the van", "Know your free towing distance"]),
    s("Keep it from happening", [
      "Cold nights kill tired batteries, so do not run the fridge and lights from the starter battery. Check oil, coolant and tyre pressure once a week. On long descents, change down a gear and give the brakes a rest. If they smell hot, pull over and let them cool.",
      "If you bought the van, a fresh warrant of fitness is not a mechanical check. Have a mechanic look at it before you cross to the other island, because the ferry queue is a bad place for it to stop.",
    ], ["Weekly oil, coolant and tyres", "Use low gears downhill"]),
    s("Have a plan B for tonight in KiwiCamping", [
      "A morning at a workshop changes where you will sleep. In KiwiCamping you can look for a campsite or holiday park near the garage and see what the rest of the route looks like with a day less. The app is for iPhone, and it does not call roadside help.",
    ], ["Find a park near the garage", "Cut a stop, not the sleep"], undefined, true),
  ],
  faq,
  sources: [
    { label: "AA: roadservice breakdown assistance", url: "https://www.aa.co.nz/membership/roadservice-breakdown-assistance/" },
    { label: "AA: overseas club members", url: "https://www.aa.co.nz/membership/benefits-and-discounts/international-visitor-reciprocal-club-members/" },
    { label: "New Zealand Police: *555 and Roadwatch", url: "https://www.police.govt.nz/advice/driving-and-road-safety/report-road-incident-unsafe-driver" },
    { label: "Britz: liability reduction options", url: "https://www.britz.com/nz/en/travel-info/liability-reduction" },
  ],
});
