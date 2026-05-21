export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8080";

export async function fetchJson(path, signal) {
  const response = await fetch(`${API_BASE_URL}${path}`, { signal });
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return response.json();
}

export function normalizePost(post) {
  return {
    ...post,
    href: post.href ?? `/post/${post.slug}`,
    categories: post.categories ?? [],
  };
}
