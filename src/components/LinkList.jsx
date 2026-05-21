import { ArrowUpRightIcon } from "./Icons";
import { InternalLink } from "./InternalLink";

function LinkItem({ item }) {
  const content = (
    <>
      <h3>
        {item.title}
        {item.external && <ArrowUpRightIcon />}
      </h3>
      <p>{item.subtitle}</p>
    </>
  );

  if (item.external) {
    return (
      <a className="link-item" href={item.href} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return (
    <InternalLink className="link-item" href={item.href}>
      {content}
    </InternalLink>
  );
}

export function LinkList({ items }) {
  return (
    <div className="link-list">
      {items.map((item) => (
        <LinkItem key={item.href} item={item} />
      ))}
    </div>
  );
}
