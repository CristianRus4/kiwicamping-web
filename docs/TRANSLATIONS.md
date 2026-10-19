# Translating the KiwiCamping site

The languages, live and draft, are listed in `lib/locales.json` (see [LOCALIZATION.md](LOCALIZATION.md)).
Each is served from its own URL prefix (`/de`, `/zh-hans`, …) and covers the home page, `/guides`,
every guide, `/tools`, `/support`, `/privacy` and `/terms`.

## What gets translated

Everything in `lib/translations/en.json`:

- all UI copy (navigation, hero, features, planner, FAQ, footer, tools, article chrome)
- the `consent` strings (the analytics consent bar). These never gate publishing: each one falls
  back to English on its own until translated
- the support, privacy and terms pages
- every guide, road trips and the 15 legacy `.html` guides included
- not the homepage testimonials (`review*` UI keys) for any new language (`reviews: false` in the
  registry): they are never translated into a new language and `content:check` rejects them

### Link markup
Where the English prose links to another guide, `en.json` carries the link as markup:
`<a data-guide="holiday-parks-new-zealand-guide">holiday parks</a>`. Keep the tags exactly (the
engine checks they survive) and translate only the words between them; you may move the link within
the paragraph. The site rewrites it to that guide's URL in your language and escapes everything
else. Translations made before the markup existed render without it until they are retrofitted.

## The workflow

1. Regenerate the English source:

   ```bash
   npm run translations:source
   ```

   That writes `lib/translations/en.json` — every translatable string on the site, in the exact
   shape a locale file uses.

2. Translate the **values**. Keep every key and every array position exactly as it is; the site
   matches translations to English by position, so a merged or dropped array item shifts the rest.

3. Save the result as `lib/translations/<code>.json` (`de.json`, `es.json`, …).

4. `npm run translations:stamp -- --locale <code>` to record which English each translated string was
   made from (`lib/translations/meta/<code>.json`).

5. `npm run content:check`. The content audit verifies the file is well-formed, every guide in it is
   complete, money amounts ($, NZ$, A$, NZD, AUD) keep the English values whatever the local number
   format, and brand names appear as often as in the English. It also prints each locale's stale
   and unstamped strings.

## Nothing is ever shown half-translated

This is the one rule the site enforces hardest, because the opposite shipped once: the English
guides were rewritten and expanded — one went from three sections to seven — *after* their
translations were generated. Matching by position then put translated paragraphs under unrelated
English headings and appended four untranslated sections underneath.

So a translation counts only when it is **complete and structurally identical** to the English it
translates: same number of sections, same number of paragraphs and tips in each, every one filled
in. Anything short of that is treated as absent:

- an incomplete guide is served **whole, in English**, at its localised URL for visitors, but is
  marked `noindex` and kept out of `sitemap.xml` until translated. Every guide is available in
  every language; the ones not yet translated simply read in English
- an incomplete support/privacy/terms page renders in English
- a locale with an incomplete UI is not published at all (see below)

You can still deliver in stages — finish the UI, then guides one at a time. Just finish whatever you
start: a guide is either wholly translated or absent. `npm run check` fails if a translation file
contains a guide the site cannot render, and tells you which one.

### Whenever the English changes

If an English guide gains a section or a paragraph, its existing translations become structurally
stale and the page falls back to English until they are updated; `npm run check` fails and names the
guide. A reworded English paragraph does not change the structure, so stamps catch it instead:
`content:check` prints how many stamped strings are stale per locale, and
`npm run translations:invalidate -- --locale <code>` empties exactly those strings so the engine
lists them again. Translate them, stamp again, check.

## When a locale goes live

A new language starts as `draft` in `lib/locales.json`: nothing is exported for it. The orchestrator
flips it to `live` once its UI (every string, less the testimonials where they are not shown), home,
legal pages and first judged guides pass. `content:check` refuses a live locale with an incomplete
interface, because a partial UI would put a translated hero above an English FAQ.

Each page then has its own gate: a complete translation is required before that page gets an
`index` robots tag, a sitemap entry and hreflang. Until then it renders wholly in English, `noindex`,
and the language switcher sends readers of that language to their home page instead. There is no
per-page flag to flip: completing the translation is the switch.

`npm run content:check` prints the progress of every locale:

```
Translations: de 249/249 ui, 43/78 guides, 2/3 pages · … · ja (draft) 0/220 ui, 0/78 guides, 0/3 pages
```

## House rules

- **Never translate the product name.** `KiwiCamping` stays as written.
- **No em dashes.** The content audit rejects them in both English and translated copy.
- Prices stay in NZD. The multi-currency table converts mechanically and its column headers are
  currency codes, which are not translated.
- Place names, park names and official body names stay in their original form. That includes
  the island names (North Island, South Island, Stewart Island), which the engine protects. Only
  the country itself uses each language's form (Neuseeland, Nouvelle-Zélande, Nueva Zelanda…).

## Engine integration

The website publishes complete locale shells and only indexes a guide once its
translation is structurally complete. The shared engine preserves nested keys,
ordered arrays, links, markup, SEO fields, and protected New Zealand terms.
