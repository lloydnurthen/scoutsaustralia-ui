import type { ComponentType, MouseEventHandler } from "react";
import type { IconProps } from "../../icons/icons";

export interface IconButtonProps {
  /** What it does, in Title Case, read out and shown as a tooltip: "Add Friend". */
  label: string;
  icon: ComponentType<IconProps>;
  /** Makes it a link instead of a button. */
  href?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** Defaults to secondary, the soft blue. */
  variant?: "secondary" | "outline";
}

/**
 * A round 48px button with one icon and no words, for a small action beside
 * a heading, such as Sort or Add Person. The label is read out, so the icon
 * never stands alone for screen readers. Use a Button with words for
 * anything people might not recognise from the icon.
 *
 * ```html
 * <a class="sa-icon-button sa-icon-button--secondary" href="/people/new" aria-label="Add Person" title="Add Person">
 *   <svg aria-hidden="true">...</svg>
 * </a>
 * ```
 */
export function IconButton({ label, icon: Icon, href, onClick, variant = "secondary" }: IconButtonProps) {
  const className = `sa-icon-button sa-icon-button--${variant}`;
  if (href) {
    return (
      <a className={className} href={href} aria-label={label} title={label}>
        <Icon size={24} />
      </a>
    );
  }
  return (
    <button type="button" className={className} aria-label={label} title={label} onClick={onClick}>
      <Icon size={24} />
    </button>
  );
}
