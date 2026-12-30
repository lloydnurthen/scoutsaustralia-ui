import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import source from "../tokens/tokens.json";
import { contrast } from "./contrast";

/** Lays a see-through colour (#rrggbbaa) over a solid one. */
function over(top: string, under: string): string {
  if (top.length === 7) return top;
  const at = (hex: string, i: number) => parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16);
  const alpha = at(top, 3) / 255;
  return `#${[0, 1, 2].map((i) => Math.round(at(top, i) * alpha + at(under, i) * (1 - alpha)).toString(16).padStart(2, "0")).join("")}`;
}

const names = (theme: "value" | "dark") => Object.fromEntries(source.color.tokens.map((t) => [t.name.replace(/^sa-/, ""), t[theme]]));

/** [what, words, fill, what's behind the fill]. */
const TEXT: [string, string, string, string][] = [
  ["headings on the page", "heading", "ground", "ground"],
  ["body text on the page", "content", "ground", "ground"],
  ["soft text on the page", "soft", "ground", "ground"],
  ["quiet text on the page", "quiet", "ground", "ground"],
  ["headings on a card", "heading", "surface", "ground"],
  ["body text on a card", "content", "surface", "ground"],
  ["quiet text and hints on a card", "quiet", "surface", "ground"],
  ["quiet text in a menu", "quiet", "raised", "ground"],
  ["links on the page", "link", "ground", "ground"],
  ["links on a card", "link", "surface", "ground"],
  ["main button", "on-primary", "primary", "ground"],
  ["main button, hover", "on-primary", "primary-hover", "ground"],
  ["main button, pressed", "on-primary", "primary-press", "ground"],
  ["soft blue button", "on-tonal", "tonal", "ground"],
  ["soft blue button, hover", "on-tonal", "tonal-hover", "ground"],
  ["row, hover", "content", "hover", "surface"],
  ["quiet text in a row, hover", "quiet", "hover", "surface"],
  ["row, pressed", "content", "press", "surface"],
  ["soft text in a pressed row", "soft", "press", "surface"],
  ["the current row or tab", "heading", "selected", "surface"],
  ["danger button", "danger", "surface", "ground"],
  ["danger button, hover", "danger", "danger-hover", "surface"],
  ["danger button, pressed", "danger", "danger-press", "ground"],
  ["the error under a field", "error", "ground", "ground"],
  ["info label", "info", "info-bg", "surface"],
  ["success label", "success-text", "success-bg", "surface"],
  ["warning label", "warning-text", "warning-bg", "surface"],
  ["error label", "error-text", "error-bg", "surface"],
  ["neutral label", "neutral-text", "neutral-bg", "surface"],
  ["the current part of a segmented switch", "on-segment", "segment", "track"],
  ["the number in a finished step", "on-done", "done", "ground"],
  ["toast", "on-toast", "toast", "ground"],
  ["words over a photo", "on-brand-navy", "photo-shade", "brand-navy"],
  ["top bar", "on-brand-navy", "brand-navy", "ground"],
  ...["joey", "cub", "scout", "venturer", "rover"].map((s): [string, string, string, string] => [`${s} initials`, `on-${s}-tint`, `${s}-tint`, "ground"]),
];

/** Edges, rings and marks people need to see: 3:1 against what's inside them. */
const MARKS: [string, string, string][] = [
  ["the edge of a field", "line-field", "surface"],
  ["the edge of a field with an error", "error-line", "surface"],
  ["an outline button's edge, from inside", "line-control", "surface"],
  ["an outline button's edge, on the page", "line-control", "ground"],
  ["an outline button's edge, on a blue panel", "line-control", "tile"],
  ["a danger button's edge, from inside", "danger-line", "surface"],
  ["a danger button's edge, on the page", "danger-line", "ground"],
  ["a danger button's edge, on a blue panel", "danger-line", "tile"],
  ["a field's edge, on the page", "line-field", "ground"],
  ["the focus ring on the page", "focus", "ground"],
  ["the focus ring on a card", "focus", "surface"],
  ["a ticked box or a switch that's on", "primary", "surface"],
  ["the progress bar", "primary", "ground"],
  ["a finished step", "done", "ground"],
];

for (const [theme, key] of [
  ["Light", "value"],
  ["Dark, and on navy", "dark"],
] as const) {
  describe(`${theme} colour pairs meet WCAG 2.2 AA`, () => {
    const c = names(key);
    const ground = c.ground!;
    const solid = (name: string, behind: string) => over(c[name]!, over(c[behind]!, ground));
    it.each(TEXT)("%s: 4.5:1", (_what, words, fill, behind) => {
      const bg = solid(fill, behind);
      expect(contrast(over(c[words]!, bg), bg)).toBeGreaterThanOrEqual(4.5);
    });
    it.each(MARKS)("%s: 3:1", (_what, mark, inside) => {
      const bg = solid(inside, "ground");
      expect(contrast(over(c[mark]!, bg), bg)).toBeGreaterThanOrEqual(3);
    });
  });
}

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
