import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import { IconError, IconInfo, IconSuccess, IconWarning } from "../../icons/icons";

export type NoticeTone = "success" | "error" | "warning" | "info" | "neutral";

export interface NoticeProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** What kind of notice this is. Sets the colour, the icon and the word read out first. */
  tone: NoticeTone;
  /** The bold first line: what happened, in a few words. */
  title?: ReactNode;
  /** More detail, or what to do next. Can hold paragraphs, a list or links. */
  children?: ReactNode;
  /**
   * The word read out before the notice by screen readers, so the tone never
   * relies on colour or the icon alone. Defaults to Success, Error, Warning,
   * Information or Note.
   */
  toneLabel?: string;
  /**
   * Move keyboard focus to the notice when it first appears. Use it for an
   * error notice at the top of a form after a failed submit, so people using
   * a keyboard or screen reader land on it.
   */
  focusOnMount?: boolean;
}

const icons = {
  success: IconSuccess,
  error: IconError,
  warning: IconWarning,
  info: IconInfo,
  neutral: IconInfo,
} as const;

const defaultToneLabels: Record<NoticeTone, string> = {
  success: "Success",
  error: "Error",
  warning: "Warning",
  info: "Information",
  neutral: "Note",
};

/**
 * Default live-region role for each tone. A success or error notice usually
 * appears after something the person did, so it is announced. Warning,
 * info and neutral notices are usually part of the page from the start, so they are not.
 */
const defaultRoles: Partial<Record<NoticeTone, string>> = {
  success: "status",
  error: "alert",
};

/**
 * A soft coloured box that says what happened, with an icon and a bold first
 * line. The words always carry the meaning, so colour is never the only signal.
 */
export const Notice = forwardRef<HTMLDivElement, NoticeProps>(function Notice(
  { tone, title, children, toneLabel, focusOnMount = false, className, role, tabIndex, ...rest },
  ref,
) {
  const inner = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => inner.current as HTMLDivElement);

  useEffect(() => {
    if (focusOnMount) inner.current?.focus();
  }, [focusOnMount]);

  const Icon = icons[tone];
  // When the notice takes focus, the screen reader reads it on arrival.
  // A live role as well would read it twice, so leave it off.
  const resolvedRole = role ?? (focusOnMount ? undefined : defaultRoles[tone]);
  const classes = ["sa-notice", `sa-notice--${tone}`, className].filter(Boolean).join(" ");

  return (
    <div
      ref={inner}
      className={classes}
      role={resolvedRole}
      tabIndex={tabIndex ?? (focusOnMount ? -1 : undefined)}
      {...rest}
    >
      <Icon className="sa-notice__icon" size={22} />
      <div className="sa-notice__content">
        {title ? (
          <p className="sa-notice__title">
            <span className="sa-visually-hidden">{toneLabel ?? defaultToneLabels[tone]}: </span>
            {title}
          </p>
        ) : (
          <span className="sa-visually-hidden">{toneLabel ?? defaultToneLabels[tone]}: </span>
        )}
        {children ? <div className="sa-notice__body">{children}</div> : null}
      </div>
    </div>
  );
});
