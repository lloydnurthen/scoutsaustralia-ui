import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode, RefObject } from "react";
import { IconChevronDown, IconSearch, IconTick } from "../../icons/icons";

export interface PickerProps<T> {
  /** What shows on the button. */
  children: ReactNode;
  /** The button's whole name: "AU +61, Australia. Change country". */
  buttonLabel: string;
  /** Names the list: "Countries". */
  listLabel: string;
  /** The search box's words: "Country or code". */
  searchLabel: string;
  /** Said when nothing matches, with what to try. */
  noneText: string;
  /** The choices that match what's typed ("" for all), best first. */
  match: (typed: string) => readonly T[];
  keyOf: (item: T) => string;
  nameOf: (item: T) => string;
  /** Shown at the end of the row, such as a calling code. */
  endOf?: (item: T) => string;
  chosen: T;
  onChoose: (item: T) => void;
  /** With nothing typed, a line goes above this row, to set the likely ones apart. */
  lineBefore?: number;
  disabled?: boolean;
  /** Focus goes here once something is chosen. */
  after: RefObject<HTMLElement | null>;
}

/** Lower case, with accents taken off, so "Reunion" finds "Réunion". */
export const plain = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

/** True when any word in the text starts with what's typed. */
export const wordStarts = (text: string, typed: string) =>
  plain(text)
    .split(/[\s(]+/)
    .some((_, i, all) => all.slice(i).join(" ").startsWith(typed));

/**
 * A button inside a field that opens a searchable list. For PhoneField and
 * TimeZoneField, which show a plain select until React is running. The panel
 * is as wide as the field, and opens upwards when there's more room there.
 */
export function Picker<T>(props: PickerProps<T>) {
  const { children, buttonLabel, listLabel, searchLabel, noneText, match, keyOf, nameOf, endOf, chosen, onChoose, lineBefore, disabled, after } = props;
  const id = useId().replace(/:/g, "");
  const root = useRef<HTMLSpanElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const find = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [up, setUp] = useState(false);
  const [typed, setTyped] = useState("");
  const [at, setAt] = useState(0);
  const word = plain(typed.trim());
  const rows = open ? match(word) : [];

  const show = () => {
    const box = root.current?.parentElement?.getBoundingClientRect();
    const below = box ? window.innerHeight - box.bottom - 20 : 400;
    setUp(!!box && below < 260 && box.top > below);
    setTyped("");
    setAt(Math.max(0, match("").findIndex((item) => keyOf(item) === keyOf(chosen))));
    setOpen(true);
  };
  const close = (to?: HTMLElement | null) => {
    setOpen(false);
    to?.focus();
  };
  const choose = (item: T | undefined) => {
    if (!item) return;
    onChoose(item);
    close(after.current);
  };

  useEffect(() => {
    if (!open) return;
    find.current?.focus();
    const outside = (e: Event) => {
      const target = e.target as Node;
      if (!panel.current?.contains(target) && !button.current?.contains(target)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);

  // Keep the marked row in sight by moving the list, never the page.
  useLayoutEffect(() => {
    const row = panel.current?.querySelector<HTMLElement>(".sa-picker__option--at");
    const list = row?.parentElement;
    if (!row || !list) return;
    const a = list.getBoundingClientRect();
    const b = row.getBoundingClientRect();
    if (b.top < a.top) list.scrollTop -= a.top - b.top;
    else if (b.bottom > a.bottom) list.scrollTop += b.bottom - a.bottom;
  }, [at, open, typed]);

  const onKeyDown = (e: KeyboardEvent) => {
    const n = rows.length;
    const moves: Record<string, number> = { ArrowDown: (at + 1) % n, ArrowUp: (at - 1 + n) % n, PageDown: Math.min(n - 1, at + 6), PageUp: Math.max(0, at - 6) };
    if (e.key in moves) {
      e.preventDefault();
      if (n) setAt(moves[e.key]!);
    } else if (e.key === "Enter") {
      e.preventDefault();
      choose(rows[at]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      close(button.current);
    } else if (e.key === "Tab") {
      e.preventDefault();
      close(e.shiftKey ? button.current : after.current);
    }
  };

  return (
    <>
      <span ref={root} className="sa-picker">
        <button ref={button} type="button" className="sa-picker__button" aria-label={buttonLabel} aria-haspopup="dialog" aria-expanded={open} disabled={disabled} onClick={() => (open ? close() : show())}>
          <span className="sa-picker__words">{children}</span>
          <IconChevronDown size={18} />
        </button>
      </span>
      {open ? (
        <div ref={panel} className={up ? "sa-picker__panel sa-picker__panel--up" : "sa-picker__panel"} role="dialog" aria-label={searchLabel}>
          <div className="sa-box sa-picker__find">
            <IconSearch size={20} />
            <input
              ref={find}
              type="text"
              className="sa-box__input"
              role="combobox"
              aria-expanded="true"
              aria-autocomplete="list"
              aria-controls={`${id}-list`}
              aria-activedescendant={rows[at] ? `${id}-${at}` : undefined}
              aria-label={searchLabel}
              placeholder={searchLabel}
              autoComplete="off"
              spellCheck={false}
              value={typed}
              onChange={(e) => {
                setTyped(e.target.value);
                setAt(0);
              }}
              onKeyDown={onKeyDown}
            />
          </div>
          <ul className="sa-picker__list" role="listbox" aria-label={listLabel} id={`${id}-list`} hidden={rows.length === 0}>
            {rows.map((item, i) => {
              const on = keyOf(item) === keyOf(chosen);
              const className = ["sa-picker__option", i === at && "sa-picker__option--at", !word && i === lineBefore && "sa-picker__option--line"].filter(Boolean).join(" ");
              return (
                <li key={keyOf(item)} id={`${id}-${i}`} role="option" aria-selected={on} className={className} onClick={() => choose(item)} onPointerMove={(e) => (e.pointerType === "mouse" && i !== at ? setAt(i) : undefined)}>
                  <span>{nameOf(item)}</span>
                  {on ? <IconTick size={18} /> : null}
                  {endOf ? <span className="sa-picker__end">{endOf(item)}</span> : null}
                </li>
              );
            })}
          </ul>
          <p className="sa-picker__none" role="status">
            {rows.length ? null : noneText}
          </p>
        </div>
      ) : null}
    </>
  );
}
