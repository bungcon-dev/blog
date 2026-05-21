import { copy } from "../data/siteCopy";
import { GithubIcon, InstagramIcon } from "./Icons";
import { LocaleButton } from "./LocaleButton";

export function Footer({ locale, onLocaleChange }) {
  return (
    <footer>
      <p>© 2026 {copy[locale].siteTitle}</p>
      <div className="footer-actions">
        <LocaleButton locale={locale} onChange={onLocaleChange} />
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
  );
}
