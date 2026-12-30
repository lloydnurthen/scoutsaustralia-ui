import { useEffect, useId, useRef, useState } from "react";
import type { ComponentType, KeyboardEvent, ReactNode } from "react";
import { IconChevronDown, IconMore, IconTick } from "../../icons/icons";
import type { IconProps } from "../../icons/icons";

export interface ActionMenuItem {
  /** A verb in sentence case: "Edit event", "Copy link". */
  label: string;
  /** An icon before the words. Give every item one, or none. */
  icon?: ComponentType<IconProps>;
  onSelect: () => void;
  /** Something that removes or can't be undone: shown in red. */
  danger?: boolean;
  /** For a menu that picks one thing, such as a sort order: true shows a tick. Give every item in the group true or false. */
  chosen?: boolean;
  /** Can't be used right now. It stays in the list so the menu doesn't change shape. */
  disabled?: boolean;
  /** Shown at the end of the row, such as a count. */
  end?: ReactNode;
  /** A heading over this item and the ones after it with the same words: "Sort by". */
  group?: string;
}

export interface ActionMenuProps {
  /** The button's words: "Actions". With iconOnly, read out but not shown. */
  label: string;
  items: ActionMenuItem[];
  /** A round button with three dots, for rows and cards. */
  iconOnly?: boolean;
  /** The icon for iconOnly. Defaults to three dots. */
  icon?: ComponentType<IconProps>;
  /** Which edge of the button the menu lines up with. Defaults to "start". */
  align?: "start" | "end";
  /** Extra words after the label for screen readers: "for Wattle Creek Camp". */
  context?: ReactNode;
}

/**
 * A button that opens a short list of actions. Keyboard: Enter, Space or
 * Down opens on the first action, Up on the last; arrows move, Home and End
 * jump, Escape closes and returns to the button, Tab closes. A tap outside
 * closes it too.
 */
export function ActionMenu({ label, items, iconOnly, icon: Icon = IconMore, align = "start", context }: ActionMenuProps) {
  const id = useId().replace(/:/g, "");
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLUListElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const firstFocus = useRef<"first" | "last">("first");

  const itemEls = () => [...(menu.current?.querySelectorAll<HTMLElement>('[role^="menuitem"]') ?? [])];

  useEffect(() => {
    if (!open) return;
    const els = itemEls();
    (firstFocus.current === "last" ? els[els.length - 1] : els[0])?.focus();
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const openAt = (where: "first" | "last") => {
    firstFocus.current = where;
    setOpen(true);
  };
  const close = (refocus = true) => {
    setOpen(false);
    if (refocus) button.current?.focus();
  };

  const onButtonKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      openAt("first");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      openAt("last");
    }
  };

  const onMenuKey = (e: KeyboardEvent<HTMLUListElement>) => {
    const els = itemEls();
    const i = els.indexOf(document.activeElement as HTMLElement);
    const move = (n: number) => {
      e.preventDefault();
      els[(n + els.length) % els.length]?.focus();
    };
    if (e.key === "ArrowDown") move(i + 1);
    else if (e.key === "ArrowUp") move(i - 1);
    else if (e.key === "Home") move(0);
    else if (e.key === "End") move(els.length - 1);
    else if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "Tab") close(false);
  };

  // Items next to each other with the same heading go under it together.
  const groups: { name?: string; items: ActionMenuItem[] }[] = [];
  for (const item of items) {
    const last = groups[groups.length - 1];
    if (last && last.name === item.group) last.items.push(item);
    else groups.push({ name: item.group, items: [item] });
  }

  const row = (item: ActionMenuItem) => (
    <li key={item.label} role="none">
      <button
        type="button"
        role={item.chosen === undefined ? "menuitem" : "menuitemradio"}
        aria-checked={item.chosen}
        aria-disabled={item.disabled || undefined}
        tabIndex={-1}
        className={["sa-actions__item", item.danger && "sa-actions__item--danger"].filter(Boolean).join(" ")}
        onClick={() => {
          if (item.disabled) return;
          close();
          item.onSelect();
        }}
      >
        {item.icon ? <item.icon size={20} /> : null}
        {item.label}
        {item.end !== undefined ? <span className="sa-actions__end">{item.end}</span> : null}
        {item.chosen ? <IconTick className="sa-actions__tick" size={18} /> : null}
      </button>
    </li>
  );

  return (
    <div ref={root} className={`sa-actions sa-actions--${align}`}>
      <button
        ref={button}
        type="button"
        id={`${id}-button`}
        className={iconOnly ? "sa-actions__icon-button" : "sa-button sa-button--secondary sa-actions__button"}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? `${id}-menu` : undefined}
        onClick={() => (open ? close() : openAt("first"))}
        onKeyDown={onButtonKey}
      >
        {iconOnly ? (
          <>
            <Icon size={20} />
            <span className="sa-visually-hidden">
              {label}
              {context ? <> {context}</> : null}
            </span>
          </>
        ) : (
          <>
            {label}
            {context ? <span className="sa-visually-hidden"> {context}</span> : null}
            <IconChevronDown size={20} />
          </>
        )}
      </button>
      {open ? (
        <ul ref={menu} id={`${id}-menu`} role="menu" aria-labelledby={`${id}-button`} className="sa-actions__menu" onKeyDown={onMenuKey}>
          {groups.map(({ name, items: rows }, i) =>
            name ? (
              <li key={name} role="none">
                <p className="sa-actions__head" id={`${id}-group-${i}`}>
                  {name}
                </p>
                <ul role="group" aria-labelledby={`${id}-group-${i}`} className="sa-actions__group">
                  {rows.map(row)}
                </ul>
              </li>
            ) : (
              rows.map(row)
            ),
          )}
        </ul>
      ) : null}
    </div>
  );
}
