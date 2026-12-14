import { render, screen } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import { Notice } from "./Notice";

async function axeViolations(container: HTMLElement) {
  // jsdom can't work out colours, so contrast is checked in tokens.test.ts
  // and in the browser by scripts/a11y-storybook.mjs.
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false } },
  });
  return result.violations.map((v) => `${v.id}: ${v.help}`);
}

describe("Notice", () => {
  it("shows the bold first line and the detail", () => {
    render(
      <Notice tone="success" title="Saved">
        Your Contingent Leader can see your changes now.
      </Notice>,
    );
    expect(screen.getByText("Saved")).toHaveClass("sa-notice__title");
    expect(screen.getByText("Your Contingent Leader can see your changes now.")).toBeInTheDocument();
  });

  it("says the tone in words for screen readers", () => {
    render(<Notice tone="warning" title="Your passport expires soon" />);
    expect(screen.getByText("Warning:")).toHaveClass("sa-visually-hidden");
  });

  it("lets the tone word be changed", () => {
    render(<Notice tone="info" toneLabel="Tip" title="Save as you go" />);
    expect(screen.getByText("Tip:")).toBeInTheDocument();
  });

  it("says the tone word even with no bold line", () => {
    render(<Notice tone="info">Applications close on 14 March 2027.</Notice>);
    expect(screen.getByText("Information:")).toBeInTheDocument();
  });

  it("hides the icon from screen readers, because the words carry the meaning", () => {
    const { container } = render(<Notice tone="error" title="Something went wrong" />);
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it.each([
    ["success", "status"],
    ["error", "alert"],
  ] as const)("announces a %s notice with role %s", (tone, role) => {
    render(<Notice tone={tone} title="Done" />);
    expect(screen.getByRole(role)).toBeInTheDocument();
  });

  it.each(["warning", "info"] as const)("does not announce a %s notice by default", (tone) => {
    const { container } = render(<Notice tone={tone} title="Note" />);
    expect(container.firstElementChild).not.toHaveAttribute("role");
  });

  it("moves focus to an error notice and drops the live role so it isn't read twice", () => {
    render(<Notice tone="error" focusOnMount title="Two things need fixing" data-testid="n" />);
    const notice = screen.getByTestId("n");
    expect(notice).toHaveFocus();
    expect(notice).toHaveAttribute("tabindex", "-1");
    expect(notice).not.toHaveAttribute("role");
  });

  it("passes a role, class and other attributes through", () => {
    render(<Notice tone="info" role="note" className="extra" id="n1" title="Note" />);
    const notice = screen.getByRole("note");
    expect(notice).toHaveClass("sa-notice", "sa-notice--info", "extra");
    expect(notice).toHaveAttribute("id", "n1");
  });

  it.each(["success", "error", "warning", "info"] as const)("%s has no axe violations", async (tone) => {
    const { container } = render(
      <Notice tone={tone} title="Bold first line">
        <p>
          More detail with <a href="#more">a link</a>.
        </p>
      </Notice>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
