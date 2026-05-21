import { useEffect, useMemo, useState } from "react";
import { fetchJson, normalizePost } from "../api/contentApi";
import { Footer } from "../components/Footer";
import { InternalLink } from "../components/InternalLink";
import { LinkList } from "../components/LinkList";
import { PostFilter } from "../components/PostFilter";
import { Section } from "../components/Section";
import { fallbackData } from "../data/fallbackContent";
import { copy } from "../data/siteCopy";

export function HomePage({ locale, onLocaleChange }) {
  const [content, setContent] = useState(fallbackData[locale]);
  const [category, setCategory] = useState(copy[locale].all);

  useEffect(() => {
    setCategory(copy[locale].all);
    setContent(fallbackData[locale]);

    const controller = new AbortController();
    Promise.all([
      fetchJson(`/api/projects?locale=${locale}`, controller.signal),
      fetchJson(`/api/posts?locale=${locale}`, controller.signal),
      fetchJson(`/api/works?locale=${locale}`, controller.signal),
    ])
      .then(([projects, posts, works]) => {
        setContent({
          projects,
          posts: posts.map(normalizePost),
          works,
        });
      })
      .catch(() => {
        setContent(fallbackData[locale]);
      });

    return () => controller.abort();
  }, [locale]);

  const categories = useMemo(() => {
    const names = content.posts.flatMap((post) => post.categories.map((item) => item.name));
    return [...new Set(names)];
  }, [content.posts]);

  const filteredPosts = useMemo(() => {
    if (category === copy[locale].all) return content.posts;
    return content.posts.filter((post) =>
      post.categories.some((postCategory) => postCategory.name === category),
    );
  }, [category, content.posts, locale]);

  return (
    <main className="page-shell">
      <div className="content">
        <section className="intro">
          <div className="hero-placeholder" aria-label="랜딩 이미지 플레이스홀더">
            <span>Placeholder</span>
          </div>
          <header>
            <InternalLink href="/" className="site-title">
              {copy[locale].siteTitle}
            </InternalLink>
          </header>
          <p>{copy[locale].intro}</p>
          <p>
            <a className="text-link" href="/resume">
              {copy[locale].resume}
            </a>
          </p>
        </section>

        <Section title={copy[locale].projects}>
          <LinkList items={content.projects} />
        </Section>

        <Section title={copy[locale].posts}>
          <div className="posts">
            <PostFilter
              categories={categories}
              current={category}
              locale={locale}
              onChange={setCategory}
            />
            <LinkList items={filteredPosts} />
          </div>
        </Section>

        <Section title={copy[locale].works}>
          <LinkList items={content.works} />
        </Section>

        <Footer locale={locale} onLocaleChange={onLocaleChange} />
      </div>
    </main>
  );
}
