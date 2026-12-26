import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/** Emergency number searches had no guide; covers 111, 105, *555, Healthline and getting help without signal. Facts and pages: docs/growth/seasonal/emergency-numbers-new-zealand-facts.md. */
export const faq = [
  ["What is the emergency number in New Zealand?", "It is 111 for police, fire and ambulance. The call is free from any phone."],
  ["What is 105 in New Zealand?", "It is the police number for things that are not an emergency, such as a theft that is over or lost property. It works day and night, and you can also report online."],
  ["Does 911, 999 or 112 work in New Zealand?", "Do not rely on them. Dial 111, which works from any phone in the country."],
  ["Can I text 111 in New Zealand?", "Only if you have registered your phone with the police beforehand. The text service is for people who cannot hear or speak well on a call."],
  ["Can I call 111 without a signal?", "Your phone can use any network it finds, so try it. If there is no network at all, you need a locator beacon, a satellite device, or somebody who can go for help."],
] as const;

export default a({
  slug: "emergency-numbers-new-zealand",
  publishAt: "2027-02-25",
  title: "Emergency Numbers in New Zealand: 111, 105 and *555 Explained",
  description: "Dial 111 in New Zealand for police, fire or ambulance. When to use 105, *555 and Healthline, how to text 111, and how to get help from a campsite without signal.",
  category: "Rules & safety",
  region: "New Zealand",
  places: ["111", "105", "Healthline", "No phone signal"],
  imageAlt: "Snow-covered peaks above the empty Rees Valley near Glenorchy",
  related: ["esim-sim-card-phone-coverage-new-zealand-camping", "ambulance-helicopter-rescue-cost-new-zealand", "is-camping-in-new-zealand-safe", "hospital-doctor-costs-visitors-new-zealand", "car-accident-new-zealand-visitors", "campervan-breakdown-roadside-assistance-new-zealand"],
  intro: "The emergency number in New Zealand is 111, for police, fire and ambulance. It is free from any phone. For a crime that is over, use 105. For trouble on the road that is not life-threatening, dial *555 from a mobile. For health questions, nurses answer on 0800 611 116. Many campsites have no phone signal, so know what you would do there before you need it. The numbers were checked on 26 December 2026.",
  sections: [
    s("Which number for what", [
      "Dial 111 if someone could die or be badly hurt, if something is on fire, or if a crime is going on in front of you. If you are not certain, ring it anyway and let the operator decide. The other lines are for problems that can wait a little.",
      "Put them in your phone now. Searching for a number at the side of the road with one bar of signal is not the moment.",
    ], ["In doubt, dial 111", "Save the numbers today"], {
      caption: "Help numbers in New Zealand, read 26 December 2026.",
      head: ["Number", "Use it for", "Good to know"],
      rows: [
        ["111", "Police, fire or ambulance in an emergency", "Free from any phone"],
        ["105", "Crime that is over, lost property, crash reports", "Day and night, also online"],
        ["*555", "Breakdowns, crashes without injuries, blocked highways", "Mobiles only, free"],
        ["0800 611 116", "Healthline: nurses and paramedics", "Free, day and night, interpreters"],
        ["0800 500 222", "AA roadside help", "Members, or join on the spot"],
      ],
    }),
    s("What to say when you ring 111", [
      "The operator asks whether you want fire, ambulance or police. After that, give your location. A mobile sends its approximate position automatically, but that can be off by a long way in the hills, so say the campsite, the road and the nearest town too.",
      "Then say what happened, how many people are hurt and whether they are awake and breathing. Do not hang up first. If your English is limited, say the service and the name of your language.",
    ], ["Service, place, problem", "Let them end the call"]),
    s("Texting 111", [
      "You can text 111, but only after you register your phone with the police. The service was set up for people who are deaf or find it hard to hear or speak, and a text from a phone that is not registered will not get through. If you need it, register before the trip and not on the day.",
      "Everyone else should call. If you are hiding and cannot speak, stay on the line and listen, because the operator can give you instructions that do not need your voice.",
    ], ["Register before you travel", "A call is always faster"]),
    s("When there is no signal", [
      "Your phone will try any network for 111, so call even if you only see another company's bars. High ground, a lake shore or the last place you had reception are the best places to try.",
      "In real back country, carry a personal locator beacon. It sends an emergency signal by satellite, with no phone network needed, and you can hire one before a tramp. Some DOC huts have a radio, and wardens on Great Walks carry one in season. Newer phones may offer satellite messages, but confirm that yours works in New Zealand before you trust it. The phone coverage guide shows which networks reach further.",
    ], ["Try 111 on any network", "Take a beacon into the back country"]),
    s("Earthquakes, tsunamis and wild weather", [
      "Phones in the danger area can receive an Emergency Mobile Alert. It is loud, it comes without any app, and it tells you what to do. Read it, even at three in the morning.",
      "If you are camped by the sea and feel an earthquake that is long, or so strong that it is hard to stand, do not wait for an alert. Walk or drive inland or uphill straight away and stay there until you hear it is safe. For heavy rain, leave campsites beside rivers early. Low crossings go under first, and that can cut the only road out.",
    ], ["Long or strong quake: move uphill", "Leave river campsites early"]),
    s("Small jobs before you leave the city", [
      "Write the address or grid reference of each remote campsite on paper. Give someone your route and a time after which they should call the police. Charge a power bank and keep it for emergencies only.",
      "Make sure everyone in the group knows the plan, including children. A ten year old who can say where the van is parked is worth more than any gadget.",
    ], ["A route and a deadline with someone", "Teach children 111"]),
    s("Know where you are with KiwiCamping", [
      "The hardest question in an emergency call is often the simplest: where are you? KiwiCamping keeps tonight's campsite, with its name and place on the map, at the top of your trip. It cannot reach the emergency services for you. It is available for iPhone.",
    ], ["Learn the campsite's full name", "Note the nearest town"], undefined, true),
  ],
  faq,
  sources: [
    { label: "New Zealand Police: 111 emergency calls", url: "https://www.police.govt.nz/contact-us/111-police-emergency" },
    { label: "New Zealand Police: *555 and Roadwatch", url: "https://www.police.govt.nz/advice/driving-and-road-safety/report-road-incident-unsafe-driver" },
    { label: "Health New Zealand: Healthline", url: "https://www.healthnz.govt.nz/online-phone-healthcare/healthline" },
    { label: "Beacons New Zealand", url: "https://www.beacons.org.nz/" },
    { label: "Get Ready: tsunami", url: "https://getready.govt.nz/emergency/tsunami" },
  ],
});
