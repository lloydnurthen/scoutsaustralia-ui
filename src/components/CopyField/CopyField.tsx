import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";
import { safeHref } from "../../hooks/safeUrl";
import { IconCopy, IconTick } from "../../icons/icons";

export interface CopyFieldProps {
  /** What the link is, in sentence case: "All national meetings". */
  label: ReactNode;
  /** The text to copy, usually a link. */
  value: string;
  hint?: ReactNode;
  /** A button beside it that opens the link another way, such as Subscribe (a webcal: link). */
  action?: { href: string; label: string; /** Read out after the label: "to All national meetings". */ srLabel?: string };
  id?: string;
}

/**
 * A link people copy into another app, such as a calendar feed, shown in a
 * read-only text box. With no page scripts people select it and copy it
 * themselves; with React a Copy button appears and says Copied. An
 * optional button beside it opens the link another way, such as Subscribe.
 *
 * Treat a private link as a password: say on the page that anyone with it
 * can see what it shows, and offer a way to turn it off.
 *
 * ```html
 * <div class="sa-field sa-copy">
 *   <label class="sa-field__label" for="feed-all">All national meetings</label>
 *   <div class="sa-copy__row">
 *     <input id="feed-all" class="sa-field__input sa-copy__input" value="https://calendar.example.org/feeds/abc/all.ics" readonly>
 *     <a class="sa-button sa-button--outline sa-copy__button" href="webcal://calendar.example.org/feeds/abc/all.ics">Subscribe<span class="sa-visually-hidden"> to All national meetings</span></a>
 *   </div>
 * </div>
 * ```
 */
export function CopyField({ label, value, hint, action, id }: CopyFieldProps) {
  const autoId = `sa-copy-${useId().replace(/:/g, "")}`;
  const inputId = id ?? autoId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const input = useRef<HTMLInputElement>(null);
  const [canCopy, setCanCopy] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCanCopy(typeof navigator !== "undefined" && Boolean(navigator.clipboard?.writeText));
  }, []);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 4000);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <div className="sa-field sa-copy">
      <label className="sa-field__label" htmlFor={inputId}>
        {label}
      </label>
      <div className="sa-copy__row">
        <input
          ref={input}
          id={inputId}
          className="sa-field__input sa-copy__input"
          value={value}
          readOnly
          aria-describedby={hintId}
          onFocus={(e) => e.currentTarget.select()}
        />
        {canCopy ? (
          <button
            type="button"
            className="sa-button sa-button--secondary sa-copy__button"
            onClick={async () => {
              input.current?.select();
              try {
                await navigator.clipboard.writeText(value);
                setCopied(true);
              } catch {
                setCopied(false);
              }
            }}
          >
            {copied ? <IconTick size={20} /> : <IconCopy size={20} />}
            {copied ? "Copied" : "Copy"}
          </button>
        ) : null}
        {action ? (
          <a className="sa-button sa-button--outline sa-copy__button" href={safeHref(action.href)}>
            {action.label}
            {action.srLabel ? <span className="sa-visually-hidden"> {action.srLabel}</span> : null}
          </a>
        ) : null}
      </div>
      {hint ? (
        <p className="sa-field__hint" id={hintId}>
          {hint}
        </p>
      ) : null}
      <p className="sa-visually-hidden" role="status">
        {copied ? "Link copied" : ""}
      </p>
    </div>
  );
}
