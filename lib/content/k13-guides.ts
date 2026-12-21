import type { Article } from "@/lib/article-model";
import offlineMaps, { faq as faqOfflineMaps } from "@/lib/content/k13-best-offline-map-apps-new-zealand";
import campervanHire, { faq as faqCampervanHire } from "@/lib/content/k13-best-campervan-hire-apps-new-zealand";
import hutAlerts, { faq as faqHutAlerts } from "@/lib/content/k13-doc-hut-cancellation-alerts-new-zealand";
import kiwiCamp, { faq as faqKiwiCamp } from "@/lib/content/k13-kiwi-camp-new-zealand";
import rankersCampermate, { faq as faqRankersCampermate } from "@/lib/content/k13-rankers-vs-campermate";
import hipcampCampable, { faq as faqHipcampCampable } from "@/lib/content/k13-hipcamp-vs-campable";

const withFaq = (item: Article, faq: readonly (readonly [string, string])[]): Article => ({ ...item, faq: item.faq ?? faq });

/**
 * Guides added on 21 December 2026 to grow the app comparisons, which bring 5 to 10 times more clicks
 * than single-competitor pages: offline maps, campervan hire, DOC hut cancellation alerts, KiwiCamp
 * and two brand comparisons (Search Console 22 Sep to 19 Dec 2026; report in project files,
 * weekly-checks/competitor-guides-2026-12-21).
 */
export const k13Articles: Article[] = [
  withFaq(offlineMaps, faqOfflineMaps),
  withFaq(campervanHire, faqCampervanHire),
  withFaq(hutAlerts, faqHutAlerts),
  withFaq(kiwiCamp, faqKiwiCamp),
  withFaq(rankersCampermate, faqRankersCampermate),
  withFaq(hipcampCampable, faqHipcampCampable),
];
