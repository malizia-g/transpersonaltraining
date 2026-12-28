// Everything under src/fr/ is French. See docs/i18n/README.md.
const { structuredData } = require('../../lib/translated-article');

module.exports = {
  lang: 'fr',
  layout: 'base.njk',
  eleventyComputed: { structuredData },
};
