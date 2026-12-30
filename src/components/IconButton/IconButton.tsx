import type { ComponentType, MouseEventHandler } from "react";
import { IconSpinner } from "../../icons/icons";
import type { IconProps } from "../../icons/icons";
import { safeHref } from "../../hooks/safeUrl";

export interface IconButtonProps {
  /** What it does, in sentence case, read out and shown as a tooltip: "Add friend". */
  label: string;
  icon: ComponentType<IconProps>;
  /** Makes it a link instead of a button. */
  href?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** Defaults to secondary, the soft blue. text has no fill until hovered. over sits on a photo. */
  variant?: "secondary" | "outline" | "text" | "over";
  disabled?: boolean;
  /** Shows the spinner and ignores presses. Change the label to say what's happening: "Saving". */
  loading?: boolean;
  /** Leaves out the browser's own tooltip, for a button inside Tooltip. */
  noTitle?: boolean;
}

/**
 * A round 44px button with one icon and no words, for a small action beside
 * a heading, such as Sort or Add person. The label is read out, so the icon
 * never stands alone for screen readers. Use a Button with words for
 * anything people might not recognise from the icon.
 *
 * ```html
 * <a class="sa-icon-button sa-icon-button--secondary" href="/people/new" aria-label="Add person" title="Add person">
 *   <svg aria-hidden="true">...</svg>
 * </a>
 * ```
 */
export function IconButton({ label, icon: Icon, href, onClick, variant = "secondary", disabled, loading, noTitle }: IconButtonProps) {
  const className = `sa-icon-button sa-icon-button--${variant}`;
  if (href) {
    return (
      <a className={className} href={safeHref(href)} aria-label={label} title={noTitle ? undefined : label}>
        <Icon size={20} />
      </a>
    );
  }
  return (
    <button type="button" className={className} aria-label={label} title={noTitle ? undefined : label} onClick={loading ? undefined : onClick} disabled={disabled} aria-disabled={loading || undefined} aria-busy={loading || undefined}>
      {loading ? <IconSpinner className="sa-button__spinner" size={20} /> : <Icon size={20} />}
    </button>
  );
}
