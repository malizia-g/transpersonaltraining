const ORG = require('../_data/org');
// One page per lecture *topic* at /lectures/<topic>/, gathering every session
// taught on it (Gestalt Chair Work I–VI, seven Constellations evenings…).
// One rich page per subject rather than one thin page per evening: the
// grouping lives in lib/site-model.js (TOPICS).
const { lectureTopics } = require('../../lib/site-model');
const { articleFor } = require('../../lib/lecture-articles');
const SITE = 'https://transpersonal-training.com';
const articleImages = require('../_data/articleImages');

const teachersData = require('../_data/teachers.js');
const articleReviewers = require('../_data/articleReviewers');

// The article credit ("Based on lectures by Dr. Tina Lindhard (Module 5…)")
// names the teachers whose lectures the text comes from: they are its real
// authors. Each name that has a teacher page becomes a link to it, and the
// same people are the Article's `author` in the structured data. Names
// without a page stay plain text.
let roster = null;
function creditPeople(credit) {
  if (!credit) return [];
  if (!roster) {
    roster = teachersData().all.map((t) => {
      const bare = String(t.name).split(',')[0].replace(/^(Dr|Prof)\.?\s+/i, '').trim();
      const esc = bare.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
      return { t, re: new RegExp(`(?:(?:Dr|Prof)\\.\\s+)?${esc}(?:,\\s*PhD)?`) };
    });
  }
  const found = [];
  for (const { t, re } of roster) {
    const m = credit.match(re);
    if (m) found.push({ text: m[0], index: m.index, name: t.name, url: `/teachers/${t.id}/` });
  }
  return found.sort((a, b) => a.index - b.index);
}

// Reviewers of an article as { name, url }, from src/_data/articleReviewers.js.
// An unknown id stops the build rather than dropping a name silently.
function reviewersOf(topic) {
  return (articleReviewers[topic.slug] || []).map((id) => {
    if (id === 'fabio') return { name: 'Fabio Malizia', url: '/board-members/#fabio-malizia' };
    const t = teachersData().all.find((x) => x.id === id);
    if (!t) throw new Error(`articleReviewers.js: no teacher "${id}" (${topic.slug})`);
    return { name: t.name, url: `/teachers/${t.id}/` };
  });
}

function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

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

// Topic pages with no article whose subject no other article covers (Fabio,
// Dec 2026): kept for visitors and left out of the sitemap until they get an
// article. A robots noindex is not set yet: the production deploy check
// refuses any noindex page, and changing that check is pending Fabio's call.
// Topics whose subject IS covered elsewhere are merged in the sheet instead
// (Topic column), with a 301 in src/.htaccess.
const NOINDEX_TOPICS = new Set([
  'art-therapy',
  'ken-wilber-integral-theory',
  'shamanism',
  'the-enneagram-in-personality-psychopathology-and-psychotherapy',
]);

module.exports = {
  layout: 'base.njk',
  pagination: {
    data: 'lectureEvents',
    size: 1,
    alias: 'topic',
    before: (lectures) => lectureTopics(lectures),
    addAllPagesToCollections: true,
  },
  breadcrumbParent: { name: 'Articles from our lectures', url: '/articles-from-lectures/' },
  eleventyComputed: {
    article: (data) => articleFor(data.topic),
    reviewers: (data) => (articleFor(data.topic) ? reviewersOf(data.topic) : []),
    noSitemap: (data) => NOINDEX_TOPICS.has(data.topic.slug) && !articleFor(data.topic),
    // Credit line as HTML, with each teacher's name linked to their page.
    creditHtml: (data) => {
      const a = articleFor(data.topic);
      if (!a || !a.credit) return '';
      const prefix = (process.env.PATH_PREFIX || '/').replace(/\/$/, '');
      let out = '', pos = 0;
      for (const p of creditPeople(a.credit)) {
        if (p.index < pos) continue;
        out += escapeHtml(a.credit.slice(pos, p.index)) + `<a href="${prefix}${p.url}">${escapeHtml(p.text)}</a>`;
        pos = p.index + p.text.length;
      }
      return out + escapeHtml(a.credit.slice(pos));
    },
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
        '@id': `${url}#article`,
        headline: a.title,
        description: a.description,
        url,
        inLanguage: 'en',
        ...(articleImages[t.url] ? { image: `${SITE}${articleImages[t.url].src}.jpg` } : {}),
        ...(a.keywords && a.keywords.length ? { keywords: a.keywords.join(', ') } : {}),
        ...(() => {
          const people = creditPeople(a.credit);
          return people.length ? { author: people.map((p) => ({ '@type': 'Person', name: p.name, url: SITE + p.url })) } : {};
        })(),
        publisher: ORG.ref,
        ...(t.sessions.length ? { about: { '@id': `${url}#course` } } : {}),
      }];
      // No session of its own: an article, not a course.
      if (!t.sessions.length) graph.shift();
      // reviewedBy is a WebPage property in schema.org, not an Article one.
      const reviewers = reviewersOf(t);
      if (reviewers.length) {
        graph.push({
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': url,
          url,
          name: a.title,
          inLanguage: 'en',
          mainEntity: { '@id': `${url}#article` },
          reviewedBy: reviewers.map((p) => ({ '@type': 'Person', name: p.name, url: SITE + p.url })),
        });
      }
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
