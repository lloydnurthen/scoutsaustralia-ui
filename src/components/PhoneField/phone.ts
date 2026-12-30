import { CANADA, COUNTRIES } from "./countries";
import type { Country } from "./countries";

/** The country people usually mean when several share a calling code. */
const MAIN = ["AU", "US", "GB", "RU", "IT", "NO", "FR"];
/** Countries where the 0 at the start stays when you call from overseas. */
const KEEP_ZERO = ["IT", "SM", "VA", "CI", "CG", "GA", "BJ"];

const digits = (s: string) => s.replace(/\D/g, "");

/** Finds a country by its two letters: "NZ". Australia when there's no match. */
export const findCountry = (code: string | undefined): Country => COUNTRIES.find((c) => c[0] === code) ?? COUNTRIES.find((c) => c[0] === "AU")!;

export const isMainCountry = (c: Country) => MAIN.includes(c[0]);

function fromCallingCode(d: string, now: Country): Country | undefined {
  if (d.startsWith("1") && CANADA.includes(d.slice(1, 4))) return findCountry("CA");
  for (let n = 4; n; n--) {
    const matches = COUNTRIES.filter((c) => c[1] === d.slice(0, n));
    if (matches.length) return matches.find((c) => c === now) ?? matches.find(isMainCountry) ?? matches[0];
  }
  return undefined;
}

/** The digits after the country's calling code, without the 0 people dial at home. */
export function localDigits(number: string, country: Country): string {
  let d = digits(number);
  if (country[1].startsWith("1") && d.length === 11 && d.startsWith("1")) d = d.slice(1);
  else if (d.startsWith("0") && !KEEP_ZERO.includes(country[0])) d = d.slice(1);
  // Some countries' codes hold their area code: +1 684 for American Samoa.
  if (country[1].length === 4 && country[1].startsWith("1") && d.length === 10 && d.startsWith(country[1].slice(1))) d = d.slice(3);
  return d;
}

/** A whole number that starts with +, 00 or 0011: its country, and the number without the code. */
export function readWholeNumber(raw: string, now: Country): { country: Country; number: string } | undefined {
  const text = raw.trim();
  const start = text.match(/^(\+|0011\s*|00\s*(?=[1-9]))/);
  if (!start) return undefined;
  const rest = text.slice(start[0].length);
  const d = digits(rest);
  const country = fromCallingCode(d, now);
  if (!country || d.length < country[1].length + 4) return undefined;
  let left = country[1].length;
  let i = 0;
  while (left) {
    if (/\d/.test(rest[i]!)) left--;
    i++;
  }
  return { country, number: rest.slice(i).replace(/^[\s().-]+/, "").replace(/^0\)\s*/, "") };
}

/** What's wrong with a number, in plain words. "" when it looks right. */
export function phoneProblem(number: string, code = "AU"): string {
  const country = findCountry(code);
  const calling = country[1];
  const d = localDigits(number, country);
  if (!d) return "Enter a phone number.";
  if (country[0] === "AU") {
    if (d.length !== 9) return "Enter all 10 digits, such as 0400 000 000.";
    return /^[234578]/.test(d) ? "" : "Start with 04 for a mobile, or an area code such as 02.";
  }
  if (calling.startsWith("1")) {
    const n = calling.length > 1 ? 7 : 10;
    return d.length === n ? "" : `Enter all ${n} digits after +${calling}.`;
  }
  if (d.length < (/^(6[789]|29|247|50)/.test(calling) ? 4 : 6)) return "This number is too short. Check it and try again.";
  return d.length + calling.length > 15 ? "This number is too long. Check it and try again." : "";
}

/**
 * The number the way phones and services store it: "+61400000000". Works on
 * a server too, from the two values the field sends. "" when it's not a
 * whole number yet.
 */
export function wholePhoneNumber(number: string, code = "AU"): string {
  const whole = readWholeNumber(number, findCountry(code));
  const country = whole?.country ?? findCountry(code);
  const local = whole?.number ?? number;
  return phoneProblem(local, country[0]) ? "" : `+${country[1]}${localDigits(local, country)}`;
}

/** Spaces an Australian number the way people write it: "0400 000 000". */
export function tidyNumber(number: string, country: Country): string {
  const d = digits(number);
  if (country[0] !== "AU" || d.length !== 10 || !d.startsWith("0")) return number;
  return d[1] === "4" ? d.replace(/(\d{4})(\d{3})/, "$1 $2 ") : d.replace(/(\d\d)(\d{4})/, "$1 $2 ");
}
