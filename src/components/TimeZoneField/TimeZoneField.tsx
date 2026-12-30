import { useRef, useState } from "react";
import type { ReactNode } from "react";
import { useReady } from "../../hooks/useReady";
import { IconChevronDown } from "../../icons/icons";
import { FieldError, FieldHint, useFieldIds } from "../Field/Field";
import { Picker, plain, wordStarts } from "../Field/Picker";
import { AUSTRALIAN_ZONES, ZONES } from "./zones";
import type { Zone } from "./zones";
import { momentAt, zoneName } from "./zoneTime";

export interface TimeZoneFieldProps {
  /** In sentence case: "Start time". */
  label: ReactNode;
  /** The form name of the time. The place's time zone is sent as this name and "Zone": start and startZone. */
  name?: string;
  id?: string;
  /** As 24-hour HH:MM: "14:30". */
  defaultTime?: string;
  /** The place it starts on: "Sydney". */
  defaultPlace?: string;
  onValueChange?: (value: { time: string; place: string; zone: string }) => void;
  /** The day of the event, "2027-03-13", so the list shows the right short names either side of daylight saving. */
  date?: string;
  /** The venue sets the place, so it can't be changed here. */
  fixedPlace?: boolean;
  hint?: ReactNode;
  /** What to fix, in plain words: "Enter a time, such as 2:30 pm." */
  error?: ReactNode;
  required?: boolean;
  disabled?: boolean;
}

const placeName = (z: Zone) => (z[1] ? `${z[0]}, ${z[1]}` : z[0]);

/**
 * A time that belongs to a place. An event in person uses the time at its
 * venue, so set `fixedPlace`. An event online uses the time where it's run.
 * Show it to people with EventTime.
 *
 * With no page scripts, the place is a plain select. Either way the form
 * sends the time as 24-hour HH:MM and the zone's name: "Australia/Sydney".
 */
export function TimeZoneField({ label, name, id, defaultTime = "", defaultPlace = "Sydney", onValueChange, date, fixedPlace, hint, error, required, disabled }: TimeZoneFieldProps) {
  const ready = useReady();
  const input = useRef<HTMLInputElement>(null);
  const [zone, setZone] = useState<Zone>(() => ZONES.find((z) => z[0] === defaultPlace) ?? ZONES[0]!);
  const [time, setTime] = useState(defaultTime);
  const { controlId, hintId, errorId, describedByIds } = useFieldIds(id, hint, error);
  const zoneField = name ? `${name}Zone` : undefined;
  const change = (nextTime: string, nextZone: Zone) => {
    setTime(nextTime);
    setZone(nextZone);
    onValueChange?.({ time: nextTime, place: nextZone[0], zone: nextZone[2] });
  };
  const nameOn = (z: Zone) => zoneName(date ? momentAt(date, time || "12:00", z[2]) : Date.now(), z[2]);
  const match = (typed: string) =>
    typed
      ? ZONES.filter((z) => wordStarts(`${z[0]} ${z[1]} ${z[3]}`, typed) || nameOn(z).toLowerCase() === typed).sort((a, b) => Number(plain(b[0]).startsWith(typed)) - Number(plain(a[0]).startsWith(typed)))
      : ZONES;

  return (
    <div className={error ? "sa-field sa-field--error" : "sa-field"}>
      <label className="sa-field__label" htmlFor={controlId}>
        {label}
      </label>
      <div className={["sa-box sa-box--zone", error && "sa-box--error", disabled && "sa-box--disabled"].filter(Boolean).join(" ")}>
        <input
          ref={input}
          id={controlId}
          name={name}
          type="time"
          className="sa-box__input"
          value={time}
          onChange={(e) => change(e.target.value, zone)}
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedByIds}
        />
        {ready || fixedPlace ? (
          <>
            <Picker
              buttonLabel={fixedPlace ? `${zone[0]} time, set by the venue` : `${zone[0]} time. Change time zone`}
              listLabel="Places"
              searchLabel="City, state or country"
              noneText="No place matches. Try the nearest capital city."
              match={match}
              keyOf={(z) => z[0]}
              nameOf={placeName}
              endOf={nameOn}
              chosen={zone}
              onChoose={(z) => change(time, z)}
              lineBefore={AUSTRALIAN_ZONES}
              disabled={disabled || fixedPlace}
              after={input}
            >
              {zone[0]}
            </Picker>
            {zoneField ? <input type="hidden" name={zoneField} value={zone[2]} disabled={disabled} /> : null}
          </>
        ) : (
          <span className="sa-picker">
            <select className="sa-picker__button sa-picker__select" name={zoneField} aria-label="Time zone" defaultValue={zone[2]} disabled={disabled} autoComplete="off">
              {ZONES.map((z) => (
                <option key={z[0]} value={z[2]}>
                  {placeName(z)}
                </option>
              ))}
            </select>
            <IconChevronDown size={18} />
          </span>
        )}
      </div>
      {error ? <FieldError id={errorId}>{error}</FieldError> : hint ? <FieldHint id={hintId}>{hint}</FieldHint> : null}
    </div>
  );
}
