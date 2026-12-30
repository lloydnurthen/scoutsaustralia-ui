import { useRef, useState } from "react";
import type { ReactNode } from "react";
import { useReady } from "../../hooks/useReady";
import { IconChevronDown } from "../../icons/icons";
import { FieldError, FieldHint, useFieldIds } from "../Field/Field";
import { Picker, plain, wordStarts } from "../Field/Picker";
import { COUNTRIES } from "./countries";
import type { Country } from "./countries";
import { findCountry, isMainCountry, phoneProblem, readWholeNumber, tidyNumber, wholePhoneNumber } from "./phone";

export interface PhoneValue {
  /** What's typed: "0400 000 000". */
  number: string;
  /** The country's two letters: "AU". */
  country: string;
  /** The number to store, "+61400000000", or "" until it's a whole number. */
  whole: string;
}

export interface PhoneFieldProps {
  /** In sentence case: "Mobile number". */
  label: ReactNode;
  /** The form name of the number. The country is sent as this name and "Country": mobile and mobileCountry. */
  name?: string;
  id?: string;
  defaultNumber?: string;
  /** The country we already have for the person, as two letters. Defaults to AU. */
  defaultCountry?: string;
  onValueChange?: (value: PhoneValue) => void;
  optional?: boolean;
  /** Help under the box: "We'll only call in an emergency". */
  hint?: ReactNode;
  /** What to fix, from your own checks. Left out, the field checks the number when the person leaves it. */
  error?: ReactNode;
  required?: boolean;
  disabled?: boolean;
  /** Defaults to "tel". */
  autoComplete?: string;
}

const FIRST = ["AU", "NZ"].map(findCountry);
const REST = COUNTRIES.filter((c) => !FIRST.includes(c));

function matchCountries(typed: string): readonly Country[] {
  if (!typed) return [...FIRST, ...REST];
  const code = /^[+\d\s]+$/.test(typed) ? typed.replace(/\D/g, "") : "";
  if (code) return COUNTRIES.filter((c) => c[1].startsWith(code)).sort((a, b) => a[1].length - b[1].length || Number(isMainCountry(b)) - Number(isMainCountry(a)));
  return COUNTRIES.filter((c) => wordStarts(`${c[2]} ${c[3]}`, typed) || c[0].toLowerCase() === typed).sort((a, b) => Number(plain(b[2]).startsWith(typed)) - Number(plain(a[2]).startsWith(typed)));
}

/**
 * Starts on Australia, or on the country we already have for the person.
 * Anyone else can choose their country, or paste the whole number and the
 * country is set for them.
 *
 * With no page scripts, the country is a plain select. Either way the form
 * sends the number as typed and the country's two letters. On the server,
 * `wholePhoneNumber(number, country)` turns the two into "+61400000000", and
 * `phoneProblem` says what to fix.
 */
export function PhoneField({
  label,
  name,
  id,
  defaultNumber = "",
  defaultCountry = "AU",
  onValueChange,
  optional,
  hint,
  error,
  required,
  disabled,
  autoComplete = "tel",
}: PhoneFieldProps) {
  const ready = useReady();
  const input = useRef<HTMLInputElement>(null);
  const [country, setCountry] = useState(() => findCountry(defaultCountry));
  const [number, setNumber] = useState(defaultNumber);
  const [found, setFound] = useState("");
  const problem = error ?? (found || undefined);
  const { controlId, hintId, errorId, describedByIds } = useFieldIds(id, hint, problem);
  const countryName = name ? `${name}Country` : undefined;

  const change = (nextNumber: string, nextCountry: Country) => {
    setNumber(nextNumber);
    setCountry(nextCountry);
    // Clear the message as soon as it's fixed, but don't nag while typing.
    if (found && !phoneProblem(nextNumber, nextCountry[0])) setFound("");
    onValueChange?.({ number: nextNumber, country: nextCountry[0], whole: wholePhoneNumber(nextNumber, nextCountry[0]) });
  };
  const type = (raw: string) => {
    const whole = readWholeNumber(raw, country);
    if (whole) change(whole.number, whole.country);
    else change(raw, country);
  };
  const leave = () => {
    const tidy = tidyNumber(number, country);
    if (tidy !== number) change(tidy, country);
    setFound(tidy.trim() ? phoneProblem(tidy, country[0]) : "");
  };

  return (
    <div className={problem ? "sa-field sa-field--error" : "sa-field"}>
      <label className="sa-field__label" htmlFor={controlId}>
        {label}
        {optional ? <span className="sa-field__optional"> (optional)</span> : null}
      </label>
      <div className={["sa-box sa-box--phone", problem && "sa-box--error", disabled && "sa-box--disabled"].filter(Boolean).join(" ")}>
        {ready ? (
          <>
            <Picker
              buttonLabel={`${country[0]} +${country[1]}, ${country[2]}. Change country`}
              listLabel="Countries"
              searchLabel="Country or code"
              noneText="No country matches. Check the spelling, or type the code."
              match={matchCountries}
              keyOf={(c) => c[0]}
              nameOf={(c) => c[2]}
              endOf={(c) => `+${c[1]}`}
              chosen={country}
              onChoose={(c) => {
                setFound("");
                change(number, c);
              }}
              lineBefore={FIRST.length}
              disabled={disabled}
              after={input}
            >
              <span className="sa-picker__quiet">{country[0]}</span> +{country[1]}
            </Picker>
            {countryName ? <input type="hidden" name={countryName} value={country[0]} disabled={disabled} /> : null}
          </>
        ) : (
          <span className="sa-picker">
            <select className="sa-picker__button sa-picker__select" name={countryName} aria-label="Country" defaultValue={country[0]} disabled={disabled} autoComplete="off">
              {[...FIRST, ...REST].map((c) => (
                <option key={c[0]} value={c[0]}>
                  +{c[1]} {c[2]}
                </option>
              ))}
            </select>
            <IconChevronDown size={18} />
          </span>
        )}
        <input
          ref={input}
          id={controlId}
          name={name}
          type="tel"
          className="sa-box__input"
          autoComplete={autoComplete}
          value={number}
          onChange={(e) => type(e.target.value)}
          onBlur={leave}
          required={required}
          disabled={disabled}
          aria-invalid={problem ? true : undefined}
          aria-describedby={describedByIds}
        />
      </div>
      {problem ? <FieldError id={errorId}>{problem}</FieldError> : hint ? <FieldHint id={hintId}>{hint}</FieldHint> : null}
    </div>
  );
}
