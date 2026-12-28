// Everything under src/de/ is German. See docs/i18n/README.md.
const { structuredData } = require('../../lib/translated-article');

module.exports = {
  lang: 'de',
  layout: 'base.njk',
  eleventyComputed: { structuredData },
};
