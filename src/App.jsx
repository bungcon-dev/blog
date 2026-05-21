import { useState } from "react";
import { usePathname } from "./hooks";
import { getInitialLocale } from "./navigation";
import { HomePage } from "./pages/HomePage";
import { PostDetailPage } from "./pages/PostDetailPage";

export function App() {
  const pathname = usePathname();
  const [locale, setLocale] = useState(getInitialLocale);

  const handleLocaleChange = (nextLocale) => {
    localStorage.setItem("locale", nextLocale);
    setLocale(nextLocale);
  };

  const postMatch = pathname.match(/^\/post\/([^/]+)\/?$/);
  if (postMatch) {
    return (
      <PostDetailPage
        locale={locale}
        onLocaleChange={handleLocaleChange}
        slug={decodeURIComponent(postMatch[1])}
      />
    );
  }

  return <HomePage locale={locale} onLocaleChange={handleLocaleChange} />;
}
