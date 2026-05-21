import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import { API_BASE_URL, fetchJson } from "../api/contentApi";
import { InternalLink } from "../components/InternalLink";
import { LocaleButton } from "../components/LocaleButton";
import { fallbackPostDetails } from "../data/fallbackContent";
import { copy } from "../data/siteCopy";

export function PostDetailPage({ locale, onLocaleChange, slug }) {
  const [state, setState] = useState({
    post: null,
    status: "loading",
  });

  useEffect(() => {
    const controller = new AbortController();
    setState({ post: null, status: "loading" });

    fetchJson(`/api/posts/${slug}?locale=${locale}`, controller.signal)
      .then((post) => setState({ post, status: "ready" }))
      .catch(() => {
        const fallbackPost = fallbackPostDetails[locale][slug];
        setState(
          fallbackPost
            ? { post: fallbackPost, status: "ready" }
            : { post: null, status: "error" },
        );
      });

    return () => controller.abort();
  }, [locale, slug]);

  return (
    <main className="page-shell detail-shell">
      <article className="content post-detail">
        <nav className="post-nav" aria-label="breadcrumb">
          <InternalLink href="/" className="text-link">
            {copy[locale].backHome}
          </InternalLink>
          <LocaleButton locale={locale} onChange={onLocaleChange} />
        </nav>

        {state.status === "loading" && <p className="status-message">{copy[locale].loading}</p>}

        {state.status === "error" && (
          <div className="status-block">
            <h1>{copy[locale].loadError}</h1>
            <p>
              {API_BASE_URL}/api/posts/{slug}?locale={locale}
            </p>
          </div>
        )}

        {state.post && (
          <>
            <header className="post-header">
              <div className="post-categories">
                {state.post.categories.map((categoryItem) => (
                  <span key={categoryItem.slug}>{categoryItem.name}</span>
                ))}
              </div>
              <h1>{state.post.title}</h1>
              {state.post.subtitle && <p>{state.post.subtitle}</p>}
            </header>

            <div className="markdown-body">
              <ReactMarkdown>{state.post.content}</ReactMarkdown>
            </div>
          </>
        )}
      </article>
    </main>
  );
}
