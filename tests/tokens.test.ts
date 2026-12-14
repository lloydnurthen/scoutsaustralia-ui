import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { tokens } from "../src/tokens/tokens";
import { contrast } from "./contrast";

const c = tokens.color;

describe("Notice colour pairs meet WCAG 2.2 AA", () => {
  const pairs = {
    success: { bg: c["sa-success-bg"], text: c["sa-success-text"] },
    error: { bg: c["sa-error-bg"], text: c["sa-error-text"] },
    warning: { bg: c["sa-warning-bg"], text: c["sa-warning-text"] },
    info: { bg: c["sa-info-bg"], text: c["sa-navy"] },
  };

  for (const [tone, { bg, text }] of Object.entries(pairs)) {
    it(`${tone}: text and links are at least 4.5:1`, () => {
      expect(contrast(text, bg)).toBeGreaterThanOrEqual(4.5);
    });
    it(`${tone}: the icon (drawn in the text colour) is at least 3:1`, () => {
      expect(contrast(text, bg)).toBeGreaterThanOrEqual(3);
    });
    it(`${tone}: the sa-blue focus ring is at least 3:1 on the notice and on the page`, () => {
      expect(contrast(c["sa-blue"], bg)).toBeGreaterThanOrEqual(3);
      expect(contrast(c["sa-blue"], c["sa-page"])).toBeGreaterThanOrEqual(3);
      expect(contrast(c["sa-blue"], c["sa-panel"])).toBeGreaterThanOrEqual(3);
    });
  }
});

describe("components only use tokens", () => {
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) walk(p);
      else if (/\.(css|tsx?)$/.test(name) && !name.includes(".test.") && !name.includes(".stories.")) files.push(p);
    }
  };
  walk(join(import.meta.dirname, "..", "src", "components"));
  walk(join(import.meta.dirname, "..", "src", "icons"));

  it.each(files)("%s has no hard-coded colours", (file) => {
    const text = readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    expect(text).not.toMatch(/#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/i);
  });
});
