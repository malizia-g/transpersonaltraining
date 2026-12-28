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
      de: 'Mandala in Mischtechnik: ein gelb-roter Kern in einem weißen, rot gesprenkelten Kreis, umschlossen von einem gerissenen schwarzen Ring',
      es: 'Mandala en técnica mixta: un núcleo amarillo y rojo en un círculo blanco salpicado de rojo, cerrado por un anillo negro rasgado',
      fr: 'Mandala en technique mixte : un noyau jaune et rouge dans un cercle blanc moucheté de rouge, entouré d’un anneau noir déchiré',
      pl: 'Mandala w technice mieszanej: żółto-czerwone jądro w białym kręgu nakrapianym czerwienią, otoczone rozdartym czarnym pierścieniem',
      ru: 'Мандала в смешанной технике: жёлто-красное ядро в белом круге с красными брызгами, окружённое рваным чёрным кольцом',
    },
  },
  '/what-is-transpersonal-psychology/': {
    src: `${DIR}artwork-tree-mandala`,
    position: '50% 28%',
    alt: {
      en: 'Painted mandala: a tree crown at the top, a red seed in the centre and roots in yellow earth below, with blue and gold waves on both sides',
      it: 'Mandala dipinto: in alto la chioma di un albero, al centro un seme rosso, in basso le radici nella terra gialla, ai lati onde blu e oro',
      de: 'Gemaltes Mandala: oben eine Baumkrone, in der Mitte ein roter Samen, unten Wurzeln in gelber Erde, an den Seiten blaue und goldene Wellen',
      es: 'Mandala pintado: arriba la copa de un árbol, en el centro una semilla roja, abajo raíces en tierra amarilla y a los lados olas azules y doradas',
      fr: 'Mandala peint : en haut la cime d’un arbre, au centre une graine rouge, en bas des racines dans la terre jaune, sur les côtés des vagues bleues et dorées',
      pl: 'Malowana mandala: u góry korona drzewa, pośrodku czerwone nasiono, na dole korzenie w żółtej ziemi, po bokach niebieskie i złote fale',
      ru: 'Нарисованная мандала: вверху крона дерева, в центре красное семя, внизу корни в жёлтой земле, по бокам синие и золотые волны',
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
      de: 'Zeichnung in einem Kreis: auf der einen Seite ein graues, rissiges Gesicht mit einem weinenden Auge, auf der anderen leuchtende Farbbänder',
      es: 'Dibujo en un círculo: a un lado un rostro gris y agrietado con un ojo que llora, al otro cintas de colores vivos',
      fr: 'Dessin dans un cercle : d’un côté un visage gris et craquelé avec un œil qui pleure, de l’autre des rubans de couleurs vives',
      pl: 'Rysunek w kręgu: po jednej stronie szara, popękana twarz z płaczącym okiem, po drugiej wstęgi żywych kolorów',
      ru: 'Рисунок в круге: с одной стороны серое потрескавшееся лицо с плачущим глазом, с другой — ленты ярких цветов',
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
      de: 'Zeichnung: kleine, durch Pfeile verbundene Figuren, eine Hand, ein Gehirn, das zu Wurzeln wird, ein Baum und eine Kette bunter Perlen',
      es: 'Dibujo: pequeñas figuras unidas por flechas, una mano, un cerebro que se convierte en raíces, un árbol y un collar de cuentas de colores',
      fr: 'Dessin : de petites figures reliées par des flèches, une main, un cerveau qui devient racines, un arbre et un collier de perles colorées',
      pl: 'Rysunek: małe postacie połączone strzałkami, dłoń, mózg przechodzący w korzenie, drzewo i sznur kolorowych koralików',
      ru: 'Рисунок: маленькие фигуры, соединённые стрелками, рука, мозг, переходящий в корни, дерево и нить цветных бусин',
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
      de: 'Gemälde in einem Kreis: mehrere Gesichter, zu einem verschmolzen, eine Hand am Mund und eine weitere Hand in einer violetten Wolke',
      es: 'Pintura en un círculo: varios rostros fundidos en uno solo, una mano en la boca y otra mano en una nube violeta',
      fr: 'Peinture dans un cercle : plusieurs visages fondus en un seul, une main sur la bouche et une autre dans un nuage violet',
      pl: 'Obraz w kręgu: kilka twarzy zlanych w jedną, dłoń przy ustach i druga dłoń w fioletowej chmurze',
      ru: 'Картина в круге: несколько лиц, слитых в одно, рука у рта и другая рука в фиолетовом облаке',
    },
  },

  // Articles still without a drawing of their own show a detail of one above
  // (files named *-detail). Each is replaced as new drawings arrive.
  '/lectures/archetypes/': {
    src: `${DIR}artwork-many-faces-detail`,
    position: '50% 40%',
    alt: {
      en: 'Painting, detail: two profiles and a third face merged into one, under blue rain',
      it: 'Dipinto, particolare: due profili e un terzo volto fusi in uno solo, sotto una pioggia blu',
    },
  },
  '/lectures/creative-evolution-2-0/': {
    src: `${DIR}artwork-colour-ribbons-detail`,
    position: '50% 40%',
    busy: true,
    alt: {
      en: 'Drawing, detail: ribbons of pink, green and yellow twist like DNA beside a tree',
      it: 'Disegno, particolare: nastri rosa, verdi e gialli si intrecciano come un DNA accanto a un albero',
    },
  },
  '/lectures/emotions-shame-fear-guilt/': {
    src: `${DIR}artwork-three-figures`,
    position: '50% 12%',
    alt: {
      en: 'Drawing: a woman and two children in black, with lowered eyes, in front of green mountains',
      it: 'Disegno: una donna e due bambini vestiti di nero, con gli occhi bassi, davanti a montagne verdi',
    },
  },
  '/lectures/foundations-of-transpersonal-psychotherapy/': {
    src: `${DIR}artwork-roots-detail`,
    position: '50% 40%',
    alt: {
      en: 'Painted mandala, detail: red roots spreading through a triangle of yellow earth',
      it: 'Mandala dipinto, particolare: radici rosse in un triangolo di terra gialla',
    },
  },
  '/lectures/gestalt-chair-work/': {
    src: `${DIR}artwork-dialogue-detail`,
    position: '50% 45%',
    alt: {
      en: 'Painting, detail: a large dark figure bends towards a smaller one',
      it: 'Dipinto, particolare: una grande figura scura si china verso una più piccola',
    },
  },
  '/lectures/history-of-transpersonal-psychology/': {
    src: `${DIR}artwork-handwriting-detail`,
    position: '50% 40%',
    busy: true,
    alt: {
      en: 'Drawing, detail: lines of handwriting inside the edge of a circle, with yellow and red marks',
      it: 'Disegno, particolare: righe scritte a mano dentro il bordo di un cerchio, con segni gialli e rossi',
    },
  },
  '/lectures/holding-space/': {
    src: `${DIR}artwork-spheres-held-detail`,
    position: '50% 45%',
    busy: true,
    alt: {
      en: 'Drawing, detail: red spheres in a white circle, held all round by brown roots',
      it: 'Disegno, particolare: sfere rosse in un cerchio bianco, circondato e sorretto da radici marroni',
    },
  },
  '/lectures/holotropic-states-of-consciousness/': {
    src: `${DIR}artwork-golden-core-detail`,
    position: '50% 50%',
    alt: {
      en: 'Mixed-media mandala, detail: a golden core with red marks, speckled with dark red',
      it: 'Mandala a tecnica mista, particolare: un nucleo dorato con segni rossi, punteggiato di rosso scuro',
    },
  },
  '/lectures/hypnotherapy-and-the-inner-child/': {
    src: `${DIR}artwork-face-and-butterfly`,
    position: '50% 42%',
    alt: {
      en: 'Painting: a face with wide blue eyes, with a pink flower, a butterfly and a hand mirror around it',
      it: 'Dipinto: un volto con grandi occhi azzurri, e intorno un fiore rosa, una farfalla e uno specchio',
    },
  },
  '/lectures/kundalini-awakening/': {
    src: `${DIR}artwork-rising-tree-detail`,
    position: '50% 55%',
    alt: {
      en: 'Painted mandala, detail: a tree with red branches rising from a red seed among blue and gold waves',
      it: 'Mandala dipinto, particolare: un albero dai rami rossi che sale da un seme rosso, tra onde blu e oro',
    },
  },
  '/lectures/love-in-the-context-of-psychotherapy/': {
    src: `${DIR}artwork-embrace-detail`,
    position: '50% 45%',
    alt: {
      en: 'Drawing, detail: two people embracing on an orange field, under a blue sphere',
      it: 'Disegno, particolare: due persone abbracciate in un campo arancione, sotto una sfera blu',
    },
  },
  '/lectures/meditation-and-heart-based-therapy/': {
    src: `${DIR}artwork-red-heart-detail`,
    position: '50% 55%',
    alt: {
      en: 'Painted mandala, detail: a red heart-like seed in the centre of blue and gold waves',
      it: 'Mandala dipinto, particolare: un seme rosso come un cuore al centro di onde blu e oro',
    },
  },
  '/lectures/music-in-holotropic-breathwork/': {
    src: `${DIR}artwork-blue-whirl-detail`,
    position: '50% 55%',
    alt: {
      en: 'Painting, detail: a blue whirl of brushstrokes with a wave of melted wax',
      it: 'Dipinto, particolare: un vortice blu di pennellate con un\'onda di cera fusa',
    },
  },
  '/lectures/practice-and-supervision/': {
    src: `${DIR}artwork-overlapping-circles-detail`,
    position: '50% 45%',
    busy: true,
    alt: {
      en: 'Drawing, detail: two overlapping circles, each with a brain inside',
      it: 'Disegno, particolare: due cerchi che si sovrappongono, ognuno con un cervello dentro',
    },
  },
  '/lectures/psychedelics-in-therapy/': {
    src: `${DIR}artwork-flying-saucer-detail`,
    position: '50% 45%',
    alt: {
      en: 'Drawing, detail: a flying saucer and a blue sphere among curved blue lines',
      it: 'Disegno, particolare: un disco volante e una sfera blu tra linee curve azzurre',
    },
  },
  '/lectures/psychopathology-transpersonal-view/': {
    src: `${DIR}artwork-cracked-eye-detail`,
    position: '50% 45%',
    busy: true,
    alt: {
      en: 'Drawing, detail: a weeping eye in a cracked grey face, beside bands of colour',
      it: 'Disegno, particolare: un occhio che piange in un volto grigio e screpolato, accanto a nastri colorati',
    },
  },
  '/lectures/resource-based-systemic-therapy/': {
    src: `${DIR}artwork-trees-detail`,
    position: '50% 35%',
    alt: {
      en: 'Drawing, detail: a grey brain beside two green trees and coloured beads',
      it: 'Disegno, particolare: un cervello grigio accanto a due alberi verdi e a perle colorate',
    },
  },
  '/lectures/spiritual-emergency/': {
    src: `${DIR}artwork-flames-detail`,
    position: '50% 40%',
    alt: {
      en: 'Painting, detail: red and orange flames crossed by black strokes',
      it: 'Dipinto, particolare: fiamme rosse e arancioni attraversate da segni neri',
    },
  },
  '/lectures/stanislav-grof-s-map-of-the-psyche/': {
    src: `${DIR}artwork-threads-to-centre-detail`,
    position: '50% 40%',
    busy: true,
    alt: {
      en: 'Drawing, detail: red spheres joined by fine threads to one centre',
      it: 'Disegno, particolare: sfere rosse unite da fili sottili a un unico centro',
      de: 'Zeichnung, Ausschnitt: rote Kugeln, durch feine Fäden mit einer Mitte verbunden',
      es: 'Dibujo, detalle: esferas rojas unidas por hilos finos a un único centro',
      fr: 'Dessin, détail : des sphères rouges reliées par des fils fins à un même centre',
      pl: 'Rysunek, fragment: czerwone kule połączone cienkimi nićmi z jednym środkiem',
      ru: 'Рисунок, фрагмент: красные сферы, соединённые тонкими нитями с одним центром',
    },
  },
  '/lectures/strategy-of-holotropic-breathwork-sessions/': {
    src: `${DIR}artwork-torn-edge-detail`,
    position: '50% 45%',
    alt: {
      en: 'Mixed-media mandala, detail: the torn black ring and the golden core',
      it: 'Mandala a tecnica mista, particolare: l\'anello nero strappato e il nucleo dorato',
    },
  },
  '/lectures/the-hero-s-journey/': {
    src: `${DIR}artwork-pulling-threads-detail`,
    position: '50% 60%',
    busy: true,
    alt: {
      en: 'Drawing, detail: a kneeling figure pulls a tangle of coloured threads',
      it: 'Disegno, particolare: una figura in ginocchio tira un groviglio di fili colorati',
    },
  },
};
