import { render, screen } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import { TextField } from "./TextField";

async function axeViolations(container: HTMLElement) {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false } },
  });
  return result.violations.map((v) => `${v.id}: ${v.help}`);
}

describe("TextField", () => {
  it("labels the box", () => {
    render(<TextField label="Preferred name" />);
    expect(screen.getByLabelText("Preferred name")).toHaveAttribute("type", "text");
  });

  it("links the hint to the box", () => {
    render(<TextField label="Preferred name" hint="What people call you at Scouts" />);
    expect(screen.getByLabelText("Preferred name")).toHaveAccessibleDescription("What people call you at Scouts");
  });

  it("marks the box invalid and reads the error before the hint", () => {
    render(<TextField label="Mobile number" hint="Starts with 04" error="Enter a 10-digit Australian mobile number." />);
    const input = screen.getByLabelText("Mobile number");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription(/^Error: ?Enter a 10-digit Australian mobile number\. Starts with 04$/);
  });

  it("keeps an id it is given and extra describedby ids", () => {
    render(<TextField id="name" label="Full name" aria-describedby="why" />);
    expect(screen.getByLabelText("Full name")).toHaveAttribute("id", "name");
    expect(screen.getByLabelText("Full name")).toHaveAttribute("aria-describedby", "why");
  });

  it("can be disabled", () => {
    render(<TextField label="Full name" disabled />);
    expect(screen.getByLabelText("Full name")).toBeDisabled();
  });

  it("has no axe violations in any state", async () => {
    const { container } = render(
      <div>
        <TextField label="Preferred name" hint="What people call you at Scouts" />
        <TextField label="Mobile number" error="Enter a 10-digit Australian mobile number." />
        <TextField label="Full name" disabled defaultValue="Avery Nguyen" />
      </div>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
