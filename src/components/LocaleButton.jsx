import { localeLabels } from "../data/siteCopy";
import { ChevronDownIcon } from "./Icons";

export function LocaleButton({ locale, onChange }) {
  const nextLocale = locale === "ko" ? "ja" : "ko";

  return (
    <button
      type="button"
      className="locale-button"
      aria-label="언어 선택"
      onClick={() => onChange(nextLocale)}
    >
      <span aria-hidden="true">{localeLabels[locale]}</span>
      <ChevronDownIcon />
    </button>
  );
}
