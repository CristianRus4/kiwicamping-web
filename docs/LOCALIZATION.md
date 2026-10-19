# Localisation

## The locale registry
`lib/locales.json` is the only hand-edited list of languages. Every other list (static params,
exporter, sitemaps, hreflang, language switcher, translation engine config, tests) derives from it.
A test fails if a hardcoded list of locale codes appears anywhere in `app/`, `lib/`, `scripts/`,
`tests/` or `components/`.

Each entry: `code`, `segment` (URL directory), `label`, `htmlLang`, `hreflang` (language-only tags,
plus the Chinese regional ones), `og`, `intl` (dates and money), `engine` (translation engine
variety), `script` (`latin` or `cjk`), `status` and `reviews`.

- **live** (de, es, fr, it, nl, pt): built, exported, in the sitemap, hreflang and the language
  switcher. `content:check` fails if a live locale's interface is not completely translated.
- **draft** (ja, ko, zh-hans, zh-hant, da, sv, nb, cs, pl): not exported, not listed, not
  advertised. `LOCALES_PREVIEW=1 npm run dev` renders them for review.
- Only the orchestrator flips `status` from `draft` to `live`.
- `reviews: false` (every new language): the homepage testimonials are left out, their `review*`
  strings are not needed to publish, and `content:check` fails if any are translated.

After adding a locale to the registry, create its `lib/translations/<code>.json` and run
`npm run locales:sync`. That regenerates `lib/translations/index.ts` and the engine's `locales`,
`targets` and `varieties` in `docs/translation.config.json`. `content:check` fails while either is stale.

## What is translated
Everything: the UI, the `consent` bar strings, support, privacy and terms, and all 78 guides, road
trips and the 15 legacy guides included. `KiwiCamping` and the protected terms in the engine config
stay as written; Māori names and macrons are preserved.

A legacy guide keeps its English URL (`/doc-campsites-huts-guide.html`). Its translations live at
`/<segment>/guides/<slug>/` (`/de/guides/doc-campsites-new-zealand-guide/`) and the two point at
each other through hreflang. English `/guides/<legacy-slug>/` never exists.

## Indexing
Nothing is rendered half-translated, and nothing untranslated competes with English in search. A
page in a locale is `index, follow`, in that locale's sitemap and in hreflang only when the locale
is live, its interface is complete, and that page's own translation is complete. Anything else is
served whole in English (marked `lang="en-NZ"`), `noindex`, out of the sitemap and hreflang.

- `lib/routes.ts` (the route manifest) decides this once for every page; the static params, the
  exporter, the sitemaps, `alternatesFor()` and the language switcher all read it.
- `/sitemap.xml` is a sitemap index of `/sitemaps/en.xml` and one file per live locale.
- A guide's `lastmod` and schema `dateModified` come from git: the English text's own history for
  English, the translation's own history for a locale (`scripts/build-article-dates.mjs`, run
  before every build).
- `npm run seo:check` (in `check`) audits the exported site: reciprocal hreflang, no alternates to
  or from noindex pages, canonicals, sitemap equals indexable pages, `<html lang>` per the registry.

## Rendering details
- Internal links in translated prose come from `<a data-guide="slug">…</a>` markup in the
  translation (see TRANSLATIONS.md), rewritten to that edition's guide URL. Everything else in
  translated prose is escaped.
- Dates and money use the locale's `intl`; "Prices checked" and the RBNZ rate date are formatted per
  locale. CJK editions compute reading time by characters.
- CJK editions get system font stacks after DM Sans and neutralised Latin display typography
  (`app/globals.css`). No web fonts. DM Sans ships `latin-ext` for the Czech and Polish letters.
- Related guides (`lib/related.ts`) are scored on shared places, region, category and prose links,
  the same three in every edition.
