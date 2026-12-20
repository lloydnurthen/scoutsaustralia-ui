import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { createHash } from "node:crypto";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { AccountMenu } from "../src/components/AccountMenu/AccountMenu";
import { AppearanceChoice } from "../src/components/AccountMenu/AppearanceChoice";
import { THEME_STORAGE_KEY, themeScript, themeScriptHash } from "../src/theme/theme";
import { axeViolations } from "./axe";
import { contrast } from "./contrast";

const account = {
  name: "Priya Natarajan",
  email: "priya.natarajan@example.org",
  links: [{ href: "#profile", title: "My profile" }],
  signOutAction: "/sign-out",
  defaultOpen: true,
};

const html = document.documentElement;
function reset() {
  localStorage.clear();
  html.removeAttribute("data-theme");
  html.removeAttribute("data-sa-appearance");
  document.body.innerHTML = "";
}
beforeEach(reset);
afterEach(reset);

/** Runs the head script as a browser would. */
function runHeadScript() {
  new Function(themeScript)();
}

describe("themeScript", () => {
  it("matches its CSP hash", () => {
    const hash = "sha256-" + createHash("sha256").update(themeScript, "utf8").digest("base64");
    expect(themeScriptHash).toBe(hash);
  });
  it("stays tiny and touches only the sa-theme key", () => {
    expect(themeScript.length).toBeLessThan(1200);
    expect(themeScript.match(/"sa-theme"/g)).toHaveLength(1);
    expect(themeScript).not.toMatch(/fetch|XMLHttpRequest|cookie|sendBeacon|innerHTML/);
  });
  it("applies a stored Dark or Light choice before paint and marks the page ready", () => {
    localStorage.setItem(THEME_STORAGE_KEY, "dark");
    runHeadScript();
    expect(html).toHaveAttribute("data-theme", "dark");
    expect(html).toHaveAttribute("data-sa-appearance");
  });
  it("leaves the html element alone for Automatic or a stored value it doesn't know", () => {
    localStorage.setItem(THEME_STORAGE_KEY, "purple");
    runHeadScript();
    expect(html).not.toHaveAttribute("data-theme");
  });
  it("makes server-rendered radio buttons work with no React", () => {
    localStorage.setItem(THEME_STORAGE_KEY, "light");
    document.body.innerHTML = renderToStaticMarkup(<AppearanceChoice />);
    runHeadScript();
    const radios = [...document.querySelectorAll<HTMLInputElement>("input[data-sa-theme]")];
    expect(radios.find((r) => r.checked)?.value).toBe("light");
    const dark = radios.find((r) => r.value === "dark")!;
    dark.checked = true;
    dark.dispatchEvent(new Event("change", { bubbles: true }));
    expect(html).toHaveAttribute("data-theme", "dark");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");
    const auto = radios.find((r) => r.value === "auto")!;
    auto.checked = true;
    auto.dispatchEvent(new Event("change", { bubbles: true }));
    expect(html).not.toHaveAttribute("data-theme");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBeNull();
  });
});

describe("Appearance in the AccountMenu", () => {
  it("is a radio group of Automatic, Light and Dark, with Automatic chosen first", async () => {
    const { container } = render(<AccountMenu {...account} />);
    const group = screen.getByRole("group", { name: "Appearance" });
    const radios = within(group).getAllByRole("radio");
    expect(radios.map((r) => (r as HTMLInputElement).value)).toEqual(["auto", "light", "dark"]);
    expect(within(group).getByRole("radio", { name: /Automatic/ })).toBeChecked();
    expect(within(group).getByRole("radio", { name: "Light" })).not.toBeChecked();
    // It sits above Sign Out.
    const signOut = container.querySelector(".sa-account-menu__signout")!;
    expect(group.compareDocumentPosition(signOut) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(await axeViolations(container)).toEqual([]);
  });
  it("remembers Dark on this device and puts it on the html element", () => {
    render(<AccountMenu {...account} />);
    fireEvent.click(screen.getByRole("radio", { name: "Dark" }));
    expect(html).toHaveAttribute("data-theme", "dark");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");
    expect(screen.getByRole("radio", { name: "Dark" })).toBeChecked();
    fireEvent.click(screen.getByRole("radio", { name: /Automatic/ }));
    expect(html).not.toHaveAttribute("data-theme");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBeNull();
  });
  it("shows the stored choice and applies it when the app left out the head script", () => {
    localStorage.setItem(THEME_STORAGE_KEY, "light");
    render(<AccountMenu {...account} />);
    expect(screen.getByRole("radio", { name: "Light" })).toBeChecked();
    expect(html).toHaveAttribute("data-theme", "light");
    expect(html).toHaveAttribute("data-sa-appearance");
  });
  it("keeps two copies on one page in step", () => {
    render(
      <>
        <AppearanceChoice legend="First" />
        <AppearanceChoice legend="Second" />
      </>,
    );
    const first = screen.getByRole("group", { name: "First" });
    const second = screen.getByRole("group", { name: "Second" });
    fireEvent.click(within(first).getByRole("radio", { name: "Light" }));
    expect(within(second).getByRole("radio", { name: "Light" })).toBeChecked();
  });
  it("follows a choice made in another tab", () => {
    render(<AppearanceChoice />);
    act(() => {
      localStorage.setItem(THEME_STORAGE_KEY, "dark");
      window.dispatchEvent(new StorageEvent("storage", { key: THEME_STORAGE_KEY }));
    });
    expect(html).toHaveAttribute("data-theme", "dark");
    expect(screen.getByRole("radio", { name: "Dark" })).toBeChecked();
  });
  it("can be left out with appearance={false}", () => {
    render(<AccountMenu {...account} appearance={false} />);
    expect(screen.queryByRole("group", { name: "Appearance" })).toBeNull();
  });
  it("renders on the server with no script and Automatic chosen", () => {
    const markup = renderToStaticMarkup(<AccountMenu {...account} />);
    expect(markup).not.toMatch(/<script/i);
    expect(markup).toMatch(/<fieldset class="sa-appearance sa-account-menu__appearance">/);
    expect(markup).toMatch(/<input[^>]*checked=""[^>]*value="auto"/);
  });
});

describe("Appearance radio buttons meet 3:1 in both themes", () => {
  // Light values from tokens.css; dark values from theme-dark.css's panel set.
  const pairs: [string, string, string][] = [
    ["light: empty circle on the menu", "#7B8090", "#FFFFFF"],
    ["light: empty circle on hover", "#7B8090", "#F0F2F7"],
    ["light: chosen circle and focus ring on the chosen row", "#3D5C93", "#E9EDF5"],
    ["dark: empty circle on the menu", "#9A9CAA", "#28265C"],
    ["dark: empty circle on hover", "#9A9CAA", "#1C4270"],
    ["dark: chosen circle and focus ring on the chosen row", "#FFC62E", "#3D5C93"],
  ];
  for (const [what, fg, bg] of pairs) it(what, () => expect(contrast(fg, bg)).toBeGreaterThanOrEqual(3));
  it("dark: words on the chosen row reach 4.5:1", () => expect(contrast("#DCDDF0", "#3D5C93")).toBeGreaterThanOrEqual(4.5));
});
