import { CANADA, COUNTRIES } from "./countries";
import type { Country } from "./countries";

/** The country people usually mean when several share a calling code. */
const MAIN = ["AU", "US", "GB", "RU", "IT", "NO", "FR"];
/** Countries where the 0 at the start stays when you call from overseas. */
const KEEP_ZERO = ["IT", "SM", "VA", "CI", "CG", "GA", "BJ"];

const digits = (s: string) => s.replace(/\D/g, "");

/** Australian numbers with no area code: 13 xx xx, 1300 xxx xxx and 1800 xxx xxx. */
const isAustralianService = (d: string) => /^(?:13[1-9]\d{3}|1[38]00\d{6})$/.test(d);

const AU_START = "Start with 04 for a mobile, an area code such as 02, or 13, 1300 or 1800.";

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
  const start = text.match(/^\(?\s*(\+|0011\s*|00\s*(?=[1-9]))/);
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

/**
 * What's wrong with a number, in plain words. "" when it looks right. A whole
 * number, such as "+61 400 000 000", is checked against its own country, so
 * this works on a server with exactly what the form sends.
 */
export function phoneProblem(number: string, code = "AU"): string {
  const whole = readWholeNumber(number, findCountry(code));
  return problemIn(whole?.number ?? number, whole?.country ?? findCountry(code));
}

function problemIn(number: string, country: Country): string {
  const calling = country[1];
  const d = localDigits(number, country);
  if (!d) return "Enter a phone number.";
  if (country[0] === "AU") {
    if (d.startsWith("1")) {
      if (isAustralianService(d)) return "";
      if (/^13[1-9]/.test(d)) return "Numbers that start with 13 have 6 digits. Check it and try again.";
      return /^1[38]/.test(d) ? "1300 and 1800 numbers have 10 digits. Check it and try again." : AU_START;
    }
    if (d.length !== 9) return "Enter all 10 digits, such as 0400 000 000.";
    return /^[234578]/.test(d) ? "" : AU_START;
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
  return problemIn(local, country) ? "" : `+${country[1]}${localDigits(local, country)}`;
}

/** Spaces an Australian number the way people write it: "0400 000 000", "1800 000 000". */
export function tidyNumber(number: string, country: Country): string {
  const d = digits(number);
  if (country[0] !== "AU") return number;
  if (isAustralianService(d)) return d.length === 6 ? d.replace(/(\d\d)(\d\d)/, "$1 $2 ") : d.replace(/(\d{4})(\d{3})/, "$1 $2 ");
  if (d.length !== 10 || !d.startsWith("0")) return number;
  return d[1] === "4" ? d.replace(/(\d{4})(\d{3})/, "$1 $2 ") : d.replace(/(\d\d)(\d{4})/, "$1 $2 ");
}
