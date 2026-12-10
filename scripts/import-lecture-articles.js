#!/usr/bin/env node
// Imports the lecture-topic articles written in Google Docs into
// src/content/lectures/<slug>.md, one file per /lectures/<topic>/ page.
//
//   node scripts/import-lecture-articles.js "<Topic title>" <doc URL or ID> [...]
//   node scripts/import-lecture-articles.js --all      re-import every file
//                                                      from its `source:`
//
// The topic title is the one in the sheet's Topic column (tab "Lists"): it is
// what ties the article to its page. Each doc must be shared "anyone with the
// link": it is fetched through Google's public Markdown export.
//
// The docs follow one template: an SEO table, "# ---" / "## ---" rules each
// followed by a bold line that is really the heading, italic quotes ending in
// "— Name", and a closing italic "Based on lectures…" credit. This turns that
// into front matter plus clean Markdown the topic page renders as is.
const fs = require('fs');
const path = require('path');
const https = require('https');
const matter = require('gray-matter');

const OUT_DIR = path.join(__dirname, '..', 'src', 'content', 'lectures');

function docId(ref) {
  const m = String(ref).match(/\/d\/([A-Za-z0-9_-]{20,})/);
  return m ? m[1] : String(ref).trim();
}

function get(url, hops = 0) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && hops < 5) {
        res.resume();
        return get(new URL(res.headers.location, url).href, hops + 1).then(resolve, reject);
      }
      let body = '';
      res.setEncoding('utf8');
      res.on('data', (c) => { body += c; });
      res.on('end', () => {
        if (res.statusCode !== 200) return reject(new Error(`HTTP ${res.statusCode}`));
        if (!/markdown|text\/plain/.test(res.headers['content-type'] || '')) {
          return reject(new Error('not a Markdown export — is the doc shared "anyone with the link"?'));
        }
        resolve(body);
      });
    }).on('error', reject);
  });
}

const stripBold = (s) => s.trim().replace(/^\*\*(.+)\*\*$/, '$1').trim();

function convert(raw) {
  const lines = raw.replace(/\r\n/g, '\n').split('\n');
  const seo = {};
  const body = [];
  let title = '';
  let pendingLevel = 0; // a "#… ---" rule: the next bold line is a heading

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const row = line.match(/^\|\s*\*\*(.+?)\*\*\s*\|\s*(.*?)\s*\|\s*$/);
    if (row) { seo[row[1].trim()] = row[2].trim(); continue; }
    if (/^\|/.test(line)) continue; // table header / separator

    const rule = line.match(/^(#{1,6})\s*-{3,}\s*(.*)$/);
    if (rule) {
      if (rule[2].trim()) { // "# ---**Title**" on one line
        const h = stripBold(rule[2]);
        if (rule[1].length === 1) title = h; else body.push(`${rule[1]} ${h}`);
      } else pendingLevel = rule[1].length;
      continue;
    }
    if (/^-{3,}\s*$/.test(line)) continue;
    if (pendingLevel && line.trim()) {
      const h = stripBold(line);
      if (pendingLevel === 1) title = h; else body.push(`${'#'.repeat(pendingLevel)} ${h}`);
      pendingLevel = 0;
      continue;
    }
    const heading = line.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      const h = stripBold(heading[2]);
      if (heading[1].length === 1 && !title) title = h; else body.push(`${heading[1]} ${h}`);
      continue;
    }
    body.push(line);
  }

  // Paragraph-level clean-up.
  let credit = '';
  const paras = body.join('\n').split(/\n{2,}/).map((p) => p.trim()).filter(Boolean).map((p) => {
    // *"Quote…" — Name*  →  blockquote with the name as a small caption.
    const q = p.match(/^\*\s*([“"].+[”"])\s*[—–-]\s*([^*]+?)\s*\*$/s);
    if (q) return `> ${q[1]}\n>\n> *— ${q[2]}*`;
    // Bullets the export ran together on one line, each opening with a bold
    // label: split on a double space or a literal "\*" before the next label.
    // Every other item comes wrapped in stray italics ("***Label** …*").
    const items = p.split(/\s{2,}(?=\*{2,3}[^*\n]+\*\*)|\s+\\\*\s+(?=\*\*[^*\n]+\*\*)/);
    if (items.length > 1 && items.every((it) => /^(- )?\*{2,3}[^*\n]+\*\*/.test(it))) {
      return items.map((it) => {
        let s = it.replace(/^- /, '').trim();
        // Inside that wrapper the italics are inverted (only the quotes are
        // upright), so drop single asterisks altogether and keep the bold.
        if (s.startsWith('***')) s = s.slice(1).replace(/(?<!\*)\*(?!\*)/g, '').replace(/\s{2,}/g, ' ');
        return `- ${s.trim()}`;
      }).join('\n');
    }
    return p;
  }).filter((p) => {
    const c = p.match(/^\*(Based on .+)\*$/s);
    if (c) { credit = c[1].trim(); return false; }
    return true;
  });

  return {
    title: title || stripBold(seo['SEO Title'] || ''),
    seoTitle: seo['SEO Title'] || '',
    description: seo['Meta Description'] || '',
    slug: (seo['URL Slug'] || '').replace(/^\/+|\/+$/g, ''),
    keywords: [seo['Primary Keyword'], ...(seo['Secondary Keywords'] || '').split(',')]
      .map((k) => (k || '').trim()).filter(Boolean),
    credit,
    body: paras.join('\n\n') + '\n',
  };
}

async function importOne(topic, ref) {
  const id = docId(ref);
  const source = `https://docs.google.com/document/d/${id}/edit`;
  const raw = await get(`https://docs.google.com/document/d/${id}/export?format=md`);
  const a = convert(raw);
  const slug = a.slug || topic.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  // Re-importing keeps the file name even if the doc's slug changed since.
  const existing = fs.existsSync(OUT_DIR) && fs.readdirSync(OUT_DIR)
    .find((f) => f.endsWith('.md') && matter(fs.readFileSync(path.join(OUT_DIR, f), 'utf8')).data.topic === topic);
  const file = path.join(OUT_DIR, existing || `${slug}.md`);
  const data = { topic, title: a.title, seoTitle: a.seoTitle, description: a.description, keywords: a.keywords, credit: a.credit, source };
  for (const k of Object.keys(data)) if (!data[k] || (Array.isArray(data[k]) && !data[k].length)) delete data[k];
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(file, matter.stringify(a.body, data));
  console.log(`✓ ${topic} → ${path.relative(process.cwd(), file)}`);
}

async function main() {
  const args = process.argv.slice(2);
  const jobs = [];
  if (args[0] === '--all') {
    for (const f of fs.readdirSync(OUT_DIR).filter((x) => x.endsWith('.md'))) {
      const { data } = matter(fs.readFileSync(path.join(OUT_DIR, f), 'utf8'));
      if (data.topic && data.source) jobs.push([data.topic, data.source]);
    }
  } else {
    if (!args.length || args.length % 2) {
      console.error('Usage: import-lecture-articles.js "<Topic>" <doc URL> [...]  |  --all');
      process.exit(1);
    }
    for (let i = 0; i < args.length; i += 2) jobs.push([args[i], args[i + 1]]);
  }
  let failed = 0;
  for (const [topic, ref] of jobs) {
    try { await importOne(topic, ref); } catch (e) { failed++; console.error(`✗ ${topic}: ${e.message}`); }
  }
  if (failed) process.exit(1);
}

main();
