import type { ComponentType, ReactNode } from "react";
import type { IconProps } from "../../icons/icons";
import { IconDocument, IconOffline, IconError } from "../../icons/icons";

type HeadingLevel = 1 | 2 | 3;

export interface EmptyStateProps {
  /** A line icon for the tile, such as IconSearch or IconPeople. */
  icon?: ComponentType<IconProps>;
  /** Says what's empty, in sentence case: "No one matches your search". */
  heading: ReactNode;
  /** Which heading level fits the page. Defaults to 2. */
  headingLevel?: HeadingLevel;
  /** One sentence on why, or what to try next. */
  children?: ReactNode;
  /** One action, usually a Button or ButtonLink. */
  action?: ReactNode;
  className?: string;
}

/**
 * Shown when a list or search has nothing in it: an 88px icon tile, a
 * heading, one sentence and one action.
 */
export function EmptyState({ icon: Icon = IconDocument, heading, headingLevel = 2, children, action, className }: EmptyStateProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <div className={["sa-empty", className].filter(Boolean).join(" ")}>
      <div className="sa-empty__tile">
        <Icon size={40} />
      </div>
      <Heading className="sa-empty__heading">{heading}</Heading>
      {children ? <p className="sa-empty__text">{children}</p> : null}
      {action ? <div className="sa-empty__action">{action}</div> : null}
    </div>
  );
}

export interface ErrorPageProps {
  /** Defaults to "We couldn't load this page", or "You're offline" when offline. */
  heading?: ReactNode;
  /** Defaults to a sentence that says what to do. */
  children?: ReactNode;
  /** True when the device has no connection. Changes the icon and words. */
  offline?: boolean;
  /** The Try Again button, or another action. */
  action?: ReactNode;
  className?: string;
}

/**
 * A whole-page message for when a page can't load. Its heading is the page's
 * h1. Use it in place of the framework's default error page.
 */
export function ErrorPage({ heading, children, offline = false, action, className }: ErrorPageProps) {
  return (
    <EmptyState
      className={["sa-empty--page", className].filter(Boolean).join(" ")}
      icon={offline ? IconOffline : IconError}
      headingLevel={1}
      heading={heading ?? (offline ? "You're offline" : "We couldn't load this page")}
      action={action}
    >
      {children ??
        (offline
          ? "Check your internet connection, then try again. Anything you saved is safe."
          : "Something went wrong on our side. Try again in a moment.")}
    </EmptyState>
  );
}
