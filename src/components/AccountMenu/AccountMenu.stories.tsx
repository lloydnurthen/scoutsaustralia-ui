import type { Meta, StoryObj } from "@storybook/react-vite";
import { themeScript, themeScriptHash } from "../../theme/theme";
import { IconSettings, IconUser } from "../../icons/icons";
import { AccountMenu } from "./AccountMenu";

const meta = {
  title: "Navigation/AccountMenu",
  component: AccountMenu,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The round button on the right of the TopBar: the person's photo with a dot in their Section's colour, or their initials on a tint of it. It opens a panel with their name and email, the app's own links and Sign out. " +
          "Built on details and summary, so it opens with no page scripts; Sign out posts a form, never a plain link. With React, Escape and a tap outside close it " +
          "and focus goes back to the button. The panel is 332px wide at most and, on a phone, fixed between the page edges just under the TopBar, " +
          "so it never makes the page scroll sideways.\n\n" +
          "**Appearance.** Above Sign out, one switch: Automatic (follows the device, the default), Light or Dark. " +
          "The choice is kept on this device only, in localStorage under `sa-theme`, and nothing goes to a server. " +
          "Light and Dark set `data-theme` on the html element; Automatic removes it, so the system setting decides. " +
          "Every Scout App uses the same key, so a choice made in one app on the same site carries to the others. " +
          "Turn it off with `appearance={false}` only if the app has its own settings page that shows `AppearanceChoice` instead.\n\n" +
          "**No flash of the wrong theme.** Put the package's `themeScript` first in the page's head, before the styles, so a stored choice " +
          "is on the html element before the first paint. In Next.js (App Router), in the root layout: " +
          // security-scan: allow app-side Next.js instructions shown as docs text, not code this package runs
          "`<html lang=\"en-AU\" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>`. " +
          "`suppressHydrationWarning` is needed because the script changes the html element before React loads. " +
          "With a Content Security Policy, add `themeScriptHash` to script-src (quotes included) rather than allowing every inline script. " +
          "Changing theme needs a script, so the Appearance group stays hidden until one runs; on a page that blocks every script, it simply isn't shown. " +
          "The head script also makes the radio buttons work on server-rendered pages with no React.",
      },
      story: { height: "640px" },
    },
    markup: {
      head:
        '<!DOCTYPE html>\n<html lang="en-AU">\n<head>\n  <!-- First in the head, before the styles. CSP: script-src \'' +
        themeScriptHash +
        "' -->\n  " +
        // security-scan: allow the documented head script apps copy, shown as text, never run here
        "<script>" +
        themeScript +
        // security-scan: allow closing tag of the documented head script above
        "</script>\n</head>",
    },
  },
  args: {
    name: "Jordan Ellis",
    email: "jordan.ellis@example.org",
    links: [
      { href: "#profile", title: "My profile", detail: "Your details and Scout Group" },
      { href: "#subscribe", title: "My subscribe link", detail: "Add events to your calendar" },
    ],
    signOutAction: "#sign-out",
  },
  decorators: [
    (Story) => (
      <div className="sa-topbar" style={{ minHeight: "var(--sa-header-height)", display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 16px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AccountMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};
export const Open: Story = { args: { defaultOpen: true } };
export const OpenWithPhoto: Story = { args: { defaultOpen: true, photoUrl: "sample-photo.svg" } };
/** Initials take a tint of the person's Section, and the open menu names it. */
export const BySection: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 12 }}>
      {(["joeys", "cubs", "scouts", "venturers", "rovers", undefined] as const).map((section) => (
        <AccountMenu key={section ?? "none"} {...args} section={section} />
      ))}
    </div>
  ),
};
export const WithAName: Story = { name: "With a name", args: { showName: true, section: "scouts" } };
export const WithIcons: Story = {
  args: {
    defaultOpen: true,
    section: "scouts",
    links: [
      { href: "#profile", title: "My profile", icon: IconUser },
      { href: "#settings", title: "Settings", icon: IconSettings },
    ],
  },
};
export const OpenNoLinks: Story = { args: { defaultOpen: true, links: [] } };
export const LongEmail: Story = { args: { defaultOpen: true, name: "Sam Okafor-Whitlock", email: "sam.okafor-whitlock.group-leader@wattlecreekscouts.example.org" } };
export const OpenOnPhone: Story = { args: { defaultOpen: true }, globals: { viewport: { value: "phone" } } };
export const OpenOnPhone390: Story = { args: { defaultOpen: true }, globals: { viewport: { value: "phoneLarge" } } };
export const Hover: Story = { parameters: { pseudo: { hover: ["summary"] } } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: ["summary"] } } };

/** Appearance, with Automatic chosen until the person picks Light or Dark. */
export const Appearance: Story = { args: { defaultOpen: true } };
/** Appearance on a phone: one switch across the panel. */
export const AppearanceOnPhone: Story = { args: { defaultOpen: true }, globals: { viewport: { value: "phone" } } };
/** Keyboard focus on Automatic: arrow keys move between Automatic, Light and Dark. */
export const AppearanceKeyboardFocus: Story = {
  args: { defaultOpen: true },
  parameters: { pseudo: { focusVisible: ["label.sa-appearance__choice:first-of-type .sa-appearance__input"] } },
};
/** For an app that shows the choice on its own settings page instead. */
export const WithoutAppearance: Story = { args: { defaultOpen: true, appearance: false } };
