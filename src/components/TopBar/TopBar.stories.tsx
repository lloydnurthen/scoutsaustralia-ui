import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { IconCalendar, IconHelp, IconSliders, IconUser } from "../../icons/icons";
import { AccountPanel } from "../AccountPanel/AccountPanel";
import { PhoneTabs } from "../PhoneTabs/PhoneTabs";
import { TopBar } from "./TopBar";
import type { NavItem } from "./TopBar";

const nav: NavItem[] = [
  { label: "Events", href: "#events", current: true, icon: IconCalendar },
  { label: "My profile", href: "#profile", icon: IconUser },
  { label: "Manage", href: "#manage", icon: IconSliders },
];
const account = { name: "Jordan Ellis", initials: "JE" };

const meta = {
  title: "Navigation/TopBar",
  component: TopBar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The navy top bar: the official logo (unedited), a thin divider and the app name, places to go as words from 768px, and the person's yellow initials, " +
          "which open the AccountPanel. On a phone, places to go move to PhoneTabs at the bottom. A new app name beside the logo is new artwork: " +
          "show the lockup to the National Brand Team.",
      },
    },
  },
  args: { appName: "Campfire", nav, account },
} satisfies Meta<typeof TopBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SignedIn: Story = {};
export const SignedOut: Story = { args: { account: null, signInHref: "#sign-in" } };
export const Hover: Story = { parameters: { pseudo: { hover: ["a[href='#profile']"] } } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: true } } };
export const OnPhone: Story = { globals: { viewport: { value: "phone" } } };
export const OnPhoneSignedOut: Story = {
  globals: { viewport: { value: "phone" } },
  args: { account: null, signInHref: "#sign-in" },
};

/** The whole shell: top bar, phone tabs under 768px, and the account panel. */
export const AppShell: Story = {
  render: function Shell(args) {
    const [open, setOpen] = useState(false);
    return (
      <>
        <TopBar {...args} accountOpen={open} onAccountClick={() => setOpen(true)} />
        <main style={{ padding: 16 }}>
          <h1 className="sa-type-heading-1-phone" style={{ color: "var(--sa-navy)", margin: 0 }}>Events</h1>
          <p>Tap the initials to open your account.</p>
        </main>
        <PhoneTabs items={[...nav, { label: "Help", href: "#help", icon: IconHelp }]} />
        <AccountPanel
          open={open}
          onClose={() => setOpen(false)}
          name="Jordan Ellis"
          email="jordan.ellis@example.org"
          initials="JE"
          links={[{ label: "My profile", description: "Your details and Scout Group", href: "#profile" }]}
          onSignOut={() => setOpen(false)}
        />
      </>
    );
  },
};
export const AppShellOnPhone: Story = { ...AppShell, globals: { viewport: { value: "phone" } } };
