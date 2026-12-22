// Site checks with no dependencies. Run from the repository root:  node tests/check-site.mjs
// Verifies internal links and anchors, per-page metadata, JSON-LD, sitemap and robots.txt.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const BASE = 'https://everyday-pc-steps.vercel.app';
const problems = [];
const fail = (page, msg) => problems.push(`${page}: ${msg}`);

function htmlFiles(dir) {
  return readdirSync(dir).flatMap(name => {
    const full = join(dir, name);
    if (name.startsWith('.') || name === 'node_modules' || name === 'tests') return [];
    if (statSync(full).isDirectory()) return htmlFiles(full);
    return name.endsWith('.html') ? [full] : [];
  });
}

// URL path the file is served at, e.g. guides/x/index.html -> /guides/x/
const urlPath = file => '/' + relative(root, file).split(sep).join('/').replace(/index\.html$/, '');
// File on disk that a site-relative URL path resolves to (directory -> index.html)
function fileFor(path) {
  let file = join(root, decodeURIComponent(path));
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  return existsSync(file) ? file : null;
}
const read = f => readFileSync(f, 'utf8');
const count = (s, re) => (s.match(re) || []).length;

const pages = htmlFiles(root);
const indexable = [];
for (const file of pages) {
  const html = read(file);
  const page = urlPath(file);
  const is404 = page === '/404.html';

  if (!/<html lang="en-GB">/.test(html)) fail(page, 'missing <html lang="en-GB">');
  if (!/<title>[^<]{10,}<\/title>/.test(html)) fail(page, 'missing or very short <title>');
  if (!/<meta name="description" content="[^"]{20,170}">/.test(html)) fail(page, 'description missing or not 20-170 characters');
  if (!/<meta name="viewport"/.test(html)) fail(page, 'missing viewport');
  if (count(html, /<h1[\s>]/g) !== 1) fail(page, 'expected exactly one <h1>');
  if (!/class="skip-link" href="#main"/.test(html) || !/id="main"/.test(html)) fail(page, 'missing skip link or id="main"');
  if (/lorem ipsum|\bTODO\b|\bTBD\b/i.test(html)) fail(page, 'placeholder text found');

  if (is404) {
    if (!/<meta name="robots" content="noindex">/.test(html)) fail(page, '404 page should be noindex');
  } else {
    indexable.push(page);
    const canonical = html.match(/<link rel="canonical" href="([^"]+)">/)?.[1];
    if (canonical !== BASE + page) fail(page, `canonical is ${canonical}, expected ${BASE + page}`);
    for (const prop of ['og:title', 'og:description', 'og:url', 'og:image']) {
      if (!html.includes(`property="${prop}"`)) fail(page, `missing ${prop}`);
    }
    const image = html.match(/property="og:image" content="([^"]+)"/)?.[1];
    if (image && !fileFor(image.replace(BASE, ''))) fail(page, `og:image not found: ${image}`);
  }

  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(json); } catch (e) { fail(page, `invalid JSON-LD: ${e.message}`); }
  }
  if (page.startsWith('/guides/') && page !== '/guides/') {
    if (!html.includes('"@type":"Article"') || !html.includes('"@type":"BreadcrumbList"')) fail(page, 'guide lacks Article/BreadcrumbList data');
    if (!/Last checked <time datetime="\d{4}-\d{2}-\d{2}">/.test(html)) fail(page, 'guide lacks a "Last checked" date');
    if (!/class="source-list"/.test(html)) fail(page, 'guide lacks a source list');
  }

  for (const [, ref] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    if (ref.startsWith('http://')) fail(page, `insecure link ${ref}`);
    if (/^(https:|mailto:|data:)/.test(ref)) continue;
    const url = new URL(ref, BASE + page); // resolves root-relative and relative links alike
    const hash = url.hash.slice(1);
    const target = ref.startsWith('#') ? file : fileFor(url.pathname);
    if (!target) fail(page, `broken link ${ref}`);
    else if (hash && !new RegExp(`\\sid="${hash}"`).test(read(target))) fail(page, `missing anchor ${ref}`);
  }
}

const sitemap = read(join(root, 'sitemap.xml'));
const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].replace(BASE, ''));
for (const page of indexable) if (!listed.includes(page)) fail('sitemap.xml', `missing ${page}`);
for (const page of listed) if (!indexable.includes(page)) fail('sitemap.xml', `lists unknown page ${page}`);
if (!read(join(root, 'robots.txt')).includes(`Sitemap: ${BASE}/sitemap.xml`)) fail('robots.txt', 'missing Sitemap line');

console.log(`Checked ${pages.length} pages: ${pages.map(urlPath).sort().join(' ')}`);
if (problems.length) {
  console.error(`${problems.length} problem(s):\n  ` + problems.join('\n  '));
  process.exit(1);
}
console.log('All checks passed.');
