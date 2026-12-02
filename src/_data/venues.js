// The places seminars happen, and how to get there.
//
// The Seminars sheet says *where* each seminar is (columns City and Venue);
// this file says what the site knows about each place: its address, a Google
// Maps link and the arrival directions. lib/seminars.js matches a sheet row to
// an entry here through `match` — any of those words appearing in the row's
// Venue, City or Title cell is enough.
//
// `city` is the nearest large city, the one a visitor (and a search engine)
// recognises; `place` is the village or estate itself. Both go into every
// seminar URL, e.g. /seminars/…-freiburg-todtmoos-2026-11-18/.
//
// Directions for the two residential venues come from the organisers: Kati
// Wortelkamp's "Seminar location_Todtmoos" PDF (also offered as a download,
// unchanged) and Georgia Pownall's "Travel & Accomodation – Tuscany,
// Monteverdi" document. Personal phone numbers in those documents are left
// out of the page on purpose — participants get them by email once booked.

function maps(query) {
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
}

const venues = {
  todtmoos: {
    key: 'todtmoos',
    name: 'Haus am Mühlenbach',
    place: 'Todtmoos',
    city: 'Freiburg',
    region: 'Black Forest',
    country: 'Germany',
    countryCode: 'DE',
    match: ['todtmoos', 'mühlenbach', 'muehlenbach', 'muhlenbach'],
    address: {
      street: 'Mühlematt 6',
      postalCode: '79682',
      locality: 'Todtmoos-Au',
    },
    website: 'http://www.haus-am-muehlenbach.de/',
    maps: maps('Haus am Mühlenbach, Mühlematt 6, 79682 Todtmoos-Au, Germany'),
    page: '/venues/#todtmoos',
    hero: '/assets/images/Headers/hero-schedule-todtmoos-valley',
    heroAlt: 'The green Black Forest valley around the seminar house at Todtmoos',
    arrivalAnchor: 'getting-to-todtmoos',
    // Printed from the texts below by scripts/build-directions-pdf.js.
    pdf: '/assets/documents/directions-todtmoos.pdf',
    summary: 'A seminar house in the southern Black Forest, about an hour from Freiburg, Basel and Zurich.',
    notes: [
      'Mobile phone reception is usually only possible outside the house; Wi-Fi is available.',
      'Before each intensive the participant mailing list is opened to everyone, so you can arrange to drive together.',
    ],
    // How to get there, in four fixed entries (car, train, bus, plane): the
    // venue page shows them as an accordion, the seminar pages as a list,
    // and scripts/build-directions-pdf.js prints them into the PDF.
    // TODO(Georgia): final texts for each entry; these are the current ones,
    // only split into the four entries.
    arrival: [
      {
        key: 'car',
        mode: 'By car',
        icon: 'car',
        html: 'Take the A5 towards Basel as far as the Weil am Rhein junction, then the A98 to Lörrach and the B317 to Schopfheim. From there the B518 to Wehr, and from Wehr the L148 to Todtmoos. The first village after the Wehratal gorge is Todtmoos-Au: take the first road on the right up the hill, then the next left. The seminar house is the last house on the right.',
      },
      {
        key: 'train',
        mode: 'By train',
        icon: 'train-front',
        html: 'Travel to <strong>Basel Badischer Bahnhof</strong> (Basel Bad Bf) and change to the local train towards Waldshut. Get off at <strong>Bad Säckingen</strong> and take the local <strong>bus 7320</strong> to Todtmoos-Au, where the seminar house is. Current connections: <a href="https://int.bahn.de/en" target="_blank" rel="noopener">int.bahn.de</a>.',
      },
      {
        key: 'bus',
        mode: 'By bus (Flixbus)',
        icon: 'bus',
        html: '<a href="https://www.flixbus.de/" target="_blank" rel="noopener">FlixBus</a> runs from Basel/Mulhouse airport to Freiburg: leave the airport on the <strong>French side</strong>. From Freiburg or Basel continue by train and bus as described under <em>By train</em>.',
      },
      {
        key: 'plane',
        mode: 'By plane',
        icon: 'plane',
        html: '<strong>Basel/Mulhouse</strong> and <strong>Zurich</strong> airports are about an hour’s drive away. Public transport from Basel airport works but is complicated: leave the airport on the <strong>Swiss side</strong> and search “Basel Flughafen” to “Todtmoos Au” on <a href="https://int.bahn.de/en" target="_blank" rel="noopener">int.bahn.de</a>.',
      },
    ],
  },

  monteverdi: {
    key: 'monteverdi',
    name: 'Tenuta di Monteverdi',
    place: 'Monteverdi',
    city: 'Grosseto',
    region: 'Tuscany',
    country: 'Italy',
    countryCode: 'IT',
    match: ['monteverdi', 'tuscany', 'toscana'],
    address: {
      street: 'Località Monteverdi',
      postalCode: '58045',
      locality: 'Paganico (GR)',
    },
    website: 'https://www.grimaldisavelli.com/tenuta-di-monteverdi-estate/',
    maps: maps('Tenuta di Monteverdi, Località Monteverdi, 58045 Paganico GR, Italy'),
    page: '/venues/#monteverdi',
    hero: '/assets/images/Venue/monteverdi-farmhouse-exterior',
    heroAlt: 'Ivy-covered farmhouse at the Tenuta di Monteverdi in Tuscany',
    arrivalAnchor: 'getting-to-monteverdi',
    pdf: '/assets/documents/directions-monteverdi.pdf',
    summary: 'A historic estate in the Maremma, southern Tuscany, reached by train via Grosseto.',
    notes: [
      'Transfers between Grosseto station and Monteverdi can be arranged for an extra cost, paid in cash (euros): about €20 per person with two or three people in the car, more if you travel alone. Wait outside the front of the station.',
      'A mat is provided for the breathwork. Please bring your own pillow, eye mask, ear plugs if you need them, blanket, top sheet, water bottle, journal and pens or paints. In winter bring warm clothes, a hot-water bottle and slippers.',
      'Meals are vegetarian and almost entirely organic, about €4 per meal, served in the villa or the seminar room. Tell us about any allergies or intolerances before you arrive.',
    ],
    // TODO(Georgia): final texts for each entry; these are the current ones
    // from the "Travel & Accomodation – Tuscany, Monteverdi" document, only
    // split into the four entries. There is no driving route yet.
    arrival: [
      {
        key: 'car',
        mode: 'By car',
        icon: 'car',
        html: 'The estate is near Paganico, in the province of Grosseto: <a href="https://www.google.com/maps/search/?api=1&query=Tenuta%20di%20Monteverdi%2C%20Localit%C3%A0%20Monteverdi%2C%2058045%20Paganico%20GR%2C%20Italy" target="_blank" rel="noopener">open the route in Google Maps</a>. If you come by train, a transfer by car can take you from <strong>Grosseto station</strong> to the estate and back at the end — ask us when you book.',
      },
      {
        key: 'train',
        mode: 'By train',
        icon: 'train-front',
        html: 'The nearest station is <strong>Grosseto</strong>. Trains from <strong>Pisa Centrale</strong> and from <strong>Roma Termini</strong> to Grosseto take about 1 h 30 – 2 h; all of them can be booked on <a href="https://www.thetrainline.com/" target="_blank" rel="noopener">Trainline</a>. From Grosseto, a transfer can take you to Monteverdi (see <em>By car</em>).',
      },
      {
        key: 'bus',
        mode: 'By bus (Flixbus)',
        icon: 'bus',
        html: 'If you prefer not to fly, <a href="https://www.flixbus.com/" target="_blank" rel="noopener">FlixBus</a> runs from all over Italy, usually stopping at Siena, Grosseto or (less often) Paganico.',
      },
      {
        key: 'plane',
        mode: 'By plane',
        icon: 'plane',
        html: 'The easiest airport is <strong>Pisa (PSA)</strong>: the PisaMover shuttle runs every 5 minutes to Pisa Centrale (5 minutes), then the train to Grosseto. Or fly into <strong>Rome Fiumicino (FCO)</strong> and take the Leonardo Express to Roma Termini (every 15 minutes, 30 minutes), then the train to Grosseto.',
      },
    ],
    rooms: {
      caption: 'Accommodation at Monteverdi, price per person in euros',
      nights: [1, 2, 3, 4, 5],
      rows: [
        { label: 'Flat, single occupancy (shared bathroom)', perNight: 35 },
        { label: 'Flat, double occupancy (shared bathroom)', perNight: 26 },
        { label: 'Villa, single occupancy (en suite)', perNight: 40 },
        { label: 'Villa, double occupancy (en suite)', perNight: 35 },
        { label: 'Main house, single occupancy (shared bathroom)', perNight: 40 },
        { label: 'Main house, double occupancy (shared bathroom)', perNight: 35 },
      ],
      extras: 'Bedding €10 and towel €2 per stay. Please pay in cash; an invoice can be issued on request.',
    },
  },

  // Places without a fixed house of our own: a city (and, where known, the
  // partner venue) is all the site can say about them.
  chisinau: { key: 'chisinau', place: 'Chisinau', city: 'Chisinau', country: 'Moldova', countryCode: 'MD', match: ['chisinau', 'moldova', 'dniester'], maps: maps('Chisinau, Moldova'), page: '/venues/#secondary-venues', hero: '/assets/images/Venue/venue-dniester-valley-view', heroAlt: 'View over the Dniester river valley in Moldova' },
  riga: { key: 'riga', place: 'Riga', city: 'Riga', country: 'Latvia', countryCode: 'LV', match: ['riga'], maps: maps('Riga, Latvia') },
  bucharest: { key: 'bucharest', place: 'Bucharest', city: 'Bucharest', country: 'Romania', countryCode: 'RO', match: ['bucharest'], maps: maps('Bucharest, Romania') },
  carate: { key: 'carate', place: 'Carate Brianza', city: 'Milan', country: 'Italy', countryCode: 'IT', match: ['carate'], maps: maps('Carate Brianza, Italy') },
  milan: { key: 'milan', place: 'Milan', city: 'Milan', country: 'Italy', countryCode: 'IT', match: ['milan', 'milano'], maps: maps('Milan, Italy') },
  spetses: { key: 'spetses', place: 'Spetses', city: 'Athens', country: 'Greece', countryCode: 'GR', match: ['spetses', 'greece'], maps: maps('Spetses, Greece') },
};

// Most specific first: "Option: Holotropic Breathwork (Todtmoos)" must not be
// taken for Milan because the description mentions Italy, and a Carate row
// must not collapse into plain Milan.
const order = ['todtmoos', 'monteverdi', 'carate', 'milan', 'riga', 'bucharest', 'spetses', 'chisinau'];

module.exports = { ...venues, _order: order };
