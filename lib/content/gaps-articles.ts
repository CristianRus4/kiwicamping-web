import type { Article } from "@/lib/article-model";
import { article as janToMarch, faq as faqJanToMarch } from "@/lib/content/gaps-new-zealand-in-january-february-march-camping";
import { article as hotPools, faq as faqHotPools } from "@/lib/content/gaps-hot-pools-hot-springs-camping-new-zealand";
import { article as tauranga, faq as faqTauranga } from "@/lib/content/gaps-camping-tauranga-mount-maunganui-papamoa";
import { article as wanaka, faq as faqWanaka } from "@/lib/content/gaps-camping-in-wanaka";

const withFaq = (item: Article, faq: readonly (readonly [string, string])[]): Article => ({ ...item, faq: item.faq ?? faq });

/**
 * Guides added from the gaps research of 22 December 2026, in publishing order:
 * New Zealand in January to March 2027 (9 Jan), hot pools and hot springs for campers (10 Jan),
 * camping in Tauranga, Mount Maunganui and Papamoa (11 Jan) and camping in Wānaka (12 Jan).
 */
export const gapsArticles: Article[] = [
  withFaq(janToMarch, faqJanToMarch),
  withFaq(hotPools, faqHotPools),
  withFaq(tauranga, faqTauranga),
  withFaq(wanaka, faqWanaka),
];
