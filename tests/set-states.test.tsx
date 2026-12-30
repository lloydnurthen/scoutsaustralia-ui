import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AccountMenu } from "../src/components/AccountMenu/AccountMenu";
import { ActionMenu } from "../src/components/ActionMenu/ActionMenu";
import { AppSwitcher } from "../src/components/AppSwitcher/AppSwitcher";
import { Checkbox } from "../src/components/Choices/Choices";
import { EmptyState } from "../src/components/EmptyState/EmptyState";
import { ChosenImage, FileRow, FileUpload } from "../src/components/FileUpload/FileUpload";
import { FilterPill } from "../src/components/FilterPills/FilterPills";
import { IconButton } from "../src/components/IconButton/IconButton";
import { Notice } from "../src/components/Notice/Notice";
import { SearchField } from "../src/components/SearchField/SearchField";
import { SegmentedSwitch } from "../src/components/SegmentedSwitch/SegmentedSwitch";
import { Select } from "../src/components/Select/Select";
import { Table } from "../src/components/Table/Table";
import { Tabs } from "../src/components/Tabs/Tabs";
import { TextField } from "../src/components/TextField/TextField";
import { StaticToast } from "../src/components/Toast/Toast";
import { IconEdit, IconFilter } from "../src/icons/icons";
import { TopBar } from "../src/components/TopBar/TopBar";
import { axeViolations } from "./axe";

/** States the shared component set shows that aren't covered in the tests for each part. */
describe("States from the shared component set", () => {
  it("groups a menu, ticks what's chosen and ignores a disabled item", async () => {
    const onSelect = vi.fn();
    const { container } = render(
      <ActionMenu
        label="View"
        items={[
          { group: "Sort by", label: "Newest first", chosen: true, onSelect },
          { group: "Sort by", label: "Name", chosen: false, onSelect },
          { group: "Show", label: "Past events", disabled: true, onSelect },
        ]}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "View" }));
    const sort = screen.getByRole("group", { name: "Sort by" });
    expect(within(sort).getByRole("menuitemradio", { name: "Newest first" })).toHaveAttribute("aria-checked", "true");
    expect(within(sort).getByRole("menuitemradio", { name: "Newest first" })).toHaveFocus();
    fireEvent.click(screen.getByRole("menuitem", { name: "Past events" }));
    expect(onSelect).not.toHaveBeenCalled();
    expect(await axeViolations(container)).toEqual([]);
  });

  it("passes over a disabled tab with the arrow keys", () => {
    render(
      <Tabs
        label="Views"
        tabs={[
          { id: "a", label: "Leaders", content: "A" },
          { id: "b", label: "Payments", content: "B", disabled: true },
          { id: "c", label: "Medical", content: "C" },
        ]}
      />,
    );
    fireEvent.keyDown(screen.getByRole("tab", { name: "Leaders" }), { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "Medical" })).toHaveAttribute("aria-selected", "true");
    fireEvent.click(screen.getByRole("tab", { name: "Payments" }));
    expect(screen.getByRole("tab", { name: "Medical" })).toHaveAttribute("aria-selected", "true");
  });

  it("clears a compact search and tells the app", () => {
    const onChange = vi.fn();
    render(<SearchField compact label="Search events" defaultValue="camp" action={{ label: "Filters", icon: IconFilter, onClick: () => {} }} onChange={(e) => onChange(e.target.value)} />);
    expect(screen.queryByRole("button", { name: "Filters" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(onChange).toHaveBeenCalledWith("");
    expect(screen.getByRole("searchbox")).toHaveValue("");
    expect(screen.getByRole("searchbox")).toHaveFocus();
    expect(screen.getByRole("button", { name: "Filters" })).toBeInTheDocument();
  });

  it("counts a text field only when asked", () => {
    const { rerender } = render(<TextField label="Short title" maxLength={60} showCount defaultValue="Autumn camp" />);
    const box = screen.getByRole("textbox");
    expect(box).toHaveAccessibleDescription("11 of 60 characters");
    fireEvent.change(box, { target: { value: "Camp" } });
    expect(box).toHaveAccessibleDescription("4 of 60 characters");
    rerender(<TextField label="Postcode" maxLength={4} />);
    expect(screen.getByRole("textbox")).not.toHaveAccessibleDescription();
  });

  it("shows how each file is going and what went wrong", async () => {
    const onRemove = vi.fn();
    const { container } = render(
      <ul>
        <FileRow name="Hike photo.jpg" image progress={64} onRemove={onRemove} />
        <FileRow name="Map.tiff" image error="Not uploaded. Choose a PDF, JPG or PNG." />
      </ul>,
    );
    expect(screen.getByRole("progressbar", { name: "Uploading Hike photo.jpg" })).toHaveAttribute("aria-valuenow", "64");
    expect(screen.getByText("Not uploaded. Choose a PDF, JPG or PNG.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Remove Hike photo.jpg" }));
    expect(onRemove).toHaveBeenCalledOnce();
    expect(await axeViolations(container)).toEqual([]);
  });

  it("feeds an upload's state into FileUpload's own list", () => {
    render(<FileUpload label="Photos" stateOf={() => ({ progress: 20 })} />);
    fireEvent.change(document.querySelector("input[type=file]")!, { target: { files: [new File(["x"], "a.png", { type: "image/png" })] } });
    expect(screen.getByText("Uploading, 20%")).toBeInTheDocument();
  });

  it("shows a chosen picture, but never from a data: or javascript: address", () => {
    const { rerender } = render(<ChosenImage src="blob:https://example.org/1" alt="A campsite" />);
    expect(screen.getByRole("img", { name: "A campsite" })).toBeInTheDocument();
    for (const src of ["data:image/svg+xml,x", "javascript:alert(1)", "http://example.org/a.png", "//example.org/a.png"]) {
      rerender(<ChosenImage src={src} alt="A campsite" />);
      expect(screen.queryByRole("img")).toBeNull();
    }
  });

  it("puts the empty state in a table's place, and says when rows are loading", async () => {
    const props = { caption: "Applications", columns: [{ key: "name", header: "Name" }], rows: [], rowKey: () => "" };
    const { container, rerender } = render(<Table {...props} empty={<EmptyState heading="No applications yet" />} />);
    expect(screen.queryByRole("table")).toBeNull();
    expect(screen.getByRole("region", { name: "Applications" })).toHaveTextContent("No applications yet");
    rerender(<Table {...props} loading empty={<EmptyState heading="No applications yet" />} />);
    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Loading");
    expect(await axeViolations(container)).toEqual([]);
  });

  it("marks All Scout Apps on the home page, and offers sign in when signed out", () => {
    render(<AppSwitcher from="name" current="all" defaultOpen signInHref="/sign-in" groups={[{ label: "For everyone", apps: [{ name: "Logo Maker", href: "/logos" }] }]} />);
    expect(screen.getByRole("link", { name: "All Scout Apps" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Sign in to see your apps" })).toHaveAttribute("href", "/sign-in");
  });

  it("has disabled, mixed, loading and grouped states that say so to screen readers", async () => {
    const { container } = render(
      <>
        <SegmentedSwitch label="Events" current="a" disabled options={[{ key: "a", label: "Upcoming", href: "?a" }, { key: "b", label: "Past", href: "?b" }]} />
        <Checkbox label="Every Section" mixed />
        <IconButton label="Saving" icon={IconEdit} loading />
        <FilterPill label="Place" disabled>
          x
        </FilterPill>
        <Select label="Role" options={[{ group: "Youth", value: "c", label: "Cub Scouts" }, { group: "Adults", value: "l", label: "Leaders" }]} />
      </>,
    );
    expect(screen.getByRole("link", { name: "Past" })).toHaveAttribute("aria-disabled", "true");
    expect(screen.getByRole("link", { name: "Past" })).not.toHaveAttribute("href");
    expect(screen.getByRole("checkbox")).toBePartiallyChecked();
    expect(screen.getByRole("button", { name: "Saving" })).toHaveAttribute("aria-busy", "true");
    expect(screen.getByRole("button", { name: "Place" })).toBeDisabled();
    expect(screen.getByRole("group", { name: "Adults" })).toHaveTextContent("Leaders");
    expect(await axeViolations(container)).toEqual([]);
  });

  it("keeps a plain toast to its words, and a neutral notice quiet", () => {
    const { container } = render(
      <>
        <StaticToast tone="info" message="Changes saved" closeHref="/" />
        <Notice tone="neutral">Applications close on 5 March 2027.</Notice>
      </>,
    );
    expect(container.querySelector(".sa-toast__message")).toHaveTextContent(/^Changes saved$/);
    expect(container.querySelector(".sa-notice--neutral")).not.toHaveAttribute("role");
  });

  it("says how many are waiting on a page in a top bar drop-down", () => {
    const pages = [{ key: "approvals", label: "Approvals", href: "/approvals", count: 4 }, { key: "terms", label: "Terms", href: "/terms", count: 0 }];
    const { container } = render(<TopBar appName="National Directory" items={[{ key: "roles", label: "Roles", href: "/roles", pages }]} />);
    const links = container.querySelectorAll(".sa-topbar__panel a");
    expect(links[0]).toHaveAccessibleName("Approvals, 4 waiting");
    expect(links[1]).toHaveAccessibleName("Terms");
  });

  it("can show the person's name on the account button", () => {
    const { container } = render(<AccountMenu showName name="Sam Okafor" email="sam@example.org" signOutAction="/sign-out" />);
    expect(container.querySelector("summary")).toHaveTextContent("Your account, Sam Okafor");
  });
});
