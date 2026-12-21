import type { Article } from "@/lib/article-model";
import { article as janToMarch, faq as faqJanToMarch } from "@/lib/content/gaps-new-zealand-in-january-february-march-camping";
import { article as hotPools, faq as faqHotPools } from "@/lib/content/gaps-hot-pools-hot-springs-camping-new-zealand";

const withFaq = (item: Article, faq: readonly (readonly [string, string])[]): Article => ({ ...item, faq: item.faq ?? faq });

/**
 * Guides added from the gaps research of 22 December 2026, in publishing order:
 * New Zealand in January to March 2027 (9 Jan) and hot pools and hot springs for campers (10 Jan).
 */
export const gapsArticles: Article[] = [
  withFaq(janToMarch, faqJanToMarch),
  withFaq(hotPools, faqHotPools),
];
