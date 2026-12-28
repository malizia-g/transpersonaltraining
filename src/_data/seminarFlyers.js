// The info sheet (PDF) offered for download on a seminar's page.
//
// Matched by venue key (venues.js) and start month rather than by URL, so a
// corrected date or title in the Seminars sheet doesn't lose the download.
// Files: src/assets/documents/seminars/. The texts are Kati Wortelkamp's; as in
// venues.js, Georgia Pownall's personal phone number is left out of the web versions.
// `note` says what the sheet covers when that isn't the whole seminar.
const DIR = '/assets/documents/seminars/';

module.exports = [
  {
    venue: 'monteverdi',
    month: '2027-01',
    file: `${DIR}double-holotropic-breathwork-tuscany-2027.pdf`,
    note: 'Schedule, costs, what to bring and how to get there.',
  },
  {
    venue: 'todtmoos',
    month: '2027-02',
    file: `${DIR}gisela-moehle-breathwork-bodywork-2027.pdf`,
    note: 'Programme, costs and booking, what to bring and how to get there.',
  },
  {
    venue: 'todtmoos',
    month: '2027-04',
    file: `${DIR}rainer-pervoeltz-the-central-2027.pdf`,
    note: 'The four days with Rainer Pervöltz, 8–11 April: his approach, costs and how to get there.',
  },
];
