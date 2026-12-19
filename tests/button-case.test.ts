import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Button words are Title Case, with small words in lower case unless they come
 * first or belong to the verb (AGENTS.md, rule 10). This checks the button
 * words written in the library's code, stories and tests, so the examples
 * apps copy never drift. The Writing guide is left out: its Don't examples
 * break the rule on purpose.
 */

const SMALL = ["a", "an", "and", "as", "at", "but", "by", "for", "from", "in", "of", "on", "or", "the", "to", "with"];
/** Verb words that take a capital even though they're on the small list. */
const VERB_PARTS = /\b(Sign In|Log In|Fill In|Check In|Turn On|Log On|Carry On)\b/g;

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return files(path);
    return /\.(tsx|ts)$/.test(name) ? [path] : [];
  });
}

/**
 * Plain-text button words: `<Button …>Words</Button>`, `<button …>Words</button>`,
 * `label: "Words"` in an action menu, and the Button stories' own labels.
 */
function buttonWords(file: string, text: string): string[] {
  const found: string[] = [];
  for (const m of text.matchAll(/<(Button|button)\b[^>]*>\s*([^<{]+?)\s*<\/\1>/g)) found.push(m[2] ?? "");
  if (file.includes("Button.stories")) {
    for (const m of text.matchAll(/\bchildren: "([^"]+)"/g)) found.push(m[1] ?? "");
    for (const m of text.matchAll(/\[\s*"[a-z-]+",\s*"([^"]+)"\s*\]/g)) found.push(m[1] ?? "");
  }
  for (const m of text.matchAll(/\{ label: "([^"]+)", onSelect/g)) found.push(m[1] ?? "");
  return found.map((w) => w.replace(/\s+/g, " ").trim()).filter((w) => /[A-Za-z]/.test(w));
}

/** The words in a label that break the rule. */
function problems(label: string): string[] {
  const words = label.replace(VERB_PARTS, (m) => m.replace(" ", "_")).split(" ");
  return words.slice(1).flatMap((word) => {
    if (word.includes("_")) return [];
    const bare = word.replace(/[^A-Za-z']/g, "");
    const first = bare[0];
    if (!first) return [];
    const small = SMALL.includes(bare.toLowerCase());
    if (small && first === first.toUpperCase()) return [`"${bare}" should be lower case`];
    if (!small && first === first.toLowerCase()) return [`"${bare}" needs a capital`];
    return [];
  });
}

describe("button words", () => {
  it("knows the rule", () => {
    expect(problems("Sign In with Passkey")).toEqual([]);
    expect(problems("Save and Finish Later")).toEqual([]);
    expect(problems("Remove From Team")).toEqual(['"From" should be lower case']);
    expect(problems("Go back")).toEqual(['"back" needs a capital']);
  });

  it("are Title Case everywhere in the library", () => {
    const wrong = [...files("src"), ...files("tests")]
      .filter((file) => !file.includes("WritingGuide") && !file.endsWith("button-case.test.ts"))
      .flatMap((file) =>
        buttonWords(file, readFileSync(file, "utf8")).flatMap((label) => problems(label).map((p) => `${file}: "${label}": ${p}`)),
      );
    expect(wrong).toEqual([]);
  });
});
