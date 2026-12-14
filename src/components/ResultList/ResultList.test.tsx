import { render, screen } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import { ResultList, ResultRow } from "./ResultList";

describe("ResultList", () => {
  const list = (
    <ResultList label="Search results">
      <ResultRow href="/people/1" title="Avery Nguyen" detail="Scout, 1st Brownsea Scout Group" />
      <ResultRow href="/people/2" title="Jordan Ellis" imageSrc="/photo.jpg" />
    </ResultList>
  );

  it("is a named list of links, one per row", () => {
    render(list);
    expect(screen.getByRole("list", { name: "Search results" })).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByRole("link", { name: /Avery Nguyen/ })).toHaveAttribute("href", "/people/1");
  });

  it("shows initials when there is no photo, hidden from screen readers", () => {
    render(list);
    const initials = screen.getByText("AN");
    expect(initials).toHaveAttribute("aria-hidden", "true");
  });

  it("treats a photo as decorative, since the name is beside it", () => {
    const { container } = render(list);
    expect(container.querySelector("img")).toHaveAttribute("alt", "");
  });

  it("has no axe violations", async () => {
    const { container } = render(list);
    const result = await axe.run(container, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
      rules: { "color-contrast": { enabled: false } },
    });
    expect(result.violations.map((v) => v.id)).toEqual([]);
  });
});
