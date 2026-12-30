import type { Meta, StoryObj } from "@storybook/react-vite";
import { Table } from "./Table";
import type { TableColumn } from "./Table";

type Application = { id: string; name: string; section: string; payment: string; state: string };

const rows: Application[] = [
  { id: "1", name: "Avery Nguyen", section: "Scouts", payment: "Paid", state: "Approved" },
  { id: "2", name: "Mia Kowalski", section: "Venturer Scouts", payment: "1 of 3 paid", state: "Waiting for parent" },
  { id: "3", name: "Sam Okoro", section: "Scouts", payment: "None", state: "Not started" },
  { id: "4", name: "Jordan Ellis", section: "Rover Scouts", payment: "Paid", state: "Approved" },
];

const columns: TableColumn<Application>[] = [
  { key: "name", header: "Name" },
  { key: "section", header: "Section" },
  { key: "payment", header: "Payment status" },
  { key: "state", header: "Application state" },
];

const meta = {
  title: "Lists/Table",

  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A white rounded box holding a table. Column headings are **sentence case** and quiet, so the rows stand out. Numbers line up on the right, a heading can sort its column, and one row can be marked as the one that's open. " +
          "The first cell in each row is its heading. Every table has a caption saying what it lists. " +
          "On a phone, rows turn into short labelled blocks. Wide tables scroll inside their own box, never the page.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const jamboree = (
  <Table caption="Applications for the Australian Jamboree 2028" columns={columns} rows={rows} rowKey={(r) => r.id} />
);

export const Default: Story = { render: () => jamboree };

/** At 360px the rows turn into labelled blocks, so nothing is squeezed. */
export const OnPhone: Story = {
  globals: { viewport: { value: "phone" } },
  render: () => jamboree,
};

type Leader = { id: string; name: string; role: string };

/** A short table can keep its columns on a phone. */
export const ColumnsOnPhone: Story = {
  globals: { viewport: { value: "phone" } },
  render: () => (
    <Table<Leader>
      caption="Leaders on the team"
      columns={[
        { key: "name", header: "Name" },
        { key: "role", header: "Role" },
      ]}
      rows={[
        { id: "1", name: "Taylor Brooks", role: "Contingent Leader" },
        { id: "2", name: "Riley Tan", role: "Unit Leader" },
      ]}
      rowKey={(r) => r.id}
      stackOnPhone={false}
    />
  ),
};

type Camp = { id: string; name: string; people: number; cost: string };

/** Numbers line up on the right, headings sort, and the open row is marked. */
export const NumbersAndSorting: Story = {
  render: () => (
    <Table<Camp>
      caption="Camps this term"
      columns={[
        { key: "name", header: "Camp", sort: { href: "#sort-name" } },
        { key: "people", header: "People", numeric: true, sort: { direction: "descending", href: "#sort-people" } },
        { key: "cost", header: "Cost", numeric: true },
      ]}
      rows={[
        { id: "1", name: "Autumn camp", people: 48, cost: "$120.00" },
        { id: "2", name: "Bridge building day", people: 31, cost: "$15.00" },
        { id: "3", name: "Night hike", people: 9, cost: "$8.50" },
      ]}
      rowKey={(r) => r.id}
      isCurrent={(r) => r.id === "2"}
    />
  ),
};
