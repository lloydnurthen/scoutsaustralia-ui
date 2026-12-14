import { IconChevronLeft, IconChevronRight } from "../../icons/icons";

export interface Crumb {
  /** The page's name in sentence case: "My profile". */
  label: string;
  href: string;
}

export interface BreadcrumbsProps {
  /** The pages above this one, from the top down. Never the current page: the heading names that. */
  items: Crumb[];
}

/**
 * The trail of pages above this one, above the page heading. On a phone a
 * trail of two or more shortens to a link to the page just above ("‹ My
 * profile"). Plain links in a nav, so it works with no page scripts. Pages
 * opened from the TopBar get no trail.
 *
 * ```html
 * <nav class="sa-crumbs" aria-label="Breadcrumb">
 *   <ol>
 *     <li><a href="/">Home</a></li>
 *     <li><a href="/profile">My profile</a></li>
 *   </ol>
 *   <a class="sa-crumbs__back" href="/profile">Back to My profile</a>
 * </nav>
 * ```
 */
export function Breadcrumbs({ items }: BreadcrumbsProps) {
  if (!items.length) return null;
  const parent = items[items.length - 1]!;
  return (
    <nav className="sa-crumbs" aria-label="Breadcrumb">
      <ol className="sa-crumbs__trail">
        {items.map((item, i) => (
          <li key={item.href}>
            {i > 0 ? <IconChevronRight size={16} className="sa-crumbs__sep" /> : null}
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
      </ol>
      <a className="sa-crumbs__back" href={parent.href}>
        <IconChevronLeft size={20} />
        <span className="sa-visually-hidden">Back to </span>
        {parent.label}
      </a>
    </nav>
  );
}
