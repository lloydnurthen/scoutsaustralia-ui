import { useEffect } from "react";
import type { RefObject } from "react";

/**
 * Extra comfort for a menu built on details and summary. The menu opens and
 * closes with no scripts; with React this also closes it on Escape (focus
 * goes back to the button), on a tap outside, and when keyboard focus moves
 * out of it, so only one menu in a bar is ever open.
 */
export function useDetailsMenu(ref: RefObject<HTMLDetailsElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const close = (refocus: boolean) => {
      if (!el.open) return;
      el.open = false;
      if (refocus) el.querySelector("summary")?.focus();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && el.open) {
        e.preventDefault();
        close(true);
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!el.contains(e.target as Node)) close(false);
    };
    const onFocusOut = (e: FocusEvent) => {
      const next = e.relatedTarget as Node | null;
      if (next && !el.contains(next)) close(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    el.addEventListener("focusout", onFocusOut);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      el.removeEventListener("focusout", onFocusOut);
    };
  }, [ref]);
}
