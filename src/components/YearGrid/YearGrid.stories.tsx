import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tag } from "../Tag/Tag";
import type { YearEntry, YearGroup } from "./YearGrid";
import { YearGrid } from "./YearGrid";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function entry(row: string, name: string, m: number, d: number, extra: Partial<YearEntry> = {}): YearEntry {
  const day = DAYS[new Date(2027, m - 1, d).getDay()]!;
  return {
    key: `${row}-${m}-${d}`,
    month: m,
    text: `${d} ${day}`,
    label: `${name}, ${day} ${d} ${MONTHS[m - 1]} 2027`,
    href: `#${row}-${m}-${d}`,
    ...extra,
  };
}

const groups: YearGroup[] = [
  {
    label: "National committees",
    rows: [
      {
        key: "program",
        label: "Program Committee",
        code: "PC",
        href: "#program",
        entries: [
          entry("program", "Program Committee", 2, 13),
          entry("program", "Program Committee", 5, 15, { tone: "success" }),
          entry("program", "Program Committee", 8, 14, { note: "Location TBC" }),
          entry("program", "Program Committee", 11, 13),
        ],
      },
      {
        key: "youth",
        label: "Youth Council",
        code: "NYC",
        href: "#youth",
        entries: [
          entry("youth", "Youth Council", 3, 6, { tone: "success" }),
          entry("youth", "Youth Council", 6, 5, { struck: "Cancelled" }),
          entry("youth", "Youth Council", 6, 26, { note: "Tentative" }),
          entry("youth", "Youth Council", 10, 9),
        ],
      },
    ],
  },
  {
    label: "Teams",
    rows: [
      {
        key: "finance",
        label: "Finance Team",
        href: "#finance",
        entries: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((m) => entry("finance", "Finance Team", m, 4 + (m % 3), { tone: "success" })),
      },
      { key: "awards", label: "Awards Team", href: "#awards", entries: [] },
    ],
  },
];

const meta = {
  title: "Lists/YearGrid",
  component: YearGrid,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A whole year at a glance: rows down the side, the twelve months across, and each entry as a coloured tag linking to its page. From " +
          "768px it's a table that scrolls sideways in its own box with the names and months staying put. On a phone each row becomes a card " +
          "with a 4 by 3 grid of months. Both are in the HTML and CSS picks one, so it needs no page scripts. Always show a key for the colours.",
      },
    },
  },
  args: {
    year: 2027,
    groups,
    label: "2027 meetings by committee or team and month",
    rowHeading: "Committee or team",
    noteKey: "* Tentative or location to be confirmed. Tap a date for details.",
  },
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <p style={{ display: "flex", flexWrap: "wrap", gap: 12, margin: 0, fontFamily: "var(--sa-font-sans)", fontSize: 14 }}>
        <Tag tone="info">In person</Tag>
        <Tag tone="success">Online</Tag>
        <Tag tone="neutral">Cancelled</Tag>
      </p>
      <YearGrid {...args} />
    </div>
  ),
} satisfies Meta<typeof YearGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OnComputer: Story = {};
export const OnPhone: Story = { globals: { viewport: { value: "phone" } } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: [".sa-year__entry"] } } };
