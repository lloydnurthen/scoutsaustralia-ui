import { fireEvent, render, screen, within } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { AccountPanel } from "../src/components/AccountPanel/AccountPanel";
import { ActionMenu } from "../src/components/ActionMenu/ActionMenu";
import { ManageMenu } from "../src/components/ManageMenu/ManageMenu";
import { PhoneTabs } from "../src/components/PhoneTabs/PhoneTabs";
import { TopBar } from "../src/components/TopBar/TopBar";
import { IconCalendar } from "../src/icons/icons";
import { axeViolations } from "./axe";

const nav = [
  { label: "Events", href: "#events", current: true, icon: IconCalendar },
  { label: "Manage", href: "#manage" },
];

describe("TopBar", () => {
  it("links home with the app name first, marks the current page and has no axe problems", async () => {
    const { container } = render(<TopBar appName="Campfire" nav={nav} account={{ name: "Jordan Ellis", initials: "JE" }} />);
    expect(screen.getByRole("link", { name: "Campfire, Scouts Australia, home" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Events" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Manage" })).not.toHaveAttribute("aria-current");
    const account = screen.getByRole("button", { name: "JE, your account, Jordan Ellis" });
    expect(account).toHaveAttribute("aria-haspopup", "dialog");
    expect(account).toHaveAttribute("aria-expanded", "false");
    expect(container.querySelector("img")).toHaveAttribute("alt", "");
    expect(await axeViolations(container)).toEqual([]);
  });
  it("shows Sign In when signed out", () => {
    render(<TopBar appName="Campfire" account={null} signInHref="/sign-in" />);
    expect(screen.getByRole("link", { name: "Sign In" })).toHaveAttribute("href", "/sign-in");
  });
});

describe("PhoneTabs", () => {
  it("is a navigation of links with the current tab marked", async () => {
    const { container } = render(<PhoneTabs items={nav} />);
    const tabs = screen.getByRole("navigation", { name: "Main" });
    expect(within(tabs).getByRole("link", { name: "Events" })).toHaveAttribute("aria-current", "page");
    expect(await axeViolations(container)).toEqual([]);
  });
});

function PanelHarness({ onSignOut = () => {} }: { onSignOut?: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        JE
      </button>
      <AccountPanel
        open={open}
        onClose={() => setOpen(false)}
        name="Jordan Ellis"
        email="jordan.ellis@example.org"
        initials="JE"
        links={[{ label: "My profile", description: "Your details", href: "#profile" }]}
        onSignOut={onSignOut}
      />
    </>
  );
}

describe("AccountPanel", () => {
  it("opens as a labelled modal dialog with focus on Close, and Escape returns focus", async () => {
    const { container } = render(<PanelHarness />);
    const opener = screen.getByRole("button", { name: "JE" });
    opener.focus();
    fireEvent.click(opener);
    const dialog = screen.getByRole("dialog", { name: "Jordan Ellis" });
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(screen.getByRole("button", { name: "Close" })).toHaveFocus();
    expect(await axeViolations(container)).toEqual([]);
    fireEvent.keyDown(dialog, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(opener).toHaveFocus();
  });
  it("keeps Tab inside the panel", () => {
    render(<PanelHarness />);
    fireEvent.click(screen.getByRole("button", { name: "JE" }));
    const dialog = screen.getByRole("dialog");
    const signOut = screen.getByRole("button", { name: "Sign Out" });
    signOut.focus();
    fireEvent.keyDown(dialog, { key: "Tab" });
    expect(screen.getByRole("button", { name: "Close" })).toHaveFocus();
    fireEvent.keyDown(dialog, { key: "Tab", shiftKey: true });
    expect(signOut).toHaveFocus();
  });
});

describe("ManageMenu", () => {
  const sections = [
    { label: "Your events", areas: [{ label: "Overview", href: "#overview" }] },
    {
      label: "Wattle Creek Jamboree",
      areas: [
        { label: "People", links: [{ label: "Applications", href: "#apps", current: true, count: 4 }] },
        { label: "Money", links: [{ label: "Refunds", href: "#refunds", count: 2 }, { label: "Payments", href: "#pay", count: 1 }] },
      ],
    },
  ];
  it("opens only the current area, shows folded totals, and toggles", async () => {
    const { container } = render(<ManageMenu sections={sections} />);
    expect(screen.getByRole("heading", { name: "Wattle Creek Jamboree" })).toBeInTheDocument();
    const people = screen.getByRole("button", { name: "People" });
    const money = screen.getByRole("button", { name: "Money, 3 waiting" });
    expect(people).toHaveAttribute("aria-expanded", "true");
    expect(money).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByRole("link", { name: "Applications, 4 waiting" })).toHaveAttribute("aria-current", "page");
    expect(screen.queryByRole("link", { name: /Refunds/ })).toBeNull();
    fireEvent.click(money);
    expect(screen.getByRole("link", { name: "Refunds, 2 waiting" })).toBeVisible();
    expect(screen.queryByRole("button", { name: "Overview" })).toBeNull();
    expect(screen.getByRole("link", { name: "Overview" })).toBeInTheDocument();
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("ActionMenu", () => {
  const make = () => {
    const edit = vi.fn();
    const remove = vi.fn();
    render(
      <ActionMenu
        label="Actions"
        items={[
          { label: "Edit Event", onSelect: edit },
          { label: "Copy Link", onSelect: () => {} },
          { label: "Cancel Event", onSelect: remove, danger: true },
        ]}
      />,
    );
    return { edit, remove, button: screen.getByRole("button", { name: "Actions" }) };
  };
  it("opens on the first item, moves with arrows, Home and End, and Escape returns focus", async () => {
    const { button } = make();
    expect(button).toHaveAttribute("aria-haspopup", "menu");
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    const menu = screen.getByRole("menu", { name: "Actions" });
    const items = within(menu).getAllByRole("menuitem");
    expect(items[0]).toHaveFocus();
    fireEvent.keyDown(menu, { key: "ArrowDown" });
    expect(items[1]).toHaveFocus();
    fireEvent.keyDown(menu, { key: "End" });
    expect(items[2]).toHaveFocus();
    fireEvent.keyDown(menu, { key: "ArrowDown" });
    expect(items[0]).toHaveFocus();
    fireEvent.keyDown(menu, { key: "ArrowUp" });
    expect(items[2]).toHaveFocus();
    fireEvent.keyDown(menu, { key: "Home" });
    expect(items[0]).toHaveFocus();
    expect(await axeViolations(document.body)).toEqual([]);
    fireEvent.keyDown(menu, { key: "Escape" });
    expect(screen.queryByRole("menu")).toBeNull();
    expect(button).toHaveFocus();
  });
  it("ArrowUp on the button opens on the last item; choosing runs the action and closes", () => {
    const { button, remove } = make();
    fireEvent.keyDown(button, { key: "ArrowUp" });
    const last = screen.getByRole("menuitem", { name: "Cancel Event" });
    expect(last).toHaveFocus();
    fireEvent.click(last);
    expect(remove).toHaveBeenCalledOnce();
    expect(screen.queryByRole("menu")).toBeNull();
  });
  it("closes on a tap outside", () => {
    const { button } = make();
    fireEvent.click(button);
    fireEvent.pointerDown(document.body);
    expect(screen.queryByRole("menu")).toBeNull();
  });
});
