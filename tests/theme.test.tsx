import { render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MemberCard } from "../src/components/MemberCard/MemberCard";
import { SectionBadge, toSection } from "../src/components/SectionBadge/SectionBadge";
import { contrast } from "./contrast";

/** Reads the custom properties from the first block in a CSS file that matches `selector`. */
function vars(file: string, selector: string) {
  const css = readFileSync(file, "utf8");
  const start = css.indexOf(selector + " {");
  const block = css.slice(start, css.indexOf("}", start));
  return Object.fromEntries([...block.matchAll(/--([a-z0-9-]+):\s*(#[0-9A-Fa-f]{6})/g)].map((m) => [m[1]!, m[2]!]));
}

const d = vars("src/theme-dark.css", ':root:not([data-theme="light"])');
const s = vars("src/section-colours.css", ":root");

describe("Dark mode colour pairs meet WCAG 2.2 AA", () => {
  const brand = ["#28265C", "#1C4270", "#3D5C93", "#FFFFFF", "#DCDDF0", "#FFC62E", "#9A9CAA", "#00674B", "#A4262C", "#7AB344", "#F59D24", "#8ED8F8"];
  it("uses only brand and Design System colours", () => {
    for (const value of Object.values(d)) expect(brand).toContain(value.toUpperCase());
  });
  const text: [string, string, string][] = [
    ["body text on the page", "sa-text", "sa-page"],
    ["body text on a card", "sa-text", "sa-panel"],
    ["headings on the page", "sa-navy", "sa-page"],
    ["headings on a card", "sa-navy", "sa-panel"],
    ["main button words", "sa-on-navy", "sa-navy"],
    ["main button hover words", "sa-on-navy", "sa-blue"],
    ["secondary button words", "sa-navy", "sa-tonal"],
    ["secondary button hover", "sa-navy", "sa-tonal-hover"],
    ["input words", "sa-input-text", "sa-input-bg"],
    ["row hover", "sa-text", "sa-hover"],
    ["selected row", "sa-text", "sa-selected"],
    ["errors on the page", "sa-danger", "sa-page"],
    ["errors on a card", "sa-danger", "sa-panel"],
    ["danger button hover", "sa-on-navy", "sa-danger"],
    ["success notice", "sa-success-text", "sa-success-bg"],
    ["error notice", "sa-error-text", "sa-error-bg"],
    ["warning notice", "sa-warning-text", "sa-warning-bg"],
    ["amber", "sa-amber-text", "sa-amber-bg"],
    ["tip", "sa-tip-text", "sa-tip-bg"],
    ["info notice", "sa-navy", "sa-info-bg"],
    ["neutral", "sa-text", "sa-neutral-bg"],
    ["to do", "sa-todo", "sa-page"],
    ["done", "sa-done", "sa-page"],
  ];
  for (const [what, fg, bg] of text) {
    it(`${what}: 4.5:1`, () => expect(contrast(d[fg]!, d[bg]!)).toBeGreaterThanOrEqual(4.5));
  }
  it("control edges and focus rings: 3:1 on the page and on cards", () => {
    for (const bg of ["sa-page", "sa-panel"]) {
      expect(contrast(d["sa-control-border"]!, d[bg]!)).toBeGreaterThanOrEqual(3);
      expect(contrast(d["sa-blue"]!, d[bg]!)).toBeGreaterThanOrEqual(3);
    }
  });
});

describe("Section colours", () => {
  for (const section of ["joeys", "cubs", "scouts", "venturers", "rovers"]) {
    it(`${section}: words 4.5:1 on the fill`, () =>
      expect(contrast(s[`sa-on-section-${section}`]!, s[`sa-section-${section}`]!)).toBeGreaterThanOrEqual(4.5));
  }
  it("names each Section in full by default", () => {
    render(<SectionBadge section="venturers" />);
    expect(screen.getByText("Venturer Scouts")).toHaveClass("sa-section", "sa-section--venturers");
  });
  it("finds a Section by key, full name or short name", () => {
    expect(toSection("Cub Scouts")).toBe("cubs");
    expect(toSection("rovers")).toBe("rovers");
    expect(toSection("Joeys")).toBe("joeys");
    expect(toSection("Leaders")).toBeUndefined();
  });
  it("shows the badge on a member card", () => {
    const { container } = render(<MemberCard name="Jordan Ellis" section="Venturer Scouts" />);
    expect(container.querySelector(".sa-section--venturers")).toHaveTextContent("Venturer Scouts");
  });
});
