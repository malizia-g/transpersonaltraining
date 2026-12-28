// Everything under src/ru/ is Russian. See docs/i18n/README.md.
const { structuredData } = require('../../lib/translated-article');

module.exports = {
  lang: 'ru',
  layout: 'base.njk',
  eleventyComputed: { structuredData },
};
