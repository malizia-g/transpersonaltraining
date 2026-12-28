// Pages of src/<lang>/ whose whole text is one Markdown file in
// src/content/<lang>/. The file is written like a document, and this turns it
// into the same page shape as the English original: an open part, then
// collapsible sections, with the FAQ also feeding the FAQPage JSON-LD.
//
// Front matter of the Markdown file:
//   foldLevel: 2 or 3   the headings (## or ###) that become collapsible
//   foldFrom:  text of the ## heading the collapsible part starts at. With
//              foldLevel 3 that heading stays visible as the section's title.
//   faqHeading: text of the section holding "**Question?** Answer" paragraphs
//
// The lecture articles (src/content/<lang>/<lectures folder>/) have no foldLevel
// and foldFrom: they are shown whole, like the English ones. Their FAQ section
// has one ### heading per question. `credit` names the teachers whose lectures
// the text comes from, and is shown under it.
const articleImages = require('../src/_data/articleImages');
const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const ORG = require('../src/_data/org');

const SITE = 'https://transpersonal-training.com';
const CONTENT = path.join(__dirname, '..', 'src', 'content');

// Letters that Unicode decomposition does not turn into a-z.
const LATIN = {
  ß: 'ss', ł: 'l', а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'zh', з: 'z', и: 'i', й: 'j', к: 'k', л: 'l',
  м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'ch', ш: 'sh', щ: 'shch',
  ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya',
};

function slugify(text) {
  return String(text).toLowerCase().replace(/[ßłа-яё]/g, (c) => LATIN[c]).normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

// Split on headings of exactly `level`: [{ title: null, body }, { title, body }, …]
function splitOn(level, text) {
  const parts = String(text).split(new RegExp(`^#{${level}} +(.+)$`, 'm'));
  const out = [{ title: null, body: parts[0].trim() }];
  for (let i = 1; i < parts.length; i += 2) out.push({ title: parts[i].trim(), body: parts[i + 1].trim() });
  return out;
}

// "## <heading>" followed by "### question" blocks → [{ q, a }].
function headingFaq(content, heading, file) {
  if (!heading) return [];
  const section = splitOn(2, content).find((s) => s.title === heading);
  const faq = section ? splitOn(3, section.body).filter((s) => s.title).map((s) => ({ q: s.title, a: s.body })) : [];
  if (!faq.length) throw new Error(`${file}: no questions found under "${heading}"`);
  return faq;
}

function parse(file) {
  const { data, content } = matter(fs.readFileSync(path.join(CONTENT, file), 'utf-8'));
  if (!data.foldFrom) {
    return { open: content.trim(), foldTitle: null, sections: [], faq: headingFaq(content, data.faqHeading, file), credit: data.credit };
  }
  const start = content.indexOf(`\n## ${data.foldFrom}\n`);
  if (start < 0) throw new Error(`${file}: foldFrom "${data.foldFrom}" is not a ## heading in the text`);
  let rest = content.slice(start);
  let foldTitle = null;
  if (data.foldLevel === 3) {
    foldTitle = data.foldFrom;
    rest = rest.replace(`\n## ${data.foldFrom}\n`, '\n');
  }
  const sections = splitOn(data.foldLevel, rest).filter((s) => s.title).map((s) => {
    const section = { id: slugify(s.title), title: s.title, body: s.body, faq: [] };
    if (s.title === data.faqHeading) {
      const other = [];
      for (const p of s.body.split(/\n{2,}/)) {
        const m = p.match(/^\*\*(.+?\?)\*\* +([\s\S]+)$/);
        if (m) section.faq.push({ q: m[1], a: m[2] });
        else other.push(p);
      }
      section.body = other.join('\n\n');
    }
    return section;
  });
  if (data.faqHeading && !sections.some((s) => s.faq.length)) {
    throw new Error(`${file}: no questions found under "${data.faqHeading}"`);
  }
  return { open: content.slice(0, start).trim(), foldTitle, sections, faq: sections.flatMap((s) => s.faq) };
}

// Internal links leave the translated page for an English one, unless they
// point inside the language's own folder. Say so to browsers and readers' tools.
function markEnglishLinks(html, lang) {
  const prefix = (process.env.PATH_PREFIX || '/').replace(/\/$/, '');
  return html.replace(/<a href="(\/[^"]*)"/g, (m, url) => (
    url.startsWith(`${prefix}/${lang}/`) ? m : `<a href="${url}" hreflang="en"`));
}

// The credit as HTML, each author's name linked to their page where the text
// has it in the same form (titles left out; Russian names stay plain text).
function creditHtml(credit, authors, lang) {
  if (!credit) return '';
  let html = credit.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  for (const { name, url } of authors || []) {
    const bare = name.split(',')[0].replace(/^(Dr|Prof)\.?\s+/i, '');
    html = html.replace(bare, `<a href="${(process.env.PATH_PREFIX || '/').replace(/\/$/, '')}${url}">${bare}</a>`);
  }
  return markEnglishLinks(html, lang);
}

// A link to an English page that also exists in this language goes to the
// translation. So the texts name the English address, and stay right whichever
// translations are published.
function toTranslations(text, lang, translationsOf) {
  return text.replace(/\]\((\/[^)#\s]*)\)/g, (m, url) => {
    const version = translationsOf(url).find((v) => v.lang === lang);
    return version ? `](${version.url})` : m;
  });
}

function render(file, lang, md, authors, translationsOf = () => []) {
  const doc = parse(file);
  const html = (text) => markEnglishLinks(md.render(toTranslations(text, lang, translationsOf)), lang);
  const withIds = (h) => h.replace(/<h2>([\s\S]*?)<\/h2>/g, (m, inner) => `<h2 id="${slugify(inner.replace(/<[^>]+>/g, ''))}">${inner}</h2>`);
  return {
    openHtml: withIds(html(doc.open)),
    foldTitle: doc.foldTitle,
    creditHtml: creditHtml(doc.credit, authors, lang),
    sections: doc.sections.map((s) => ({ ...s, html: html(s.body), faq: s.faq.map((f) => ({ q: f.q, html: html(f.a) })) })),
  };
}

function plain(md) {
  return String(md).replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_]/g, '').replace(/^[>-] +/gm, '').replace(/\s+/g, ' ').trim();
}

function person(p) {
  return { '@type': 'Person', name: p.name, ...(p.url ? { url: `${SITE}${p.url}` } : {}) };
}

// `eleventyComputed.structuredData` for the pages of a language folder.
function structuredData(data) {
  if (!data.article || !data.page || !data.page.url) return undefined;
  const url = SITE + data.page.url;
  const { faq } = parse(data.article);
  const graph = [
    {
      '@type': 'WebPage', '@id': url, url, name: data.title, inLanguage: data.lang,
      mainEntity: { '@id': `${url}#article` },
      ...(data.pageReviewers ? { reviewedBy: data.pageReviewers.map(person) } : {}),
    },
    {
      '@type': 'Article', '@id': `${url}#article`, headline: data.heading, description: data.description,
      url, mainEntityOfPage: url, inLanguage: data.lang, image: `${SITE}${(articleImages[data.translationOf] || { src: data.heroImage }).src}.jpg`,
      ...(data.translationOf ? { translationOfWork: { '@id': `${SITE}${data.translationOf}` } } : {}),
      author: data.pageAuthors ? data.pageAuthors.map(person) : ORG.ref,
      publisher: ORG.ref,
    },
  ];
  if (faq.length) {
    graph.push({
      '@type': 'FAQPage', '@id': `${url}#faq`, inLanguage: data.lang,
      mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

module.exports = { render, structuredData };
