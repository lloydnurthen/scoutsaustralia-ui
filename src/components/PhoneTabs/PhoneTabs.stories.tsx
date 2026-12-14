import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconCalendar, IconDocument, IconHelp, IconPeople, IconSearch, IconSliders } from "../../icons/icons";
import { PhoneTabs } from "./PhoneTabs";
import type { PhoneTab } from "./PhoneTabs";

const all: PhoneTab[] = [
  { key: "events", label: "Events", href: "#events", icon: IconCalendar },
  { key: "teams", label: "Teams", href: "#teams", icon: IconPeople },
  { key: "manage", label: "Manage", href: "#manage", icon: IconSliders },
  { key: "people", label: "People", href: "#people", icon: IconSearch },
  { key: "help", label: "Help", href: "#help", icon: IconHelp },
  { key: "forms", label: "Forms", href: "#forms", icon: IconDocument },
  { key: "search", label: "Search", href: "#search", icon: IconSearch },
];

const meta = {
  title: "Navigation/PhoneTabs",
  component: PhoneTabs,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Under 768px, places to go become two to five tabs fixed to the bottom of the screen, clear of the phone's home bar. With six or more places, " +
          "the fifth tab becomes More, linking to its own page that lists them all (never the profile page). A TopBar drop-down is one tab, current on any of its pages. " +
          "Tabs are places, never you: My profile lives behind the photo. The current tab sits on a soft blue pill. Hidden from 768px, where the TopBar shows them as words. " +
          "With fewer than two places there is no tab bar: PhoneTabs renders nothing, the TopBar keeps the one word on phones, and the page keeps no space for tabs. " +
          "Pages need viewport-fit=cover in the viewport meta tag and the sa-has-phonetabs class on the body, so the footer clears the tabs. " +
          "View these stories at phone width.",
      },
    },
  },
  globals: { viewport: { value: "phone" } },
  args: { items: all.slice(0, 3), current: "events" },
  render: (args) => (
    <div className="sa-has-phonetabs">
      <main id="main" style={{ padding: 16, minHeight: 200 }}>
        <p>Page content</p>
      </main>
      <footer style={{ padding: 16, background: "var(--sa-panel)" }}>The footer clears the tabs.</footer>
      <PhoneTabs {...args} />
    </div>
  ),
} satisfies Meta<typeof PhoneTabs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** One place isn't worth a tab bar: nothing renders, and the TopBar keeps that word on phones. */
export const OnePlaceNoTabs: Story = { name: "One place: no tabs", args: { items: all.slice(0, 1) } };
export const TwoTabs: Story = { args: { items: all.slice(0, 2) } };
export const ThreeTabs: Story = {};
export const FourTabs: Story = { args: { items: all.slice(0, 4) } };
export const FiveTabs: Story = { args: { items: all.slice(0, 5) } };
/** Seven places: the first four, then More. */
export const SixOrMoreTabs: Story = { args: { items: all, current: "forms", moreHref: "#more" } };
export const WithCounts: Story = { args: { items: all.slice(0, 4), badge: { manage: 3, people: 120 } } };
export const WordsOnly: Story = { args: { items: all.slice(0, 4).map(({ icon: _icon, ...rest }) => rest) } };
export const OnPhone390: Story = { globals: { viewport: { value: "phoneLarge" } }, args: { items: all.slice(0, 5) } };
export const Hover: Story = { parameters: { pseudo: { hover: ["a[href='#teams']"] } } };
/** A drop-down's tab is current on any of its pages, and adds up their counts. */
export const DropDownTab: Story = {
  args: {
    items: [
      { key: "directory", label: "Directory", href: "#directory", icon: IconSearch },
      { key: "teams", label: "Teams", href: "#teams", icon: IconPeople },
      { key: "roles", label: "Roles", href: "#roles", icon: IconCalendar, pages: [{ key: "approvals" }, { key: "terms" }] },
      { key: "admin", label: "Admin", href: "#admin", icon: IconSliders },
    ],
    current: "approvals",
    badge: { approvals: 3 },
  },
};
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: ["a[href='#manage']"] } } };
