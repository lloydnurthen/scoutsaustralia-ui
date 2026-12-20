import { useEffect, useId, useState } from "react";
import {
  THEME_CHANGE_EVENT,
  THEME_READY_ATTRIBUTE,
  THEME_STORAGE_KEY,
  applyThemeChoice,
  getThemeChoice,
  setThemeChoice,
} from "../../theme/theme";
import type { ThemeChoice } from "../../theme/theme";

export interface AppearanceChoiceProps {
  /** The group's name, read out first. Default "Appearance". */
  legend?: string;
  className?: string;
}

const CHOICES: { value: ThemeChoice; title: string; detail?: string }[] = [
  { value: "auto", title: "Automatic", detail: "Matches your device" },
  { value: "light", title: "Light" },
  { value: "dark", title: "Dark" },
];

/**
 * Automatic, Light or Dark, as three radio buttons. It lives in the account
 * menu, behind the photo. The choice is kept on this device only and applied
 * with data-theme on the html element.
 *
 * Changing theme needs a script, so the group stays hidden until one runs:
 * React shows it once the page has loaded, and the head script (`themeScript`)
 * shows it, and makes it work, on server-rendered pages.
 */
export function AppearanceChoice({ legend = "Appearance", className }: AppearanceChoiceProps) {
  const name = `sa-theme-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const [choice, setChoice] = useState<ThemeChoice>("auto");

  useEffect(() => {
    const html = document.documentElement;
    const stored = getThemeChoice();
    setChoice(stored);
    // No head script ran (the app left it out): apply the choice now, late
    // but right, and show the group.
    if (!html.hasAttribute(THEME_READY_ATTRIBUTE)) {
      if (stored !== "auto") applyThemeChoice(stored);
      html.setAttribute(THEME_READY_ATTRIBUTE, "");
    }
    const sync = () => setChoice(getThemeChoice());
    const onStorage = (e: StorageEvent) => {
      if (e.key !== THEME_STORAGE_KEY && e.key !== null) return;
      const next = getThemeChoice();
      applyThemeChoice(next);
      setChoice(next);
    };
    window.addEventListener(THEME_CHANGE_EVENT, sync);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(THEME_CHANGE_EVENT, sync);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  return (
    <fieldset className={["sa-appearance", className].filter(Boolean).join(" ")}>
      <legend className="sa-appearance__legend">{legend}</legend>
      {CHOICES.map((c) => {
        const id = `${name}-${c.value}`;
        return (
          <label key={c.value} className="sa-appearance__choice" htmlFor={id}>
            <input
              id={id}
              className="sa-appearance__input"
              type="radio"
              name={name}
              value={c.value}
              data-sa-theme=""
              checked={choice === c.value}
              onChange={() => {
                setChoice(c.value);
                setThemeChoice(c.value);
              }}
            />
            <span className="sa-appearance__text">
              <span className="sa-appearance__title">{c.title}</span>
              {c.detail ? <span className="sa-appearance__detail">{c.detail}</span> : null}
            </span>
          </label>
        );
      })}
    </fieldset>
  );
}
