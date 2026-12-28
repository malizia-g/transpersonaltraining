// Everything under src/pl/ is Polish. See docs/i18n/README.md.
const { structuredData } = require('../../lib/translated-article');

module.exports = {
  lang: 'pl',
  layout: 'base.njk',
  eleventyComputed: { structuredData },
};
