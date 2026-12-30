import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import {
  IconCalendar,
  IconChevronLeft,
  IconChevronRight,
} from "../../icons/icons";
import { FieldError, FieldHint, useFieldIds } from "../Field/Field";
import {
  DAYS,
  MONTHS,
  addDays,
  addMonths,
  formatDate,
  longDate,
  monthGrid,
  parseDate,
  sameDay,
  startOfDay,
} from "./dates";

export interface DateFieldProps {
  /** The question, in sentence case: "Date of birth". */
  label: ReactNode;
  /** Defaults to "For example, 14/03/2027". */
  hint?: ReactNode;
  /** What to fix, in plain words. */
  error?: ReactNode;
  /** The date as DD/MM/YYYY, when the app controls it. */
  value?: string;
  defaultValue?: string;
  /** Called with the text in the box, typed or picked, as DD/MM/YYYY. */
  onChange?: (value: string) => void;
  /** Earliest date that can be picked. */
  min?: Date;
  /** Latest date that can be picked. */
  max?: Date;
  /** Other days that can't be picked, such as days the venue is closed. */
  isDateDisabled?: (date: Date) => boolean;
  name?: string;
  id?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  /** Today's date. Only for tests and stories; defaults to the real today. */
  today?: Date;
}

/**
 * A date box: type the date as DD/MM/YYYY, or open our own calendar, which
 * looks the same on every device. On a phone the calendar slides up from the
 * bottom of the screen.
 *
 * The calendar needs a script, so its button appears only once React runs.
 * With no page scripts the field is a plain text box for DD/MM/YYYY, with
 * no button and no space kept for one.
 */
export function DateField({
  label,
  hint = "For example, 14/03/2027",
  error,
  value,
  defaultValue = "",
  onChange,
  min,
  max,
  isDateDisabled,
  name,
  id,
  required,
  disabled = false,
  className,
  today: todayProp,
}: DateFieldProps) {
  const { controlId, hintId, errorId, describedByIds } = useFieldIds(
    id,
    hint,
    error,
  );
  const [own, setOwn] = useState(defaultValue);
  const text = value ?? own;
  const today = startOfDay(todayProp ?? new Date());

  const [open, setOpen] = useState(false);
  // The calendar button needs a script, so it only appears once React runs.
  // Server-rendered with no scripts, the field is a plain DD/MM/YYYY box.
  const [scripted, setScripted] = useState(false);
  useEffect(() => setScripted(true), []);
  const [focused, setFocused] = useState<Date>(today);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const gridRef = useRef<HTMLTableElement>(null);
  const moveFocusToDay = useRef(false);

  const blocked = (d: Date) =>
    (min !== undefined && d < startOfDay(min)) ||
    (max !== undefined && d > startOfDay(max)) ||
    Boolean(isDateDisabled?.(d));

  const setText = (next: string) => {
    if (value === undefined) setOwn(next);
    onChange?.(next);
  };

  const clamp = (d: Date) =>
    min && d < startOfDay(min)
      ? startOfDay(min)
      : max && d > startOfDay(max)
        ? startOfDay(max)
        : d;

  const openCalendar = () => {
    setFocused(clamp(parseDate(text) ?? today));
    moveFocusToDay.current = true;
    setOpen(true);
  };

  const close = (returnFocus = true) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  };

  const choose = (d: Date) => {
    if (blocked(d)) return;
    setText(formatDate(d));
    close();
  };

  // Put keyboard focus on the focused day when the calendar opens or the
  // focused day changes from the keyboard.
  useEffect(() => {
    if (!open || !moveFocusToDay.current) return;
    moveFocusToDay.current = false;
    gridRef.current
      ?.querySelector<HTMLButtonElement>('button[tabindex="0"]')
      ?.focus();
  }, [open, focused]);

  // Close when the person clicks or taps outside.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) close(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const moveTo = (d: Date) => {
    moveFocusToDay.current = true;
    setFocused(d);
  };

  const onGridKey = (e: KeyboardEvent) => {
    const moves: Record<string, () => Date> = {
      ArrowLeft: () => addDays(focused, -1),
      ArrowRight: () => addDays(focused, 1),
      ArrowUp: () => addDays(focused, -7),
      ArrowDown: () => addDays(focused, 7),
      Home: () => addDays(focused, -((focused.getDay() + 6) % 7)),
      End: () => addDays(focused, 6 - ((focused.getDay() + 6) % 7)),
      PageUp: () => addMonths(focused, e.shiftKey ? -12 : -1),
      PageDown: () => addMonths(focused, e.shiftKey ? 12 : 1),
    };
    const move = moves[e.key];
    if (move) {
      e.preventDefault();
      moveTo(move());
    }
  };

  const onPopKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    }
  };

  const firstYear = min ? min.getFullYear() : today.getFullYear() - 100;
  const lastYear = max ? max.getFullYear() : today.getFullYear() + 10;
  const years = Array.from(
    { length: lastYear - firstYear + 1 },
    (_, i) => firstYear + i,
  );
  const chosen = parseDate(text);

  return (
    <div
      ref={wrapRef}
      className={["sa-field", "sa-date", error && "sa-field--error", className]
        .filter(Boolean)
        .join(" ")}
    >
      <label className="sa-field__label" htmlFor={controlId}>
        {label}
      </label>
      <div className="sa-date__box">
        <input
          id={controlId}
          name={name}
          className={scripted ? "sa-field__input sa-date__input sa-date__input--with-button" : "sa-field__input sa-date__input"}
          inputMode="numeric"
          autoComplete="off"
          placeholder="DD/MM/YYYY"
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedByIds}
          required={required}
          disabled={disabled}
        />
        {scripted ? (
        <button
          ref={buttonRef}
          type="button"
          className="sa-date__button"
          aria-label={
            chosen ? `Choose date, ${longDate(chosen)} chosen` : "Choose date"
          }
          aria-haspopup="dialog"
          aria-expanded={open}
          disabled={disabled}
          onClick={() => (open ? close() : openCalendar())}
        >
          <IconCalendar size={20} />
        </button>
        ) : null}
      </div>
      {error ? <FieldError id={errorId}>{error}</FieldError> : hint ? <FieldHint id={hintId}>{hint}</FieldHint> : null}

      {open ? (
        <div
          className="sa-date__pop"
          role="dialog"
          aria-label="Choose a date"
          onKeyDown={onPopKey}
        >
          <div className="sa-date__head">
            <button
              type="button"
              className="sa-date__arrow"
              aria-label="Previous month"
              onClick={() => setFocused(addMonths(focused, -1))}
            >
              <IconChevronLeft size={20} />
            </button>
            <div className="sa-date__pick">
              <span className="sa-date__sel sa-date__sel--month">
                <select
                  aria-label="Month"
                  value={focused.getMonth()}
                  onChange={(e) =>
                    setFocused(
                      new Date(
                        focused.getFullYear(),
                        Number(e.target.value),
                        Math.min(focused.getDate(), 28),
                      ),
                    )
                  }
                >
                  {MONTHS.map((m, i) => (
                    <option key={m} value={i}>
                      {m}
                    </option>
                  ))}
                </select>
              </span>
              <span className="sa-date__sel">
                <select
                  aria-label="Year"
                  value={focused.getFullYear()}
                  onChange={(e) =>
                    setFocused(
                      addMonths(
                        focused,
                        (Number(e.target.value) - focused.getFullYear()) * 12,
                      ),
                    )
                  }
                >
                  {years.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </span>
            </div>
            <button
              type="button"
              className="sa-date__arrow"
              aria-label="Next month"
              onClick={() => setFocused(addMonths(focused, 1))}
            >
              <IconChevronRight size={20} />
            </button>
          </div>

          <table
            ref={gridRef}
            className="sa-date__grid"
            role="grid"
            aria-label={`${MONTHS[focused.getMonth()]} ${focused.getFullYear()}`}
            onKeyDown={onGridKey}
          >
            <thead>
              <tr>
                {DAYS.map((d) => (
                  <th key={d} scope="col" abbr={d}>
                    {d.slice(0, 1)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {monthGrid(focused).map((week) => (
                <tr key={week[0]!.toISOString()}>
                  {week.map((d) => {
                    const other = d.getMonth() !== focused.getMonth();
                    const off = blocked(d);
                    const isChosen = chosen ? sameDay(d, chosen) : false;
                    const classes = [
                      "sa-date__day",
                      other && "sa-date__day--other",
                      sameDay(d, today) && "sa-date__day--today",
                      isChosen && "sa-date__day--chosen",
                      off && "sa-date__day--off",
                    ]
                      .filter(Boolean)
                      .join(" ");
                    return (
                      <td key={d.toISOString()}>
                        <button
                          type="button"
                          className={classes}
                          tabIndex={sameDay(d, focused) ? 0 : -1}
                          aria-label={`${longDate(d)}${off ? ", can't be chosen" : ""}`}
                          aria-pressed={isChosen}
                          aria-current={sameDay(d, today) ? "date" : undefined}
                          aria-disabled={off || undefined}
                          onClick={() => choose(d)}
                          onFocus={() => !sameDay(d, focused) && setFocused(d)}
                        >
                          {d.getDate()}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>

          <div className="sa-date__foot">
            <button
              type="button"
              className="sa-button sa-button--secondary sa-button--small"
              aria-disabled={blocked(today) || undefined}
              onClick={() => choose(today)}
            >
              Today
            </button>
            <button
              type="button"
              className="sa-button sa-button--text sa-button--small"
              onClick={() => close()}
            >
              Close
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
