import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { IconButton } from "../src/components/IconButton/IconButton";
import { SectionHeading } from "../src/components/IconButton/SectionHeading";
import { LinkMenu } from "../src/components/LinkMenu/LinkMenu";
import { PhoneTabs } from "../src/components/PhoneTabs/PhoneTabs";
import { PlaceList } from "../src/components/PlaceList/PlaceList";
import { Toolbar } from "../src/components/Toolbar/Toolbar";
import { TopBar } from "../src/components/TopBar/TopBar";
import { IconCalendar, IconPeople } from "../src/icons/icons";
import { axeViolations } from "./axe";

const items = [
  { key: "teams", label: "Teams", href: "#teams", icon: IconPeople },
  {
    key: "roles",
    label: "Roles",
    href: "#roles",
    icon: IconCalendar,
    pages: [
      { key: "approvals", label: "Approvals", href: "#approvals" },
      { key: "terms", label: "Terms", href: "#terms" },
    ],
  },
  { key: "admin", label: "Admin", href: "#admin", pages: [{ key: "people", label: "People", href: "#admin-people" }] },
];

describe("TopBar drop-downs", () => {
  it("makes two or more pages a details drop-down, marked when you're on one of them", async () => {
    const { container } = render(<TopBar appName="National Directory" items={items} current="terms" />);
    const drop = container.querySelector<HTMLDetailsElement>("details.sa-topbar__drop")!;
    expect(drop).toHaveClass("sa-topbar__drop--current");
    expect(drop.querySelector("summary")).toHaveTextContent("Roles, you're here");
    expect(within(drop).getByRole("link", { name: "Terms" })).toHaveAttribute("aria-current", "page");
    expect(within(drop).getByRole("link", { name: "Approvals" })).not.toHaveAttribute("aria-current");
    expect(await axeViolations(container)).toEqual([]);
  });
  it("makes a group with one page a plain link to that page", () => {
    render(<TopBar appName="National Directory" items={items} current="people" />);
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(within(nav).getByRole("link", { name: "Admin" })).toHaveAttribute("href", "#admin-people");
    expect(within(nav).getByRole("link", { name: "Admin" })).toHaveAttribute("aria-current", "page");
  });
  it("closes on Escape and gives focus back to the word", () => {
    const { container } = render(<TopBar appName="National Directory" items={items} />);
    const drop = container.querySelector<HTMLDetailsElement>("details.sa-topbar__drop")!;
    drop.open = true;
    fireEvent.keyDown(document, { key: "Escape" });
    expect(drop.open).toBe(false);
    expect(document.activeElement).toBe(drop.querySelector("summary"));
  });
});

describe("PhoneTabs with a drop-down", () => {
  it("makes the drop-down one tab, current on any of its pages, adding up their counts", () => {
    render(<PhoneTabs items={items} current="approvals" badge={{ approvals: 3, terms: 1 }} />);
    const roles = screen.getByRole("link", { name: /Roles/ });
    expect(roles).toHaveAttribute("href", "#roles");
    expect(roles).toHaveAttribute("aria-current", "page");
    expect(roles).toHaveTextContent("4");
  });
});

describe("LinkMenu", () => {
  it("is a details list of links that can download", async () => {
    const { container } = render(
      <LinkMenu label="Download" items={[{ href: "/a.xlsx", label: "Excel spreadsheet", download: true }, { href: "/a.pdf", label: "PDF", download: "2027.pdf" }]} />,
    );
    expect(container.querySelector("details > summary")).toHaveTextContent("Download");
    expect(screen.getByRole("link", { name: "Excel spreadsheet" })).toHaveAttribute("download", "");
    expect(screen.getByRole("link", { name: "PDF" })).toHaveAttribute("download", "2027.pdf");
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("Toolbar", () => {
  it("puts two buttons a row on a phone, and Filters beside a single action", () => {
    const { container, rerender } = render(<Toolbar><a href="#x">X</a><a href="#y">Y</a></Toolbar>);
    expect(container.querySelector<HTMLElement>(".sa-toolbar")!.style.getPropertyValue("--sa-toolbar-cols")).toBe("2");
    rerender(<Toolbar filters={<div />}><a href="#x">X</a></Toolbar>);
    expect(container.querySelector<HTMLElement>(".sa-toolbar")!.style.getPropertyValue("--sa-toolbar-cols")).toBe("2");
    expect(container.querySelector(".sa-toolbar--pair")).not.toBeNull();
    rerender(<Toolbar><a href="#x">X</a></Toolbar>);
    expect(container.querySelector<HTMLElement>(".sa-toolbar")!.style.getPropertyValue("--sa-toolbar-cols")).toBe("1");
  });
});

describe("PlaceList, IconButton and SectionHeading", () => {
  it("lists places with counts read out, and names icon buttons", async () => {
    const { container } = render(
      <>
        <SectionHeading title="Members">
          <IconButton label="Add person" icon={IconPeople} href="#add" />
        </SectionHeading>
        <PlaceList label="Roles" current="terms" groups={[{ label: "Appointments", places: [{ key: "approvals", label: "Approvals", href: "#a", count: 3 }, { key: "terms", label: "Terms", href: "#t" }] }]} />
      </>,
    );
    expect(screen.getByRole("link", { name: "Add person" })).toHaveAttribute("href", "#add");
    expect(screen.getByRole("link", { name: /Approvals/ })).toHaveTextContent("3 waiting");
    expect(screen.getByRole("link", { name: /Terms/ })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("heading", { name: "Members", level: 2 })).toBeInTheDocument();
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("One place, no tabs", () => {
  it("renders no tab bar for one place, and keeps the word in the TopBar on phones", () => {
    const help = [{ key: "help", label: "Help", href: "#help" }];
    const { container } = render(
      <div>
        <TopBar appName="Email Signature Generator" items={help} />
        <PhoneTabs items={help} />
      </div>,
    );
    expect(container.querySelector(".sa-phonetabs")).toBeNull();
    expect(container.querySelector(".sa-topbar__nav--single")).not.toBeNull();
  });
  it("shows tabs from two places", () => {
    const two = [
      { key: "help", label: "Help", href: "#help" },
      { key: "admin", label: "Admin", href: "#admin" },
    ];
    const { container } = render(<PhoneTabs items={two} />);
    expect(container.querySelectorAll(".sa-phonetabs a")).toHaveLength(2);
  });
});
