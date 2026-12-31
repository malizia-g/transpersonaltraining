// Who reviewed each article from our lectures, keyed by the article's slug
// (/lectures/<slug>/). Shown as "Reviewed by …" at the top of the article and
// as WebPage.reviewedBy in the structured data (src/lectures/).
// A teacher goes in once they have reviewed the text and agreed to be named
// (Fabio, December 2026); answers are tracked in the Google Sheet
// "Teachers: article review, links and reels". The English article only: a
// review of the English text says nothing about its translations.
// Ids are the teacher file names in src/_data/teachers/, plus `fabio`.
const KATI = 'kati-wortelkamp';
const LYUDMILA = 'lyudmila-skartsesku';
const FABIO = 'fabio';

module.exports = {
  'archetypes': [KATI, FABIO],
  'counseling-skills': [LYUDMILA, FABIO],
  'holding-space': [LYUDMILA, FABIO],
  'holotropic-states-of-consciousness': [KATI, LYUDMILA, FABIO],
  'music-in-holotropic-breathwork': [KATI, FABIO],
  'practice-and-supervision': [LYUDMILA, FABIO],
  'psychotherapeutic-approaches': [LYUDMILA, FABIO],
  'stanislav-grof-s-map-of-the-psyche': [KATI, FABIO],
  'strategy-of-holotropic-breathwork-sessions': [LYUDMILA, FABIO],
  'the-hero-s-journey': [KATI, LYUDMILA, FABIO],
};
