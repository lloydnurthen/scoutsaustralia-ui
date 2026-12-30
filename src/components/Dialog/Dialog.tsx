import { useId, useRef } from "react";
import type { ReactNode, RefObject } from "react";
import { useModal } from "../../hooks/useModal";
import { IconClose } from "../../icons/icons";

export interface DialogProps {
  open: boolean;
  /** Called on Close, Escape and a tap on the backdrop. */
  onClose: () => void;
  /** A short heading in sentence case: "Cancel Wattle Creek Jamboree?" */
  title: ReactNode;
  children?: ReactNode;
  /** The buttons along the bottom, main action first. Use ButtonRow-style Buttons. */
  actions?: ReactNode;
  /**
   * "alert" for a confirmation that needs an answer (role="alertdialog"):
   * the backdrop doesn't close it and there's no corner Close button.
   */
  kind?: "dialog" | "alert";
  /** "side" slides in from the right on a computer, with more room. On a phone both are a sheet from the bottom. */
  placement?: "centre" | "side";
  /** What gets focus first. Defaults to the dialog itself, so its heading is read. */
  initialFocus?: RefObject<HTMLElement | null>;
}

/**
 * A modal dialog for confirming a choice or a short form. Focus moves into
 * it and back when it closes, Tab stays inside, Escape closes it, and the
 * page behind doesn't scroll. Centred on a computer; on a phone it's a
 * sheet that fills the screen width from the bottom.
 */
export function Dialog({ open, onClose, title, children, actions, kind = "dialog", placement = "centre", initialFocus }: DialogProps) {
  const id = useId().replace(/:/g, "");
  const panel = useRef<HTMLDivElement>(null);
  const onKeyDown = useModal(open, panel, onClose, initialFocus);
  if (!open) return null;

  return (
    <div className={placement === "side" ? "sa-dialog sa-dialog--side" : "sa-dialog"}>
      <div className="sa-dialog__backdrop" aria-hidden="true" onClick={kind === "alert" ? undefined : onClose} />
      <div
        ref={panel}
        className="sa-dialog__panel"
        role={kind === "alert" ? "alertdialog" : "dialog"}
        aria-modal="true"
        aria-labelledby={`${id}-title`}
        aria-describedby={children ? `${id}-body` : undefined}
        tabIndex={-1}
        onKeyDown={onKeyDown}
      >
        <div className="sa-dialog__head">
          <h2 id={`${id}-title`} className="sa-dialog__title">
            {title}
          </h2>
          {kind === "dialog" ? (
            <button type="button" className="sa-dialog__close" aria-label="Close" onClick={onClose}>
              <IconClose size={20} />
            </button>
          ) : null}
        </div>
        {children ? (
          <div id={`${id}-body`} className="sa-dialog__body">
            {children}
          </div>
        ) : null}
        {actions ? <div className="sa-dialog__actions">{actions}</div> : null}
      </div>
    </div>
  );
}
