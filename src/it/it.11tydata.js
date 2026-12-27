// Everything under src/it/ is Italian. See docs/i18n/README.md.
const { structuredData } = require('../../lib/translated-article');

module.exports = {
  lang: 'it',
  layout: 'base.njk',
  eleventyComputed: { structuredData },
};
