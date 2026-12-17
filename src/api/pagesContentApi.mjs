const publicPath = /^\/api\/(projects|posts|works)(?:\/([A-Za-z0-9_-]+))?\?locale=(ko|ja)$/;
const postSlug = /^[A-Za-z0-9_-]+$/;
const optionalText = (value) => value == null || typeof value === 'string';
const titled = (value) => value && typeof value.title === 'string' && optionalText(value.subtitle);
const categories = (value) => Array.isArray(value)
  && value.every((item) => item && typeof item.slug === 'string' && typeof item.name === 'string');
const link = (item) => titled(item) && typeof item.href === 'string'
  && (item.external === true ? /^https?:\/\//i.test(item.href) : item.href.startsWith('/'));

function readContent(resource, slug, data) {
  if (slug) {
    if (titled(data) && data.slug === slug && typeof data.content === 'string' && categories(data.categories)) return data;
  } else if (Array.isArray(data)) {
    if (resource !== 'posts' && data.every(link)) return data;
    if (resource === 'posts' && data.every((item) => titled(item) && typeof item.slug === 'string'
      && postSlug.test(item.slug) && (item.categories == null || categories(item.categories)))) {
      return data.map((item) => ({ ...item, href: `/post/${item.slug}`, external: false }));
    }
  }
  throw new Error('Unexpected public content response');
}

// The origin is validated and embedded at build time; no runtime URL configuration.
export function createPagesFetcher(origin, timeoutMs = 4000) {
  return async function fetchJson(path, signal) {
    const match = publicPath.exec(path);
    if (!match || (match[2] && match[1] !== 'posts')) throw new Error('Not a public content path');

    const controller = new AbortController();
    const abort = () => controller.abort();
    if (signal?.aborted) abort();
    else signal?.addEventListener('abort', abort, { once: true });
    const timer = setTimeout(abort, timeoutMs);
    try {
      const response = await fetch(origin + path, {
        method: 'GET',
        mode: 'cors',
        credentials: 'omit',
        redirect: 'error',
        referrerPolicy: 'no-referrer',
        signal: controller.signal,
      });
      if (!response.ok) throw new Error(`Public content unavailable: ${response.status}`);
      return readContent(match[1], match[2], await response.json());
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener('abort', abort);
    }
  };
}
