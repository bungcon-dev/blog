import { copy } from "../data/siteCopy";

export function PostFilter({ categories, current, locale, onChange }) {
  return (
    <div className="filter" role="radiogroup" aria-label={copy[locale].categoriesLabel}>
      {[copy[locale].all, ...categories].map((category) => (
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
