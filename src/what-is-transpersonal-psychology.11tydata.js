// Structured data for /what-is-transpersonal-psychology/.
// The FAQ lives in src/content/what-is-transpersonal-psychology/11-faq.md and is
// rendered on the page from the same file, so the FAQPage markup and the visible
// questions can never drift apart (Google requires them to match).
const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const SITE = 'https://transpersonal-training.com';
const URL = `${SITE}/what-is-transpersonal-psychology/`;

function faq() {
  try {
    const raw = fs.readFileSync(path.join(__dirname, 'content/what-is-transpersonal-psychology/11-faq.md'), 'utf-8');
    return matter(raw).data.faq || [];
  } catch (e) {
    return [];
  }
}

module.exports = {
  breadcrumbParent: { name: 'Resources', url: '/resources/' },
  crumbName: 'What is Transpersonal Psychology',
  eleventyComputed: {
    structuredData: (data) => {
      const publisher = {
        '@type': 'EducationalOrganization',
        name: 'Transpersonal Training',
        url: SITE,
      };
      const article = {
        '@type': 'Article',
        '@id': `${URL}#article`,
        headline: 'What is Transpersonal Psychology?',
        description: data.description,
        url: URL,
        mainEntityOfPage: URL,
        inLanguage: 'en',
        image: `${SITE}/assets/images/Headers/hero-what-is-tp-window-forest.jpg`,
        about: [
          { '@type': 'Thing', name: 'Transpersonal psychology', sameAs: 'https://en.wikipedia.org/wiki/Transpersonal_psychology' },
          { '@type': 'Thing', name: 'Holotropic Breathwork', sameAs: 'https://en.wikipedia.org/wiki/Holotropic_Breathwork' },
        ],
        publisher,
        // Author and reviewer are set in the page front matter once the faculty
        // member who signs the page is confirmed. Until then, the school is the author.
        author: data.pageAuthor
          ? { '@type': 'Person', name: data.pageAuthor.name, ...(data.pageAuthor.url ? { url: `${SITE}${data.pageAuthor.url}` } : {}) }
          : publisher,
      };
      if (data.pageReviewer) {
        article.reviewedBy = { '@type': 'Person', name: data.pageReviewer.name, ...(data.pageReviewer.url ? { url: `${SITE}${data.pageReviewer.url}` } : {}) };
      }
      const items = faq();
      const graph = [article];
      if (items.length) {
        graph.push({
          '@type': 'FAQPage',
          '@id': `${URL}#faq`,
          mainEntity: items.map((i) => ({
            '@type': 'Question',
            name: i.q,
            acceptedAnswer: { '@type': 'Answer', text: i.a },
          })),
        });
      }
      return { '@context': 'https://schema.org', '@graph': graph };
    },
  },
};
