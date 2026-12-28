# Weak pages: merged and hidden (28 December 2026)

Why: Google's December 2026 spam and core updates target large numbers of pages that add little for
readers. The site owner asked for the guides and translations that aren't good enough to be improved, merged
or hidden. Numbers are Search Console clicks and impressions, 27 September to 26 December 2026.

## Merged guides

These repeated the same few points as the guide they now lead to. The part each one had of its own was
moved into that guide, in English and all 28 languages.

| Old guide | Now goes to | English clicks / impressions | Translations clicks / impressions |
|---|---|---|---|
| wikicamps-nz-account-login | is-wikicamps-nz-worth-it | 2 / 82 | 0 / 38 |
| is-wikicamps-nz-free | is-wikicamps-nz-worth-it | 3 / 67 | 0 / 41 |
| does-wikicamps-nz-work-offline | is-wikicamps-nz-worth-it | 0 / 33 | 0 / 23 |
| wikicamps-not-working-new-zealand | is-wikicamps-nz-worth-it | 1 / 41 | 1 / 31 |
| switch-from-wikicamps-nz | wikicamps-nz-vs-kiwicamping | 0 / 53 | 0 / 31 |
| wikicamps-nz-trip-planner-alternative | wikicamps-nz-vs-kiwicamping | 1 / 45 | 0 / 46 |

- `is-wikicamps-nz-worth-it` gained "How much WikiCamps NZ costs" (from is-wikicamps-nz-free, without its table, which the guide already has) and "Does WikiCamps work offline?" (from does-wikicamps-nz-work-offline).
- `wikicamps-nz-vs-kiwicamping` gained "How to switch and move your trip over" (from wikicamps-not-working-new-zealand).

The old URL in every language is a noindex page that forwards at once to the same language's edition of
the new guide. The list is `lib/merged-guides.json`.

**Undo one:** delete its line from `lib/merged-guides.json`. The old article and its translations are
still in the repo, so the guide is back with the next build. The sections that moved stay in the other
guide until they are removed there too.

## Hidden translations

2,308 of the 7,784 live translated guides are `noindex`: still live for readers and in the language
switcher, but in no sitemap and no hreflang set. English guides are never hidden this way.

A translation was hidden when all of these were true:

- live since 16 November 2026 or earlier, so Google had at least 40 days with it;
- no clicks in the three months, and fewer than 5 impressions;
- no more than 1 impression in the last 28 days (29 November to 26 December), so pages that were just
  starting to show were left alone;
- not about a season or event still to come (winter, Easter, whales, wildflowers, dated 2027 guides).

The list is `lib/hidden-translations.json`; `docs/growth/hidden-translations-2026-12-28.tsv` has each
page's numbers on the day.

**Undo one:** delete the slug under its language in `lib/hidden-translations.json`. **Undo all:** make the
file `{}`.

A hidden page can't earn impressions, so it will never look better by itself. Bring one back when its
English guide or its other languages start getting clicks, or after its translation has been rewritten.

Expect Search Console's indexed count to fall by up to about 2,500 over the following weeks, and
"Excluded by noindex tag" to rise by the same amount. That fall is planned.
