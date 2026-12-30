import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import { useReady } from "../../hooks/useReady";
import { Checkbox } from "../Choices/Choices";
import { FieldError, FieldHint, useFieldIds } from "../Field/Field";
import { plain, wordStarts } from "../Field/Picker";
import { PersonChip } from "../PersonChip/PersonChip";

export interface TagOption {
  value: string;
  label: string;
}

export interface TagPickerProps {
  /** In sentence case: "Tags". */
  label: string;
  /** Each chosen value is sent under this name. */
  name?: string;
  id?: string;
  options: TagOption[];
  /** The values chosen first. */
  defaultValue?: string[];
  onValueChange?: (values: string[]) => void;
  /** The most people can choose. Say it in the hint too. */
  max?: number;
  /** Shown in the empty box. Defaults to "Search tags". */
  placeholder?: string;
  /** "Choose up to five." */
  hint?: ReactNode;
  /** "Choose at least one tag." */
  error?: ReactNode;
  disabled?: boolean;
}

/**
 * For choosing several from a long list. What's chosen sits in the field,
 * and each can be removed. Type to find one; arrow keys and Enter choose it;
 * Backspace in the empty box removes the last. For six choices or fewer, use
 * a ChoiceGroup with tick boxes.
 *
 * With no page scripts it's a list of tick boxes that scrolls, sending the
 * same values under the same name.
 */
export function TagPicker({ label, name, id, options, defaultValue = [], onValueChange, max, placeholder = "Search tags", hint, error, disabled }: TagPickerProps) {
  const ready = useReady();
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [chosen, setChosen] = useState(defaultValue);
  const [typed, setTyped] = useState("");
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState(0);
  const [said, setSaid] = useState("");
  const { controlId, hintId, errorId, describedByIds } = useFieldIds(id, hint, error);
  const full = max !== undefined && chosen.length >= max;
  const word = plain(typed.trim());
  const rows = options.filter((o) => !chosen.includes(o.value) && (!word || wordStarts(o.label, word)));
  const showing = open && !full && !disabled;
  const labelOf = (value: string) => options.find((o) => o.value === value)?.label ?? value;

  const change = (next: string[], words: string) => {
    setChosen(next);
    setSaid(words);
    onValueChange?.(next);
  };
  const add = (o: TagOption | undefined) => {
    if (!o || full) return;
    change([...chosen, o.value], `${o.label} added`);
    setTyped("");
    setAt(0);
    input.current?.focus();
  };
  const remove = (value: string) => {
    change(
      chosen.filter((v) => v !== value),
      `${labelOf(value)} removed`,
    );
    input.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const outside = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) setOpen(true);
      else if (rows.length) setAt((at + (e.key === "ArrowDown" ? 1 : -1) + rows.length) % rows.length);
    } else if (e.key === "Enter" && showing) {
      e.preventDefault();
      add(rows[at]);
    } else if (e.key === "Escape" && open) {
      e.preventDefault();
      e.stopPropagation();
      setOpen(false);
    } else if (e.key === "Backspace" && !typed && chosen.length) remove(chosen[chosen.length - 1]!);
  };

  const under = error ? <FieldError id={errorId}>{error}</FieldError> : hint ? <FieldHint id={hintId}>{hint}</FieldHint> : null;
  if (!ready) {
    return (
      <div className={error ? "sa-field sa-field--error" : "sa-field"} role="group" aria-labelledby={`${controlId}-label`} aria-describedby={describedByIds}>
        <span className="sa-field__label" id={`${controlId}-label`}>
          {label}
        </span>
        <div className="sa-tags__plain">
          {options.map((o) => (
            <Checkbox key={o.value} label={o.label} name={name} value={o.value} defaultChecked={defaultValue.includes(o.value)} disabled={disabled} />
          ))}
        </div>
        {under}
      </div>
    );
  }
  return (
    <div ref={root} className={error ? "sa-field sa-field--error" : "sa-field"}>
      <label className="sa-field__label" htmlFor={controlId}>
        {label}
      </label>
      <div className={["sa-box sa-box--tags", error && "sa-box--error", disabled && "sa-box--disabled"].filter(Boolean).join(" ")}>
        {chosen.map((value) => (
          <PersonChip key={value} plain name={labelOf(value)} onRemove={disabled ? undefined : () => remove(value)} />
        ))}
        <input
          ref={input}
          id={controlId}
          type="text"
          className="sa-box__input"
          role="combobox"
          aria-expanded={showing}
          aria-autocomplete="list"
          aria-controls={showing ? `${controlId}-list` : undefined}
          aria-activedescendant={showing && rows[at] ? `${controlId}-${at}` : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedByIds}
          autoComplete="off"
          spellCheck={false}
          placeholder={chosen.length ? "" : placeholder}
          value={typed}
          disabled={disabled}
          onChange={(e) => {
            setTyped(e.target.value);
            setAt(0);
            setOpen(true);
          }}
          onClick={() => setOpen(true)}
          onKeyDown={onKeyDown}
        />
        {showing ? (
          rows.length ? (
            <ul className="sa-tags__menu" role="listbox" id={`${controlId}-list`} aria-label={label}>
              {rows.map((o, i) => (
                <li key={o.value} id={`${controlId}-${i}`} role="option" aria-selected={false} className={i === at ? "sa-picker__option sa-picker__option--at" : "sa-picker__option"} onClick={() => add(o)} onPointerMove={(e) => (e.pointerType === "mouse" && i !== at ? setAt(i) : undefined)}>
                  {o.label}
                </li>
              ))}
            </ul>
          ) : (
            <div className="sa-tags__menu" id={`${controlId}-list`} role="listbox" aria-label={label}>
              <div className="sa-tags__none" role="option" aria-disabled="true" aria-selected={false}>
                Nothing matches. Check the spelling.
              </div>
            </div>
          )
        ) : null}
        {name ? chosen.map((value) => <input key={value} type="hidden" name={name} value={value} disabled={disabled} />) : null}
      </div>
      {under}
      <span className="sa-visually-hidden" role="status">
        {said}
        {full && said ? `. That's all ${max}.` : null}
      </span>
    </div>
  );
}
