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
  label: "For everyone",
  apps: [
    { key: "logos", name: "Logo Maker", href: "#logos", iconSrc: icon("logos") },
    { key: "signatures", name: "Signatures", href: "#signatures", iconSrc: icon("signatures") },
    { key: "qr", name: "QR codes", href: "#qr", iconSrc: icon("qr") },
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
          "The way between Scout Apps, without going back to the home page. In the TopBar the app's name opens a short list with a tick on the app you're in, and the logo goes home. When people have more than about eight apps, a round button with four squares, left of the bell and the photo, opens a panel of tiles instead. " +
          "Apps are in groups, Your apps first when signed in and then the tools for everyone, with All Scout Apps at the bottom. " +
          "The app you're in is marked. Every Scout App shows it, signed in or not, so the quick tools with no sign-in have it too; signed out, " +
          "pass `signInHref` for a Sign in to see your apps link, or give a note.\n\n" +
          "Built on details and summary, so it opens with no page scripts. With React, Escape, a tap outside or focus moving away close it, and focus " +
          "goes back to the button. The panel is 332px wide at most and, on a phone, fixed between the page edges just under the TopBar.\n\n" +
          "**Where the list comes from.** This package calls no services: the app passes in the groups. Apps that sign in with Scout Apps Account can " +
          "ask Account for the person's apps and the quick tools. Pass it to TopBar as `apps`. See Foundations/Navigation rule.",
      },
      story: { height: "520px" },
    },
  },
  args: { groups: [yourApps, quickTools], current: "calendar" },
  decorators: [
    (Story, context) => (
      <div className="sa-topbar" style={{ minHeight: "var(--sa-header-height)", display: "flex", alignItems: "center", justifyContent: context.args.from === "name" ? "flex-start" : "flex-end", padding: "0 16px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AppSwitcher>;

export default meta;
type Story = StoryObj<typeof meta>;

/** From the app's name, for up to about eight apps. TopBar does this for you. */
export const FromTheName: Story = { args: { from: "name", appName: "National Calendar", defaultOpen: true } };
export const FromTheNameClosed: Story = { args: { from: "name", appName: "National Calendar" } };
export const FromTheNameSignedOut: Story = {
  args: { from: "name", appName: "Logo Maker", groups: [quickTools], current: "logos", signInHref: "#sign-in", defaultOpen: true },
};
/** On the Scout Apps home page, All Scout Apps is the one you're on. */
export const FromTheNameAtHome: Story = { name: "From the name, on the home page", args: { from: "name", appName: "Scout Apps", current: "all", defaultOpen: true } };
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
