import type { Article } from "@/lib/article-model";
import docRefunds, { faq as faqDocRefunds } from "@/lib/content/d22-doc-booking-cancellation-refund-policy";
import dangerousAnimals, { faq as faqDangerousAnimals } from "@/lib/content/d22-dangerous-animals-new-zealand-camping";
import longTrip, { faq as faqLongTrip } from "@/lib/content/d22-new-zealand-campervan-4-to-6-weeks-itinerary";

const withFaq = (item: Article, faq: readonly (readonly [string, string])[]): Article => ({ ...item, faq: item.faq ?? faq });

/**
 * Guides added on 22 December 2026 from the new guide topics research (docs/growth/seasonal/new-guide-topics-2026-12-22.md):
 * DOC cancellations and refunds, dangerous animals, and 4 to 6 week campervan trips.
 */
export const d22ThreeArticles: Article[] = [
  withFaq(docRefunds, faqDocRefunds),
  withFaq(dangerousAnimals, faqDangerousAnimals),
  withFaq(longTrip, faqLongTrip),
];
