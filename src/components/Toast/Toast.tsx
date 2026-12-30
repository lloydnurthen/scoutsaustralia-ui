import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { IconClose, IconError, IconSuccess } from "../../icons/icons";
import { safeHref } from "../../hooks/safeUrl";

export type ToastTone = "success" | "error" | "info";

export interface ToastOptions {
  /** success and error have an icon and a close button. info is a plain line, with only its action. */
  tone?: ToastTone;
  /** What happened and what to do next: "Saved. Your Contingent Leader can see your changes now." */
  message: ReactNode;
  /** One optional action, such as Undo. */
  action?: { label: string; onClick: () => void };
  /**
   * Milliseconds before a success or info toast goes. Defaults to 10 seconds,
   * and the clock pauses while the pointer or focus is on it. Errors stay
   * until closed, whatever this says.
   */
  duration?: number;
}

interface ToastItem extends ToastOptions {
  id: number;
}

interface ToastApi {
  /** Shows a toast and returns its id. */
  show: (toast: ToastOptions) => number;
  dismiss: (id: number) => void;
}

const ToastContext = createContext<ToastApi | null>(null);

/** Shows a toast from anywhere inside a ToastProvider. */
export function useToast(): ToastApi {
  const api = useContext(ToastContext);
  if (!api) throw new Error("useToast needs a ToastProvider around the app.");
  return api;
}

const icons = { success: IconSuccess, error: IconError, info: null };
const words = { success: "Done: ", error: "Error: ", info: "" };

function Toast({ toast, onDismiss }: { toast: ToastItem; onDismiss: () => void }) {
  const tone = toast.tone ?? "success";
  const Icon = icons[tone];
  const [paused, setPaused] = useState(false);
  const left = useRef(toast.duration ?? 10000);

  useEffect(() => {
    if (tone === "error" || paused) return;
    const started = Date.now();
    const timer = setTimeout(onDismiss, left.current);
    return () => {
      clearTimeout(timer);
      left.current -= Date.now() - started;
    };
  }, [tone, paused, onDismiss]);

  return (
    <div
      className={`sa-toast sa-toast--${tone}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {Icon ? <Icon className="sa-toast__icon" size={20} /> : null}
      <p className="sa-toast__message">
        {Icon ? <span className="sa-visually-hidden">{words[tone]}</span> : null}
        {toast.message}
      </p>
      {toast.action ? (
        <button
          type="button"
          className="sa-toast__action"
          onClick={() => {
            toast.action?.onClick();
            onDismiss();
          }}
        >
          {toast.action.label}
        </button>
      ) : null}
      {Icon ? (
        <button type="button" className="sa-toast__close" aria-label="Close message" onClick={onDismiss}>
          <IconClose size={18} />
        </button>
      ) : null}
    </div>
  );
}

/**
 * Put once around the app. Toasts are short messages that something saved
 * or failed. They're announced to screen readers (errors straight away,
 * others politely), sit at the bottom of the screen, and never vanish while someone is reading them: the clock stops
 * under the pointer or focus, and errors stay until closed.
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const next = useRef(1);
  const dismiss = useCallback((id: number) => setToasts((all) => all.filter((t) => t.id !== id)), []);
  const show = useCallback((toast: ToastOptions) => {
    const id = next.current++;
    setToasts((all) => [...all.slice(-2), { ...toast, id }]);
    return id;
  }, []);
  const api = useMemo(() => ({ show, dismiss }), [show, dismiss]);
  const errors = toasts.filter((t) => t.tone === "error");
  const others = toasts.filter((t) => t.tone !== "error");

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="sa-toasts">
        <div role="status" aria-live="polite" className="sa-toasts__region">
          {others.map((t) => (
            <Toast key={t.id} toast={t} onDismiss={() => dismiss(t.id)} />
          ))}
        </div>
        <div role="alert" className="sa-toasts__region">
          {errors.map((t) => (
            <Toast key={t.id} toast={t} onDismiss={() => dismiss(t.id)} />
          ))}
        </div>
      </div>
    </ToastContext.Provider>
  );
}

export interface StaticToastProps {
  tone?: ToastTone;
  /** What happened and what to do next: "Meeting saved. Everyone subscribed will see it within an hour." */
  message: ReactNode;
  /** Close is a link back to the same page without the message, such as the page's own address. */
  closeHref: string;
}

/**
 * A toast the server puts on the page, for apps with no page scripts: after
 * a form posts, redirect back with the message and render this once. It
 * sits where ToastProvider's toasts sit, above the floating PhoneTabs on a
 * phone, and is announced the same way. With no script it can't time out,
 * so Close is a link back to the page without the message.
 *
 * ```html
 * <div class="sa-toasts">
 *   <div class="sa-toasts__region" role="status" aria-live="polite">
 *     <div class="sa-toast sa-toast--success">
 *       <svg class="sa-toast__icon" aria-hidden="true">...</svg>
 *       <p class="sa-toast__message"><span class="sa-visually-hidden">Done: </span>Meeting saved.</p>
 *       <a class="sa-toast__close" href="/meetings/12" aria-label="Close message"><svg aria-hidden="true">...</svg></a>
 *     </div>
 *   </div>
 * </div>
 * ```
 */
export function StaticToast({ tone = "success", message, closeHref }: StaticToastProps) {
  const Icon = icons[tone];
  const region = tone === "error" ? { role: "alert" } : { role: "status", "aria-live": "polite" as const };
  return (
    <div className="sa-toasts">
      <div className="sa-toasts__region" {...region}>
        <div className={`sa-toast sa-toast--${tone}`}>
          {Icon ? <Icon className="sa-toast__icon" size={20} /> : null}
          <p className="sa-toast__message">
            {Icon ? <span className="sa-visually-hidden">{words[tone]}</span> : null}
            {message}
          </p>
          <a className="sa-toast__close" href={safeHref(closeHref)} aria-label="Close message">
            <IconClose size={18} />
          </a>
        </div>
      </div>
    </div>
  );
}
