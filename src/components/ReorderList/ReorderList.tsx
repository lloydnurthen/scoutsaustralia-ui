import { useRef, useState } from "react";
import type { PointerEvent } from "react";
import { useReady } from "../../hooks/useReady";
import { IconChevronDown, IconChevronUp, IconClose, IconGrip } from "../../icons/icons";
import { ActionMenu } from "../ActionMenu/ActionMenu";
import { IconButton } from "../IconButton/IconButton";

export interface ReorderItem {
  id: string;
  /** In sentence case: "Knots in pairs". */
  label: string;
}

export interface ReorderListProps {
  /** Names the list: "Program, in order". */
  label: string;
  items: ReorderItem[];
  /** Called with the items in their new order. */
  onReorder: (items: ReorderItem[]) => void;
  /** Shows a remove button on each row. */
  onRemove?: (id: string) => void;
  /** Sends each id under this name, in order, with the form around it. */
  name?: string;
}

interface Drag {
  from: number;
  to: number;
  by: number;
  tops: number[];
  heights: number[];
}

const GAP = 8;

/**
 * Drag the handle, or press it for Move up and Move down. It works with one
 * finger or a keyboard. With no page scripts the rows show in order without
 * handles, so give those pages another way to set the order, such as a
 * number beside each row.
 */
export function ReorderList({ label, items, onReorder, onRemove, name }: ReorderListProps) {
  const ready = useReady();
  const list = useRef<HTMLOListElement>(null);
  const start = useRef<{ y: number; index: number } | null>(null);
  const dragged = useRef(false);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [said, setSaid] = useState("");

  const move = (from: number, to: number) => {
    if (to < 0 || to >= items.length || to === from) return;
    const next = [...items];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item!);
    setSaid(`${item!.label} moved to ${to + 1} of ${items.length}`);
    onReorder(next);
  };

  const onDown = (index: number) => (e: PointerEvent<HTMLElement>) => {
    dragged.current = false;
    if (e.button === 0) start.current = { y: e.clientY, index };
  };
  const onMove = (e: PointerEvent<HTMLElement>) => {
    const s = start.current;
    if (!s || !list.current) return;
    const by = e.clientY - s.y;
    // A small wobble is a press, which opens the menu.
    if (!drag && Math.abs(by) < 5) return;
    let now = drag;
    if (!now) {
      const rows = [...list.current.querySelectorAll<HTMLElement>(":scope > .sa-reorder__row")];
      now = { from: s.index, to: s.index, by, tops: rows.map((r) => r.offsetTop), heights: rows.map((r) => r.offsetHeight) };
      dragged.current = true;
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }
    const middle = now.tops[now.from]! + now.heights[now.from]! / 2 + by;
    let to = now.tops.filter((top, i) => i !== now.from && middle > top + now.heights[i]! / 2).length;
    to = Math.min(items.length - 1, to);
    setDrag({ ...now, by, to });
  };
  const onUp = () => {
    if (drag) move(drag.from, drag.to);
    start.current = null;
    setDrag(null);
  };

  /** How far a row slides to make room. */
  const slide = (i: number) => {
    if (!drag) return undefined;
    if (i === drag.from) return `0 ${drag.by}px`;
    const room = drag.heights[drag.from]! + GAP;
    if (i > drag.from && i <= drag.to) return `0 ${-room}px`;
    if (i < drag.from && i >= drag.to) return `0 ${room}px`;
    return undefined;
  };
  const slotTop = () => {
    const d = drag!;
    const others = d.heights.filter((_, i) => i !== d.from);
    return others.slice(0, d.to).reduce((sum, h) => sum + h + GAP, 0);
  };

  return (
    <>
      <ol ref={list} className={drag ? "sa-reorder sa-reorder--moving" : "sa-reorder"} aria-label={label}>
        {items.map((item, i) => (
          <li key={item.id} className={drag?.from === i ? "sa-reorder__row sa-reorder__row--lifted" : "sa-reorder__row"} style={drag ? { translate: slide(i) } : undefined}>
            {ready ? (
              <span
                className="sa-reorder__handle"
                onPointerDown={onDown(i)}
                onPointerMove={onMove}
                onPointerUp={onUp}
                onPointerCancel={() => {
                  start.current = null;
                  setDrag(null);
                }}
                // The press that ends a drag isn't a press on the menu.
                onClickCapture={(e) => {
                  if (dragged.current) e.stopPropagation();
                  dragged.current = false;
                }}
              >
                <ActionMenu
                  iconOnly
                  icon={IconGrip}
                  label={`Move ${item.label}`}
                  items={[
                    ...(i > 0 ? [{ label: "Move up", icon: IconChevronUp, onSelect: () => move(i, i - 1) }] : []),
                    ...(i < items.length - 1 ? [{ label: "Move down", icon: IconChevronDown, onSelect: () => move(i, i + 1) }] : []),
                  ]}
                />
              </span>
            ) : null}
            <span className="sa-reorder__name">{item.label}</span>
            {onRemove && ready ? <IconButton label={`Remove ${item.label}`} icon={IconClose} variant="text" onClick={() => onRemove(item.id)} /> : null}
            {name ? <input type="hidden" name={name} value={item.id} /> : null}
          </li>
        ))}
        {drag ? <li className="sa-reorder__slot" aria-hidden="true" style={{ top: slotTop(), height: drag.heights[drag.from] }} /> : null}
      </ol>
      <span className="sa-visually-hidden" role="status">
        {said}
      </span>
    </>
  );
}
