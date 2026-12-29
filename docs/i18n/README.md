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
| `/de/vorlesungen/archetypen-jung/` | `/lectures/analytical-psychology-c-g-jung/` | `src/content/de/vorlesungen/archetypen-jung.md` |
| `/de/vorlesungen/familienaufstellung/` | `/lectures/family-constellations/` | `src/content/de/vorlesungen/familienaufstellung.md` |
| `/de/vorlesungen/grof-landkarte-der-psyche/` | `/lectures/stanislav-grof-s-map-of-the-psyche/` | `src/content/de/vorlesungen/grof-landkarte-der-psyche.md` |
| `/de/vorlesungen/psychosynthese-assagioli/` | `/lectures/psychosynthesis/` | `src/content/de/vorlesungen/psychosynthese-assagioli.md` |
| `/es/clases/arquetipos-de-jung/` | `/lectures/analytical-psychology-c-g-jung/` | `src/content/es/clases/arquetipos-de-jung.md` |
| `/es/clases/constelaciones-familiares/` | `/lectures/family-constellations/` | `src/content/es/clases/constelaciones-familiares.md` |
| `/es/clases/mapa-psique-grof/` | `/lectures/stanislav-grof-s-map-of-the-psyche/` | `src/content/es/clases/mapa-psique-grof.md` |
| `/es/clases/psicosintesis-assagioli/` | `/lectures/psychosynthesis/` | `src/content/es/clases/psicosintesis-assagioli.md` |
| `/fr/cours/archetypes-jung/` | `/lectures/analytical-psychology-c-g-jung/` | `src/content/fr/cours/archetypes-jung.md` |
| `/fr/cours/carte-psyche-grof/` | `/lectures/stanislav-grof-s-map-of-the-psyche/` | `src/content/fr/cours/carte-psyche-grof.md` |
| `/fr/cours/constellations-familiales/` | `/lectures/family-constellations/` | `src/content/fr/cours/constellations-familiales.md` |
| `/fr/cours/psychosynthese-assagioli/` | `/lectures/psychosynthesis/` | `src/content/fr/cours/psychosynthese-assagioli.md` |
| `/it/lezioni/archetipi-junghiani/` | `/lectures/analytical-psychology-c-g-jung/` | `src/content/it/lezioni/archetipi-junghiani.md` |
| `/it/lezioni/costellazioni-familiari/` | `/lectures/family-constellations/` | `src/content/it/lezioni/costellazioni-familiari.md` |
| `/it/lezioni/mappa-psiche-grof/` | `/lectures/stanislav-grof-s-map-of-the-psyche/` | `src/content/it/lezioni/mappa-psiche-grof.md` |
| `/it/lezioni/psicosintesi-assagioli/` | `/lectures/psychosynthesis/` | `src/content/it/lezioni/psicosintesi-assagioli.md` |
| `/pl/wyklady/archetypy-junga/` | `/lectures/analytical-psychology-c-g-jung/` | `src/content/pl/wyklady/archetypy-junga.md` |
| `/pl/wyklady/mapa-psychiki-grofa/` | `/lectures/stanislav-grof-s-map-of-the-psyche/` | `src/content/pl/wyklady/mapa-psychiki-grofa.md` |
| `/pl/wyklady/psychosynteza-assagioli/` | `/lectures/psychosynthesis/` | `src/content/pl/wyklady/psychosynteza-assagioli.md` |
| `/pl/wyklady/ustawienia-rodzinne/` | `/lectures/family-constellations/` | `src/content/pl/wyklady/ustawienia-rodzinne.md` |
| `/ru/lekcii/arhetipy-yunga/` | `/lectures/analytical-psychology-c-g-jung/` | `src/content/ru/lekcii/arhetipy-yunga.md` |
| `/ru/lekcii/karta-psihiki-grofa/` | `/lectures/stanislav-grof-s-map-of-the-psyche/` | `src/content/ru/lekcii/karta-psihiki-grofa.md` |
| `/ru/lekcii/psihosintez-assadzholi/` | `/lectures/psychosynthesis/` | `src/content/ru/lekcii/psihosintez-assadzholi.md` |
| `/ru/lekcii/semeynye-rasstanovki/` | `/lectures/family-constellations/` | `src/content/ru/lekcii/semeynye-rasstanovki.md` |

To add a page:

1. Put the text in `src/content/<lang>/<name>.md`. The front matter says which headings become
   collapsible sections and which one holds the FAQ (see `lib/translated-article.js`).
2. Add `src/<lang>/<name>.njk`, copying one of the existing ones. `translationOf` names the
   English page: the hreflang tags of both pages come from it, and a wrong URL stops the build.

Lecture articles live in a folder of their own per language (`src/it/lezioni/`, `src/de/vorlesungen/`…).
Their text has no `foldLevel` and `foldFrom`, so it is shown whole; `credit` is the line with the
teachers' names. In the text, link to the English address of a page: the build uses the translation when there is one.
`order` is the number of the article on Drive.

The links at the end of an article ("Related reading") are set once for every language, by the URL
of the English page, in `src/_data/relatedReading.js`.

An article has the same hero picture in every language: it is set once, by the URL of the English
page, in `src/_data/articleImages.js` (add the alt text in the new language there). It replaces
the page's `heroImage`.

To add a language, also add its block to `src/_data/i18n.js` and a `src/<lang>/<lang>.11tydata.js`.

The closing text and the notice at the top are in `src/_data/i18n.js`, once per language.
There is no redirect based on the browser's language: Google advises against it.
The privacy policy and the contact form are in English only.
