// Fetch lecture events from Google Sheets during build time
const https = require('https');
const fs = require('fs');
const path = require('path');
const { hasSheetChanged, commitSheetTimestamp } = require('./sheetTimestamps');

const SHEET_URL = 'https://script.google.com/macros/s/AKfycbyRGO028PWtWuqhz4GqKsdL4z-dsiI2RFocHhNbgPA8fjpm-y9j3ZLzX4TCYwYbMZ6i/exec?sheet=';
// One tab per training path, same columns in each. "Lectures" is the West
// Path (the 2024 cohort); East (2021–2025) and PAT (Psychedelic-Assisted
// Therapy, 2024–2026) were brought over from the old website.
const PATH_TABS = [
  { path: 'west', sheet: 'Lectures' },
  { path: 'east', sheet: 'East Lectures' },
  { path: 'pat', sheet: 'PAT Lectures' },
];
// Renamed whenever the cached rows change shape: CI restores *.cache.json
// between runs, and a file from before the change would be trusted as is.
// (-berlin: the day-early date fix; -paths: every row carries its path;
// -shared: rows shared by two paths are merged and carry `paths`.)
const CACHE_FILE = path.join(__dirname, 'lectureEvents-shared.cache.json');

// Some Zoom sessions were held for two paths at once (Maykov's cycle and the
// Enneagram for East and PAT, for instance), so each tab lists them. On the
// site that is one lecture, not two cards side by side: rows with the same
// day, first teacher and title become one row that names every path. Each
// tab keeps its own copy, so a path's programme still reads complete in the
// sheet. Blank cells are filled from the other copy.
function sameSessionKey(l) {
  if (l.dateKind !== 'exact') return null;
  const title = l.title.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 24);
  return `${l.date}|${l.teacher1.toLowerCase()}|${title}`;
}

function mergeSharedSessions(list) {
  const byKey = new Map();
  const out = [];
  for (const l of list) {
    const key = sameSessionKey(l);
    const first = key && byKey.get(key);
    if (!first) {
      if (key) byKey.set(key, l);
      out.push(l);
      continue;
    }
    if (!first.paths.includes(l.path)) first.paths.push(l.path);
    for (const field of ['description', 'teacher2', 'videoLink', 'topic', 'startHour', 'finishHour']) {
      if (!first[field] && l[field]) first[field] = l[field];
    }
  }
  return out;
}

// Emergency valve: lets a deploy go out on cached data when the sheet's
// web app is down and the content cannot wait.
const ALLOW_STALE_DATA = process.env.ALLOW_STALE_DATA === '1' || process.env.ALLOW_STALE_DATA === 'true';

const BERLIN_DATE = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Berlin', day: '2-digit', month: '2-digit', year: 'numeric'
});

function fetchUrl(url, timeout) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { headers: { 'User-Agent': 'Eleventy-Static-Site-Generator' }, timeout }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return fetchUrl(res.headers.location, timeout).then(resolve).catch(reject);
      }

      let body = '';
      res.on('data', (chunk) => { body += chunk; });
      res.on('end', () => {
        try {
          resolve(JSON.parse(body));
        } catch (e) {
          reject(new Error('Failed to parse JSON: ' + e.message));
        }
      });
    });
    req.on('error', reject);
    req.on('timeout', () => { req.destroy(); reject(new Error('Request timed out')); });
  });
}

// One slow answer shouldn't sink a deploy. The web app cold-starts, and the
// first call after a quiet spell can outlast any sensible timeout, so try
// again with more patience each time before giving up for real.
async function fetchUrlWithRetry(url, label) {
  const timeouts = [30000, 60000, 90000];
  let lastError;
  for (let attempt = 0; attempt < timeouts.length; attempt++) {
    try {
      return await fetchUrl(url, timeouts[attempt]);
    } catch (error) {
      lastError = error;
      if (attempt < timeouts.length - 1) {
        console.warn(`\u21bb ${label}: ${error.message} \u2014 retrying (${attempt + 2}/${timeouts.length})`);
      }
    }
  }
  throw lastError;
}

module.exports = async function() {
  // Check if sheet has changed before fetching
  const changed = await hasSheetChanged('lectures');
  if (!changed && fs.existsSync(CACHE_FILE)) {
    try {
      const cached = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf-8'));
      console.log(`⚡ Lectures: using cache (${cached.length} events, sheet unchanged)`);
      return cached;
    } catch (e) { /* cache read failed, fetch anyway */ }
  }

  try {
    console.log('Fetching lecture data from Google Sheets...');
    const tabs = await Promise.all(PATH_TABS.map(async ({ path: trainingPath, sheet }) => {
      const rows = await fetchUrlWithRetry(SHEET_URL + encodeURIComponent(sheet), `lectures (${sheet})`);
      // The web app answers a missing tab with { error }, not an empty list.
      if (!Array.isArray(rows)) throw new Error(`tab "${sheet}": ${rows && rows.error ? rows.error : 'unexpected answer'}`);
      return rows.map((item) => ({ ...item, __path: trainingPath }));
    }));
    const data = tabs.flat();

    const indicative = [];

    const mapped = data.map((item, index) => {
      let formattedDate = '';
      // How much the sheet actually knows about when this happens, so the page
      // can say "13.01.2026", "November 2026" or "to be defined" rather than
      // showing an empty slot and leaving the reader to guess which it is.
      let dateKind = 'undated';
      const rawDate = (item.date || '').trim();
      if (rawDate) {
        const d = new Date(rawDate);
        if (!isNaN(d.getTime())) {
          // The sheet sends midnight Berlin time. Read the day in that zone,
          // not the build machine's: in UTC (CI) midnight Tuesday is still
          // 23:00 Monday, and every lecture showed up a day early.
          const parts = {};
          for (const p of BERLIN_DATE.formatToParts(d)) parts[p.type] = p.value;
          formattedDate = `${parts.day}.${parts.month}.${parts.year}`;
          dateKind = 'exact';
        } else {
          // Not a real date, but the cell says something — "November 2026",
          // "Spring 2027". Keep the words: they place the lecture better than
          // nothing does, and blanking them loses what the sheet knew.
          formattedDate = rawDate;
          dateKind = 'indicative';
          indicative.push(`${rawDate} — ${(item.title || 'untitled').trim()}`);
        }
      }
      return {
        index: index + 1,
        date: formattedDate,
        dateKind,
        module: (item.module || '').trim(),
        title: (item.title || '').trim(),
        description: (item.description || '').trim(),
        teacher1: (item['teacher 1'] || '').trim(),
        teacher2: (item['teacher 2'] || '').trim(),
        startHour: (item['start hour'] || '').trim(),
        finishHour: (item['finish hour'] || '').trim(),
        videoLink: (item['video link'] || '').trim(),
        // Which /lectures/<topic>/ page the session belongs to. Empty means
        // "work it out from the title" (lib/site-model.js).
        topic: (item.topic || '').trim(),
        // west | east | pat: which tab the row came from (PATH_TABS).
        path: item.__path,
        paths: [item.__path]
      };
    });

    const merged = mergeSharedSessions(mapped);

    console.log(`Successfully fetched ${mapped.length} lecture events (${PATH_TABS.map(({ path: p }) => `${p} ${mapped.filter((l) => l.path === p).length}`).join(', ')}; ${mapped.length - merged.length} shared between paths)`);

    // A date nobody can parse is either deliberate or a typo, and only a human
    // can tell which. Name them so a slip shows up here instead of quietly
    // becoming an "indicative" date on the live page.
    if (indicative.length) {
      console.warn(`⚠️ ${indicative.length} lecture date(s) kept as written — check none of these is a typo:`);
      for (const line of indicative) console.warn(`   ${line}`);
    }

    // Save cache for fallback
    try {
      fs.writeFileSync(CACHE_FILE, JSON.stringify(merged, null, 2));
      console.log('✅ Lecture cache saved');
    } catch (cacheErr) {
      console.warn('⚠️ Could not save lecture cache:', cacheErr.message);
    }

    await commitSheetTimestamp('lectures');

    return merged;
  } catch (error) {
    console.error('Error fetching lecture data:', error.message);

    // Falling back to the cache used to happen silently: the build stayed
    // green while the site served a stale lectures list, and nothing said so.
    // Fail instead, so a bad fetch is visible at the point it happens.
    if (!ALLOW_STALE_DATA) {
      throw new Error(
        `Could not fetch the lectures: ${error.message}. ` +
        'Set ALLOW_STALE_DATA=1 to build from the cache anyway.'
      );
    }

    if (fs.existsSync(CACHE_FILE)) {
      try {
        const cached = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf-8'));
        console.log(`⚠️ ALLOW_STALE_DATA — using cached lecture data (${cached.length} events)`);
        return cached;
      } catch (cacheErr) {
        console.error('❌ Cache read failed:', cacheErr.message);
      }
    }

    throw new Error(`Could not fetch the lectures and no usable cache exists: ${error.message}`);
  }
};
