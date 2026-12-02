// Print the "How to get there" texts of each venue into a PDF:
//   src/assets/documents/directions-<venue>.pdf
// Same source as the venue page and the seminar pages (src/_data/venues.js),
// so the three never disagree. Run after changing those texts:
//   npm run build:directions
// (Needs Playwright's Chromium locally; CI only publishes the PDFs.)
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const venues = require('../src/_data/venues.js');

const SITE = 'https://transpersonal-training.com';
const OUT = path.join(__dirname, '..', 'src', 'assets', 'documents');

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const euro = (n) => `€${n}`;

function html(v) {
  const rooms = v.rooms ? `
    <h2>Accommodation</h2>
    <table>
      <caption>${esc(v.rooms.caption)}</caption>
      <tr><th>Room</th>${v.rooms.nights.map((n) => `<th>${n} night${n > 1 ? 's' : ''}</th>`).join('')}</tr>
      ${v.rooms.rows.map((r) => `<tr><td>${esc(r.label)}</td>${v.rooms.nights.map((n) => `<td class="num">${euro(r.perNight * n)}</td>`).join('')}</tr>`).join('')}
    </table>
    <p class="small">${esc(v.rooms.extras)}</p>` : '';
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Getting to ${esc(v.name)}</title>
  <style>
    @page { size: A4; margin: 18mm 18mm 20mm; }
    body { font-family: Georgia, 'Times New Roman', serif; color: #23203a; font-size: 11pt; line-height: 1.5; }
    .kicker { font-family: Helvetica, Arial, sans-serif; font-size: 8pt; letter-spacing: .2em; text-transform: uppercase; color: #8a6a2b; margin: 0 0 4pt; }
    h1 { font-weight: normal; font-size: 24pt; margin: 0 0 6pt; color: #1e1a3a; }
    .address { font-family: Helvetica, Arial, sans-serif; font-size: 10pt; margin: 0 0 14pt; }
    h2 { font-size: 13pt; margin: 16pt 0 4pt; color: #1e1a3a; border-bottom: 1px solid #ddd6c8; padding-bottom: 2pt; }
    p, li { margin: 0 0 6pt; }
    a { color: #3d2f7a; }
    ul { padding-left: 14pt; }
    table { border-collapse: collapse; width: 100%; font-family: Helvetica, Arial, sans-serif; font-size: 9pt; margin-top: 4pt; }
    caption { text-align: left; font-weight: bold; margin-bottom: 4pt; }
    th, td { border: 1px solid #ddd6c8; padding: 3pt 5pt; text-align: left; }
    td.num { text-align: right; }
    .small { font-size: 9pt; color: #555; }
    .foot { margin-top: 18pt; font-family: Helvetica, Arial, sans-serif; font-size: 8.5pt; color: #666; border-top: 1px solid #ddd6c8; padding-top: 6pt; }
  </style></head><body>
    <p class="kicker">Transpersonal Training · How to get there</p>
    <h1>Getting to ${esc(v.name)}</h1>
    <p class="address"><strong>${esc(v.name)}</strong>, ${esc(v.address.street)}, ${esc(v.address.postalCode)} ${esc(v.address.locality)}, ${esc(v.country)}<br>
      Nearest city: ${esc(v.city)} · Map: <a href="${v.maps}">Google Maps</a></p>
    ${v.arrival.map((a) => `<h2>${esc(a.mode)}</h2><p>${a.html}</p>`).join('\n')}
    ${v.notes && v.notes.length ? `<h2>Good to know</h2><ul>${v.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}
    ${rooms}
    <p class="foot">Up-to-date version: ${SITE}/venues/#${v.arrivalAnchor}</p>
  </body></html>`;
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const key of ['todtmoos', 'monteverdi']) {
    const v = venues[key];
    if (!v.pdf) continue;
    await page.setContent(html(v), { waitUntil: 'load' });
    const file = path.join(OUT, path.basename(v.pdf));
    await page.pdf({ path: file, format: 'A4', printBackground: true });
    console.log(`✅ ${path.relative(process.cwd(), file)}`);
  }
  await browser.close();
})();
