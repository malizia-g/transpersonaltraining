// Structured data for /training-overview/: the four-year training as a Service offered by the school
// (Service markup on the main pages, as suggested by our SEO consultant).
const ORG = require('./_data/org');

const SITE = 'https://transpersonal-training.com';
const URL = `${SITE}/training-overview/`;

module.exports = {
  eleventyComputed: {
    structuredData: (data) => ({
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${URL}#service`,
      name: 'Transpersonal Psychotherapy & Holotropic Breathing Facilitator Training',
      serviceType: 'Professional training in transpersonal psychotherapy and Holotropic Breathing',
      description: data.description,
      url: URL,
      provider: ORG.ref,
      areaServed: [{ '@type': 'Place', name: 'Europe' }, { '@type': 'Place', name: 'Online' }],
      audience: { '@type': 'Audience', audienceType: 'Adults training as psychotherapists, counsellors or breathwork facilitators' },
      // The same programme, described as a course on the home page.
      isRelatedTo: { '@id': `${SITE}/#training-course` },
    }),
  },
};
