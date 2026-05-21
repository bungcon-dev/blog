export const fallbackData = {
  ko: {
    projects: [
      {
        slug: "portfolio",
        href: "/project/portfolio",
        title: "포트폴리오",
        subtitle: "React와 Spring Boot로 만든 개인 블로그",
      },
    ],
    posts: [
      {
        slug: "first-post",
        href: "/post/first-post",
        title: "첫 번째 글",
        subtitle: "한국어 마크다운 본문을 읽어오는 예시입니다.",
        categories: [{ slug: "tech", name: "기술" }],
      },
      {
        slug: "project-note",
        href: "/post/project-note",
        title: "프로젝트 노트",
        subtitle: "프로젝트 카테고리를 가진 두 번째 예시 글입니다.",
        categories: [{ slug: "project", name: "프로젝트" }],
      },
    ],
    works: [
      {
        slug: "resume",
        href: "/resume",
        title: "이력서",
        subtitle: "경력과 프로젝트 정리",
      },
    ],
  },
  ja: {
    projects: [
      {
        slug: "portfolio",
        href: "/project/portfolio",
        title: "ポートフォリオ",
        subtitle: "ReactとSpring Bootで作った個人ブログ",
      },
    ],
    posts: [
      {
        slug: "first-post",
        href: "/post/first-post",
        title: "最初の記事",
        subtitle: "日本語のMarkdown本文を読み込む例です。",
        categories: [{ slug: "tech", name: "技術" }],
      },
      {
        slug: "project-note",
        href: "/post/project-note",
        title: "プロジェクトノート",
        subtitle: "プロジェクトカテゴリを持つ2つ目のサンプル記事です。",
        categories: [{ slug: "project", name: "プロジェクト" }],
      },
    ],
    works: [
      {
        slug: "resume",
        href: "/resume",
        title: "履歴書",
        subtitle: "経歴とプロジェクトのまとめ",
      },
    ],
  },
};

export const fallbackPostDetails = {
  ko: {
    "first-post": {
      slug: "first-post",
      title: "첫 번째 글",
      subtitle: "한국어 마크다운 본문을 읽어오는 예시입니다.",
      content: [
        "# 첫 번째 글",
        "",
        "이 글은 백엔드 API가 꺼져 있을 때 표시되는 로컬 예시 Markdown입니다.",
        "",
        "백엔드가 실행 중이면 `/api/posts/first-post?locale=ko` 응답의 `content`가 렌더링됩니다.",
        "",
        "## 다음 단계",
        "",
        "- Spring Boot 서버 실행",
        "- PostgreSQL 연결",
        "- Markdown seed 데이터 확인",
      ].join("\n"),
      contentFormat: "markdown",
      categories: [{ slug: "tech", name: "기술" }],
    },
    "project-note": {
      slug: "project-note",
      title: "프로젝트 노트",
      subtitle: "프로젝트 카테고리를 가진 두 번째 예시 글입니다.",
      content: [
        "# 프로젝트 노트",
        "",
        "프로젝트 관련 글도 같은 상세 화면에서 Markdown으로 표시됩니다.",
        "",
        "`post_translations.content`에 저장된 본문이 그대로 내려오는 구조입니다.",
      ].join("\n"),
      contentFormat: "markdown",
      categories: [{ slug: "project", name: "프로젝트" }],
    },
  },
  ja: {
    "first-post": {
      slug: "first-post",
      title: "最初の記事",
      subtitle: "日本語のMarkdown本文を読み込む例です。",
      content: [
        "# 最初の記事",
        "",
        "この記事はバックエンドAPIが起動していない時に表示されるローカルのMarkdown例です。",
        "",
        "バックエンドが起動していれば `/api/posts/first-post?locale=ja` の `content` がレンダリングされます。",
        "",
        "## 次のステップ",
        "",
        "- Spring Bootサーバーを起動",
        "- PostgreSQLに接続",
        "- Markdown seedデータを確認",
      ].join("\n"),
      contentFormat: "markdown",
      categories: [{ slug: "tech", name: "技術" }],
    },
    "project-note": {
      slug: "project-note",
      title: "プロジェクトノート",
      subtitle: "プロジェクトカテゴリを持つ2つ目のサンプル記事です。",
      content: [
        "# プロジェクトノート",
        "",
        "プロジェクト関連の記事も同じ詳細画面でMarkdownとして表示されます。",
        "",
        "`post_translations.content` に保存された本文をそのまま表示する構造です。",
      ].join("\n"),
      contentFormat: "markdown",
      categories: [{ slug: "project", name: "プロジェクト" }],
    },
  },
};
