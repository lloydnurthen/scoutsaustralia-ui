import { useEffect, useId, useRef } from "react";
import type { KeyboardEvent } from "react";
import { IconClose } from "../../icons/icons";
import { Button } from "../Button/Button";

export interface AccountLink {
  /** Bold first line: "My profile". */
  label: string;
  /** A short plain line saying what's there: "Your details and Scout Group". */
  description: string;
  href: string;
}

export interface AccountPanelProps {
  open: boolean;
  /** Called on Close, Escape and a tap on the backdrop. */
  onClose: () => void;
  name: string;
  email: string;
  initials: string;
  links: AccountLink[];
  onSignOut: () => void;
}

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

/**
 * The panel that slides in from the right when you tap your initials: who you
 * are, your account links, and Sign Out. A modal dialog: focus moves to Close,
 * stays inside while open, and goes back to the initials when it closes.
 * 360px wide on a computer, full screen on a phone.
 */
export function AccountPanel({ open, onClose, name, email, initials, links, onSignOut }: AccountPanelProps) {
  const titleId = `${useId().replace(/:/g, "")}-title`;
  const panel = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const before = document.activeElement as HTMLElement | null;
    closeButton.current?.focus();
    return () => before?.focus?.();
  }, [open]);

  if (!open) return null;

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      onClose();
      return;
    }
    if (e.key !== "Tab" || !panel.current) return;
    const items = [...panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last?.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first?.focus();
    }
  };

  return (
    <div className="sa-account">
      <div className="sa-account__backdrop" onClick={onClose} aria-hidden="true" />
      <div
        ref={panel}
        className="sa-account__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onKeyDown={onKeyDown}
      >
        <div className="sa-account__head">
          <span className="sa-account__initials" aria-hidden="true">
            {initials}
          </span>
          <div className="sa-account__who">
            <h2 id={titleId} className="sa-account__name">
              {name}
            </h2>
            <p className="sa-account__email">{email}</p>
          </div>
          <button ref={closeButton} type="button" className="sa-account__close" aria-label="Close" onClick={onClose}>
            <IconClose size={22} />
          </button>
        </div>
        <ul className="sa-account__links">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>
                <span className="sa-account__link-label">{link.label}</span>
                <span className="sa-account__link-desc">{link.description}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="sa-account__foot">
          <Button variant="secondary" block onClick={onSignOut}>
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
}
