# Sumin Blog React

React frontend for Sumin's personal blog.

## Stack

- React 18
- Vite
- Plain CSS

## Requirements

- Node.js 18 or newer
- npm

## Getting Started

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Vite runs on:

```text
http://127.0.0.1:5173
```

## Scripts

```bash
npm run dev
npm run build
npm run preview
```

## Project Structure

```text
.
├── public/
│   └── main-me.webp
├── src/
│   ├── api/
│   ├── components/
│   ├── data/
│   ├── pages/
│   ├── App.jsx
│   ├── hooks.js
│   ├── main.jsx
│   ├── navigation.js
│   └── styles.css
├── index.html
├── package.json
└── package-lock.json
```

## Backend

The Java Spring Boot backend is maintained separately in `bungcon-dev/blog-backend`.

Planned API integration:

```text
GET /api/posts?locale=ko
GET /api/posts/{slug}?locale=ja
GET /api/categories?locale=ko
GET /api/projects?locale=ko
GET /api/works?locale=ja
```

Post detail content is returned as Markdown from the backend and rendered with `react-markdown`.

The frontend calls the backend at `http://localhost:8080` by default. Override it with:

```bash
VITE_API_BASE_URL=http://localhost:8080 npm run dev
```

Post detail pages are available at:

```text
/post/:slug
```

## Internationalization

The site needs Korean and Japanese support.

- UI labels can be handled in the frontend.
- Posts, categories, projects, and works should be loaded from the backend by `locale`.
- Supported locales are `ko` and `ja`.

## Build

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## GitHub Pages

[Public blog](https://bungcon-dev.github.io/blog/) uses the bundled sample posts only. It does not connect to a backend or publish database content. The ordinary development and backend-connected builds are unchanged. To verify the public build locally, run `npm run build -- --config vite.pages.config.mjs`.
