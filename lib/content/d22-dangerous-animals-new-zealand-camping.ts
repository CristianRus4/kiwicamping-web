import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * Dangerous animals for campers, written 22 December 2026. Animal facts from DOC and Health NZ; every piece
 * of health advice is from Health NZ, the National Poisons Centre or DOC. Facts file:
 * docs/growth/seasonal/d22-three-guides-2026-12-22-facts.md.
 */
export const faq = [
  ["Does New Zealand have snakes?", "Not on land. DOC says New Zealand has no native land snakes and there is no evidence of established wild populations of snakes on land. Sea snakes occasionally wash up on the coast; they are protected, and DOC asks you to keep yourself and your dogs well away and call 0800 362 468."],
  ["Is there anything deadly that a camper might meet?", "Very little. The only venomous spiders are the katipō and the redback, bites from both are extremely rare, and hospitals can treat them. The things that actually bother campers are wasp stings, sandfly bites and the sea."],
  ["Are white-tailed spiders dangerous?", "No. Health NZ says their bites are not considered poisonous to humans and can be painful, with swelling, redness and itching that go away. It says a study found no evidence linking them to skin ulcers, and to see a healthcare provider if the bite is very red, painful, blisters or looks infected."],
  ["Are sharks a problem at New Zealand beaches?", "Most sharks and rays are harmless, according to DOC. If you see a shark 1.8 m or longer, DOC says to treat it as potentially dangerous, stay calm, get out of the water and tell the lifeguards."],
  ["Who do I call after a bite or sting?", "Call the National Poisons Centre on 0800 764 766 for first aid and treatment advice, and call 111 for an ambulance if there is difficulty breathing, swelling of the face or throat, or signs of shock."],
] as const;

export default a({
  slug: "dangerous-animals-new-zealand-camping",
  publishAt: "2027-01-07",
  title: "Are There Dangerous Animals in New Zealand? Snakes, Spiders, Sharks and Sandflies",
  description: "New Zealand has no land snakes and only two rare venomous spiders. What each animal can do to a camper, where you meet it and what to do, with advice from Health NZ, DOC and the National Poisons Centre.",
  category: "Rules & safety",
  region: "New Zealand",
  places: ["Snakes", "Spiders", "Sharks", "Sandflies", "Wasps", "Sea lions", "Health safety"],
  imageAlt: "A female katipō spider, black with an orange-red marking on its abdomen, in a web in dry bark beside a dead grasshopper",
  related: ["sandflies-new-zealand-camping", "kea-and-wildlife-encounters-new-zealand", "wildlife-livestock-road-safety-new-zealand", "is-camping-in-new-zealand-safe", "earthquake-tsunami-camping-new-zealand", "kaikoura-wildlife-and-diving", "best-time-camping-new-zealand", "doc-huts-new-zealand-guide"],
  intro:
    "New Zealand has no snakes on land, and the animals most likely to trouble a camper are small: wasps, sandflies, and two venomous spiders that almost nobody meets. The sea needs more thought than the bush, because of jellyfish, the odd shark and sea lions on South Island beaches. None of it should stop a trip, and for each animal below there is one thing to know and one thing to do, with first aid taken from Health NZ, the National Poisons Centre and DOC.",
  sections: [
    s("The short list, animal by animal", [
      "Most of the animals below are a nuisance or a rare risk. Use the table to see which ones apply to the place you are camping, then read the section for what to do.",
    ], undefined, {
      caption: "From pages on DOC, Health NZ and the National Poisons Centre sites, read on 22 December 2026.",
      head: ["Animal", "Where you meet it", "How serious", "What to do"],
      rows: [
        ["Snakes", "Not on land; sea snakes wash ashore very rarely", "No land snakes", "Keep yourself and dogs away from a sea snake and call 0800 362 468"],
        ["Katipō spider", "Coastal sand dunes", "Venomous; bites extremely rare", "Wash, cool with wrapped ice, call 0800 764 766 or 111"],
        ["Redback spider", "Central Otago only", "Venomous; bites extremely rare", "Same first aid; hospitals can treat it"],
        ["White-tailed spider", "Houses", "Painful at worst; not poisonous", "Clean the bite, wrapped ice, see a provider if it worsens"],
        ["Wasps", "Campsites and beech forest", "Painful; allergic reactions can be serious", "Leave nests alone; 111 for anaphylaxis"],
        ["Sandflies", "Water and bush, dawn and dusk", "Itchy; carry no disease here", "Cover up, repellent, do not scratch"],
        ["Sharks and jellyfish", "Sea and beaches", "Mostly harmless; large sharks rare", "Leave the water calmly; hot water for stings"],
        ["Sea lions and fur seals", "South Island sandy beaches (sea lions) and rocky shores (fur seals)", "Can bite if cornered", "Keep 20 m away, dogs on a lead"],
      ],
    }),
    s("Snakes: none on land", [
      "DOC states that New Zealand does not have any native terrestrial snake species, and that there is no evidence of established wild populations of snakes on land. The only reptiles here are geckos, skinks and the tuatara, and none is a danger to people.",
      "Sea snakes and kraits do occasionally arrive on ocean currents or after big storms in the Tasman and Pacific. DOC says they are highly venomous but generally docile unless disturbed, that there is no record of anyone in New Zealand being bitten, and that it is illegal to kill, harass or possess one. If you find one, keep yourself and any dogs well away and call 0800 DOC HOT (0800 362 468). If anyone is bitten, seek medical attention immediately, and the National Poisons Centre also answers on 0800 764 766.",
    ], ["No snakes in the bush or the campsite", "A sea snake is a call to DOC, not a job for you", "Keep dogs away from anything on the dunes"]),
    s("Spiders: katipō, redback and white-tailed", [
      "Health NZ lists three spiders to avoid: the katipō, the redback and the white-tailed spider. The katipō and the redback are the only venomous spiders in New Zealand, only adult females can bite, and bites from both are extremely rare. Health NZ says the redback is limited to Central Otago. DOC describes the katipō as a coastal sand-dune specialist, so it is a spider of the dunes, not of campsite grass or your tent.",
      "A katipō bite causes pain that spreads and grows, sweating, abdominal cramps and difficulty breathing. A redback bite feels like a pinprick and can bring redness, pain, sweating, stomach pain, aches, nausea and a faster heart rate, usually soon after, and Health NZ says serious reactions are uncommon and not likely in less than 3 hours. Mild symptoms can generally be managed at home with paracetamol and ibuprofen, and hospitals can treat worse ones.",
      "If you think a katipō or redback has bitten you, clean the wound with antiseptic or warm soapy water, put ice wrapped in cloth on it, and do not apply pressure or drink alcohol. The National Poisons Centre adds not to use vinegar or methylated spirits and not to put ice on hands or feet. Call the Centre on 0800 764 766, or 111 if you are struggling to breathe or feel seriously unwell.",
      "The white-tailed spider is the common one, often found in houses. Health NZ says its bite can hurt, swell, redden, itch and burn, but is not considered poisonous and leaves no lasting effects. Clean it and cool it with wrapped ice, and see a healthcare provider if the bite is very red, painful, blisters, looks infected or forms an ulcer.",
    ], ["Wrap ice in cloth, never on bare skin", "Catch the spider only if you can do it safely"]),
    s("Wasps and sandflies", [
      "DOC says New Zealand has some of the highest densities of German and common wasps in the world, and that they are a common nuisance at campsites. Health NZ says wasps can be aggressive and sting more than once, and that stings usually itch or hurt for 1 or 2 days. Wash the sting with soap and cold water, use an ice pack for 15 minutes, and call 111 if there is swelling of the lips or eyes, wheezing, a rapid rash, a hoarse voice or signs of shock. Do not shine a torch into a nest, because DOC says wasps may fly towards the light.",
      "Sandflies are the most common complaint, and they matter more than their size. Health NZ says the ones here are a nuisance, not a public health risk, and that the kinds that bite carry no infectious disease. Only 3 of the 19 species bite people, only the females, and mostly at dawn and dusk near beaches, lakes, rivers and humid bush. Visitors who have not met them can react more strongly, with itching and swelling that lasts days or weeks. Cover your ankles and feet when you stand still, use repellent, and do not scratch, since broken skin is what gets infected. Our sandfly guide covers the worst places and months.",
    ], ["Cover ankles and feet when you stand still", "Do not scratch the bites", "A wasp nest is a DOC or council call"]),
    s("The sea: sharks, jellyfish, sea lions and seals", [
      "DOC says sharks and rays are for the most part quite harmless. It asks you to treat a shark 1.8 m or longer as potentially dangerous, especially if you cannot identify it: stay calm, leave the water calmly, and tell the lifeguards. Sightings and accidental captures of great white sharks can be reported to DOC on 0800 DOC HOT.",
      "Jellyfish stings are usually not serious. Health NZ says to get out of the water, flush with sea water, lift off any tentacles with a dry towel, and soak the area in hot tap water for 15 to 20 minutes, as hot as the person can bear but no more than 45°C. Do not use vinegar or methylated spirits, which can make it worse. Call 111 for an allergic reaction, and the National Poisons Centre on 0800 764 766 for advice.",
      "Seals and sea lions are protected, and DOC asks you to keep at least 20 m away. They can move as fast as you can and have a nasty bite, and they get aggressive when you block their way to the sea or stand near their young. For a New Zealand sea lion, DOC says do not run away, back off slowly and avoid direct eye contact, keep dogs on a lead, and take care in the dunes, because their sand-coloured fur is hard to see.",
    ], ["Tell a lifeguard about any large shark", "Dogs on a lead near any seal or sea lion", "Never block an animal's way to the water"]),
    s("Huts, tents and food", [
      "DOC's hut pages say there are no bins at its huts, so you carry all rubbish, recycling and food scraps out with you, in two bags. Leave nothing behind that draws rodents or birds. DOC asks visitors to pest-free islands to pack food in sealed containers to keep pests out, and the same habit is sensible for a hut bunk or a tent.",
      "Do not feed wildlife. DOC says birds evolved without human food, and that feeding them can make them sick and can even be fatal. Our kea guide covers the one bird that will take things from your campsite.",
    ], ["Keep food in sealed containers", "Carry food scraps out", "Never feed birds"]),
    s("Numbers to save before you go", [
      "In an emergency call 111 and ask for an ambulance. For first aid after a bite or sting, call the National Poisons Centre on 0800 764 766 (0800 POISON), which DOC describes as a 24 hour service. For sea snakes, shark sightings and sea lions in trouble, call DOC on 0800 DOC HOT (0800 362 468).",
      "Reception can be missing at many campsites, so save these numbers in your phone before you leave, and tell someone your plans. Our camping safety guide covers weather, tsunami and the other risks that are more likely than any animal here.",
    ]),
  ],
  sources: [
    { label: "Health NZ: Treating spider bites", url: "https://info.health.nz/keeping-healthy/bites-stings/spiders" },
    { label: "Health NZ: Bee and wasp stings", url: "https://info.health.nz/keeping-healthy/bites-stings/bee-wasp-stings" },
    { label: "Health NZ: Jellyfish stings", url: "https://info.health.nz/keeping-healthy/bites-stings/jellyfish-stings" },
    { label: "Health NZ: Sandflies", url: "https://info.health.nz/keeping-healthy/bites-stings/sandflies" },
    { label: "National Poisons Centre: Spiders in New Zealand", url: "https://poisons.co.nz/articles-and-info/all-articles/view/spiders-in-new-zealand" },
    { label: "DOC: response to an Official Information Act request about snakes (March 2026)", url: "https://www.doc.govt.nz/globalassets/documents/about-doc/oia/2026/march/oiad-6145-response.pdf" },
    { label: "DOC: Sea snakes and kraits", url: "https://www.doc.govt.nz/nature/native-animals/marine-fish-and-reptiles/sea-snakes-and-kraits/" },
    { label: "DOC: Wasps", url: "https://www.doc.govt.nz/nature/pests-and-threats/animal-pests/wasps/" },
    { label: "DOC: Summer by the sea: sharks, dolphins, penguins and other aquatic celebrities", url: "https://blog.doc.govt.nz/2024/11/28/summer-by-the-sea-sharks-dolphins-penguins-and-other-aquatic-celebrities/" },
    { label: "DOC: What to do if you see a New Zealand sea lion", url: "https://www.doc.govt.nz/nature/native-animals/marine-mammals/seals/new-zealand-sea-lion/take-action/" },
    { label: "DOC: Give wildlife space", url: "https://www.doc.govt.nz/nature/native-animals/how-to-behave-around-wildlife/" },
    { label: "DOC: How to be a low impact hut user", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-stay/stay-in-a-hut/how-to-be-a-low-impact-hut-user/" },
    { label: "DOC: Visiting pest free islands", url: "https://www.doc.govt.nz/pestfree" },
    { label: "DOC: Conservation status of the New Zealand red katipo spider", url: "https://www.doc.govt.nz/documents/science-and-technical/sfc194.pdf" },
    { label: "DOC: Reptiles and frogs", url: "https://www.doc.govt.nz/nature/native-animals/reptiles-and-frogs/" },
  ],
});
