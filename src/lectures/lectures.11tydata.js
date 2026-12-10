// One page per lecture *topic* at /lectures/<topic>/, gathering every session
// taught on it (Gestalt Chair Work I–VI, seven Constellations evenings…).
// One rich page per subject rather than one thin page per evening: the
// grouping lives in lib/site-model.js (TOPICS).
const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const { lectureTopics } = require('../../lib/site-model');
const SITE = 'https://transpersonal-training.com';

// The long-form article of a topic, when there is one: src/content/lectures/
// *.md, imported from Google Docs by scripts/import-lecture-articles.js. Its
// `topic:` is the sheet's Topic text, which is what ties it to the page.
const ARTICLE_DIR = path.join(__dirname, '..', 'content', 'lectures');
function loadArticles() {
  if (!fs.existsSync(ARTICLE_DIR)) return [];
  return fs.readdirSync(ARTICLE_DIR).filter((f) => f.endsWith('.md')).map((f) => {
    const { data, content } = matter(fs.readFileSync(path.join(ARTICLE_DIR, f), 'utf8'));
    return { ...data, body: content, faq: faqOf(content) };
  });
}
function articleFor(topic) {
  const key = (s) => String(s || '').trim().toLowerCase();
  return loadArticles().find((a) => key(a.topic) === key(topic.title)) || null;
}

// The "## Frequently Asked Questions" section, as { q, a } pairs for FAQPage
// structured data: each "### question" and the plain text under it.
function faqOf(md) {
  const m = md.match(/^##\s+Frequently Asked Questions\s*$([\s\S]*?)(?=^##\s|(?![\s\S]))/m);
  if (!m) return [];
  return m[1].split(/^###\s+/m).slice(1).map((block) => {
    const [q, ...rest] = block.split('\n');
    const a = rest.join(' ').replace(/[*_`>]/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\s+/g, ' ').trim();
    return { q: q.trim(), a };
  }).filter((x) => x.q && x.a);
}

function clip(text, max) {
  text = String(text || '').replace(/\s+/g, ' ').trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.]$/, '') + '…';
}

module.exports = {
  layout: 'base.njk',
  pagination: {
    data: 'lectureEvents',
    size: 1,
    alias: 'topic',
    before: (lectures) => lectureTopics(lectures),
    addAllPagesToCollections: true,
  },
  breadcrumbParent: { name: 'Lecture topics', url: '/lectures/' },
  eleventyComputed: {
    article: (data) => articleFor(data.topic),
    crumbName: (data) => data.topic.title,
    permalink: (data) => data.topic.url,
    title: (data) => {
      const a = articleFor(data.topic);
      return (a && a.seoTitle) || `${data.topic.title} — Online Lectures in Transpersonal Psychotherapy`;
    },
    description: (data) => {
      const a = articleFor(data.topic);
      return clip((a && a.description) || data.topic.descriptions[0] || `${data.topic.title}: online lectures in the Transpersonal Training programme.`, 158);
    },
    structuredData: (data) => {
      const t = data.topic;
      const a = articleFor(t);
      const url = SITE + t.url;
      const instructors = t.teachers.map((p) => (p.teacher
        ? { '@type': 'Person', name: p.name, url: SITE + p.url }
        : { '@type': 'Person', name: p.name }));
      const course = {
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: t.title,
        url,
        description: (a && a.description) || t.descriptions[0] || t.title,
        inLanguage: 'en',
        provider: { '@type': 'EducationalOrganization', name: 'Transpersonal Training', url: SITE },
        isPartOf: { '@type': 'Course', name: 'Transpersonal Psychotherapy & Holotropic Breathing Training', url: SITE + '/training-overview/' },
      };
      if (instructors.length) course.instructor = instructors;
      const instances = t.sessions.filter((s) => s.iso).map((s) => {
        const ci = { '@type': 'CourseInstance', name: s.title, courseMode: 'online', startDate: s.iso, endDate: s.iso };
        const who = s.teachers.map((p) => ({ '@type': 'Person', name: p.name }));
        if (who.length) ci.instructor = who;
        return ci;
      });
      if (instances.length) course.hasCourseInstance = instances;
      if (!a) return course;
      const graph = [course, {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: a.title,
        description: a.description,
        url,
        inLanguage: 'en',
        ...(a.keywords && a.keywords.length ? { keywords: a.keywords.join(', ') } : {}),
        publisher: { '@type': 'EducationalOrganization', name: 'Transpersonal Training', url: SITE },
        about: { '@type': 'Course', name: t.title, url },
      }];
      if (a.faq.length) {
        graph.push({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: a.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        });
      }
      return graph;
    },
  },
};
