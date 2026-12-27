// The drawing in the hero of an article, keyed by the URL of its English page. Every
// language of the same article shows the same picture (Fabio, December 2026):
// a translated page looks it up with its `translationOf`. Shown by detail-hero.njk.
// Drawings by Fabio Malizia. Files: src/assets/images/Artwork/, .jpg + .webp.
// `position`: the part of the drawing the wide band shows (CSS object-position).
const DIR = '/assets/images/Artwork/';

module.exports = {
  '/holotropic-breathwork-weekends/': {
    src: `${DIR}artwork-torn-circle`,
    position: '50% 50%',
    alt: {
      en: 'Mixed-media mandala: a yellow and red core in a white circle speckled with red, held by a torn black ring',
      it: 'Mandala a tecnica mista: un nucleo giallo e rosso in un cerchio bianco punteggiato di rosso, chiuso da un anello nero strappato',
    },
  },
  '/what-is-transpersonal-psychology/': {
    src: `${DIR}artwork-tree-mandala`,
    position: '50% 27%',
    alt: {
      en: 'Painted mandala: a tree crown at the top, a red seed in the centre and roots in yellow earth below, with blue and gold waves on both sides',
      it: 'Mandala dipinto: in alto la chioma di un albero, al centro un seme rosso, in basso le radici nella terra gialla, ai lati onde blu e oro',
    },
  },
};
