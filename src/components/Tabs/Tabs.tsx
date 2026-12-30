import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";

export interface TabItem {
  /** Stable id, used in the panel's id. */
  id: string;
  /** A short word in sentence case: "Applications". */
  label: string;
  /** Optional count shown after the label: "Applications 12". */
  count?: number;
  content: ReactNode;
  /** Can't be opened yet. It stays in the row, and the arrow keys pass over it. */
  disabled?: boolean;
}

export interface TabsProps {
  /** Names the tab list: "Event views". */
  label: string;
  tabs: TabItem[];
  /** The tab open first. Defaults to the first. */
  defaultTab?: string;
  /** Called with the tab's id when it changes. */
  onChange?: (id: string) => void;
}

/**
 * Tabs switch between views of one page. Left and Right move between tabs
 * and open them, Home and End jump to the ends, and Tab moves into the open
 * panel. On a phone the row scrolls sideways inside itself, never the page.
 * Use tabs for views of the same thing; for different pages, use links.
 */
export function Tabs({ label, tabs, defaultTab, onChange }: TabsProps) {
  const id = useId().replace(/:/g, "");
  const [active, setActive] = useState(defaultTab ?? tabs[0]?.id);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const scroller = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState({ start: false, end: false });

  // Fade the edge that has more tabs past it, so people know the row scrolls.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const update = () =>
      setMore({ start: el.scrollLeft > 1, end: el.scrollLeft + el.clientWidth < el.scrollWidth - 1 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const choose = (i: number) => {
    const tab = tabs[i];
    if (!tab || tab.disabled) return;
    setActive(tab.id);
    onChange?.(tab.id);
    refs.current[i]?.focus();
    refs.current[i]?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const usable = tabs.map((_, i) => i).filter((i) => !tabs[i]?.disabled);
    const i = usable.findIndex((n) => tabs[n]?.id === active);
    const keys: Record<string, number> = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: usable.length - 1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    choose(usable[((keys[e.key] ?? 0) + usable.length) % usable.length] ?? 0);
  };

  return (
    <div className="sa-tabs">
      <div ref={scroller} className="sa-tabs__scroll" data-more-start={more.start || undefined} data-more-end={more.end || undefined}>
        <div className="sa-tabs__list" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
          {tabs.map((tab, i) => {
            const selected = tab.id === active;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`${id}-panel-${tab.id}`}
                aria-disabled={tab.disabled || undefined}
                tabIndex={selected ? 0 : -1}
                className="sa-tabs__tab"
                onClick={() => choose(i)}
              >
                {tab.label}
                {tab.count !== undefined ? <span className="sa-tabs__count">{tab.count}</span> : null}
              </button>
            );
          })}
        </div>
      </div>
      {tabs.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`${id}-panel-${tab.id}`}
          aria-labelledby={`${id}-tab-${tab.id}`}
          hidden={tab.id !== active}
          tabIndex={0}
          className="sa-tabs__panel"
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
