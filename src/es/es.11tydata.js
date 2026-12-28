// Everything under src/es/ is Spanish. See docs/i18n/README.md.
const { structuredData } = require('../../lib/translated-article');

module.exports = {
  lang: 'es',
  layout: 'base.njk',
  eleventyComputed: { structuredData },
};
