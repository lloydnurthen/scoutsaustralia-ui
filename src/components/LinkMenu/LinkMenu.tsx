import { useRef } from "react";
import type { ComponentType } from "react";
import { useDetailsMenu } from "../../hooks/useDetailsMenu";
import { IconChevronDown } from "../../icons/icons";
import type { IconProps } from "../../icons/icons";

export interface LinkMenuItem {
  href: string;
  /** Bold first line: "Excel spreadsheet". */
  label: string;
  /** Optional short line saying what you get: "All of 2027, one row per meeting". */
  detail?: string;
  /** Downloads the file instead of opening it. A string names the file. */
  download?: boolean | string;
}

export interface LinkMenuProps {
  /** The button's words, in sentence case: "Download". */
  label: string;
  items: LinkMenuItem[];
  /** A 20px icon before the words. */
  icon?: ComponentType<IconProps>;
  /** The Button style. Defaults to secondary. */
  variant?: "secondary" | "outline" | "primary";
  /** Which edge of the button the list lines up with. Defaults to "start". */
  align?: "start" | "end";
  /** Starts open. For stories. */
  defaultOpen?: boolean;
}

/**
 * A button that opens a short list of links, such as the formats to
 * download. Use it in place of a row of look-alike buttons. Built on details
 * and summary, so it opens with no page scripts; with React, Escape, a tap
 * outside or moving focus away closes it. For actions that run code, use
 * ActionMenu instead.
 *
 * ```html
 * <details class="sa-link-menu">
 *   <summary class="sa-button sa-button--secondary">Download <svg>...</svg></summary>
 *   <ul class="sa-link-menu__panel">
 *     <li><a href="/2027.xlsx" download><span class="sa-link-menu__title">Excel spreadsheet</span>
 *       <span class="sa-link-menu__detail">All of 2027, one row per meeting</span></a></li>
 *     <li><a href="/2027.pdf" download><span class="sa-link-menu__title">PDF</span></a></li>
 *   </ul>
 * </details>
 * ```
 */
export function LinkMenu({ label, items, icon: Icon, variant = "secondary", align = "start", defaultOpen }: LinkMenuProps) {
  const ref = useRef<HTMLDetailsElement>(null);
  useDetailsMenu(ref);
  return (
    <details ref={ref} className={`sa-link-menu sa-link-menu--${align}`} open={defaultOpen || undefined}>
      <summary className={`sa-button sa-button--${variant}`}>
        {Icon ? <Icon size={20} /> : null}
        {label}
        <IconChevronDown className="sa-link-menu__chevron" size={20} />
      </summary>
      <ul className="sa-link-menu__panel">
        {items.map((item) => (
          <li key={item.href}>
            <a href={item.href} download={item.download === true ? "" : item.download || undefined}>
              <span className="sa-link-menu__title">{item.label}</span>
              {item.detail ? <span className="sa-link-menu__detail">{item.detail}</span> : null}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
