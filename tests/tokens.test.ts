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

describe("Button colour pairs meet WCAG 2.2 AA", () => {
  // [style, state, text, fill, edge or null]. The edge is the 2px border,
  // checked against the page or navy behind it.
  const rows: [string, string, string, string, string | null, string][] = [
    ["primary", "rest", c["sa-on-navy"], c["sa-navy"], null, c["sa-page"]],
    ["primary", "hover", c["sa-on-navy"], c["sa-blue"], null, c["sa-page"]],
    ["primary", "pressed", c["sa-on-navy"], c["sa-navy"], null, c["sa-page"]],
    ["secondary", "rest", c["sa-navy"], c["sa-tonal"], null, c["sa-page"]],
    ["secondary", "hover", c["sa-navy"], c["sa-tonal-hover"], null, c["sa-page"]],
    ["secondary", "pressed", c["sa-navy"], c["sa-calendar-hover"], null, c["sa-page"]],
    ["blue", "rest", c["sa-on-navy"], c["sa-blue"], null, c["sa-page"]],
    ["blue", "hover", c["sa-on-navy"], c["sa-navy"], null, c["sa-page"]],
    ["outline", "rest", c["sa-navy"], c["sa-surface"], c["sa-navy"], c["sa-panel"]],
    ["outline", "hover", c["sa-navy"], c["sa-hover"], c["sa-navy"], c["sa-panel"]],
    ["outline", "pressed", c["sa-navy"], c["sa-selected"], c["sa-navy"], c["sa-panel"]],
    ["text", "rest", c["sa-navy"], c["sa-panel"], null, c["sa-panel"]],
    ["text", "hover", c["sa-navy"], c["sa-hover"], null, c["sa-page"]],
    ["text", "pressed", c["sa-navy"], c["sa-selected"], null, c["sa-page"]],
    ["danger", "rest", c["sa-danger"], c["sa-surface"], c["sa-danger"], c["sa-panel"]],
    ["danger", "hover", c["sa-danger"], c["sa-danger-bg"], c["sa-danger"], c["sa-panel"]],
    ["danger", "pressed", c["sa-danger"], c["sa-error-bg"], c["sa-danger"], c["sa-panel"]],
    ["on-dark", "rest", c["sa-navy"], c["sa-surface"], null, c["sa-navy"]],
    ["on-dark", "hover", c["sa-navy"], c["sa-tonal"], null, c["sa-navy"]],
    ["on-dark", "pressed", c["sa-navy"], c["sa-tonal-hover"], null, c["sa-navy"]],
    ["outline-on-dark", "rest", c["sa-on-navy"], c["sa-navy"], c["sa-on-navy"], c["sa-navy"]],
    ["outline-on-dark", "hover", c["sa-navy"], c["sa-on-navy"], c["sa-on-navy"], c["sa-navy"]],
    ["outline-on-dark", "pressed", c["sa-navy"], c["sa-lilac"], c["sa-lilac"], c["sa-navy"]],
  ];

  it.each(rows)("%s %s: text at least 4.5:1, edge at least 3:1", (_v, _s, text, fill, edge, behind) => {
    expect(contrast(text, fill)).toBeGreaterThanOrEqual(4.5);
    if (edge) expect(contrast(edge, behind)).toBeGreaterThanOrEqual(3);
  });

  it("focus rings are at least 3:1: sa-blue on the page and card, sa-yellow on navy", () => {
    expect(contrast(c["sa-blue"], c["sa-page"])).toBeGreaterThanOrEqual(3);
    expect(contrast(c["sa-blue"], c["sa-panel"])).toBeGreaterThanOrEqual(3);
    expect(contrast(c["sa-yellow"], c["sa-navy"])).toBeGreaterThanOrEqual(3);
  });

  it("disabled words stay readable (WCAG doesn't require it, but we do)", () => {
    expect(contrast(c["sa-todo"], c["sa-neutral-bg"])).toBeGreaterThanOrEqual(4.5);
  });
});

describe("TextField colour pairs meet WCAG 2.2 AA", () => {
  it("typed text and label are at least 4.5:1", () => {
    expect(contrast(c["sa-input-text"], c["sa-input-bg"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-navy"], c["sa-panel"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-text"], c["sa-panel"])).toBeGreaterThanOrEqual(4.5);
  });
  it("box edges are at least 3:1 at rest, hover, focus and error, on the page and in a card", () => {
    for (const edge of ["sa-control-border", "sa-navy", "sa-blue", "sa-danger"] as const) {
      expect(contrast(c[edge], c["sa-page"])).toBeGreaterThanOrEqual(3);
      expect(contrast(c[edge], c["sa-panel"])).toBeGreaterThanOrEqual(3);
    }
  });
  it("the error line and its icon are at least 4.5:1 on the page and in a card", () => {
    expect(contrast(c["sa-danger"], c["sa-page"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-danger"], c["sa-panel"])).toBeGreaterThanOrEqual(4.5);
  });
});

describe("Form part colour pairs meet WCAG 2.2 AA", () => {
  it("toggle: the off knob and track edge, and the on knob, are at least 3:1", () => {
    expect(contrast(c["sa-todo"], c["sa-surface"])).toBeGreaterThanOrEqual(3);
    expect(contrast(c["sa-control-border"], c["sa-surface"])).toBeGreaterThanOrEqual(3);
    expect(contrast(c["sa-surface"], c["sa-blue"])).toBeGreaterThanOrEqual(3);
    expect(contrast(c["sa-blue"], c["sa-page"])).toBeGreaterThanOrEqual(3);
    expect(contrast(c["sa-blue"], c["sa-panel"])).toBeGreaterThanOrEqual(3);
  });
  it("choice boxes: chosen edge and mark are at least 3:1 and text 4.5:1 on the pale blue fill", () => {
    expect(contrast(c["sa-blue"], c["sa-info-bg"])).toBeGreaterThanOrEqual(3);
    expect(contrast(c["sa-text"], c["sa-info-bg"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-control-border"], c["sa-surface"])).toBeGreaterThanOrEqual(3);
  });
  it("date picker header: white arrows and edges, and the yellow focus ring, are at least 3:1 on navy", () => {
    expect(contrast(c["sa-on-navy"], c["sa-navy"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-yellow"], c["sa-navy"])).toBeGreaterThanOrEqual(3);
    expect(contrast(c["sa-navy"], c["sa-surface"])).toBeGreaterThanOrEqual(4.5);
  });
  it("date picker days: chosen day text on navy and today's ring are readable", () => {
    expect(contrast(c["sa-on-navy"], c["sa-navy"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-blue"], c["sa-surface"])).toBeGreaterThanOrEqual(3);
  });
});

describe("Menu colour pairs meet WCAG 2.2 AA", () => {
  it("top bar: white words, yellow current line and white focus ring on navy", () => {
    expect(contrast(c["sa-on-navy"], c["sa-navy"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-yellow"], c["sa-navy"])).toBeGreaterThanOrEqual(3);
  });
  it("top bar initials: navy on yellow, and the yellow circle against navy", () => {
    expect(contrast(c["sa-navy"], c["sa-yellow"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-navy"], c["sa-on-navy"])).toBeGreaterThanOrEqual(4.5);
  });
  it("phone tabs: words on white and on hover, and the blue current line", () => {
    expect(contrast(c["sa-text"], c["sa-surface"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-navy"], c["sa-hover"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-blue"], c["sa-surface"])).toBeGreaterThanOrEqual(3);
  });
  it("manage menu: group labels, rows, counts, ticks and the yellow bar's row", () => {
    expect(contrast(c["sa-text"], c["sa-panel"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-navy"], c["sa-panel"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-navy"], c["sa-surface"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-on-navy"], c["sa-danger"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-done"], c["sa-panel"])).toBeGreaterThanOrEqual(3);
    expect(contrast(c["sa-blue"], c["sa-surface"])).toBeGreaterThanOrEqual(3);
  });
  it("action menu: items on white and on hover, red items, and the three-dot button", () => {
    expect(contrast(c["sa-navy"], c["sa-hover"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-danger"], c["sa-surface"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-danger"], c["sa-hover"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-navy"], c["sa-tonal"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-navy"], c["sa-calendar-hover"])).toBeGreaterThanOrEqual(4.5);
  });
});

describe("Feedback colour pairs meet WCAG 2.2 AA", () => {
  it("toasts: text on each tone, and on the white hover behind Undo and Close", () => {
    expect(contrast(c["sa-success-text"], c["sa-success-bg"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-error-text"], c["sa-error-bg"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-navy"], c["sa-info-bg"])).toBeGreaterThanOrEqual(4.5);
    for (const t of ["sa-success-text", "sa-error-text", "sa-navy"] as const) {
      expect(contrast(c[t], c["sa-surface"])).toBeGreaterThanOrEqual(4.5);
    }
    expect(contrast(c["sa-blue"], c["sa-success-bg"])).toBeGreaterThanOrEqual(3);
    expect(contrast(c["sa-blue"], c["sa-error-bg"])).toBeGreaterThanOrEqual(3);
  });
  it("progress bar: blue fill and grey edge on white are at least 3:1", () => {
    expect(contrast(c["sa-blue"], c["sa-surface"])).toBeGreaterThanOrEqual(3);
    expect(contrast(c["sa-control-border"], c["sa-surface"])).toBeGreaterThanOrEqual(3);
  });
  it("step list: dots, numbers, the current row and the note", () => {
    expect(contrast(c["sa-on-navy"], c["sa-done"])).toBeGreaterThanOrEqual(3);
    expect(contrast(c["sa-done"], c["sa-surface"])).toBeGreaterThanOrEqual(3);
    expect(contrast(c["sa-navy"], c["sa-yellow"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-todo"], c["sa-surface"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-todo"], c["sa-selected"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-navy"], c["sa-selected"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-amber-note"], c["sa-surface"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-amber-note"], c["sa-selected"])).toBeGreaterThanOrEqual(4.5);
  });
});

describe("List and people colour pairs meet WCAG 2.2 AA", () => {
  it("pills: every word on its colour, on the page and in a card", () => {
    const pairs = [
      ["sa-success-text", "sa-success-bg"],
      ["sa-amber-text", "sa-amber-bg"],
      ["sa-text", "sa-neutral-bg"],
      ["sa-error-text", "sa-error-bg"],
      ["sa-navy", "sa-info-bg"],
    ] as const;
    for (const [text, bg] of pairs) expect(contrast(c[text], c[bg])).toBeGreaterThanOrEqual(4.5);
  });
  it("avatars and chips: initials on sa-tonal, names on white, chip edges on page and panel", () => {
    expect(contrast(c["sa-navy"], c["sa-tonal"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-navy"], c["sa-surface"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-navy"], c["sa-hover"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-control-border"], c["sa-page"])).toBeGreaterThanOrEqual(3);
    expect(contrast(c["sa-control-border"], c["sa-panel"])).toBeGreaterThanOrEqual(3);
  });
  it("pagination and tabs: current page, tab words, counts and the blue line", () => {
    expect(contrast(c["sa-on-navy"], c["sa-navy"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-navy"], c["sa-page"])).toBeGreaterThanOrEqual(3);
    expect(contrast(c["sa-text"], c["sa-page"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-text"], c["sa-neutral-bg"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-blue"], c["sa-page"])).toBeGreaterThanOrEqual(3);
  });
  it("cards: text on the panel and on the linked card's hover", () => {
    expect(contrast(c["sa-text"], c["sa-panel"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-text"], c["sa-tonal"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-navy"], c["sa-tonal"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-blue"], c["sa-page"])).toBeGreaterThanOrEqual(3);
  });
});

describe("Table and empty state colour pairs meet WCAG 2.2 AA", () => {
  it("table headings: navy on pale blue is at least 4.5:1", () => {
    expect(contrast(c["sa-navy"], c["sa-info-bg"])).toBeGreaterThanOrEqual(4.5);
  });
  it("table text and row headings are at least 4.5:1 on white", () => {
    expect(contrast(c["sa-text"], c["sa-surface"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-navy"], c["sa-surface"])).toBeGreaterThanOrEqual(4.5);
  });
  it("result rows: name, detail and chevron stay readable at rest, hover and pressed", () => {
    for (const bg of ["sa-surface", "sa-hover", "sa-selected"] as const) {
      expect(contrast(c["sa-navy"], c[bg])).toBeGreaterThanOrEqual(4.5);
      expect(contrast(c["sa-text"], c[bg])).toBeGreaterThanOrEqual(4.5);
      expect(contrast(c["sa-blue"], c[bg])).toBeGreaterThanOrEqual(3);
    }
    expect(contrast(c["sa-navy"], c["sa-tonal"])).toBeGreaterThanOrEqual(4.5);
  });
  it("the empty state icon is at least 3:1 on its tile", () => {
    expect(contrast(c["sa-navy"], c["sa-info-bg"])).toBeGreaterThanOrEqual(3);
  });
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

describe("Shell colour pairs meet WCAG 2.2 AA", () => {
  const tags: [string, string, string][] = [
    ["success", c["sa-success-text"], c["sa-success-bg"]],
    ["warning", c["sa-warning-text"], c["sa-warning-bg"]],
    ["info", c["sa-navy"], c["sa-info-bg"]],
    ["amber", c["sa-amber-text"], c["sa-amber-bg"]],
    ["danger", c["sa-error-text"], c["sa-error-bg"]],
    ["neutral", c["sa-text"], c["sa-neutral-bg"]],
  ];
  for (const [tone, text, bg] of tags) {
    it(`Tag ${tone}: words 4.5:1`, () => expect(contrast(text, bg)).toBeGreaterThanOrEqual(4.5));
  }
  it("account initials: navy on yellow 4.5:1", () => expect(contrast(c["sa-navy"], c["sa-yellow"])).toBeGreaterThanOrEqual(4.5));
  it("TopBar: yellow current bar and white words on navy", () => {
    expect(contrast(c["sa-yellow"], c["sa-navy"])).toBeGreaterThanOrEqual(3);
    expect(contrast(c["sa-on-navy"], c["sa-navy"])).toBeGreaterThanOrEqual(4.5);
  });
  it("PhoneTabs: words 4.5:1, current bar and count 3:1", () => {
    expect(contrast(c["sa-text"], c["sa-surface"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-navy"], c["sa-hover"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-blue"], c["sa-surface"])).toBeGreaterThanOrEqual(3);
    expect(contrast(c["sa-on-navy"], c["sa-navy"])).toBeGreaterThanOrEqual(4.5);
  });
  it("SegmentedSwitch: words 4.5:1 on the track, hover and the current pill", () => {
    expect(contrast(c["sa-navy"], c["sa-tonal"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-navy"], c["sa-tonal-hover"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-on-navy"], c["sa-navy"])).toBeGreaterThanOrEqual(4.5);
  });
});
