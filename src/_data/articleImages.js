// The drawing in the hero of an article, keyed by the URL of its English page. Every
// language of the same article shows the same picture (Fabio, December 2026):
// a translated page looks it up with its `translationOf`. Shown by detail-hero.njk.
// Drawings by Fabio Malizia and by people of the school. Files: src/assets/images/breathwork-art/, .jpg + .webp.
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
  '/lectures/psychotherapeutic-approaches/': {
    src: `${DIR}artwork-two-brains`,
    position: '50% 45%',
    alt: {
      en: 'Drawing: a small brain and a large one, each half grey and half in colour, in two overlapping circles',
      it: 'Disegno: un cervello piccolo e uno grande, metà grigi e metà a colori, in due cerchi che si sovrappongono',
    },
  },
  '/lectures/process-oriented-therapy/': {
    src: `${DIR}artwork-inner-landscape`,
    position: '50% 45%',
    busy: true,
    alt: {
      en: 'Drawing in a circle: a figure with a burning heart, a flying saucer, a blue sphere, two people embracing and a tree with open arms',
      it: 'Disegno in un cerchio: una figura con il cuore in fiamme, un disco volante, una sfera blu, due persone abbracciate e un albero a braccia aperte',
    },
  },
  '/lectures/perinatal-matrices-death-and-rebirth/': {
    src: `${DIR}artwork-threads-and-birth`,
    position: '50% 50%',
    busy: true,
    alt: {
      en: 'Drawing in a circle: a kneeling figure pulls a tangle of threads, beside a baby curled in a womb and an open book',
      it: 'Disegno in un cerchio: una figura in ginocchio tira un groviglio di fili, accanto a un bambino raccolto nel grembo e a un libro aperto',
    },
  },
  '/lectures/analytical-psychology-c-g-jung/': {
    src: `${DIR}artwork-eye-and-colours`,
    position: '50% 45%',
    busy: true,
    alt: {
      en: 'Drawing in a circle: on one side a cracked grey face with a weeping eye, on the other flowing bands of bright colour',
      it: 'Disegno in un cerchio: da un lato un volto grigio e screpolato con un occhio che piange, dall\'altro nastri di colori vivaci',
    },
  },
  '/lectures/biotransenergetics/': {
    src: `${DIR}artwork-blooming-woman`,
    position: '50% 15%',
    alt: {
      en: 'Drawing: a woman with raised arms and closed eyes, sitting among large flowers inside a circle',
      it: 'Disegno: una donna con le braccia alzate e gli occhi chiusi, seduta tra grandi fiori dentro un cerchio',
    },
  },
  '/lectures/family-constellations/': {
    src: `${DIR}artwork-soul-siblings`,
    position: '50% 40%',
    busy: true,
    alt: {
      en: 'Drawing: small figures linked by arrows, a hand, a brain that becomes roots, a tree and a string of coloured beads',
      it: 'Disegno: piccole figure unite da frecce, una mano, un cervello che diventa radici, un albero e una collana di perle colorate',
    },
  },
  '/lectures/regression-therapy/': {
    src: `${DIR}artwork-ancestral-figures`,
    position: '50% 35%',
    alt: {
      en: 'Painting in a circle: dark bent figures on the left, a red standing figure on the right holding a strand of DNA that leaves the circle',
      it: 'Dipinto in un cerchio: a sinistra figure scure e curve, a destra una figura rossa in piedi che tiene un filamento di DNA che esce dal cerchio',
    },
  },
  '/lectures/psychosynthesis/': {
    src: `${DIR}artwork-many-faces`,
    position: '50% 45%',
    alt: {
      en: 'Painting in a circle: several faces merged into one, a hand at the mouth and another hand in a violet cloud',
      it: 'Dipinto in un cerchio: più volti fusi in uno solo, una mano alla bocca e un\'altra mano in una nuvola viola',
    },
  },
};
