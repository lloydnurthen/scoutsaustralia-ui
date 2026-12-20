/**
 * The person's appearance choice: Automatic (follow the device), Light or
 * Dark. It's kept on this device only, in localStorage under "sa-theme", and
 * shown with data-theme on the html element:
 *
 *   Automatic  no data-theme, so prefers-color-scheme decides (the default)
 *   Light      data-theme="light"
 *   Dark       data-theme="dark"
 *
 * Nothing goes to a server and nothing about the person is stored. Every Scout
 * App uses the same key, so the choice carries across apps on the same site.
 */
export type ThemeChoice = "auto" | "light" | "dark";

/** The localStorage key every Scout App shares. */
export const THEME_STORAGE_KEY = "sa-theme";

/** Set on the html element once a script can apply the choice, so the Appearance choice shows. */
export const THEME_READY_ATTRIBUTE = "data-sa-appearance";

/** Fired on window when the choice changes in this tab, so every Appearance choice on the page agrees. */
export const THEME_CHANGE_EVENT = "sa-themechange";

const isFixed = (v: unknown): v is "light" | "dark" => v === "light" || v === "dark";

/** The stored choice, or "auto" when there's none or storage is blocked. */
export function getThemeChoice(): ThemeChoice {
  try {
    const v = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isFixed(v) ? v : "auto";
  } catch {
    return "auto";
  }
}

/** Puts a choice on the html element. Automatic removes data-theme. */
export function applyThemeChoice(choice: ThemeChoice) {
  const html = document.documentElement;
  if (isFixed(choice)) html.setAttribute("data-theme", choice);
  else html.removeAttribute("data-theme");
}

/** Remembers a choice on this device, applies it and tells the rest of the page. */
export function setThemeChoice(choice: ThemeChoice) {
  try {
    if (isFixed(choice)) window.localStorage.setItem(THEME_STORAGE_KEY, choice);
    else window.localStorage.removeItem(THEME_STORAGE_KEY);
  } catch {
    // Storage blocked (such as some private windows): it still applies to this page.
  }
  applyThemeChoice(choice);
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
}

/**
 * The tiny script that goes first in the page's head, before any styles load,
 * so the page never flashes the wrong theme. It:
 *
 * - puts a stored Light or Dark choice on the html element before first paint
 *   (and leaves the element alone for Automatic, so the system setting decides)
 * - marks the page as able to change theme, so the Appearance choice shows
 * - makes the Appearance radio buttons work in server-rendered pages without
 *   React, and keeps other tabs in step
 *
 * It reads and writes only the "sa-theme" key. Apps with a Content Security
 * Policy allow it with `themeScriptHash` in script-src, rather than allowing
 * every inline script.
 */
export const themeScript =
  '(function(){var k="sa-theme",d=document,h=d.documentElement;' +
  'function g(){try{var v=localStorage.getItem(k);return v==="light"||v==="dark"?v:"auto"}catch(e){return"auto"}}' +
  'function a(v){v==="light"||v==="dark"?h.setAttribute("data-theme",v):h.removeAttribute("data-theme")}' +
  'function s(){var v=g(),r=d.querySelectorAll("input[data-sa-theme]");for(var i=0;i<r.length;i++)r[i].checked=r[i].value===v}' +
  'var v=g();if(v!=="auto")a(v);h.setAttribute("data-sa-appearance","");' +
  'd.addEventListener("change",function(e){var t=e.target;if(!t||!t.hasAttribute||!t.hasAttribute("data-sa-theme"))return;' +
  'var c=t.value;try{c==="light"||c==="dark"?localStorage.setItem(k,c):localStorage.removeItem(k)}catch(x){}a(c);s()});' +
  'addEventListener("storage",function(e){if(e.key===k||e.key===null){a(g());s()}});' +
  'd.readyState==="loading"?d.addEventListener("DOMContentLoaded",s):s()})();';

/**
 * The script's hash, for a Content Security Policy: add it to script-src as
 * `'sha256-…'`, quotes included. A test checks it matches `themeScript`.
 */
export const themeScriptHash = "sha256-6cnWLGcIWU+rf1LAEYGM3/7lmczMBU1gf8Zfyu3Oe6I=";
