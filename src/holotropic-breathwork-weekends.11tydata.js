// Structured data for /holotropic-breathwork-weekends/: the weekends as a
// Service offered by the school, plus the FAQ (read from the same Markdown
// that renders it on the page, so the two cannot drift apart).
const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const ORG = require('./_data/org');

const SITE = 'https://transpersonal-training.com';
const URL = `${SITE}/holotropic-breathwork-weekends/`;

function plain(md) {
  return String(md || '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_]/g, '');
}

function faq() {
  try {
    const raw = fs.readFileSync(path.join(__dirname, 'content/holotropic-breathwork/60-faq.md'), 'utf-8');
    return matter(raw).data.faq || [];
  } catch (e) {
    return [];
  }
}

module.exports = {
  breadcrumbParent: { name: 'In Person Seminars', url: '/schedule/' },
  crumbName: 'Holotropic Breathwork Weekends',
  eleventyComputed: {
    structuredData: (data) => {
      const graph = [{
        '@type': 'Service',
        '@id': `${URL}#service`,
        name: 'Holotropic Breathwork Weekends',
        serviceType: 'Holotropic Breathwork',
        description: data.description,
        url: URL,
        provider: ORG.ref,
        areaServed: { '@type': 'Place', name: 'Europe' },
        audience: { '@type': 'Audience', audienceType: 'Adults; no previous experience needed' },
      }];
      const items = faq();
      if (items.length) {
        graph.push({
          '@type': 'FAQPage',
          '@id': `${URL}#faq`,
          mainEntity: items.map((i) => ({
            '@type': 'Question',
            name: i.q,
            acceptedAnswer: { '@type': 'Answer', text: plain(i.a) },
          })),
        });
      }
      return { '@context': 'https://schema.org', '@graph': graph };
    },
  },
};
