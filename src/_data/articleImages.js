// The drawing in the hero of an article, keyed by the URL of its English page. Every
// language of the same article shows the same picture (Fabio, December 2026):
// a translated page looks it up with its `translationOf`. Shown by detail-hero.njk.
// Drawings by Fabio Malizia. Files: src/assets/images/breathwork-art/, .jpg + .webp.
// `position`: the part of the drawing the wide band shows (CSS object-position).
// `busy`: lines all over the drawing, so the title needs a darker veil.
const DIR = '/assets/images/breathwork-art/';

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
    position: '50% 28%',
    alt: {
      en: 'Painted mandala: a tree crown at the top, a red seed in the centre and roots in yellow earth below, with blue and gold waves on both sides',
      it: 'Mandala dipinto: in alto la chioma di un albero, al centro un seme rosso, in basso le radici nella terra gialla, ai lati onde blu e oro',
    },
  },
  '/lectures/collective-and-transgenerational-trauma/': {
    src: `${DIR}artwork-spheres-and-roots`,
    position: '50% 50%',
    busy: true,
    alt: {
      en: 'Drawing: red spheres joined by fine threads to one centre inside a circle, with pale roots spreading through brown earth around it',
      it: 'Disegno: sfere rosse unite da fili sottili a un unico centro dentro un cerchio, e intorno radici chiare nella terra bruna',
    },
  },
  '/lectures/the-alchemy-of-trauma-forging-transpersonal-gold-from-life-s-deepest-wounds/': {
    src: `${DIR}artwork-water-and-fire`,
    position: '50% 45%',
    alt: {
      en: 'Painting: a blue whirl with melted wax above red and orange flames, on a sheet with one burnt edge',
      it: 'Dipinto: un vortice blu con cera fusa sopra fiamme rosse e arancioni, su un foglio con un bordo bruciato',
    },
  },
  '/lectures/counseling-skills/': {
    src: `${DIR}artwork-written-circle`,
    position: '50% 50%',
    busy: true,
    alt: {
      en: 'Drawing: a circle filled with lines of handwriting, with yellow strokes, red marks and short phrases in the corners',
      it: 'Disegno: un cerchio pieno di righe scritte a mano, con tratti gialli, segni rossi e brevi frasi negli angoli',
    },
  },
};
