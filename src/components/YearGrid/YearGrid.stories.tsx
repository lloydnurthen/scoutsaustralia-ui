import type { Meta, StoryObj } from "@storybook/react-vite";
import { Key } from "../Toolbar/Key";
import type { YearEntry, YearGroup } from "./YearGrid";
import { YearGrid } from "./YearGrid";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function entry(row: string, name: string, m: number, d: number, extra: Partial<YearEntry> = {}): YearEntry {
  const day = DAYS[new Date(2027, m - 1, d).getDay()]!;
  return {
    key: `${row}-${m}-${d}`,
    month: m,
    text: `${day} ${d}`,
    label: `${name}, ${day} ${d} ${MONTHS[m - 1]} 2027`,
    href: `#${row}-${m}-${d}`,
    ...extra,
  };
}

const online = { tone: "success" } as const;

/** Each main team and the teams under it are one block. */
const groups: YearGroup[] = [
  {
    rows: [
      {
        key: "program",
        label: "Program council",
        href: "#program",
        entries: [entry("program", "Program council", 2, 13), entry("program", "Program council", 5, 15, online), entry("program", "Program council", 8, 14, { note: "Location TBC" }), entry("program", "Program council", 11, 13)],
        rows: [
          {
            key: "youth",
            label: "Youth program team",
            entries: [entry("youth", "Youth program team", 3, 6, online), entry("youth", "Youth program team", 6, 5, { struck: "Cancelled" }), entry("youth", "Youth program team", 9, 11)],
            rows: [{ key: "badges", label: "Badge review group", entries: [entry("badges", "Badge review group", 4, 14, online), entry("badges", "Badge review group", 10, 13, online)] }],
          },
          { key: "training", label: "Training team", entries: [entry("training", "Training team", 2, 20), entry("training", "Training team", 2, 27, online), entry("training", "Training team", 7, 17)] },
        ],
      },
      { key: "council", label: "Youth council", href: "#council", entries: [entry("council", "Youth council", 3, 20), entry("council", "Youth council", 9, 18, online)] },
      { key: "events", label: "Events team", entries: [] },
    ],
  },
];

/** Headings over several blocks, and a short code under a name. */
const withHeadings: YearGroup[] = [
  { label: "National committees", rows: [{ ...groups[0]!.rows[0]!, code: "PC", rows: undefined }] },
  {
    label: "Teams",
    rows: [
      { key: "finance", label: "Finance team", href: "#finance", entries: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((m) => entry("finance", "Finance team", m, 4 + (m % 3), online)) },
      { key: "awards", label: "Awards team", entries: [] },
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
          "A year of dates for several teams at once: teams down the side, the twelve months across, and each date a coloured block linking to its page. Each main team and the teams under it sit in one block, which can be closed. With " +
          "700px of room it's a table that scrolls sideways in its own box with the names staying put. In less, such as on a phone, each team " +
          "lists its own dates. Both are in the HTML and CSS picks one, so it needs no page scripts. Always show a Key for the colours. To list events by date, use EventList.",
      },
    },
  },
  args: {
    year: 2027,
    groups,
    label: "Meetings in 2027",
    rowHeading: "Team",
    noteKey: "* Tentative or location to be confirmed. Tap a date for details.",
  },
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <Key
        items={[
          { tone: "info", label: "In person" },
          { tone: "success", label: "Online" },
          { tone: "neutral", label: "Cancelled" },
        ]}
      />
      <YearGrid {...args} />
    </div>
  ),
} satisfies Meta<typeof YearGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OnComputer: Story = {};
/** One block closed. The name says how many teams are under it. */
export const BlockClosed: Story = { args: { groups: [{ rows: groups[0]!.rows.map((r) => ({ ...r, closed: true })) }] } };
export const WithHeadings: Story = { args: { groups: withHeadings } };
export const OnPhone: Story = { globals: { viewport: { value: "phone" } } };
export const Hover: Story = { parameters: { pseudo: { hover: [".sa-year__day"] } } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: [".sa-year__day"] } } };
