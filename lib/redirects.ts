import { articleHref } from "@/lib/article-model";
import { isArticleTranslated } from "@/lib/localized";
import { localeRoot, routedLocales } from "@/lib/locales";
import { mergedInto } from "@/lib/merged-guides";
import { allArticles, getArticle } from "@/lib/site";

/**
 * Old or mistyped URLs that must keep working, mapped to the page that replaced them.
 *
 * GitHub Pages cannot send a 301, so scripts/export-github-pages.mjs writes each source as a static
 * stub: an immediate meta refresh to the target, a canonical pointing at the target, `noindex`, and
 * a plain link for anything that ignores the refresh. A stub is never in a sitemap or in hreflang,
 * and the export fails if a source is also a real page or a target is not one.
 *
 * Add a line here, never a hand-written HTML file.
 */
const moved: Readonly<Record<string, string>> = {
  // A mistyped slug that collected impressions; the guide itself has always been east-cape.
  "/de/guides/east-camp-road-trip/": "/de/guides/east-cape-road-trip/",
};

/** The old URLs of merged guides (lib/merged-guides.ts), each to its replacement in the same language. */
const merged = Object.entries(mergedInto).flatMap(([from, to]) => {
  const old = allArticles.find((item) => item.slug === from);
  const target = getArticle(to);
  if (!old || !target) throw new Error(`lib/merged-guides.json: ${from} to ${to} must name a written guide and a published one`);
  return [
    [articleHref(old), articleHref(target)],
    ...routedLocales.map((locale) => [`${localeRoot(locale)}/guides/${from}/`, isArticleTranslated(locale, to) ? `${localeRoot(locale)}/guides/${to}/` : articleHref(target)]),
  ];
});

export const redirects: Readonly<Record<string, string>> = { ...moved, ...Object.fromEntries(merged) };
