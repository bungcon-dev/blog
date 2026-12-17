import { copyFile, mkdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { pagesApiOrigin, pagesCsp } from './scripts/pages-policy.mjs';

const base = '/blog/';
const apiOrigin = pagesApiOrigin(process.env.VITE_PAGES_API_ORIGIN);
const publicPath = `path => ${JSON.stringify(base.slice(0, -1))} + path`;
const relativePath = `path => path.startsWith(${JSON.stringify(base)}) ? path.slice(${base.length - 1}) : path`;

function replaceOnce(source, before, after) {
  if (source.split(before).length !== 2) throw new Error(`Update the Pages adapter: ${before}`);
  return source.replace(before, after);
}

// This adapter applies only to Pages. The repository's regular Vite build and app source are unchanged.
const pagesAdapter = {
  name: 'blog-static-pages',
  enforce: 'pre',
  transform(source, id) {
    const path = id.replaceAll('\\', '/');
    if (path.endsWith('/src/hooks.js')) {
      if (source.split('window.location.pathname').length !== 3) throw new Error('Update the Pages pathname adapter');
      return source.replaceAll('window.location.pathname', `(${relativePath})(window.location.pathname)`);
    }
    if (path.endsWith('/src/navigation.js')) {
      return replaceOnce(source, 'export function navigate(href) {', `export function navigate(href) {\n  href = (${publicPath})(href);`);
    }
    if (path.endsWith('/src/components/InternalLink.jsx')) {
      return replaceOnce(source, '  return (', `  if (href !== '/' && !href.startsWith('/post/')) return <span className={className}>{children}</span>;\n  return (`)
        .replace('href={href}', `href={(${publicPath})(href)}`);
    }
    if (path.endsWith('/src/pages/HomePage.jsx')) {
      return replaceOnce(source, '<a className="text-link" href="/resume">', '<span className="text-link">')
        .replace(/(<span className="text-link">[\s\S]*?)<\/a>/, '$1</span>');
    }
    if (path.endsWith('/src/api/contentApi.js')) {
      const offline = `export const API_BASE_URL = '';\nexport async function fetchJson() { throw new Error('The public site uses bundled posts only.'); }\n\n`;
      const start = source.indexOf('export function normalizePost(');
      if (start < 0) throw new Error('Update the Pages API adapter');
      const client = apiOrigin
        ? `import { createPagesFetcher } from './pagesContentApi.mjs';
export const API_BASE_URL = ${JSON.stringify(apiOrigin)};
export const fetchJson = createPagesFetcher(API_BASE_URL);

`
        : offline;
      return client + source.slice(start);
    }
  },
  transformIndexHtml: {
    enforce: 'pre',
    transform: () => [{tag: 'meta', attrs: {
      'http-equiv': 'Content-Security-Policy',
      content: pagesCsp(apiOrigin),
    }, injectTo: 'head-prepend'}],
  },
  async closeBundle() {
    const source = await readFile('src/data/fallbackContent.js', 'utf8');
    const slugs = new Set([...source.matchAll(/\bhref:\s*"\/post\/([a-z0-9]+(?:-[a-z0-9]+)*)"/g)].map(m => m[1]));
    if (slugs.size === 0) throw new Error('No publishable static post paths found');
    for (const slug of slugs) {
      const dest = resolve('dist', 'post', slug);
      await mkdir(dest, {recursive: true});
      await copyFile('dist/index.html', resolve(dest, 'index.html'));
    }
  },
};

export default defineConfig({
  base,
  publicDir: false, // Do not copy unused profile assets or other public/ files into the deployment.
  build: { modulePreload: { polyfill: false } }, // No extra polyfill fetch in the Pages bundle.
  plugins: [pagesAdapter, react()],
});
