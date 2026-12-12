// Structured data for /schedule/: the in-person seminars and retreats as a Service offered by the school
// (Service markup on the main pages, as suggested by our SEO consultant).
const ORG = require('./_data/org');

const SITE = 'https://transpersonal-training.com';
const URL = `${SITE}/schedule/`;

module.exports = {
  eleventyComputed: {
    structuredData: (data) => ({
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${URL}#service`,
      name: 'Holotropic Breathwork Retreats & Transpersonal Seminars',
      serviceType: 'Holotropic Breathwork retreats and experiential seminars',
      description: data.description,
      url: URL,
      provider: ORG.ref,
      areaServed: { '@type': 'Place', name: 'Europe' },
      audience: { '@type': 'Audience', audienceType: 'Adults; open to everyone, no previous experience needed' },
      isRelatedTo: { '@id': `${SITE}/holotropic-breathwork-weekends/#service` },
    }),
  },
};
