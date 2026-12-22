import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Fishing licences for campers, written 23 December 2026. Licence prices and rules are from Fish & Game, DOC and
 * MPI pages in `sources`; see docs/growth/seasonal/fishing-licence-camping-new-zealand-facts.md.
 */
export const faq = [
  ["Do you need a fishing licence in New Zealand?", "Not for the sea. You do need one for freshwater sports fish such as trout and salmon, from Fish & Game, or from DOC in the Taupō fishing district."],
  ["How much is a fishing licence in New Zealand for a tourist?", "A Fish & Game non-resident licence is $39 for a day or $273 for the 2026/27 season for an adult. In the Taupō district DOC charges visitors $89 for a week or $169 for a season, with a 24-hour adult licence at $23."],
  ["Do children need a fishing licence?", "Yes for trout and salmon. A resident child aged 11 and under gets a free Fish & Game licence but still has to hold it, a resident aged 12 to 17 pays $31 for the season or $6 for a day, and visiting children pay $52 for the season or $24 for a day."],
  ["Can I buy a fishing licence online?", "Yes. Fish & Game sells licences online, at its regional offices and through agents such as fishing and outdoor stores, and DOC sells Taupō licences through its own online store."],
  ["Does one licence cover the whole country?", "A Fish & Game licence other than the Local Area one covers every region except the Taupō district, which needs DOC's licence. Some rivers and North Canterbury and Central South Island sea-run salmon need an extra licence on top."],
] as const;

export default a({
  slug: "fishing-licence-camping-new-zealand",
  publishAt: "2027-01-31",
  title: "Fishing Licence NZ 2027: Who Needs One, What It Costs and Where to Camp",
  description: "You need no licence to fish the sea in New Zealand. For trout and salmon it is $25 a day for residents and $39 for visitors, and Taupō has its own. Rules and camps by the water.",
  category: "Rules & safety",
  region: "New Zealand",
  places: ["Lake Taupō", "Lake Ōkāreka", "Lake Rerewhakaaitu", "Lake Rotoiti", "Uretiti Beach", "Waikawau Bay", "Maitai Bay"],
  imageAlt: "Two anglers seen from behind fishing from a small wooden jetty on Parkinsons Lake near Waiuku, with cabbage trees and green hills behind",
  related: ["camping-in-taupo", "freedom-camping-taupo", "camping-in-rotorua", "lakeside-camping-south-island", "best-beach-campsites-new-zealand", "doc-campsites-new-zealand-guide", "doc-campsite-pass-new-zealand", "freedom-camping-rules-new-zealand"],
  hubs: ["camping"],
  officialLink: { domain: "fishandgame.org.nz", url: "https://www.fishandgame.org.nz/freshwater-fishing-in-new-zealand/fishing-licences-and-regulations/general-fishing-licence-info/" },
  intro:
    "You need no licence to fish the sea in New Zealand, but you do need one for trout, salmon and other sports fish in lakes and rivers. A day costs $25 for a resident adult and $39 for a visitor, and the Taupō fishing district has its own licence from DOC.",
  sections: [
    s("Do you need a fishing licence in New Zealand?", [
      "It depends on the water. Fishing in the sea needs no licence, although bag limits, size limits and closures still apply. Fishing for sports fish in lakes and rivers needs a licence for everyone of any age, either their own or a family licence with the main holder there.",
      "Fish & Game sells the licence for most of the country. The Lake Taupō district is run by DOC and a Fish & Game licence does not work there. Fishing on the wrong licence counts the same as fishing with none.",
      "Carry the licence whenever you are fishing or carrying assembled gear, and show it if a ranger asks. A PDF on your phone is fine if you also carry photo ID. A licence does not let you cross private land, so ask the owner before you walk through a farm to a river.",
    ], ["Sea: no licence", "Lakes and rivers: licence", "Taupō: DOC licence"]),
    s("Fishing licence cost for 2026/27", [
      "A whole season costs a resident adult $158 and a visitor $273, and runs to 30 September 2027. A visitor, or non-resident, can only choose a day or the whole season, while residents also get three-day, nine-day, family and one-region options.",
      "Resident means a New Zealand citizen, or someone on a residence, student or work visa who has lived here for at least six of the 12 months before buying and whose main home is here. Age is taken on 1 October, so a child who turns 12 in November still counts as 11 for the season.",
    ], ["Season ends 30 September 2027", "Visitors: day or season", "Age counts on 1 October"], {
      caption: "Fish & Game licences for the 2026/27 season, read on 23 December 2026. Juniors are 12 to 17 and children 11 and under.",
      head: ["Licence", "Resident", "Visitor (non-resident)"],
      rows: [
        ["Adult, one day", "$25", "$39"],
        ["Adult, three days", "$57", "Not sold"],
        ["Adult, nine days", "$111", "Not sold"],
        ["Adult, whole season", "$158", "$273"],
        ["Adult, one region, whole season", "$127", "Not sold"],
        ["Family, whole season", "$207", "Not sold"],
        ["Junior, one day", "$6", "$24"],
        ["Junior, whole season", "$31", "$52"],
        ["Child, whole season", "Free", "$52"],
      ],
    }),
    s("Which licence to buy for a camping trip", [
      "Count your fishing days, not your camping nights. A resident with a long weekend should buy the three-day licence at $57, since three single days cost $75, and for six to nine days in a row the $111 nine-day licence is the one. Two adults on a long weekend pay $114 between them.",
      "A visitor should buy single days until about a week of fishing, because seven days at $39 comes to $273, the price of the season. Two visiting adults who fish three days pay $234 in day licences.",
      "A resident couple with one to four children or grandchildren under 18 gets the family licence at $207. The one-region licence at $127 suits a resident who only fishes near home, and it is no use once you cross the boundary. Licences cannot be refunded.",
    ], ["Long weekend: three-day licence", "Visitor: days up to about a week", "No refunds"]),
    s("Fishing licence for Lake Taupō", [
      "Buy a DOC Taupō licence for Lake Taupō and the rivers that run into it, which includes the Tongariro. The district also takes in the Waikato River down to Huka Falls, Lake Kuratau, Moawhango and Otamangakau.",
      "A 24-hour licence is $23 for an adult and $5 for a child. A week is $49, or $89 for a non-resident, and a season is $105, or $169 for a non-resident, $90 for a senior, $13.50 for a child and $159 for a family with up to four children. The season runs from 1 July to 30 June, and child here means under 18 on 1 July.",
      "Licences are sold through DOC's online store, so buy before you drive somewhere with no reception. Lake Rotoaira has its own licence. Our camping in Taupō guide covers where to stay, and freedom camping in Taupō covers the free and cheap spots.",
    ], ["Includes the Tongariro River", "Buy online before you go", "Rotoaira is separate"]),
    s("Designated waters and sea-run salmon", [
      "A few rivers and the sea-run salmon fisheries need a second licence on top of a whole-season one. Designated waters are a small set of pressured, mostly backcountry rivers in the Wellington, Nelson/Marlborough, West Coast, North Canterbury, Otago and Southland regions.",
      "A resident pays $5 for a season's designated waters licence for a region. A visitor pays $40 for each day on one of those rivers, up to five days a region, and needs the season licence first.",
      "In North Canterbury and Central South Island, anyone fishing for sea-run salmon also needs the $5 sea-run salmon licence. For 2026/27 you may keep one sea-run salmon for the whole season, and once you have, you stop fishing for salmon.",
    ], ["Needs a whole-season licence", "Visitors: $40 a day", "One sea-run salmon a season"]),
    s("Sea fishing: no licence, but rules", [
      "Check the rules for the area you are in every time, because they differ around the coast and change often. MPI's NZ Fishing Rules app for iPhone and Android, and its area pages, give the daily limits, minimum sizes and closures.",
      "Closures catch campers out. Blue cod in the Marlborough Sounds may not be taken from 1 September to 10 January each year, and Maitai Bay on the Karikari Peninsula is under a rāhui, so no fishing or seafood gathering there even though DOC has a campsite on the beach. Before collecting shellfish, check MPI's list of places where it is unsafe, and remember it is illegal to sell or swap your catch.",
    ], ["Check the area's limits each trip", "No fishing at Maitai Bay", "Never sell your catch"]),
    s("Campsites to fish from", [
      "Choose Lake Ōkāreka or Lake Rerewhakaaitu near Rotorua for lake fishing close to the tent, Lake Rotoiti for a boat in the Nelson Lakes, and Uretiti or Waikawau Bay for the surf, where you need no licence. DOC's fees are per adult, and two people pay double.",
      "Lake Ōkāreka is 15 minutes from Rotorua, needs a Fish & Game Eastern licence and has no room for vehicles over 6 m. Rerewhakaaitu has good fishing but take your own drinking water. At Lake Rotoiti, West Bay opens from late November to the end of April, and Kerr Bay next to St Arnaud is open all year with powered sites at $30 an adult in summer.",
      "Book DOC camps early for summer. Children aged 5 to 17 pay half the adult rate at the camps below, and dogs are not allowed at the Rotorua lake camps. Our lakeside camping in the South Island and beach campsite guides have more.",
    ], ["Ōkāreka: 6 m vehicle limit", "Book for summer", "Surf camps need no licence"], {
      caption: "DOC campsites beside fishing water, adult fees a night read on 23 December 2026. Peak rates can apply in summer.",
      head: ["Campsite", "Water", "Adult a night"],
      rows: [
        ["Rerewhakaaitu, Brett Road", "Lake Rerewhakaaitu, trout licence", "$15"],
        ["Lake Ōkāreka", "Lake Ōkāreka, trout licence", "$18"],
        ["West Bay", "Lake Rotoiti, boat ramp", "$20"],
        ["Kerr Bay", "Lake Rotoiti, boat ramp", "$27 in summer, $30 powered"],
        ["Uretiti Beach", "Surf beach, Northland", "$18"],
        ["Waikawau Bay", "Beach and estuaries, Coromandel", "$18, or $20 from 26 December to 8 February"],
      ],
    }),
    s("Whitebait and cleaning your gear", [
      "Whitebait are young native fish, not sports fish, so what matters is DOC's season rather than a Fish & Game licence. It runs from 1 September to 30 October, and taking whitebait at any other time is prohibited.",
      "Check, Clean, Dry everything that touches the water each time you move between lakes and rivers, so you do not carry weed and algae from one camp to the next. Clean it, and let gear dry to the touch inside and out, then leave it another 48 hours before you use it again. Boats and kayaks need the same, including any spot where water pools.",
    ], ["Whitebait: 1 September to 30 October", "Check, Clean, Dry between waterways", "Dry for 48 hours"]),
    s("Finding fishing camps with KiwiCamping", [
      "KiwiCamping shows DOC campsites and holiday parks on a map, so you can find the ones beside a lake or beach before you decide where to fish. Save them as stops in a trip, keep your licence dates in the notes and check the forecast for each.",
      "It does not sell licences or list fishing rules, so buy from Fish & Game or DOC and check MPI for the sea. It is an iPhone app.",
    ], ["Camps by the water on one map", "Licence dates in your notes", "Buy licences at source"], undefined, true),
  ],
  faq,
  sources: [
    { label: "Fish & Game: general fishing licence information", url: "https://www.fishandgame.org.nz/freshwater-fishing-in-new-zealand/fishing-licences-and-regulations/general-fishing-licence-info/" },
    { label: "Fish & Game: buy a 2026/27 fishing licence", url: "https://fishandgame.eslltd.co.nz/shop/Fishing%202026%2F27" },
    { label: "Fish & Game: designated waters licence", url: "https://www.fishandgame.org.nz/freshwater-fishing-in-new-zealand/fishing-licences-and-regulations/special-licence-options/designated-waters-licence/" },
    { label: "Fish & Game: 2026/27 sea-run salmon season", url: "https://www.fishandgame.org.nz/freshwater-fishing-in-new-zealand/fishing-licences-and-regulations/sea-run-salmon/20262027-sea-run-salmon-season/" },
    { label: "Fish & Game: sea-run salmon questions", url: "https://www.fishandgame.org.nz/freshwater-fishing-in-new-zealand/fishing-licences-and-regulations/sea-run-salmon/faqs-for-sea-run-salmon-anglers/" },
    { label: "Fish & Game: Check Clean Dry", url: "https://www.fishandgame.org.nz/freshwater-fishing-in-new-zealand/fishing-knowledge-hub/check-clean-dry/" },
    { label: "DOC: Taupō fishing licences and fees", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/central-north-island/places/taupo-trout-fishery/other-pages/licences/" },
    { label: "DOC: whitebaiting", url: "https://www.doc.govt.nz/parks-and-recreation/things-to-do/fishing/whitebaiting/" },
    { label: "MPI: fishing rules", url: "https://www.mpi.govt.nz/fishing-aquaculture/recreational-fishing/fishing-rules" },
    { label: "MPI: Challenger area fishing rules", url: "https://www.mpi.govt.nz/fishing-aquaculture/recreational-fishing/fishing-rules/challenger-fishing-rules" },
    { label: "DOC: Maitai Bay Campsite", url: "https://www.doc.govt.nz/maitai" },
    { label: "DOC: Lake Ōkāreka Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/bay-of-plenty/places/lake-okareka-scenic-reserve/things-to-do/lake-okareka-campsite/" },
    { label: "DOC: Rerewhakaaitu, Brett Road Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/bay-of-plenty/places/lake-rerewhakaaitu-recreation-reserve/things-to-do/rerewhakaaitu-brett-road-campsite/" },
    { label: "DOC: West Bay Campsite", url: "https://www.doc.govt.nz/westbaycampsite" },
    { label: "DOC: Kerr Bay Campsite", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/nelson-tasman/places/nelson-lakes-national-park/things-to-do/campsites/kerr-bay-campsite/" },
    { label: "DOC: Uretiti Beach Campsite", url: "https://www.doc.govt.nz/uretiti" },
    { label: "DOC: Waikawau Bay Campsite", url: "https://www.doc.govt.nz/waikawaucampsite" },
  ],
});
