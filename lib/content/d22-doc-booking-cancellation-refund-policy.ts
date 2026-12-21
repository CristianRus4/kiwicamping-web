import { makeArticle as a, type ArticleSection, type ArticleTable } from "@/lib/article-model";

const s = (heading: string, body: string[], tips?: string[], table?: ArticleTable, cta?: boolean): ArticleSection => ({ heading, body, tips, ...(table && { table }), ...(cta && { cta }) });

/**
 * DOC cancellation, change and refund rules, written 22 December 2026 from DOC's huts, campsites,
 * Great Walks, cabins and lodges terms (updated May 2025), the Campsite Pass and Backcountry Hut Pass
 * terms, and the Hump Ridge Trust's terms. Facts file: docs/growth/seasonal/d22-three-guides-2026-12-22-facts.md.
 */
export const faq = [
  ["Can I get a refund if I cancel a DOC booking?", "Yes, as long as you cancel before the last days. DOC gives the whole booking back if you cancel on the day you book, or the day after when arrival is more than 2 days away. After that it keeps a percentage that rises as arrival gets closer, and it keeps all of it from the day before your first night."],
  ["Will DOC refund me if a Great Walk or campsite is closed?", "If DOC itself closes the place or cancels the service, you can ask within 7 days for a full refund of the unused nights or a move to other dates in the same booking season. DOC does not refund automatically, and a storm that does not close the place counts as an ordinary cancellation."],
  ["How do I cancel a DOC hut or campsite booking?", "Sign in to the DOC booking account you booked with and cancel online. DOC's terms say changes and cancellations can only be made online by the account holder or by DOC visitor centre or campground staff, and the refund goes back to the card you paid with."],
  ["Can I move my booking to a different hut or to next season?", "No to both. DOC's terms say a booking can be transferred only to other dates within the same booking season, which runs from 1 July to 30 June, and never to a different hut, campsite or sole occupancy site."],
  ["What happens if I do not turn up?", "DOC cancels a no-show booking and gives no refund if it has heard nothing from you within 24 hours of your arrival date. For a multi-night booking, the rest is cancelled with no refund if you have not used it and have not contacted the site office within 24 hours of the first booked date."],
] as const;

export default a({
  slug: "doc-booking-cancellation-refund-policy-new-zealand",
  publishAt: "2026-12-30",
  title: "DOC Cancellation and Refund Policy 2027: Fees by Notice and How to Cancel",
  description: "What DOC refunds when you cancel a hut, campsite, Great Walk or cabin booking, by booking type and days of notice, plus how to cancel, change dates and claim for a closure.",
  category: "Rules & safety",
  region: "New Zealand",
  places: ["DOC bookings", "Great Walks", "DOC huts", "DOC campsites", "Cancellations", "Refunds"],
  imageAlt: "Luxmore Hut on the Kepler Track, a large timber hut with solar panels and a raised deck on tussock slopes under grey cloud",
  related: ["doc-hut-cancellation-alerts-new-zealand", "doc-hut-great-walk-booked-out", "nz-great-walks-2026-27-huts-campsites-booking-fees", "doc-campsites-new-zealand-guide", "doc-campsite-rules", "doc-campsite-pass-new-zealand", "doc-huts-new-zealand-guide", "hump-ridge-track-huts-booking-2026-27"],
  officialLink: { domain: "doc.govt.nz", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-stay/bookings-terms-and-conditions/huts-campsites-cabins-and-lodges-terms-and-conditions/" },
  intro:
    "If you cancel a DOC booking, you get back all of it on the day you book and the day after, then 90% of it when your first night is 15 or more days away, and after that the share falls with every step closer: a Great Walk gives back half from 14 days out and a quarter from 3 days out, and nothing at all from the day before. Those percentages are DOC's own for huts, campsites, Great Walks, cabins and lodges, and the table below sets them out by booking type. A weather warning on its own does not get your money back, but a closure that DOC orders does, if you ask within 7 days.",
  sections: [
    s("What you get back, by booking type and notice", [
      "DOC counts the notice from your first night, in New Zealand time, and the fee is a percentage of the whole booking. A cancellation on the day you book, or on the next day when arrival is more than 2 days away, costs nothing for any booking type. Past that, find your booking type in the table and read across to how many days you have left.",
      "DOC's own table lists the day before arrival in both of its last two columns, so assume the day before already costs the full amount. Service and modification fees are never refunded, and DOC says cancellation fees are non-negotiable.",
    ], ["Count from your first night", "Free on the day you book and the day after", "Nothing back from the day before arrival"], {
      caption: "Refund as a share of the booking, worked out from the cancellation fees in DOC's huts, campsites, Great Walks, cabins and lodges terms (page updated May 2025, read on 22 December 2026). Bookings cancelled more than 2 days after they were made.",
      head: ["Booking type", "15 or more days before", "14 to 4 days before", "3 days before up to the day before", "Day before, day of or after"],
      rows: [
        ["Great Walk huts and campsites", "90% back", "50% back", "25% back", "Nothing back"],
        ["Campgrounds", "90% back", "80% back", "25% back", "Nothing back"],
        ["Backcountry huts, their campsites and day use lodges", "90% back", "80% back", "70% back", "Nothing back"],
        ["Lodges, cabins and sole occupancy huts", "90% back", "Nothing back", "Nothing back", "Nothing back"],
        ["Permits", "All back", "All back", "All back", "Nothing back"],
      ],
    }),
    s("What is never refunded, and the $10 fees", [
      "Service fees and modification fees are not refundable. DOC charges a $10 service fee on bookings made at, and changes made by, a DOC visitor centre, hut ranger or campground staff, and a $10 fee when a change reduces the value of the booking. Cancel and change online and you avoid the first of those.",
      "Leaving early gets you nothing back: DOC gives no refund or transfer for unused days when you leave your accommodation early. If you stop using a multi-night booking and do not contact the site office within 24 hours of the first booked date, DOC cancels the rest with no refund.",
    ], ["Cancel online to skip the $10 staff fee", "No refund for leaving early", "Contact the site if a multi-night plan changes"]),
    s("How to cancel or change a DOC booking", [
      "Sign in to the account you booked with on DOC's booking site and cancel there. DOC says the account holder owns the booking, that it is not transferable between accounts, and that changes can only be made by the account holder online or by DOC visitor centre and campground staff. On the day you make a booking it can only be cancelled, not altered.",
      "The refund goes back to the card you paid with, automatically, and can take up to five working days to show on your statement. If you have a new card number since booking, tell a DOC visitor centre before you cancel, because DOC says a refund to a closed card can take up to three months. Refunds for bookings made through a third party come only from that third party, and cash or eftpos bookings are refunded only at a DOC visitor centre.",
    ], ["Account holder cancels online", "Refund returns to the same card", "Third party bookings go through the agent"]),
    s("Changing dates instead of cancelling", [
      "DOC allows a date transfer only within the current booking season, which runs from 1 July to 30 June. A booking cannot move to the next season, to a different hut, campsite or sole occupancy site, or to dates outside the period DOC has open for booking, and a booking outside that period has to be cancelled. Any change fee is charged at the moment you make the change, and a refund cannot be held as credit for another booking.",
      "A cancellation and a rebooking therefore cost the fee in the table, while a transfer to other dates at the same place can sidestep it. If your new dates are full, you cannot hold the old ones: DOC keeps no waitlist, and a cancelled night goes back on sale to whoever books it first.",
    ], ["Same place, same season only", "Fees apply when you change", "No credit held for later"]),
    s("Weather, closures and track damage", [
      "Where weather affects your trip but does not close the place, DOC offers three choices: go ahead, move to later dates in the same season, or cancel, and standard cancellation fees apply to the last two. DOC does not refund automatically for weather closures.",
      "Where DOC closes a facility or cancels a service, for reasons such as storms, flooding, geological activity, fire, a pandemic or an orange or red MetService weather warning for the area the day before your stay, you can ask within 7 days for a full refund of the unused nights or a transfer to other dates in the same season. If DOC has to cut space, it cancels and refunds the most recently made or moved bookings first, and for a rāhui it offers new dates or a full refund. None of these cases earns preferential booking in later seasons, and DOC cannot rearrange transport or flights you booked elsewhere.",
    ], ["Ask within 7 days of the booked date", "A warning alone is not a closure", "Take out travel insurance"]),
    s("Medical cancellations", [
      "A medical cancellation covers only the person named on the medical certificate and one support person. DOC wants the request emailed to the address on your booking confirmation, with a certificate dated no more than 7 days before the request and no later than 7 days after your first booked night, and DOC's table shows no fee for an accepted medical cancellation.",
      "DOC recommends travel insurance against the cost of cancelling or delaying a trip, and it is not liable for exchange rate differences or bank fees if you change or cancel.",
    ]),
    s("Passes and walks that DOC does not book", [
      "The DOC Campsite Pass and Backcountry Hut Pass are not refundable after 48 hours of purchase, and a Campsite Pass also stops being refundable once you use it to pay for a booking or reach your first nominated day of use. If you booked a campsite with a pass and will not go, cancel the booking: DOC says failing to cancel may lead to the pass being revoked, and a no-show may lose the whole booking if you do not contact the campground by 10 am the day after the first night.",
      "The Hump Ridge Track is a Great Walk booked through the Hump Ridge Trust, not DOC, so DOC's table does not apply. Its table is below, and it also wants cancellations and transfers in writing.",
    ], ["Passes: non-refundable after 48 hours", "Cancel pass bookings you will not use", "Hump Ridge has its own terms"], {
      caption: "Refund of the total cost under the Hump Ridge Trust's terms. The Trust adds that a booking can be transferred once to a date within 12 months, not between people, for a fee of 10% and with at least 7 days' written notice, and that transfers are not available for guided packages.",
      head: ["Package", "75% back", "50% back", "Nothing back"],
      rows: [
        ["Freedom and Prime packages", "More than 8 weeks before departure", "8 to 4 weeks before", "Within 4 weeks"],
        ["Guided Walk", "More than 8 weeks before departure", "8 to 6 weeks before", "Within 6 weeks"],
      ],
    }),
    s("Cancelled and want a different night?", [
      "This guide is about getting your own money back. To find a hut or campsite that someone else has cancelled, DOC offers no alert and holds no waitlist, so private services and a back-up plan are what people use, which our hut cancellation alerts guide compares.",
      "If the walk you wanted is full and your dates are fixed, the booked-out guide lists the nearby huts and campsites to try next. For rebooking a different night at a campground, the DOC campsites guide and the Great Walks fees and dates guide have the current rules.",
    ]),
  ],
  sources: [
    { label: "DOC: huts, campsites, Great Walks, cabins and lodges terms and conditions", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-stay/bookings-terms-and-conditions/huts-campsites-cabins-and-lodges-terms-and-conditions/" },
    { label: "DOC: Campsite Pass terms and conditions", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-stay/bookings-terms-and-conditions/campsite-pass-terms-and-conditions/" },
    { label: "DOC: Backcountry Hut Pass terms and conditions", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-stay/bookings-terms-and-conditions/backcountry-hut-pass-terms-and-conditions/" },
    { label: "DOC: Great Walks", url: "https://www.doc.govt.nz/greatwalks" },
    { label: "Hump Ridge Trust: terms and conditions", url: "https://humpridgetrack.co.nz/terms-and-conditions/" },
  ],
});
