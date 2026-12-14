import { fireEvent, render, screen } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import { Button, ButtonLink } from "./Button";
import type { ButtonVariant } from "./Button";

const variants: ButtonVariant[] = ["primary", "secondary", "blue", "outline", "text", "danger", "on-dark", "outline-on-dark"];

async function axeViolations(container: HTMLElement) {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false } },
  });
  return result.violations.map((v) => `${v.id}: ${v.help}`);
}

describe("Button", () => {
  it("runs onClick", () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save Changes</Button>);
    fireEvent.click(screen.getByRole("button", { name: "Save Changes" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("is type=button unless told otherwise, so it never submits a form by accident", () => {
    render(<Button>Add Row</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("type", "button");
  });

  it.each(variants)("adds the %s class", (variant) => {
    render(<Button variant={variant}>Go</Button>);
    expect(screen.getByRole("button")).toHaveClass("sa-button", `sa-button--${variant}`);
  });

  describe("disabled", () => {
    it("stays focusable, is marked disabled and ignores clicks", () => {
      const onClick = vi.fn();
      render(
        <Button disabled onClick={onClick}>
          Pay Now
        </Button>,
      );
      const button = screen.getByRole("button", { name: "Pay Now" });
      expect(button).toHaveAttribute("aria-disabled", "true");
      expect(button).not.toHaveAttribute("disabled");
      button.focus();
      expect(button).toHaveFocus();
      fireEvent.click(button);
      expect(onClick).not.toHaveBeenCalled();
    });

    it("does not submit its form", () => {
      const onSubmit = vi.fn((e: Event) => e.preventDefault());
      render(
        <form onSubmit={(e) => onSubmit(e.nativeEvent)}>
          <Button type="submit" disabled>
            Submit Application
          </Button>
        </form>,
      );
      fireEvent.click(screen.getByRole("button"));
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  describe("loading", () => {
    it("shows Saving with a spinner, is busy and ignores clicks", () => {
      const onClick = vi.fn();
      const { container } = render(
        <Button loading onClick={onClick}>
          Save Changes
        </Button>,
      );
      const button = screen.getByRole("button", { name: "Saving" });
      expect(button).toHaveAttribute("aria-busy", "true");
      expect(button).toHaveAttribute("aria-disabled", "true");
      expect(container.querySelector(".sa-button__spinner")).toHaveAttribute("aria-hidden", "true");
      fireEvent.click(button);
      expect(onClick).not.toHaveBeenCalled();
    });

    it("can use other words", () => {
      render(
        <Button loading loadingLabel="Sending">
          Send Reminder
        </Button>,
      );
      expect(screen.getByRole("button", { name: "Sending" })).toBeInTheDocument();
    });
  });

  it.each(variants)("%s has no axe violations in any state", async (variant) => {
    const { container } = render(
      <div>
        <Button variant={variant}>Save Changes</Button>
        <Button variant={variant} disabled>
          Pay Now
        </Button>
        <Button variant={variant} loading>
          Save Changes
        </Button>
      </div>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("ButtonLink", () => {
  it("is a link to the page", () => {
    render(<ButtonLink href="/apply">Start Your Application</ButtonLink>);
    expect(screen.getByRole("link", { name: "Start Your Application" })).toHaveAttribute("href", "/apply");
  });

  it("goes nowhere when disabled", () => {
    render(
      <ButtonLink href="/apply" disabled>
        Start Your Application
      </ButtonLink>,
    );
    const link = screen.getByRole("link");
    expect(link).not.toHaveAttribute("href");
    expect(link).toHaveAttribute("aria-disabled", "true");
  });
});
