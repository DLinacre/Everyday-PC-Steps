// Checks that the external links on the site still work. Needs internet access and nothing else.
// Run from the repository root:  node tests/check-links.mjs
// A page that is gone (404 or 410, or a domain that no longer exists) fails the check. Anything that
// might be temporary or caused by bot blocking, or a page that now redirects elsewhere, is a warning.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = process.argv[2] || fileURLToPath(new URL('..', import.meta.url));
const OWN = 'https://everyday-pc-steps.vercel.app';
const HEADERS = {
  'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) link-check',
  accept: 'text/html,application/xhtml+xml,*/*;q=0.8',
  'accept-language': 'en-GB,en;q=0.9',
};

function htmlFiles(dir) {
  return readdirSync(dir).flatMap(name => {
    const full = join(dir, name);
    if (name.startsWith('.') || name === 'node_modules' || name === 'tests') return [];
    if (statSync(full).isDirectory()) return htmlFiles(full);
    return name.endsWith('.html') ? [full] : [];
  });
}

const links = new Map(); // url -> pages that use it
for (const file of htmlFiles(root)) {
  for (const [, href] of readFileSync(file, 'utf8').matchAll(/<a\s[^>]*href="(https:\/\/[^"]+)"/g)) {
    const url = href.replace(/&amp;/g, '&');
    if (url.startsWith(OWN)) continue;
    links.set(url, [...new Set([...(links.get(url) || []), relative(root, file)])]);
  }
}

// Ignore language folders such as /en-gb/, trailing slashes and query strings when spotting redirects.
const place = url => {
  const { hostname, pathname } = new URL(url);
  return hostname.replace(/^www\./, '') + pathname.replace(/\/[a-z]{2}-[a-z]{2}(?=\/|$)/i, '').replace(/\/$/, '');
};

async function check(url) {
  let last;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await fetch(url, { headers: HEADERS, redirect: 'follow', signal: AbortSignal.timeout(30_000) });
      await response.body?.cancel();
      if (response.status === 404 || response.status === 410) return ['error', `is gone (HTTP ${response.status})`];
      if (response.ok) {
        return place(response.url) === place(url) ? ['ok'] : ['warning', `now redirects to ${response.url}`];
      }
      last = ['warning', `could not be checked (HTTP ${response.status})`];
    } catch (error) {
      const code = error.cause?.code || error.name;
      last = [code === 'ENOTFOUND' ? 'error' : 'warning', `could not be reached (${code})`];
    }
    if (attempt < 3) await new Promise(done => setTimeout(done, attempt * 5000));
  }
  return last;
}

let errors = 0;
let warnings = 0;
for (const [url, pages] of [...links].sort()) {
  const [level, message] = await check(url);
  if (level === 'ok') {
    console.log(`ok       ${url}`);
    continue;
  }
  if (level === 'error') errors++; else warnings++;
  const text = `${url} ${message}. Used on: ${pages.join(', ')}`;
  console.log(`${level.padEnd(8)} ${text}`);
  if (process.env.GITHUB_ACTIONS) console.log(`::${level} title=External link::${text}`);
}
console.log(`Checked ${links.size} external links: ${errors} gone, ${warnings} to look at.`);
if (!links.size) console.log('No external links found.');
process.exit(errors ? 1 : 0);
