import { forwardRef } from "react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, MouseEvent, ReactNode } from "react";
import { IconSpinner } from "../../icons/icons";
import { safeHref } from "../../hooks/safeUrl";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "blue"
  | "outline"
  | "text"
  | "danger"
  | "on-dark"
  | "outline-on-dark";

export type ButtonSize = "small" | "medium" | "large";

interface CommonProps {
  /**
   * primary: the one main action on a screen. secondary: other actions, in
   * soft blue. outline and text: quieter actions. danger: something that
   * removes or refuses. blue is an earlier name for secondary. on-dark and
   * outline-on-dark are for navy bands an app draws itself; inside
   * sa-on-navy, use primary and outline.
   */
  variant?: ButtonVariant;
  /** small: 36px, beside filters. medium: 44px (the default). large: 52px, beside fields. */
  size?: ButtonSize;
  /** Fill the width, for the main action on a phone. */
  block?: boolean;
  /**
   * The button can't be used yet. It stays in the keyboard order so people
   * can find it, and clicks do nothing. Say why nearby, and point to that
   * text with aria-describedby.
   */
  disabled?: boolean;
  /** Show a spinner and the loadingLabel while the action is under way. Clicks do nothing. */
  loading?: boolean;
  /** Words shown while loading. Defaults to "Saving". */
  loadingLabel?: string;
  /** The label, in sentence case, starting with a verb: "Save changes", "Add person". */
  children: ReactNode;
}

export type ButtonProps = CommonProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "disabled" | "children">;
export type ButtonLinkProps = Omit<CommonProps, "loading" | "loadingLabel"> &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children">;

const classesFor = (variant: ButtonVariant, size: ButtonSize, block: boolean, extra?: string) =>
  ["sa-button", `sa-button--${variant}`, size !== "medium" && `sa-button--${size}`, block && "sa-button--block", extra].filter(Boolean).join(" ");

/**
 * A rounded button, 44px tall, with hover, pressed, focus, disabled
 * and loading states. For going somewhere, use ButtonLink, which renders a
 * link styled the same. Given an href anyway, Button renders that link
 * rather than a button with an href.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "secondary",
    size = "medium",
    block = false,
    disabled = false,
    loading = false,
    loadingLabel = "Saving",
    type = "button",
    className,
    onClick,
    children,
    ...rest
  },
  ref,
) {
  const { href } = rest as { href?: string };
  if (typeof href === "string") {
    const { href: _href, ...linkRest } = rest as typeof rest & { href?: string };
    return (
      <ButtonLink variant={variant} size={size} block={block} disabled={disabled} className={className} href={href} {...(linkRest as object)}>
        {children}
      </ButtonLink>
    );
  }
  const inactive = disabled || loading;
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    // aria-disabled keeps the button focusable, so stop the click (and any
    // form submit) here instead.
    if (inactive) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  return (
    <button
      ref={ref}
      type={type}
      className={classesFor(variant, size, block, className)}
      aria-disabled={inactive || undefined}
      aria-busy={loading || undefined}
      data-loading={loading || undefined}
      onClick={handleClick}
      {...rest}
    >
      {loading ? (
        <>
          <IconSpinner className="sa-button__spinner" size={20} />
          <span>{loadingLabel}</span>
        </>
      ) : (
        children
      )}
    </button>
  );
});

/** A link that looks like a button, for going somewhere rather than doing something. */
export const ButtonLink = forwardRef<HTMLAnchorElement, ButtonLinkProps>(function ButtonLink(
  { variant = "secondary", size = "medium", block = false, disabled = false, className, href, children, ...rest },
  ref,
) {
  return (
    <a
      ref={ref}
      className={classesFor(variant, size, block, className)}
      // A disabled link has no href, so it goes nowhere. It keeps the link
      // role and is marked disabled.
      href={disabled ? undefined : safeHref(href)}
      role={disabled ? "link" : undefined}
      aria-disabled={disabled || undefined}
      {...rest}
    >
      {children}
    </a>
  );
});

export interface ButtonRowProps {
  children: ReactNode;
  /**
   * Full-width buttons one above the other, for cards. Keep a card to a
   * title, at most two actions and one short line of help.
   */
  stack?: boolean;
  className?: string;
}

/**
 * A row of buttons: 24px above, 12px apart, wrapping on a phone, all lined up
 * on their centres. An action that changes data, such as Cancel booking or
 * Sign out, goes in its own form POST inside the row; the form adds no box,
 * so its button lines up with the links beside it. With `stack`, the
 * buttons fill the width one above the other, and the row has no space
 * above when it's the first thing in a card.
 *
 * Markup: `<div class="sa-button-row">`, or
 * `<div class="sa-button-row sa-button-row--stack">`.
 */
export function ButtonRow({ children, stack = false, className }: ButtonRowProps) {
  return (
    <div className={["sa-button-row", stack && "sa-button-row--stack", className].filter(Boolean).join(" ")}>
      {children}
    </div>
  );
}
