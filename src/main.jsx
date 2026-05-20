import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const projects = [
  {
    title: "제목1",
    subtitle: "내용1",
    href: "/project/1",
  },
  {
    title: "제목2",
    subtitle: "내용2",
    href: "/project/2",
  },
  {
    title: "제목3",
    subtitle: "내용3",
    href: "/project/3",
  },
];

const posts = [
  {
    href: "/post/1",
    title: "제목1",
    subtitle: "내용1",
    categories: ["카테고리 1"],
  },
  {
    href: "/post/2",
    title: "제목2",
    subtitle: "내용2",
    categories: ["카테고리 2"],
  },
  {
    href: "/post/3",
    title: "제목3",
    subtitle: "내용3",
    categories: ["카테고리 1"],
  },
  {
    href: "/post/4",
    title: "제목4",
    subtitle: "내용4",
    categories: ["카테고리 2"],
  },
  {
    href: "/post/5",
    title: "제목5",
    subtitle: "내용5",
    categories: ["카테고리 1"],
  },
  {
    href: "/post/6",
    title: "제목6",
    subtitle: "내용6",
    categories: ["카테고리 2"],
  },
  {
    href: "/post/7",
    title: "제목7",
    subtitle: "내용7",
    categories: ["카테고리 1"],
  },
  {
    href: "/post/8",
    title: "제목8",
    subtitle: "내용8",
    categories: ["카테고리 2"],
  },
  {
    href: "/post/9",
    title: "제목9",
    subtitle: "내용9",
    categories: ["카테고리 1"],
  },
  {
    href: "/post/10",
    title: "제목10",
    subtitle: "내용10",
    categories: ["카테고리 2"],
  },
];

const works = [
  {
    title: "제목1",
    subtitle: "내용1",
    href: "/work/1",
  },
];

function ArrowUpRightIcon() {
  return (
    <svg className="external-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg className="chevron-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="social-icon" aria-hidden="true">
      <path d="M7.03.084c-1.277.06-2.149.264-2.911.563-.789.308-1.458.72-2.123 1.388C1.33 2.703.92 3.372.616 4.162.32 4.926.12 5.799.064 7.076.008 8.354-.005 8.764.002 12.023c.006 3.259.02 3.667.082 4.947.061 1.277.264 2.148.564 2.911.308.789.72 1.457 1.388 2.123.668.665 1.337 1.074 2.129 1.38.763.295 1.636.496 2.913.552 1.277.056 1.688.069 4.946.063 3.258-.006 3.668-.021 4.948-.081 1.28-.061 2.147-.265 2.91-.563.789-.309 1.458-.72 2.123-1.388.665-.668 1.074-1.338 1.38-2.128.295-.763.496-1.636.551-2.912.056-1.281.069-1.69.063-4.948-.006-3.258-.021-3.667-.082-4.946-.06-1.28-.264-2.149-.563-2.912-.308-.789-.72-1.457-1.388-2.123C21.298 1.33 20.628.921 19.838.617 19.074.321 18.202.12 16.924.065 15.647.009 15.236-.005 11.977.001 8.718.008 8.31.022 7.03.084Zm.14 21.693c-1.17-.051-1.805-.245-2.229-.408-.56-.216-.96-.477-1.382-.895-.422-.418-.681-.819-.9-1.378-.164-.423-.362-1.058-.417-2.228-.06-1.265-.072-1.644-.079-4.848-.007-3.204.005-3.583.061-4.848.05-1.169.245-1.805.408-2.228.216-.561.476-.96.895-1.382.419-.422.818-.681 1.378-.9.423-.165 1.058-.361 2.227-.417 1.266-.06 1.645-.072 4.848-.079 3.203-.007 3.584.005 4.85.061 1.168.051 1.805.245 2.228.408.56.216.96.475 1.381.895.422.42.682.818.901 1.379.165.422.362 1.056.417 2.226.06 1.266.074 1.645.08 4.848.006 3.203-.006 3.584-.061 4.848-.051 1.17-.245 1.806-.408 2.229-.216.561-.476.96-.895 1.382-.419.421-.818.681-1.379.9-.422.165-1.057.362-2.226.417-1.266.06-1.645.072-4.85.079-3.204.007-3.582-.006-4.848-.061ZM16.953 5.586a1.44 1.44 0 1 0 2.88-.002 1.44 1.44 0 0 0-2.88.002ZM5.839 12.012a6.162 6.162 0 1 0 12.323-.024 6.162 6.162 0 0 0-12.323.024ZM8 12.008a4 4 0 1 1 8-.016 4 4 0 0 1-8 .016Z" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="social-icon" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577v-2.04c-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22v3.286c0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12Z" />
    </svg>
  );
}

function Section({ title, children }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function LinkItem({ item }) {
  const externalProps = item.external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <a className="link-item" href={item.href} {...externalProps}>
      <h3>
        {item.title}
        {item.external && <ArrowUpRightIcon />}
      </h3>
      <p>{item.subtitle}</p>
    </a>
  );
}

function LinkList({ items }) {
  return (
    <div className="link-list">
      {items.map((item) => (
        <LinkItem key={item.href} item={item} />
      ))}
    </div>
  );
}

function PostFilter({ current, onChange }) {
  const categories = ["전체", "카테고리 1", "카테고리 2"];

  return (
    <div className="filter" role="radiogroup" aria-label="글 카테고리">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={category === current ? "active" : ""}
          aria-checked={category === current}
          role="radio"
          onClick={() => onChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

function App() {
  const [category, setCategory] = useState("전체");
  const filteredPosts = useMemo(() => {
    if (category === "전체") return posts;
    return posts.filter((post) => post.categories.includes(category));
  }, [category]);

  return (
    <main className="page-shell">
      <div className="content">
        <section className="intro">
          <div
            className="hero-placeholder"
            aria-label="랜딩 이미지 플레이스홀더"
          >
            <span>Placeholder</span>
          </div>
          <header>
            <a href="/" className="site-title">
              유수민
            </a>
          </header>
          <p>
            소개글이 들어가는 자리입니다. 간단한 자기소개나 사이트에 대한 설명을
            작성할 수 있습니다.
          </p>
          <p>
            <a className="text-link" href="/resume">
              이력서
            </a>
          </p>
        </section>

        <Section title="프로젝트">
          <LinkList items={projects} />
        </Section>

        <Section title="글">
          <div className="posts">
            <PostFilter current={category} onChange={setCategory} />
            <LinkList items={filteredPosts} />
          </div>
        </Section>

        <Section title="작업">
          <LinkList items={works} />
        </Section>

        <footer>
          <p>© 2026 유수민</p>
          <div className="footer-actions">
            <button
              type="button"
              className="locale-button"
              aria-label="언어 선택"
            >
              <span aria-hidden="true">한국어</span>
              <ChevronDownIcon />
            </button>
            <a
              href="https://instagram.com/yeol.dev"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <InstagramIcon />
            </a>
            <a
              href="https://github.com/yeolyi"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <GithubIcon />
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
