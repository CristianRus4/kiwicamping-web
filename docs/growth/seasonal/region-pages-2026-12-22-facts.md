# Region page facts, read 22 December 2026

Piece 1 of `summer-regions-2026-12-22.md`: the prose in `lib/hub-prose/camping.ts` now shows on the 11 camping hubs that have it (English and 25 translated languages). Before it showed, every fee, count, booking statement and facility in it was compared with DOC's own page for each campsite, read on 22 Dec 2026 with curl (HTTP 200, no sign-in, no forms). Each campsite page is the `source` link in `lib/data/places.json` (`doc.govt.nz/link/<id>.aspx`, which redirects to the place page). Region totals and hut counts come from DOC's search pages, read in a browser on 22 Dec 2026 (public pages only): `doc.govt.nz/parks-and-recreation/places-to-stay/stay-at-a-campsite/?region-id=<id>` and `.../stay-in-a-hut/?region-id=<id>`.

Checked: 218 campsite pages (every campsite in the 11 hubs that has a DOC page link in our data), the DOC list of permanently closed facilities, and the region totals. Not read: 24 campsites in Marlborough (15), Nelson/Tasman (6) and Otago (3) that have no link in our data. The sentences that depended on them were reworded to stand without a count.

## What was wrong, and what the text says now

| Hub | Fact in the old text | DOC page | What DOC said on 22 Dec | Now |
|---|---|---|---|---|
| Canterbury | Quailburn Campsite is free and one of 22 | DOC permanently closed facilities, and the campsite link now returns 404 | "Quailburn Campsite, Ahuriri Conservation Park" is listed as closed long term or permanently | Named as permanently closed; free count 6 became 5 |
| Canterbury | Orari Campsite "marked closed" | DOC Orari Campsite | "now managed by the New Zealand Motor Caravan Association - not DOC", not closed | "no longer run by DOC, so ask its new manager" |
| Canterbury | Lake Middleton asks $10 | DOC Lake Middleton Campsite | $10 from 1 Oct to Easter weekend, "Free" after Easter weekend to 30 Sep | $10 in summer, free through winter |
| Canterbury | Avalanche Creek Shelter "lists treated tap water" | DOC Avalanche Creek Shelter Campsite | Page gives flush toilets, no water type | Treated water claim removed; flush toilets kept |
| Canterbury | Campfires permitted at 6 | all 22 Canterbury pages | Only Temple Campsite says "Fires permitted in designated fire places"; the others say "Fires are not allowed" or say nothing | Temple only |
| Canterbury | Campervan access for 18 | all pages | 17 list campervan once Quailburn is gone | "most of them" |
| Canterbury | Peel Forest | DOC Peel Forest Campground | Open 16 Oct to 30 Apr, closed 1 May to 15 Oct; $20 non-powered, $23 powered; 47 non-powered plus 34 powered sites | Closed dates added; $20 to $23 and 81 sites confirmed |
| Central North Island | Mangahuia and Mangawhero have untreated tap water; no campsite has treated tap water | DOC Mangahuia, Mangawhero | Pages do not state water type | Water claims removed |
| Central North Island | Pokaka Mill "only listed access is 4WD" | DOC Pokaka Mill Campsite | "Rough gravel road, 4WD recommended" | "DOC recommends 4WD for its rough gravel road" |
| Coromandel | Crosbies Hut Backcountry Campsite $12.50 to $15 | DOC Crosbies Hut Backcountry Campsite | Adult $10 per night | $10 |
| Coromandel | 19 campsites bookable online through DOC | DOC Wentworth Valley Campground | "managed by a commercial operator", booked through its own website; DOC Campsite Pass not accepted | 18 (the same 18 that charge a DOC fee); Wentworth reworded as operator run |
| Coromandel | Trestle View "reached on foot" | DOC Trestle View Campsite | Standard campsite "at the end of Kauaeranga Valley Road next to the main car park for the track to the Pinnacles" | Described as a campsite at the road end |
| East Coast | 3 campsites bookable online through DOC | DOC Waikaremoana Holiday Park | "Contact Waikaremoana Holiday Park", no DOC booking link | 2 (Anaura Bay, Manganuku); holiday park takes its own bookings |
| East Coast | Holiday park fee "not listed, only noted as applying" | same | Fees are on the park's own bookings page | "sets its own fees and takes its own bookings" |
| East Coast | Anaura Bay "marked closed in the data" | DOC Anaura Bay Campsite | "The campsite is closed." | "is closed" |
| East Coast | No campsite has treated tap water | all 14 pages | Water type not stated | Claim removed |
| Fiordland | Cascade Creek has 120 sites | DOC Cascade Creek Campsite | 140 non-powered/tent sites | Number removed; still "the largest" |
| Fiordland | Great Walk campsites have untreated tap water; none has treated tap water | DOC Brod Bay, Iris Burn, Lake Mackenzie | Water type not stated | Water claims removed |
| Manawatū/Whanganui | Piripiri Campsite "listed with no details" | DOC Piripiri Campsite | "Piripiri Campsite is closed." | Closed |
| Manawatū/Whanganui | Several backcountry campsites list foot and mountain bike access | DOC Bettjemann, Johnsons, Mangapurua Trig, Hellawell's, Mosley's | Pages give foot access only | Foot access |
| Manawatū/Whanganui | No campsite has treated tap water | DOC Great Walk campsite pages | "Boil, filter or treat water, water from tap is not treated." | Says DOC states the river campsite tap water is not treated |
| Marlborough | Whites Bay is the largest, 67 sites | DOC Whites Bay Campsite | 30 non-powered sites (Acheron Accommodation House has 60) | Size claim removed; $15, flush toilets, cold showers confirmed |
| Marlborough | Pelorus Bridge has treated tap water; treated water at only 2 campsites | DOC Pelorus Bridge Campground | Powered and hot showers confirmed ($25, $27 peak); water type not stated | Replaced with "flush toilets", water claims removed |
| Marlborough | Black Rock, Nydia, Schoolhouse Bay reached on foot or by mountain bike | DOC pages | Foot (and boat for Nydia, Schoolhouse Bay) | Foot |
| Marlborough | Mill Flat "free but 4WD only" | DOC Mill Flat Campsite | "accessed by 4WD across the ford / river crossing, or take a 20 minute walk" | 4WD across a ford or on foot |
| Marlborough | Onamalutu $10 with powered sites | DOC Onamalutu Campsite | $10, powered sites $15 | "$10, or $15 for a powered site" |
| Marlborough | Region totals (44 campsites, 37 coastal, 15, 11, 6 by area, 25 foot or boat, 15 campervan, 10 free, 33 fee, 20 bookable, 12 dogs, 6 closed, 60 huts) | DOC region search | 50 results; only Kowhai Point is marked closed | Totals removed; 15 of the 44 listed campsites have no DOC link in our data so could not be checked |
| Nelson/Tasman | Region totals (37 campsites, 25 Great Walk, 26 foot or boat, 17 in Abel Tasman, 8 campervan, 31 bookable, 9 in Kahurangi, 6 in Nelson Lakes, 2 free, 2 dogs, 8 campfires) | DOC region search | 40 results | Totals removed |
| Nelson/Tasman | Tōtaranui Campground $18 to $20 | DOC Tōtaranui Campground | $18 (9 Feb to 25 Dec), $20 (26 Dec to 8 Feb), minimum $40 a night and 14 nights maximum from 26 Dec to 8 Feb | Minimum charge and stay limit added, without figures (a figure not in DOC's data fails the hub audit) |
| Nelson/Tasman | Tōtaranui, Kerr Bay and West Bay have treated tap water | DOC pages | Water type not stated | Removed |
| Nelson/Tasman | West Bay zones | DOC West Bay Campsite Jetty zone | Open 27 Nov to 30 Apr only, closed 1 May to 26 Nov | "open only in summer" |
| Nelson/Tasman | Heaphy and Brown list mountain bike access | DOC Heaphy, Brown | Foot only | Removed |
| Nelson/Tasman | Cobb River reached by 4WD or car | DOC Cobb River Campsite | Free; road access to the top of the Cobb Valley by car | "reached by car" |
| Northland | 11 bookable online through DOC | DOC Rarawa Beach, Kapowairua, Taputaputa (Tapotupotu) | "Book through Ngāti Kuri website"; DOC does not take the booking | 9 through DOC; the three named as booked through their operator |
| Northland | Twilight Campsite is free | DOC Twilight Campsite | Adult $15 per night, self-registration, no booking | Costs a fee, pay on arrival; Raetea North Side is the one free campsite |
| Northland | Uretiti has treated tap water | DOC Uretiti Beach Campsite | Hot showers, 300 sites, $18 confirmed; water type not stated | Water claim removed |
| Northland | Twilight has untreated tap water | same | Cooking shelter, non-flush toilet; water type not stated | Removed |
| Otago | Campfires permitted at Tawanui and Purakaunui Bay | DOC Tawanui, Purakaunui Bay | "Fires are not allowed at any time" at both | Now says DOC does not allow fires at both |
| Otago | Skippers "lists only 4WD and mountain bike access" | DOC Skippers Campsite | "Gravel access. Skippers Road is winding and has steep drop-offs. 4WD is recommended." | Rewritten |
| Otago | Region totals (17 campervan, 8 free, 12 dogs, 16 bookable, 2 closed, 78 huts) | DOC region search | 31 results; Boundary Creek is temporarily closed | Totals removed |
| West Coast | Dogs allowed in some form at 4 | DOC Hans Bay, Lake Māhinapua | "Dogs with a DOC permit only" at both, plus leash only at Kōhaihai, Goldsborough, Lyell, Gillespies Beach | 6 in DOC's pages; text says "several" and that 2 need a permit |
| West Coast | Flush toilets at 5 | DOC Slab Hut Creek Campsite | Slab Hut Creek now lists flush toilets, so 6 | "several" (6 is not in the hub data, so the audit rejects it) |
| West Coast | 12 bookable online | all 14 pages | All 13 fee-charging campsites have a "Book ... online" link | 13 |
| West Coast | Lake Daniell and Welcome Flat have untreated tap water | DOC pages | Non-flush toilets; water type not stated | Non-flush toilets |
| All hubs | Hut counts | DOC stay-in-a-hut search | Canterbury 189 (text said 180), Central North Island 16, Coromandel 2, East Coast 28 (38), Fiordland 56 (55), Manawatū/Whanganui 45 (43), Marlborough 63 (60), Nelson/Tasman 99, Northland 7, Otago 81 (78), West Coast 147 (140) | Counts that differ from DOC were removed; the four that match (16, 2, 99, 7) stay |
| Eight hubs | "N DOC campsites" in the first sentence | DOC campsite search | Canterbury 26 (text 22), Central North Island 16 (14), East Coast 19 (14), Fiordland 15 (13), Marlborough 50 (44), Nelson/Tasman 40 (37), Northland 17 (14), Otago 31 (30). Coromandel 20, Manawatū/Whanganui 20 and West Coast 14 match | Counts now say "we list" for the campsites on the page, where the first sentence kept a count |

## Figures confirmed unchanged

Fees: Waikawau Bay $18 to $23 ($18 and $20 unpowered, $21 and $23 powered, peak from 26 Dec), Port Jackson $18 to $20, Stony Bay, Fletcher Bay, Fantail Bay and Broken Hills $18, Kauaeranga Valley campsites $10, Kahikatea $13, Dancing Camp $12.50; Mangahuia, Mangawhero $18; Great Walk campsites Tongariro $10 to $19 (NZ) and $10 to $28 (international), Fiordland and Routeburn $10 to $28 and $10 to $42, Whanganui $12 to $19 (Whakahoro, Ohinepane $10 to $19), Heaphy, Brown, Scotts Beach $19 and $19 to $28, Abel Tasman $21 and $21 to $31; Cascade Creek and the six other Fiordland roadside campsites $18; Pelorus Bridge $25 to $27; Kerr Bay $25 to $30; Uretiti, Maitai Bay, Rarawa Beach $18; Otamure Bay, Puriri Bay $20; Trounson Kauri Park $20 to $23; Puketī $10; Twelve Mile Delta, Moke Lake, Sylvan, Kinloch $18; Peel Forest $20 to $23.

Site counts: Waikawau Bay 132 (120 plus 12 powered), Peel Forest 81, Uretiti 300, Tōtaranui 269, Anaura Bay 81, Lake Māhinapua 100, Twelve Mile Delta 100, Ohinepane 36, Pokaka Mill 30.

Booking: bookings open for stays up to 30 June 2027 on the DOC-booked pages read; Fiordland (10 of 13), Central North Island (5 of 14), Canterbury (14 of 22) and Manawatū/Whanganui (12 of 20) counts match the pages.

Campfires: Central North Island 7, East Coast 9, Fiordland 7 and Nelson/Tasman (Abel Tasman) match the "Fires permitted in designated fire places" line on each page. Northland's one (Puketī) matches.

## Not confirmed

- 15 Marlborough, 6 Nelson/Tasman and 3 Otago campsites in the hub data have no DOC link in our data, so their pages were not read. No sentence now relies on them.
- DOC's own campsite lists are longer than ours in 8 hubs (table above). The extra campsites were not added; that is a data change for `lib/data/hubs.json`.
- Water type (treated or untreated) is not stated on most DOC campsite pages, so every "treated tap water" claim was removed and "untreated" kept only where DOC says tap water is not treated (Whanganui) or water is from a stream.
- Fees on the three Ngāti Kuri campsites ($18) are as DOC lists them; the operators set their own booking terms.
- Hub data (`lib/data/hubs.json`, as of 24 Aug 2026) still carries the old figures that the text no longer uses (Crosbies Hut $12.50 to $15, Twilight free, Quailburn open, Orari open, flush toilet and dog counts). The fact tables lower on those pages are not changed by this piece.
