import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MemberCard } from "../src/components/MemberCard/MemberCard";
import { SectionBadge, toSection } from "../src/components/SectionBadge/SectionBadge";

describe("Section colours", () => {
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
