import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconCalendar, IconPeople, IconSettings } from "../../icons/icons";
import { ManageMenu } from "./ManageMenu";
import type { ManageSection } from "./ManageMenu";

const sections: ManageSection[] = [
  {
    label: "Your events",
    areas: [{ label: "All events", href: "#events" }],
  },
  {
    label: "Wattle Creek Jamboree",
    areas: [
      { label: "Overview", href: "#overview" },
      {
        label: "Set up",
        links: [
          { label: "Event details", href: "#details", done: true },
          { label: "Dates and places", href: "#dates", done: true },
          { label: "Fees", href: "#fees" },
          { label: "Public page", href: "#public" },
        ],
      },
      {
        label: "People",
        links: [
          { label: "Applications", href: "#applications", current: true, count: 4 },
          { label: "Leaders", href: "#leaders" },
          { label: "Patrols", href: "#patrols" },
        ],
      },
      {
        label: "Money",
        links: [
          { label: "Payments", href: "#payments" },
          { label: "Refunds", href: "#refunds", count: 2 },
        ],
      },
      { label: "Reports", links: [{ label: "Numbers", href: "#numbers" }, { label: "Medical", href: "#medical" }] },
    ],
  },
  {
    label: "National Support Office",
    areas: [{ label: "Approvals", href: "#approvals", count: 7 }],
  },
];

const meta = {
  title: "Navigation/ManageMenu",
  component: ManageMenu,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The side menu on Manage pages. Group labels are in sentence case (decided 7 December, in place of small capitals). " +
          "Only the area you're in starts open; a single-page area has no arrow. The page you're on is a soft blue row in semibold, and marked for screen readers, " +
          "so it isn't shown by colour alone. Counts show things waiting; a folded area shows its total. From 900px it is 264px wide; under that it fills the width.",
      },
    },
  },
  args: { sections },
} satisfies Meta<typeof ManageMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const SinglePageCurrent: Story = {
  args: {
    sections: sections.map((s) =>
      s.label === "National Support Office"
        ? { ...s, areas: [{ label: "Approvals", href: "#approvals", count: 7, current: true }] }
        : {
            ...s,
            areas: s.areas.map((a) => (a.links ? { ...a, links: a.links.map((l) => ({ ...l, current: false })) } : a)),
          },
    ),
  },
};
export const WithIcons: Story = {
  args: {
    sections: [
      {
        label: "Wattle Creek Jamboree",
        areas: [
          { label: "Events", icon: IconCalendar, href: "#events" },
          { label: "People", icon: IconPeople, links: [{ label: "Applications", href: "#applications", current: true, count: 24 }, { label: "Leaders", href: "#leaders" }] },
          { label: "Settings", icon: IconSettings, href: "#settings" },
        ],
      },
    ],
  },
};
export const Hover: Story = { parameters: { pseudo: { hover: ["a[href='#overview']"] } } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: ["a[href='#leaders']"] } } };
export const OnPhone: Story = { globals: { viewport: { value: "phone" } } };
