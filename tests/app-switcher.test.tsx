import { fireEvent, render, screen, within } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { AppSwitcher } from "../src/components/AppSwitcher/AppSwitcher";
import { TopBar } from "../src/components/TopBar/TopBar";
import { axeViolations } from "./axe";

const groups = [
  {
    label: "Your apps",
    apps: [
      { key: "calendar", name: "National Calendar", href: "https://calendar.example.org/", iconSrc: "/icons/calendar.svg" },
      { key: "directory", name: "National Directory", href: "https://directory.example.org/" },
    ],
  },
  { label: "Quick tools", apps: [{ key: "logos", name: "Logo Maker", href: "https://logos.example.org/" }] },
  { label: "Empty", apps: [] },
];

describe("AppSwitcher", () => {
  it("lists each group under its label, marks the app you're in, and links to every Scout App", async () => {
    const { container } = render(<AppSwitcher groups={groups} current="logos" defaultOpen />);
    const nav = screen.getByRole("navigation", { name: "Scout Apps" });
    expect(within(nav).getByRole("list", { name: "Your apps" })).toBeInTheDocument();
    expect(within(nav).getByRole("list", { name: "Quick tools" })).toBeInTheDocument();
    expect(within(nav).queryByText("Empty")).toBeNull();
    expect(within(nav).getByRole("link", { name: "Logo Maker, you're here" })).toHaveAttribute("aria-current", "page");
    expect(within(nav).getByRole("link", { name: "National Calendar" })).not.toHaveAttribute("aria-current");
    expect(within(nav).getByRole("link", { name: "See All Scout Apps" })).toHaveAttribute("href", "https://scoutsapps.com.au/");
    expect(container.querySelector(".sa-switcher__icon--initials")).toHaveTextContent("ND");
    expect(await axeViolations(container)).toEqual([]);
  });
  it("opens with no scripts: a details disclosure with a named button", () => {
    const html = renderToStaticMarkup(<AppSwitcher groups={groups} />);
    expect(html).toContain('<details class="sa-switcher">');
    expect(html).toContain('<summary class="sa-switcher__button" aria-label="Scout Apps" title="Scout Apps">');
    expect(html).not.toMatch(/<script|\son[a-z]+=/i);
  });
  it("never links or loads unsafe addresses", () => {
    const { container } = render(
      <AppSwitcher groups={[{ label: "Your apps", apps: [{ name: "Bad", href: "javascript:alert(1)", iconSrc: "data:image/svg+xml,x" }] }]} defaultOpen />,
    );
    expect(container.querySelector(".sa-switcher__app")).toHaveAttribute("href", "#");
    expect(container.querySelector("img")).toBeNull();
  });
  it("closes on Escape and gives focus back to the button", () => {
    const { container } = render(<AppSwitcher groups={groups} />);
    const details = container.querySelector<HTMLDetailsElement>("details.sa-switcher")!;
    details.open = true;
    fireEvent.keyDown(document, { key: "Escape" });
    expect(details.open).toBe(false);
    expect(document.activeElement).toBe(details.querySelector("summary"));
  });
  it("sits in the TopBar before the photo, signed in or out", () => {
    const { container, rerender } = render(
      <TopBar appName="Logo Maker" apps={{ groups }} account={{ name: "Riley Chen", email: "riley.chen@example.org", signOutAction: "/sign-out" }} />,
    );
    const end = container.querySelector(".sa-topbar__end")!;
    expect(end.firstElementChild).toHaveClass("sa-switcher");
    expect(end.lastElementChild).toHaveClass("sa-account-menu");
    rerender(<TopBar appName="Logo Maker" apps={{ groups }} />);
    expect(container.querySelector(".sa-topbar__end .sa-switcher")).not.toBeNull();
  });
});
