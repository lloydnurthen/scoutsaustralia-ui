import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MemberCard } from "../src/components/MemberCard/MemberCard";
import { tokens } from "../src/tokens/tokens";
import { axeViolations } from "./axe";
import { contrast } from "./contrast";

describe("MemberCard", () => {
  it("names the member in a heading, with role, Section and Group, and one link when linked", async () => {
    const { container } = render(
      <MemberCard
        name="Jordan Ellis"
        role="Unit Leader"
        section="Venturer Scouts"
        group="1st Wattle Creek Scout Group"
        href="#jordan"
      />,
    );
    expect(screen.getByRole("heading", { level: 3, name: "Jordan Ellis" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Jordan Ellis" })).toHaveAttribute("href", "#jordan");
    expect(screen.getByText("Venturer Scouts")).toBeInTheDocument();
    expect(screen.getByText("1st Wattle Creek Scout Group")).toBeInTheDocument();
    expect(screen.queryByRole("img")).toBeNull();
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("Writing guide examples", () => {
  it("Do and Don't labels are readable on the panel", () => {
    const c = tokens.color;
    expect(contrast(c["sa-success-text"], c["sa-panel"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c["sa-error-text"], c["sa-panel"])).toBeGreaterThanOrEqual(4.5);
  });
});
