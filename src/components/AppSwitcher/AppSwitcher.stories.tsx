import type { Meta, StoryObj } from "@storybook/react-vite";
import { AppSwitcher } from "./AppSwitcher";
import type { SwitcherGroup } from "./AppSwitcher";

const icon = (slug: string) => `sample-app-icons/${slug}.svg`;
const yourApps: SwitcherGroup = {
  label: "Your apps",
  apps: [
    { key: "directory", name: "National Directory", href: "#directory", iconSrc: icon("directory") },
    { key: "calendar", name: "National Calendar", href: "#calendar", iconSrc: icon("calendar") },
    { key: "account", name: "Account", href: "#account", iconSrc: icon("account") },
  ],
};
const quickTools: SwitcherGroup = {
  label: "Quick tools",
  apps: [
    { key: "logos", name: "Logo Maker", href: "#logos", iconSrc: icon("logos") },
    { key: "signatures", name: "Signatures", href: "#signatures", iconSrc: icon("signatures") },
    { key: "qr", name: "QR Codes", href: "#qr", iconSrc: icon("qr") },
  ],
};
const phone = { viewport: { value: "phone" } };

const meta = {
  title: "Navigation/AppSwitcher",
  component: AppSwitcher,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The way between Scout Apps. A round button with four squares sits in the TopBar just left of the photo (and the bell, if there is one). " +
          "It opens a panel of app tiles in groups, Your apps first when signed in and then Quick tools, with See All Scout Apps at the bottom. " +
          "The app you're in is marked. Every Scout App shows it, signed in or not, so the quick tools with no sign-in have it too; signed out, " +
          "give a note such as \"Sign in to see the apps you can open.\"\n\n" +
          "Built on details and summary, so it opens with no page scripts. With React, Escape, a tap outside or focus moving away close it, and focus " +
          "goes back to the button. The panel is 360px wide at most and, on a phone, fixed between the page edges just under the TopBar.\n\n" +
          "**Where the list comes from.** This package calls no services: the app passes in the groups. Apps that sign in with Scout Apps Account can " +
          "ask Account for the person's apps and the quick tools. Pass it to TopBar as `apps`. See Foundations/Navigation rule.",
      },
      story: { height: "520px" },
    },
  },
  args: { groups: [yourApps, quickTools], current: "calendar" },
  decorators: [
    (Story) => (
      <div className="sa-topbar" style={{ minHeight: "var(--sa-header-height)", display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 16px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AppSwitcher>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};
export const Open: Story = { args: { defaultOpen: true } };
/** Signed out, or in a quick tool with no sign-in: only the quick tools, and a note. */
export const SignedOut: Story = { args: { defaultOpen: true, groups: [quickTools], current: "logos", note: "Sign in to see the apps you can open." } };
/** An app with no icon yet shows its initials. */
export const NoIcons: Story = {
  args: { defaultOpen: true, groups: [{ label: "Your apps", apps: yourApps.apps.map(({ iconSrc: _i, ...a }) => a) }], current: "directory" },
};
export const LongNames: Story = {
  args: {
    defaultOpen: true,
    groups: [{ label: "Your apps", apps: [{ name: "Chief Commissioner of Australia Event Requests", href: "#ccoa" }, ...yourApps.apps] }],
  },
};
export const Hover: Story = { parameters: { pseudo: { hover: ["summary"] } } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: ["summary"] } } };
export const OpenOnPhone: Story = { args: { defaultOpen: true }, globals: phone };
export const SignedOutOnPhone: Story = { ...SignedOut, globals: phone };
