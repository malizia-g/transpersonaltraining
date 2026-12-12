// Structured data for /board-members/: each member as a Person who works for
// the school, with a stable @id (#slug) that author and reviewer bylines on
// other pages point to.
const ORG = require('./_data/org');
const BOARD = require('./_data/board');

const SITE = 'https://transpersonal-training.com';
const URL = `${SITE}/board-members/`;

module.exports = {
  crumbName: 'School Leadership',
  eleventyComputed: {
    structuredData: (data) => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'AboutPage',
          '@id': `${URL}#page`,
          url: URL,
          name: 'School Leadership',
          description: data.description,
          about: ORG.ref,
          mainEntity: BOARD.map((p) => ({ '@id': `${URL}#${p.id}` })),
        },
        ...BOARD.map((p) => ({
          '@type': 'Person',
          '@id': `${URL}#${p.id}`,
          name: p.name,
          jobTitle: p.title,
          description: p.summary,
          image: SITE + p.image,
          url: `${URL}#${p.id}`,
          worksFor: ORG.ref,
          ...(p.teacherUrl ? { sameAs: [SITE + p.teacherUrl] } : {}),
        })),
      ],
    }),
  },
};
