# Pages in other languages

The site is in English. A few pages also exist in another language, only as entry points for
people who search in that language: a note at the top says the page is a translation and which
languages lectures and seminars are held in, the links lead to the English pages, and end with an invitation to write through the contact form.
(Fabio, December 2026.)

| Page | English original | Text |
|---|---|---|
| `/it/respirazione-olotropica/` | `/holotropic-breathwork-weekends/` | `src/content/it/respirazione-olotropica.md` |
| `/it/psicologia-transpersonale/` | `/what-is-transpersonal-psychology/` | `src/content/it/psicologia-transpersonale.md` |
| `/de/holotropes-atmen/` | `/holotropic-breathwork-weekends/` | `src/content/de/holotropes-atmen.md` |
| `/de/transpersonale-psychologie/` | `/what-is-transpersonal-psychology/` | `src/content/de/transpersonale-psychologie.md` |
| `/es/psicologia-transpersonal/` | `/what-is-transpersonal-psychology/` | `src/content/es/psicologia-transpersonal.md` |
| `/es/respiracion-holotropica/` | `/holotropic-breathwork-weekends/` | `src/content/es/respiracion-holotropica.md` |
| `/fr/psychologie-transpersonnelle/` | `/what-is-transpersonal-psychology/` | `src/content/fr/psychologie-transpersonnelle.md` |
| `/fr/respiration-holotropique/` | `/holotropic-breathwork-weekends/` | `src/content/fr/respiration-holotropique.md` |
| `/pl/oddychanie-holotropowe/` | `/holotropic-breathwork-weekends/` | `src/content/pl/oddychanie-holotropowe.md` |
| `/pl/psychologia-transpersonalna/` | `/what-is-transpersonal-psychology/` | `src/content/pl/psychologia-transpersonalna.md` |
| `/ru/holotropnoe-dyhanie/` | `/holotropic-breathwork-weekends/` | `src/content/ru/holotropnoe-dyhanie.md` |
| `/ru/transpersonalnaya-psihologiya/` | `/what-is-transpersonal-psychology/` | `src/content/ru/transpersonalnaya-psihologiya.md` |

To add a page:

1. Put the text in `src/content/<lang>/<name>.md`. The front matter says which headings become
   collapsible sections and which one holds the FAQ (see `lib/translated-article.js`).
2. Add `src/<lang>/<name>.njk`, copying one of the existing ones. `translationOf` names the
   English page: the hreflang tags of both pages come from it, and a wrong URL stops the build.

An article has the same hero picture in every language: it is set once, by the URL of the English
page, in `src/_data/articleImages.js` (add the alt text in the new language there). It replaces
the page's `heroImage`.

To add a language, also add its block to `src/_data/i18n.js` and a `src/<lang>/<lang>.11tydata.js`.

The closing text and the notice at the top are in `src/_data/i18n.js`, once per language.
There is no redirect based on the browser's language: Google advises against it.
The privacy policy and the contact form are in English only.
