export function getInitialLocale() {
  const saved = localStorage.getItem("locale");
  return saved === "ja" ? "ja" : "ko";
}

export function navigate(href) {
  if (window.location.pathname === href) return;
  window.history.pushState({}, "", href);
  window.dispatchEvent(new PopStateEvent("popstate"));
}
