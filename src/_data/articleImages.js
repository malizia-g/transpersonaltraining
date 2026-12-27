// The picture of an article, keyed by the URL of its English page. Every
// language of the same article shows the same picture (Fabio, December 2026):
// a translated page looks it up with its `translationOf`.
// Drawings by Fabio Malizia. Files: src/assets/images/Artwork/, .jpg + .webp.
const DIR = '/assets/images/Artwork/';

module.exports = {
  '/lectures/collective-and-transgenerational-trauma/': {
    src: `${DIR}artwork-spheres-and-roots`,
    width: 1400,
    height: 1096,
    alt: {
      en: 'Drawing: red spheres joined by fine threads to one centre inside a circle, with pale roots spreading through brown earth around it',
      it: 'Disegno: sfere rosse unite da fili sottili a un unico centro dentro un cerchio, e intorno radici chiare nella terra bruna',
    },
  },
  '/lectures/the-alchemy-of-trauma-forging-transpersonal-gold-from-life-s-deepest-wounds/': {
    src: `${DIR}artwork-water-and-fire`,
    width: 984,
    height: 1400,
    alt: {
      en: 'Painting: a blue whirl with melted wax above red and orange flames, on a sheet with one burnt edge',
      it: 'Dipinto: un vortice blu con cera fusa sopra fiamme rosse e arancioni, su un foglio con un bordo bruciato',
    },
  },
  '/lectures/analytical-psychology-c-g-jung/': {
    src: `${DIR}artwork-tree-mandala`,
    width: 1400,
    height: 1400,
    alt: {
      en: 'Painted mandala: a tree crown at the top, a red seed in the centre and roots in yellow earth below, with blue and gold waves on both sides',
      it: 'Mandala dipinto: in alto la chioma di un albero, al centro un seme rosso, in basso le radici nella terra gialla, ai lati onde blu e oro',
    },
  },
  '/lectures/perinatal-matrices-death-and-rebirth/': {
    src: `${DIR}artwork-torn-circle`,
    width: 1400,
    height: 1067,
    alt: {
      en: 'Mixed-media mandala: a yellow and red core in a white circle speckled with red, held by a torn black ring',
      it: 'Mandala a tecnica mista: un nucleo giallo e rosso in un cerchio bianco punteggiato di rosso, chiuso da un anello nero strappato',
    },
  },
};
