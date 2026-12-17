import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { pagesApiOrigin, pagesCsp } from './pages-policy.mjs';

const origin = pagesApiOrigin(process.env.VITE_PAGES_API_ORIGIN);
const expectedCsp = `<meta http-equiv="Content-Security-Policy" content="${pagesCsp(origin)}">`;
const forbidden = /http:\/\/localhost|http:\/\/127\.0\.0\.1|VITE_API_BASE_URL|ARCHIVE_DISCOGS_TOKEN/;
const allow = /^(?:index\.html|post\/[a-z0-9]+(?:-[a-z0-9]+)*\/index\.html|assets\/[^/]+\.(?:css|js))$/;
const files = readdirSync('dist', { recursive: true, withFileTypes: true });
const html = [];
let bundleContainsOrigin = false;
for (const entry of files) {
  if (entry.isDirectory()) continue;
  const path = `${entry.parentPath ?? entry.path}/${entry.name}`.replaceAll('\\', '/');
  assert(entry.isFile() && path.startsWith('dist/') && allow.test(path.slice(5)), `Unexpected Pages artifact: ${path}`);
  const contents = readFileSync(path, 'utf8');
  assert(!forbidden.test(contents), `Private configuration in ${path}`);
  if (path.endsWith('.html')) {
    html.push(path);
    assert.equal((contents.match(/http-equiv="Content-Security-Policy"/gi) ?? []).length, 1, `Expected one CSP in ${path}`);
    assert(contents.includes(expectedCsp), `Unexpected CSP in ${path}`);
    assert(contents.includes('/blog/assets/'), `Incorrect Pages base in ${path}`);
  }
  if (origin && path.endsWith('.js') && contents.includes(origin)) bundleContainsOrigin = true;
}
assert(html.includes('dist/index.html'), 'Missing Pages index');
const fallback = readFileSync('src/data/fallbackContent.js', 'utf8');
const slugs = new Set([...fallback.matchAll(/\bhref:\s*"\/post\/([a-z0-9]+(?:-[a-z0-9]+)*)"/g)].map((match) => match[1]));
assert(slugs.size > 0, 'No bundled posts found');
for (const slug of slugs) assert(html.includes(`dist/post/${slug}/index.html`), `Missing bundled deep link: ${slug}`);
assert(!origin || bundleContainsOrigin, 'API origin missing from the Pages bundle');
console.log(`Verified Pages artifact: ${html.length} HTML entry points; ${origin ? 'one configured public API origin' : 'offline only'}.`);
