import { fireEvent, render, screen, within } from "@testing-library/react";
import { act } from "react";
import { describe, expect, it, vi } from "vitest";
import { CopyField } from "../src/components/CopyField/CopyField";
import { DetailsList } from "../src/components/DetailsList/DetailsList";
import { Filters } from "../src/components/Filters/Filters";
import { PageHeading } from "../src/components/PageHeading/PageHeading";
import { TextArea } from "../src/components/TextArea/TextArea";
import { StaticToast } from "../src/components/Toast/Toast";
import { YearGrid } from "../src/components/YearGrid/YearGrid";
import { axeViolations } from "./axe";

describe("StaticToast", () => {
  it("is announced politely and closes with a link", async () => {
    const { container } = render(<StaticToast message="Meeting saved." closeHref="/meetings/12" />);
    expect(screen.getByRole("status")).toHaveTextContent("Done: Meeting saved.");
    expect(screen.getByRole("link", { name: "Close message" })).toHaveAttribute("href", "/meetings/12");
    expect(await axeViolations(container)).toEqual([]);
  });
  it("uses an alert for errors", () => {
    render(<StaticToast tone="error" message="Not saved." closeHref="/" />);
    expect(screen.getByRole("alert")).toHaveTextContent("Error: Not saved.");
  });
});

describe("TextArea", () => {
  it("links the hint and counts up to its limit", async () => {
    const { container } = render(<TextArea label="Notes" hint="For the committee" maxLength={20} defaultValue="Hello" />);
    const box = screen.getByRole("textbox", { name: "Notes" });
    expect(box.tagName).toBe("TEXTAREA");
    expect(box).toHaveAccessibleDescription("For the committee 5 of 20 characters");
    fireEvent.change(box, { target: { value: "Hello there, friends" } });
    expect(box).toHaveAccessibleDescription("For the committee 20 of 20 characters");
    expect(await axeViolations(container)).toEqual([]);
  });
  it("marks an error", () => {
    render(<TextArea label="Notes" error="Enter a note." />);
    expect(screen.getByRole("textbox", { name: "Notes" })).toHaveAttribute("aria-invalid", "true");
  });
});

describe("PageHeading", () => {
  it("has one h1, the intro and the breadcrumbs", async () => {
    const { container } = render(
      <PageHeading title="Program Committee" eyebrow="PC" intro="Saturday 13 February 2027" crumbs={[{ label: "Calendar", href: "/" }]} />,
    );
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByText("Saturday 13 February 2027")).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: /breadcrumb/i })).toBeInTheDocument();
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("DetailsList", () => {
  it("pairs each label with its value", async () => {
    const { container } = render(<DetailsList items={[{ label: "When", value: "Saturday" }, { label: "Where", value: "Online" }]} />);
    expect(container.querySelectorAll("dt")).toHaveLength(2);
    expect(container.querySelector("dd")).toHaveTextContent("Saturday");
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("CopyField", () => {
  it("shows a read-only link and an action, and Copy only where the browser can copy", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    const { container } = render(
      <CopyField label="All meetings" value="https://example.org/feed.ics" action={{ href: "webcal://example.org/feed.ics", label: "Subscribe", srLabel: "to All meetings" }} />,
    );
    expect(screen.getByRole("textbox", { name: "All meetings" })).toHaveAttribute("readonly");
    expect(screen.getByText("Subscribe").closest("a")).toHaveAttribute("href", "webcal://example.org/feed.ics");
    expect(screen.getByText("Subscribe").closest("a")).toHaveTextContent("Subscribe to All meetings");
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Copy" }));
    });
    expect(writeText).toHaveBeenCalledWith("https://example.org/feed.ics");
    expect(screen.getByRole("button", { name: "Copied" })).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Link copied");
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("YearGrid", () => {
  const groups = [
    {
      label: "Committees",
      rows: [
        {
          key: "pc",
          label: "Program Committee",
          code: "PC",
          entries: [
            { key: "a", month: 3, text: "13 Sat", label: "Program Committee, Saturday 13 March 2027", href: "/m/1", note: "Location TBC" },
            { key: "b", month: 6, text: "5 Sat", label: "Program Committee, Saturday 5 June 2027", href: "/m/2", struck: "Cancelled" },
          ],
        },
        { key: "yc", label: "Youth Council", entries: [] },
      ],
    },
  ];
  it("puts each entry under its month, with the full words for screen readers", async () => {
    const { container } = render(<YearGrid year={2027} groups={groups} label="2027 by committee" rowHeading="Committee" noteKey="* Tentative" />);
    const table = container.querySelector("table")!;
    const row = within(table).getByRole("row", { name: /Program Committee/ });
    const cells = within(row).getAllByRole("cell");
    expect(cells).toHaveLength(12);
    expect(within(cells[2]!).getByRole("link")).toHaveTextContent("Program Committee, Saturday 13 March 2027: 13 SatLocation TBC");
    expect(within(cells[5]!).getByRole("link")).toHaveTextContent("Program Committee, Saturday 5 June 2027, cancelled: 5 Sat");
    expect(screen.getByText("No meetings this year")).toBeInTheDocument();
    expect(screen.getByText("* Tentative")).toBeInTheDocument();
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("Filters as a form", () => {
  it("is a GET form with Show results and a Clear filters link", () => {
    const { container } = render(
      <Filters label="Filter meetings" action="/year/2027" clearHref="/year/2027" activeCount={1}>
        <label>
          Group <input name="group" />
        </label>
      </Filters>,
    );
    const form = container.querySelector("form.sa-filters__fields")!;
    expect(form.getAttribute("method")).toBe("get");
    expect(form.getAttribute("action")).toBe("/year/2027");
    expect(within(form as HTMLElement).getByRole("button", { name: "Show results" })).toHaveAttribute("type", "submit");
    expect(screen.getByRole("link", { name: "Clear filters" })).toHaveAttribute("href", "/year/2027");
  });
});

describe("Address checks", () => {
  it("turns script addresses into harmless ones", async () => {
    const { safeAction, safeHref } = await import("../src/hooks/safeUrl");
    expect(safeHref("javascript:alert(1)")).toBe("#");
    expect(safeHref(" DATA:text/html,x")).toBe("#");
    expect(safeHref("webcal://example.org/a.ics")).toBe("webcal://example.org/a.ics");
    expect(safeHref("/meetings/1")).toBe("/meetings/1");
    expect(safeAction("/settings")).toBe("/settings");
    expect(safeAction("https://example.org/x")).toBe("https://example.org/x");
    expect(safeAction("http://example.org/x")).toBe("");
    expect(safeAction("javascript:alert(1)")).toBe("");
    expect(safeAction("#save")).toBe("#save");
  });
  it("is used by the year grid and server toast", () => {
    const { container } = render(
      <div>
        <StaticToast message="Saved" closeHref="javascript:alert(1)" />
        <YearGrid year={2027} label="x" rowHeading="y" groups={[{ label: "G", rows: [{ key: "r", label: "R", entries: [{ key: "e", month: 1, text: "1", label: "One", href: "javascript:alert(1)" }] }] }]} />
      </div>,
    );
    expect(container.innerHTML).not.toContain("javascript:");
  });
});
