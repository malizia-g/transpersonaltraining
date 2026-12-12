const ORG = require('../_data/org');
// One page per lecture *topic* at /lectures/<topic>/, gathering every session
// taught on it (Gestalt Chair Work I–VI, seven Constellations evenings…).
// One rich page per subject rather than one thin page per evening: the
// grouping lives in lib/site-model.js (TOPICS).
const { lectureTopics } = require('../../lib/site-model');
const { articleFor } = require('../../lib/lecture-articles');
const SITE = 'https://transpersonal-training.com';

// '18:00' + '20:30' -> 'PT2H30M' (ISO 8601 duration); null when unknown.
function duration(start, finish) {
  const m = (v) => { const x = String(v || '').match(/(\d{1,2})[:.h](\d{2})/); return x ? (+x[1]) * 60 + (+x[2]) : null; };
  const a = m(start), b = m(finish);
  if (a == null || b == null || b <= a) return null;
  const mins = b - a, h = Math.floor(mins / 60), r = mins % 60;
  return `PT${h ? h + 'H' : ''}${r ? r + 'M' : ''}`;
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
      if (a && a.seoTitle) return a.seoTitle;
      // Keep the fallback under ~60 characters (a Semrush audit flagged 13
      // topic pages whose titles Google would truncate).
      const t = data.topic.title;
      return t.length <= 44 ? `${t} — Online Lecture` : t;
    },
    description: (data) => {
      const a = articleFor(data.topic);
      return clip((a && a.description) || data.topic.descriptions[0] || `${data.topic.title}: online lectures in the EastWest Transpersonal Training programme.`, 158);
    },
    structuredData: (data) => {
      const t = data.topic;
      const a = articleFor(t);
      const url = SITE + t.url;
      const instructors = t.teachers.map((p) => (p.teacher
        ? { '@type': 'Person', name: p.name, url: SITE + p.url }
        : { '@type': 'Person', name: p.name }));
      // Google's Course rules (checked by a Semrush site audit, Dec 2026):
      // Course needs offers; each CourseInstance needs courseWorkload or
      // courseSchedule; nested Course objects must not be half-described, so
      // the parent programme and the Article's subject are referenced by @id.
      const course = {
        '@context': 'https://schema.org',
        '@type': 'Course',
        '@id': `${url}#course`,
        name: t.title,
        url,
        description: (a && a.description) || t.descriptions[0] || t.title,
        inLanguage: 'en',
        provider: ORG.ref,
        offers: { '@type': 'Offer', category: 'Paid' },
        isPartOf: { '@id': `${SITE}/#training-course` },
      };
      const instances = t.sessions.filter((s) => s.iso).map((s) => {
        const ci = { '@type': 'CourseInstance', name: s.title, courseMode: 'online', startDate: s.iso, endDate: s.iso };
        const workload = duration(s.startHour, s.finishHour);
        if (workload) ci.courseWorkload = workload;
        const who = s.teachers.map((p) => ({ '@type': 'Person', name: p.name }));
        if (who.length) ci.instructor = who;
        else if (instructors.length) ci.instructor = instructors;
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
        publisher: ORG.ref,
        about: { '@id': `${url}#course` },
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
