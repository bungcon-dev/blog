export function pagesApiOrigin(value) {
  return typeof value === 'string' && /^https:\/\/[a-z0-9-]+\.trycloudflare\.com$/.test(value) ? value : '';
}

export function pagesCsp(origin) {
  const connectSrc = pagesApiOrigin(origin) || "'none'";
  return `default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src ${connectSrc}; base-uri 'none'; form-action 'none'; object-src 'none'`;
}
