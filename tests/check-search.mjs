// Checks that the homepage search and filters find the right guides, with no dependencies.
// Run from the repository root:  node tests/check-search.mjs
// app.js runs against a small stand-in for the page, built from the cards in index.html.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const read = path => readFileSync(fileURLToPath(new URL(`../${path}`, import.meta.url)), 'utf8');
const html = read('index.html');
const problems = [];

function element(props = {}) {
  const listeners = {};
  return {
    hidden: false, textContent: '', value: '', dataset: {}, attributes: {},
    classList: { toggle() {} },
    setAttribute(name, value) { this.attributes[name] = value; },
    addEventListener(type, fn) { (listeners[type] ||= []).push(fn); },
    fire(type, event = {}) { for (const fn of listeners[type] || []) fn(event); },
    focus() {},
    ...props,
  };
}

const cards = [...html.matchAll(/<article class="guide-card" data-category="([^"]+)" data-search="([^"]*)">([\s\S]*?)<\/article>/g)]
  .map(([, category, search, inner]) => element({
    slug: inner.match(/href="\/guides\/([^/"]+)\/"/)?.[1],
    dataset: { category, search },
    textContent: inner.replace(/<[^>]+>/g, ' '),
  }));
const filters = [...html.matchAll(/<button[^>]*class="filter[^"]*"[^>]*data-filter="([^"]+)"/g)]
  .map(([, filter]) => element({ dataset: { filter } }));
const ids = Object.fromEntries(['guide-search', 'empty-state', 'empty-message', 'empty-action', 'guide-count']
  .map(id => [id, element()]));
const document = {
  querySelector: selector => ids[selector.slice(1)] || null,
  querySelectorAll: selector => ({ '.guide-card': cards, '.filter': filters })[selector] || [],
};
new Function('document', read('app.js'))(document);

const type = text => { ids['guide-search'].value = text; ids['guide-search'].fire('input'); };
const choose = filter => filters.find(button => button.dataset.filter === filter).fire('click');
const shown = () => cards.filter(card => !card.hidden).map(card => card.slug);

if (cards.length < 1 || filters.length < 2) problems.push('could not read the cards and filters from index.html');
for (const card of cards) {
  if (!filters.some(button => button.dataset.filter === card.dataset.category)) {
    problems.push(`${card.slug}: no filter button for category ${card.dataset.category}`);
  }
}
if (ids['guide-count'].textContent !== `${cards.length} guides`) problems.push(`count shows "${ids['guide-count'].textContent}"`);

// Each search must find at least these guides. Adding more guides does not break the list.
const finds = {
  'windows 10': ['windows-10-end-of-support'],
  'is windows 10 still safe': ['windows-10-end-of-support'],
  'ESU': ['windows-10-end-of-support'],
  'stop apps': ['windows-11-startup-apps'],
  'boot': ['windows-11-startup-apps'],
  'slow computer': ['windows-11-startup-apps'],
  'laptop slow': ['windows-11-startup-apps'],
  'programs open at startup': ['windows-11-startup-apps'],
  'c drive full': ['free-up-windows-storage'],
  'disk full': ['free-up-windows-storage'],
  'low space': ['free-up-windows-storage'],
  'how do I free up space?': ['free-up-windows-storage'],
  'clean up': ['free-up-windows-storage'],
  'delete files': ['free-up-windows-storage'],
  'windows storage': ['free-up-windows-storage'],
  'how much RAM do I have': ['check-pc-specs'],
  'graphics card': ['check-pc-specs'],
  'what’s my GPU': ['check-pc-specs'],
  'powershell': ['install-ollama-windows'],
  'nvidia driver': ['install-ollama-windows'],
  'make my pc faster': ['windows-11-startup-apps'],
  'back up my files': ['windows-10-end-of-support'],
  'uninstall ollama': ['install-ollama-windows'],
  'offline ai': ['install-ollama-windows', 'run-first-ollama-model'],
  'run ai on my pc': ['run-first-ollama-model'],
  'chatbot': ['run-first-ollama-model'],
  'llm': ['run-first-ollama-model'],
  'ai model': ['install-ollama-windows', 'run-first-ollama-model'],
};
for (const [query, expected] of Object.entries(finds)) {
  type(query);
  const missing = expected.filter(slug => !shown().includes(slug));
  if (missing.length) problems.push(`search "${query}" does not find ${missing.join(', ')} (found: ${shown().join(', ') || 'nothing'})`);
}
// 'art' is inside "start": only the start of a word should match.
for (const query of ['printer', 'email', 'bluetooth', 'art']) {
  type(query);
  if (shown().length) problems.push(`search "${query}" should find nothing, found ${shown().join(', ')}`);
}

// Escape clears the search.
type('printer');
ids['guide-search'].fire('keydown', { key: 'Escape' });
if (ids['guide-search'].value !== '' || shown().length !== cards.length) problems.push('Escape did not clear the search');

// A category that hides every match says so, and the button widens the search.
choose('local-ai');
type('storage');
if (shown().length || ids['empty-state'].hidden) problems.push('expected no Local AI results for "storage"');
if (!ids['empty-message'].textContent.includes('match') || ids['empty-action'].textContent !== 'Search all guides') {
  problems.push(`unexpected empty message "${ids['empty-message'].textContent}" / "${ids['empty-action'].textContent}"`);
}
ids['empty-action'].fire('click');
if (!shown().includes('free-up-windows-storage') || ids['guide-search'].value !== 'storage') {
  problems.push('"Search all guides" should keep the search and show the storage guide');
}
// With no matches anywhere, the button resets the search and the filter.
choose('windows');
type('printer');
if (ids['empty-action'].textContent !== 'Show all guides') problems.push('expected a "Show all guides" button');
ids['empty-action'].fire('click');
if (shown().length !== cards.length || ids['guide-search'].value !== '') problems.push('"Show all guides" did not reset');

console.log(`Checked ${Object.keys(finds).length} searches and the filters on ${cards.length} guide cards.`);
if (problems.length) {
  console.error(`${problems.length} problem(s):\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log('All checks passed.');
