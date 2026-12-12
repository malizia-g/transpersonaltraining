// Structured data for /become-a-practice-client/: low-cost sessions with supervised students as a Service offered by the school
// (Service markup on the main pages, as suggested by our SEO consultant).
const ORG = require('./_data/org');

const SITE = 'https://transpersonal-training.com';
const URL = `${SITE}/become-a-practice-client/`;

module.exports = {
  eleventyComputed: {
    structuredData: (data) => ({
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${URL}#service`,
      name: 'Low-Cost Counselling & Breathwork with Supervised Students',
      serviceType: 'Supervised counselling and breathwork sessions with trainees',
      description: data.description,
      url: URL,
      provider: ORG.ref,
      areaServed: [{ '@type': 'Place', name: 'Europe' }, { '@type': 'Place', name: 'Online' }],
      audience: { '@type': 'Audience', audienceType: 'Adults looking for low-cost counselling or breathwork' },
    }),
  },
};
