import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/** Town guide for Waihī Beach: uncovered demand beside the freedom camping guide (Google Trends, 28 Dec 2026). Facts and pages: docs/growth/seasonal/camping-in-waihi-beach-facts.md. */
export const faq = [
  ["Where can you camp right on Waihī Beach?", "Tasman's Waihi Beach and Beachaven camps are both beside the sand. Bowentown Beach Holiday Park is at the southern end between ocean and harbour."],
  ["Which campground has hot pools near Waihī Beach?", "Athenree Hot Springs and Holiday Park, about 12 minutes away by car, with mineral pools for people staying there."],
  ["Can you freedom camp at Waihī Beach in summer?", "Only at the sites that stay open. The Esplanade and Pohutukawa Park are shut from Labour weekend to Easter, and Brighton Reserve from mid December to 10 February."],
  ["How much is Dickey Flat campsite?", "$10 an adult and $5 a child per night. There is no power or shower."],
  ["Are dogs allowed at Waihī Beach campgrounds?", "Not at Tasman's Waihi Beach camp. Athenree takes them by arrangement and Dickey Flat allows them on a lead."],
] as const;

export default a({
  slug: "camping-in-waihi-beach",
  publishAt: "2027-01-15",
  title: "Camping in Waihī Beach 2027: Bowentown, Athenree and the Gorge",
  description: "Camping in Waihī Beach: beachfront parks, hot pools at Athenree, DOC's Dickey Flat at $10 an adult, and which council spots close to vans from Labour weekend to Easter.",
  category: "Camping guides",
  region: "Bay of Plenty",
  places: ["Waihī Beach", "Bowentown", "Athenree", "Karangahake Gorge", "Waihī", "Dickey Flat"],
  imageAlt: "Anzac Bay at Bowentown, a small sandy cove below a bush-covered headland at the south end of Waihī Beach",
  related: ["freedom-camping-waihi-beach", "camping-in-coromandel", "camping-tauranga-mount-maunganui-papamoa", "auckland-to-tauranga-drive-guide", "freedom-camping-whangamata", "hot-pools-hot-springs-camping-new-zealand"],
  hubs: ["camping/bay-of-plenty"],
  intro: "Waihī Beach is nine kilometres of surf with a harbour at one end and a gold mining gorge up the road. Stay at the northern end for the village, at Bowentown for fishing and calm water, or at Athenree if you want to finish the day in a mineral pool. Tents on a budget should head inland to DOC's Dickey Flat, $10 an adult beside a swimming hole.",
  sections: [
    s("Four places to stay and who they suit", [
      "The village end has cafes, the surf club and the walk to Orokawa Bay. Bowentown, at the southern tip, faces both the ocean and Tauranga Harbour, so there is always a side out of the wind. Athenree is across the inlet, quiet and flat, with warm pools on site.",
      "The gorge is the odd one out: no beach, cool river, old tunnels and bike trails. Mix one night there with two at the coast.",
    ], ["Village: walk to everything", "Bowentown: two coasts", "Athenree: warm pools", "Gorge: rivers and tunnels"], {
      caption: "From Waihī Beach village by car without stops, from OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded.",
      head: ["Place", "Distance", "Driving time"],
      rows: [
        ["Bowentown", "About 7 km", "About 10 min"],
        ["Athenree", "About 8 km", "About 12 min"],
        ["Waihī town", "About 11 km", "About 15 min"],
        ["Dickey Flat", "About 23 km", "About 25 min"],
        ["Paeroa", "About 33 km", "About 35 min"],
        ["Tauranga", "About 56 km", "About 55 min"],
        ["Hamilton", "About 104 km", "About 1 h 35 min"],
      ],
    }),
    s("Holiday parks on the beach", [
      "Tasman Holiday Parks runs two camps a few steps from the sand, Waihi Beach near the village and Beachaven further along. The first one does not take pets. Bowentown Beach Holiday Park is the pick for boaties, since the ramp and the harbour entrance are next door.",
      "None of them publishes one simple price for the summer. Rates move with the date, so ask for the nightly total with your real headcount.",
    ], ["No pets at the Waihi Beach camp", "Bowentown for boats", "Get a dated quote"]),
    s("Hot pools at Athenree", [
      "Athenree Hot Springs has its own mineral pools for the people staying there. Dogs are allowed on site by arrangement. The park has run longer-stay deals on sites, such as four nights for the price of three, so it is worth asking what applies to your dates.",
      "It is on the harbour, not the ocean. Kayaks and oyster-eaters do well here and surfers will be driving.",
    ], ["Pools for guests", "Dogs by arrangement", "Ask for longer-stay deals"]),
    s("DOC's Dickey Flat in the Karangahake Gorge", [
      "The campsite is at the end of a narrow road off the Waitawheta valley. It has 35 non-powered places on grass by the stream, non-flush toilets, stream water to treat and no showers. Adults are $10, children $5, and dogs may stay on a lead. A liquor ban applies all year. It is listed for cars, so check the road before you bring anything large.",
      "From your tent you can walk through an unlit mining tunnel to the Windows Walk. Take a torch each and keep small hands held near the drop-offs.",
    ], ["$10 adult, $5 child", "No alcohol, all year", "Better for cars than big vans"], {
      caption: "DOC and council options near Waihī Beach, read on 28 December 2026.",
      head: ["Option", "Cost", "Who can use it", "Limit"],
      rows: [
        ["Dickey Flat (DOC)", "$10 adult, $5 child", "Tents and small vehicles", "35 sites"],
        ["Western Bay marked sites", "Free", "Green warrant vehicles", "3 nights in 4 weeks"],
        ["TECT Park", "Free", "Tents and vans", "2 nights in 4 weeks"],
      ],
    }),
    s("Free van sites and their summer closures", [
      "Western Bay of Plenty District has 46 marked places for vehicles with the green self-contained warrant, and you may spend three nights in any four weeks. Waihī Beach's best ones shut when you most want them. The Esplanade and Pohutukawa Park close from the end of Labour weekend to the end of Easter weekend, and Brighton Reserve closes from the third weekend of December to 10 February.",
      "Miss that and it is a $400 fine. Tents are only accepted at TECT Park, inland towards Rotorua. The guide to freedom camping in Waihī Beach has each site.",
    ], ["Green warrant only", "Beachfront closed in summer", "Tents: TECT Park only"]),
    s("Orokawa Bay and other good days", [
      "Walk over the headland from the north end to Orokawa Bay, 45 minutes each way through pōhutukawa and nīkau. There are no lifeguards there and the shore drops steeply, so paddle rather than swim.",
      "At Waihī town, stand on the edge of the Martha Mine pit, then ride the Hauraki Rail Trail through the gorge. Fish and chips on the Bowentown trig at sunset finishes it off.",
    ], ["Orokawa: 45 min each way", "Rail Trail through the gorge"]),
    s("Map your Waihī Beach stay in KiwiCamping", [
      "The gorge and the beach are under half an hour apart, and KiwiCamping shows both with their weather. When a northeasterly closes in on the coast, Dickey Flat is a decent escape. When the stream is up after rain, turn back to the beach.",
      "Use it to spot the nearest dump station before you leave Waihī too. It is made for iPhone.",
    ], ["Coast and gorge weather", "Find a dump station first"], undefined, true),
  ],
  faq,
  sources: [
    { label: "Western Bay of Plenty District Council: camping and freedom camping", url: "https://www.westernbay.govt.nz/recreation/camping-and-freedom-camping" },
    { label: "DOC: Dickey Flat Campsite", url: "https://www.doc.govt.nz/link/19cc973673014c7c839e16168f992ad1.aspx" },
    { label: "Athenree Hot Springs and Holiday Park", url: "https://www.athenreehotsprings.co.nz/" },
    { label: "Bowentown Beach Holiday Park", url: "https://www.bowentown.co.nz/" },
    { label: "OSRM routing on OpenStreetMap data (computed 28 December 2026)", url: "https://project-osrm.org/" },
  ],
});
