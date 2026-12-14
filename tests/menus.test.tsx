import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AccountMenu } from "../src/components/AccountMenu/AccountMenu";
import { Breadcrumbs } from "../src/components/Breadcrumbs/Breadcrumbs";
import { Footer } from "../src/components/Footer/Footer";
import { ActionMenu } from "../src/components/ActionMenu/ActionMenu";
import { ManageMenu } from "../src/components/ManageMenu/ManageMenu";
import { PhoneTabs } from "../src/components/PhoneTabs/PhoneTabs";
import { SegmentedSwitch } from "../src/components/SegmentedSwitch/SegmentedSwitch";
import { Tag } from "../src/components/Tag/Tag";
import { TopBar } from "../src/components/TopBar/TopBar";
import { IconCalendar } from "../src/icons/icons";
import { axeViolations } from "./axe";

const items = [
  { key: "events", label: "Events", href: "#events", icon: IconCalendar },
  { key: "manage", label: "Manage", href: "#manage" },
];
const account = {
  name: "Jordan Ellis",
  email: "jordan.ellis@example.org",
  links: [{ href: "#profile", title: "My profile", detail: "Your details and Scout Group" }],
  signOutAction: "/sign-out",
};

describe("TopBar", () => {
  it("starts with a skip link, links home, marks the current page and has no axe problems", async () => {
    const { container } = render(<TopBar appName="Campfire" items={items} current="events" account={account} />);
    const links = container.querySelectorAll("a, summary");
    expect(links[0]).toHaveTextContent("Skip to content");
    expect(links[0]).toHaveAttribute("href", "#main");
    expect(screen.getByRole("link", { name: "Campfire, Scouts Australia, home" })).toHaveAttribute("href", "/");
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(within(nav).getByRole("link", { name: "Events" })).toHaveAttribute("aria-current", "page");
    expect(within(nav).getByRole("link", { name: "Manage" })).not.toHaveAttribute("aria-current");
    expect(container.querySelector("header")).not.toBeNull();
    expect(container.querySelector(".sa-topbar__logo")).toHaveAttribute("alt", "");
    expect(await axeViolations(container)).toEqual([]);
  });
  it("shows Sign In as a plain link when signed out", () => {
    render(<TopBar appName="Campfire" account={null} signInHref="/sign-in" />);
    expect(screen.getByRole("link", { name: "Sign In" })).toHaveAttribute("href", "/sign-in");
    expect(document.querySelector("details")).toBeNull();
  });
});

describe("AccountMenu", () => {
  it("is a details disclosure with a labelled summary, links and a Sign Out form", async () => {
    const { container } = render(<AccountMenu {...account} />);
    const details = container.querySelector("details")!;
    const summary = details.querySelector("summary")!;
    expect(summary).toHaveAttribute("aria-label", "Your account, Jordan Ellis, JE");
    expect(summary.querySelector(".sa-avatar__initials")).toHaveTextContent("JE");
    const form = details.querySelector("form")!;
    expect(form).toHaveAttribute("method", "post");
    expect(form).toHaveAttribute("action", "/sign-out");
    expect(within(form).getByRole("button", { name: "Sign Out" })).toHaveAttribute("type", "submit");
    details.open = true;
    expect(screen.getByRole("link", { name: /My profile/ })).toHaveAttribute("href", "#profile");
    expect(await axeViolations(container)).toEqual([]);
  });
  it("closes on Escape and returns focus to the button", () => {
    const { container } = render(<AccountMenu {...account} />);
    const details = container.querySelector("details")!;
    details.open = true;
    fireEvent.keyDown(document, { key: "Escape" });
    expect(details.open).toBe(false);
    expect(details.querySelector("summary")).toHaveFocus();
  });
  it("closes on a tap outside", () => {
    const { container } = render(
      <div>
        <p>Outside</p>
        <AccountMenu {...account} />
      </div>,
    );
    const details = container.querySelector("details")!;
    details.open = true;
    fireEvent.pointerDown(screen.getByText("Outside"));
    expect(details.open).toBe(false);
  });
  it("ignores a photo that isn't https", () => {
    const { container } = render(<AccountMenu {...account} photoUrl="http://photos.example.org/a.jpg" />);
    expect(container.querySelector("img")).toBeNull();
  });
  it("shows an https photo with no referrer", () => {
    const { container } = render(<AccountMenu {...account} photoUrl="https://photos.example.org/a.jpg" />);
    const img = container.querySelector("summary img")!;
    expect(img).toHaveAttribute("alt", "");
    expect(img).toHaveAttribute("referrerpolicy", "no-referrer");
  });
});

describe("PhoneTabs", () => {
  it("is a navigation of links with the current tab marked", async () => {
    const { container } = render(<PhoneTabs items={items} current="events" />);
    const tabs = screen.getByRole("navigation", { name: "Main" });
    expect(within(tabs).getByRole("link", { name: "Events" })).toHaveAttribute("aria-current", "page");
    expect(await axeViolations(container)).toEqual([]);
  });
  it("reads out a count", () => {
    render(<PhoneTabs items={items} current="events" badge={{ manage: 3 }} />);
    expect(screen.getByRole("link", { name: /Manage.*3 new/ })).toBeInTheDocument();
  });
  it("turns the fifth tab into More with six or more places", () => {
    const six = ["a", "b", "c", "d", "e", "f"].map((key) => ({ key, label: key.toUpperCase(), href: `#${key}` }));
    render(<PhoneTabs items={six} current="f" moreHref="/more" />);
    const links = within(screen.getByRole("navigation")).getAllByRole("link");
    expect(links).toHaveLength(5);
    expect(links[4]).toHaveTextContent("More");
    expect(links[4]).toHaveAttribute("href", "/more");
    expect(links[4]).toHaveAttribute("aria-current", "page");
  });
});

describe("Tag", () => {
  it("shows its words, with an optional fuller label for screen readers", () => {
    const { container } = render(<Tag tone="success" srLabel="Status: approved">Approved</Tag>);
    expect(container.firstChild).toHaveClass("sa-tag", "sa-tag--success");
    expect(screen.getByText("Status: approved")).toHaveClass("sa-visually-hidden");
  });
});

describe("SegmentedSwitch", () => {
  it("is a labelled nav of links, never a tab list", async () => {
    const { container } = render(
      <SegmentedSwitch
        label="Events to show"
        current="past"
        options={[
          { key: "upcoming", label: "Upcoming", href: "?view=upcoming" },
          { key: "past", label: "Past", href: "?view=past" },
        ]}
      />,
    );
    const nav = screen.getByRole("navigation", { name: "Events to show" });
    expect(within(nav).getByRole("link", { name: "Past" })).toHaveAttribute("aria-current", "page");
    expect(screen.queryByRole("tablist")).toBeNull();
    expect(await axeViolations(container)).toEqual([]);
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

describe("Breadcrumbs", () => {
  it("is a labelled nav of the pages above, with a back link to the one just above", async () => {
    const { container } = render(
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Wattle Creek Jamboree", href: "/jamboree" },
        ]}
      />,
    );
    const nav = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(within(nav).getAllByRole("listitem")).toHaveLength(2);
    expect(container.querySelector(".sa-crumbs__back")).toHaveAttribute("href", "/jamboree");
    expect(container.querySelector(".sa-crumbs__back")).toHaveTextContent("Back to Wattle Creek Jamboree");
    expect(await axeViolations(container)).toEqual([]);
  });
  it("renders nothing with no pages above", () => {
    const { container } = render(<Breadcrumbs items={[]} />);
    expect(container.firstChild).toBeNull();
  });
});

describe("Footer", () => {
  it("has the logo, links, Acknowledgement of Country and child safe line", async () => {
    const { container } = render(<Footer links={[{ label: "Privacy", href: "/privacy" }]} note="Campfire is our events platform." />);
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Scouts Australia" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Privacy" })).toHaveAttribute("href", "/privacy");
    expect(screen.getByText(/Traditional Custodians/)).toBeInTheDocument();
    expect(screen.getByText(/child safe organisation/)).toBeInTheDocument();
    expect(await axeViolations(container)).toEqual([]);
  });
});
