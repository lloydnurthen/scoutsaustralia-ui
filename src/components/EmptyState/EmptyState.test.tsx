import { render, screen } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import { IconSearch } from "../../icons/icons";
import { Button } from "../Button/Button";
import { EmptyState, ErrorPage } from "./EmptyState";

const violations = async (el: HTMLElement) =>
  (
    await axe.run(el, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
      rules: { "color-contrast": { enabled: false } },
    })
  ).violations.map((v) => v.id);

describe("EmptyState", () => {
  it("shows a heading, a sentence and an action", () => {
    render(
      <EmptyState icon={IconSearch} heading="No one matches your search" action={<Button>Clear Search</Button>}>
        Check the spelling.
      </EmptyState>,
    );
    expect(screen.getByRole("heading", { level: 2, name: "No one matches your search" })).toBeInTheDocument();
    expect(screen.getByText("Check the spelling.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Clear Search" })).toBeInTheDocument();
  });

  it("uses the heading level it is given", () => {
    render(<EmptyState heading="Nothing yet" headingLevel={3} />);
    expect(screen.getByRole("heading", { level: 3 })).toBeInTheDocument();
  });

  it("hides the icon from screen readers", () => {
    const { container } = render(<EmptyState heading="Nothing yet" />);
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("has no axe violations", async () => {
    const { container } = render(<EmptyState heading="Nothing yet">Add something.</EmptyState>);
    expect(await violations(container)).toEqual([]);
  });
});

describe("ErrorPage", () => {
  it("is the page's h1, with plain words by default", () => {
    render(<ErrorPage action={<Button>Try Again</Button>} />);
    expect(screen.getByRole("heading", { level: 1, name: "We couldn't load this page" })).toBeInTheDocument();
    expect(screen.getByText(/Try again in a moment/)).toBeInTheDocument();
  });

  it("says when the device is offline", () => {
    render(<ErrorPage offline />);
    expect(screen.getByRole("heading", { level: 1, name: "You're offline" })).toBeInTheDocument();
  });

  it("has no axe violations", async () => {
    const { container } = render(<ErrorPage action={<Button>Try Again</Button>} />);
    expect(await violations(container)).toEqual([]);
  });
});
