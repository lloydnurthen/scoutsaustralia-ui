import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Avatar, initialsFrom } from "../src/components/Avatar/Avatar";
import { Card, CardGrid } from "../src/components/Card/Card";
import { Filters } from "../src/components/Filters/Filters";
import { Pagination, ShowMore } from "../src/components/Pagination/Pagination";
import { PersonChipList } from "../src/components/PersonChip/PersonChip";
import { Pill } from "../src/components/Pill/Pill";
import { Tabs } from "../src/components/Tabs/Tabs";
import { axeViolations } from "./axe";

describe("Pill and Avatar", () => {
  it("pills are words", () => {
    render(<Pill tone="error">Declined</Pill>);
    expect(screen.getByText("Declined")).toHaveClass("sa-pill--error");
  });
  it("initials come from the first and last names", () => {
    expect(initialsFrom("Jordan Ellis")).toBe("JE");
    expect(initialsFrom("  sam  okafor whitlock ")).toBe("SW");
    expect(initialsFrom("Avery")).toBe("A");
  });
  it("an avatar is a named image unless decorative", async () => {
    const { container } = render(
      <>
        <Avatar name="Jordan Ellis" />
        <Avatar name="Avery Nguyen" decorative />
      </>,
    );
    expect(screen.getByRole("img", { name: "Jordan Ellis" })).toHaveTextContent("JE");
    expect(screen.queryByRole("img", { name: "Avery Nguyen" })).toBeNull();
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("PersonChipList", () => {
  it("names each remove button after the person", async () => {
    const onRemove = vi.fn();
    const { container } = render(
      <PersonChipList label="Leaders chosen" people={[{ id: "a", name: "Avery Nguyen" }, { id: "b", name: "Riley Tanaka" }]} onRemove={onRemove} />,
    );
    const list = screen.getByRole("list", { name: "Leaders chosen" });
    expect(within(list).getAllByRole("listitem")).toHaveLength(2);
    fireEvent.click(screen.getByRole("button", { name: "Remove Riley Tanaka" }));
    expect(onRemove).toHaveBeenCalledWith("b");
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("Filters", () => {
  it("has a labelled region, a toggle that controls the fields, Clear filters and a result count", async () => {
    const onClear = vi.fn();
    const { container } = render(
      <Filters label="Filter applications" activeCount={2} onClear={onClear} resultText="18 applications">
        <label>
          Name <input />
        </label>
      </Filters>,
    );
    expect(screen.getByRole("region", { name: "Filter applications" })).toBeInTheDocument();
    const details = container.querySelector("details.sa-filters__drop") as HTMLDetailsElement;
    const toggle = details.querySelector("summary")!;
    expect(toggle).toHaveTextContent("Filters(2 set)");
    details.open = true;
    fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
    expect(onClear).toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent("18 applications");
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("Pagination", () => {
  it("shows first, last and neighbours with gaps, marks the current page, and links Previous and Next", async () => {
    const { container } = render(<Pagination numbers page={6} pageCount={12} hrefFor={(p) => `?page=${p}`} />);
    const nav = screen.getByRole("navigation", { name: "Pages" });
    const numbers = within(nav)
      .getAllByRole("link", { name: /^Page \d+$/ })
      .map((a) => a.textContent);
    expect(numbers).toEqual(["1", "5", "6", "7", "12"]);
    expect(screen.getByRole("link", { name: "Page 6" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Previous page" })).toHaveAttribute("href", "?page=5");
    expect(screen.getByRole("link", { name: "Next page" })).toHaveAttribute("href", "?page=7");
    expect(screen.getByText("Page 6 of 12")).toBeInTheDocument();
    expect(await axeViolations(container)).toEqual([]);
  });
  it("shows only where you are unless numbers are asked for", () => {
    render(<Pagination page={6} pageCount={12} hrefFor={(p) => `?page=${p}`} />);
    expect(screen.queryByRole("link", { name: "Page 7" })).toBeNull();
    expect(screen.getByText("Page 6 of 12")).toBeInTheDocument();
  });
  it("counts what's showing and drops Show more once it's all there", () => {
    const { rerender } = render(<ShowMore shown={24} total={86} things="events" href="?show=48" />);
    expect(screen.getByRole("status")).toHaveTextContent("24 of 86 events");
    expect(screen.getByRole("link", { name: "Show more events" })).toHaveAttribute("href", "?show=48");
    rerender(<ShowMore shown={86} total={86} things="events" href="?show=48" />);
    expect(screen.queryByRole("link")).toBeNull();
  });
  it("leaves out Previous on the first page and shows nothing for one page", () => {
    const { rerender } = render(<Pagination page={1} pageCount={3} hrefFor={(p) => `#${p}`} />);
    expect(screen.queryByRole("link", { name: "Previous page" })).toBeNull();
    rerender(<Pagination page={1} pageCount={1} hrefFor={(p) => `#${p}`} />);
    expect(screen.queryByRole("navigation")).toBeNull();
  });
});

describe("Tabs", () => {
  const tabs = [
    { id: "a", label: "Applications", count: 3, content: <p>Apps</p> },
    { id: "b", label: "Leaders", content: <p>Leaders here</p> },
    { id: "c", label: "Patrols", content: <p>Patrols here</p> },
  ];
  it("follows the tabs pattern with arrows, Home and End", async () => {
    const onChange = vi.fn();
    const { container } = render(<Tabs label="Event views" tabs={tabs} onChange={onChange} />);
    const list = screen.getByRole("tablist", { name: "Event views" });
    const [a, b, c] = within(list).getAllByRole("tab");
    expect(a).toHaveAttribute("aria-selected", "true");
    expect(b).toHaveAttribute("tabindex", "-1");
    expect(screen.getByRole("tabpanel", { name: /Applications/ })).toHaveTextContent("Apps");
    a!.focus();
    fireEvent.keyDown(list, { key: "ArrowRight" });
    expect(b).toHaveFocus();
    expect(b).toHaveAttribute("aria-selected", "true");
    expect(onChange).toHaveBeenLastCalledWith("b");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Leaders here");
    fireEvent.keyDown(list, { key: "End" });
    expect(c).toHaveFocus();
    fireEvent.keyDown(list, { key: "ArrowRight" });
    expect(a).toHaveFocus();
    fireEvent.keyDown(list, { key: "ArrowLeft" });
    expect(c).toHaveFocus();
    fireEvent.keyDown(list, { key: "Home" });
    expect(a).toHaveFocus();
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("Card", () => {
  it("starts with a heading, and a linked card has one link named by its heading", async () => {
    const { container } = render(
      <CardGrid>
        <Card title="Medical details">
          <p>Two conditions recorded.</p>
        </Card>
        <Card title="Wattle Creek Jamboree" href="#jamboree" level={3}>
          <p>3 to 12 January 2027</p>
        </Card>
      </CardGrid>,
    );
    expect(screen.getByRole("heading", { level: 2, name: "Medical details" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Wattle Creek Jamboree" })).toBeInTheDocument();
    expect(screen.getAllByRole("link")).toHaveLength(1);
    expect(screen.getByRole("link", { name: "Wattle Creek Jamboree" })).toHaveAttribute("href", "#jamboree");
    expect(await axeViolations(container)).toEqual([]);
  });
});
