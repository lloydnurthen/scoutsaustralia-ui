import { render, screen, within } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import { Table } from "./Table";

type Row = { id: string; name: string; section: string };
const rows: Row[] = [
  { id: "1", name: "Avery Nguyen", section: "Scouts" },
  { id: "2", name: "Sam Okoro", section: "Cub Scouts" },
];
const columns = [
  { key: "name", header: "Name" },
  { key: "section", header: "Section" },
];

describe("Table", () => {
  it("names the table and its scroll box by the caption", () => {
    render(<Table caption="Members" columns={columns} rows={rows} rowKey={(r) => r.id} />);
    expect(screen.getByRole("table", { name: "Members" })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Members" })).toHaveAttribute("tabindex", "0");
  });

  it("uses sentence-case column headings as written", () => {
    render(<Table caption="Members" columns={columns} rows={rows} rowKey={(r) => r.id} />);
    expect(screen.getByRole("columnheader", { name: "Section" })).toBeInTheDocument();
  });

  it("makes the first cell of each row its heading, and labels every cell for phones", () => {
    render(<Table caption="Members" columns={columns} rows={rows} rowKey={(r) => r.id} />);
    const header = screen.getByRole("rowheader", { name: "Avery Nguyen" });
    const row = header.closest("tr") as HTMLElement;
    expect(within(row).getByText("Scouts")).toHaveAttribute("data-label", "Section");
  });

  it("draws custom cells", () => {
    render(
      <Table
        caption="Members"
        columns={[...columns, { key: "x", header: "Action", cell: (r: Row) => <a href={`#${r.id}`}>View</a> }]}
        rows={rows}
        rowKey={(r) => r.id}
      />,
    );
    expect(screen.getAllByRole("link", { name: "View" })).toHaveLength(2);
  });

  it("has no axe violations", async () => {
    const { container } = render(<Table caption="Members" columns={columns} rows={rows} rowKey={(r) => r.id} />);
    const result = await axe.run(container, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
      rules: { "color-contrast": { enabled: false } },
    });
    expect(result.violations.map((v) => v.id)).toEqual([]);
  });
});
