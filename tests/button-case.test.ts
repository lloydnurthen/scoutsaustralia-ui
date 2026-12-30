import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Button words are sentence case: only the first word and names take a capital
 * (AGENTS.md, rule 10). This checks the button
 * words written in the library's code, stories and tests, so the examples
 * apps copy never drift. The Writing guide is left out: its Don't examples
 * break the rule on purpose.
 */

/** Names that keep their capitals wherever they fall. */
const NAMES = ["Scout", "Scouts", "Joey", "Cub", "Venturer", "Rover", "Apps", "Australia", "Group", "Home", "Screen", "Section", "Campfire", "Sam", "Riley", "Priya"];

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
  for (const m of text.matchAll(/<(Button|button)\b(?:=>|[^>])*>\s*([^<{]+?)\s*<\/\1>/g)) found.push(m[2] ?? "");
  if (file.includes("Button.stories")) {
    for (const m of text.matchAll(/\bchildren: "([^"]+)"/g)) found.push(m[1] ?? "");
    for (const m of text.matchAll(/\[\s*"[a-z-]+",\s*"([^"]+)"\s*\]/g)) found.push(m[1] ?? "");
  }
  for (const m of text.matchAll(/\{ label: "([^"]+)", onSelect/g)) found.push(m[1] ?? "");
  return found.map((w) => w.replace(/\s+/g, " ").trim()).filter((w) => /[A-Za-z]/.test(w));
}

/** The words in a label that break the rule. */
function problems(label: string): string[] {
  return label
    .split(" ")
    .slice(1)
    .flatMap((word) => {
      const bare = word.replace(/[^A-Za-z']/g, "");
      if (!bare || NAMES.includes(bare) || bare === bare.toUpperCase()) return [];
      return /^[A-Z]/.test(bare) ? [`"${bare}" should be lower case`] : [];
    });
}

describe("button words", () => {
  it("knows the rule", () => {
    expect(problems("Sign in with passkey")).toEqual([]);
    expect(problems("All Scout Apps")).toEqual([]);
    expect(problems("Download PDF")).toEqual([]);
    expect(problems("Save Changes")).toEqual(['"Changes" should be lower case']);
  });

  it("are sentence case everywhere in the library", () => {
    const wrong = [...files("src"), ...files("tests")]
      .filter((file) => !file.includes("WritingGuide") && !file.endsWith("button-case.test.ts"))
      .flatMap((file) =>
        buttonWords(file, readFileSync(file, "utf8")).flatMap((label) => problems(label).map((p) => `${file}: "${label}": ${p}`)),
      );
    expect(wrong).toEqual([]);
  });
});
