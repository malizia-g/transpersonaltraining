// The long-form article of a lecture topic, when there is one:
// src/content/lectures/*.md, imported from Google Docs by
// scripts/import-lecture-articles.js. Its `topic:` is the sheet's Topic text,
// which is what ties it to the /lectures/<topic>/ page. Used by the topic
// pages (src/lectures/lectures.11tydata.js) and by the links to them on
// School Pillars (the `withArticles` filter in .eleventy.js).
const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const { lectureTopics } = require('./site-model');

const ARTICLE_DIR = path.join(__dirname, '..', 'src', 'content', 'lectures');

// Titles come from the docs with Markdown emphasis in them ("From *Homo
// sapiens* to…"): fine in the article body, stray asterisks anywhere plain
// text is expected (the <title>, the page heading, JSON-LD, link labels).
const plain = (s) => String(s || '').replace(/\\\|/g, '|').replace(/\*\*?([^*]+)\*\*?/g, '$1').replace(/_([^_]+)_/g, '$1').trim();

// The "## Frequently Asked Questions" section, as { q, a } pairs for FAQPage
// structured data: each "### question" and the plain text under it.
function faqOf(md) {
  const m = md.match(/^##\s+Frequently Asked Questions\s*$([\s\S]*?)(?=^##\s|(?![\s\S]))/m);
  if (!m) return [];
  return m[1].split(/^###\s+/m).slice(1).map((block) => {
    const [q, ...rest] = block.split('\n');
    const a = rest.join(' ').replace(/[*_`>]/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\s+/g, ' ').trim();
    return { q: plain(q), a };
  }).filter((x) => x.q && x.a);
}

// Read once per change: the stamp (file names and modification times) lets
// `npm run dev` pick up a re-imported article without a restart.
let cache = null;
let cacheStamp = '';
function loadArticles() {
  if (!fs.existsSync(ARTICLE_DIR)) return [];
  const files = fs.readdirSync(ARTICLE_DIR).filter((f) => f.endsWith('.md')).sort();
  const stamp = files.map((f) => f + fs.statSync(path.join(ARTICLE_DIR, f)).mtimeMs).join('|');
  if (cache && stamp === cacheStamp) return cache;
  cacheStamp = stamp;
  cache = files.map((f) => {
    const { data, content } = matter(fs.readFileSync(path.join(ARTICLE_DIR, f), 'utf8'));
    const title = plain(data.title);
    return {
      ...data,
      title,
      // The part before the colon names the subject on its own: the label
      // for a link to the article.
      shortTitle: title.split(/:\s/)[0].trim(),
      seoTitle: plain(data.seoTitle),
      description: plain(data.description),
      body: content,
      faq: faqOf(content),
    };
  });
  return cache;
}

const key = (s) => String(s || '').trim().toLowerCase();
function articleFor(topic) {
  return loadArticles().find((a) => key(a.topic) === key(topic.title)) || null;
}

// "slug" → { url, title, shortTitle } of a topic page that has an article.
// An unknown slug, or one whose page has no article, stops the build: a
// link that quietly disappears is worse than a failed deploy.
function articleLinks(slugs, lectures, where) {
  const topics = lectureTopics(lectures);
  return (slugs || []).map((slug) => {
    const t = topics.find((x) => x.slug === slug);
    if (!t) throw new Error(`${where}: no lecture topic "${slug}"`);
    const a = articleFor(t);
    if (!a) throw new Error(`${where}: lecture topic "${slug}" has no article`);
    return { url: t.url, title: a.title, shortTitle: a.shortTitle };
  });
}

module.exports = { loadArticles, articleFor, articleLinks, plain };
