import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconCalendar, IconHelp, IconSliders } from "../../icons/icons";
import type { AccountMenuProps } from "../AccountMenu/AccountMenu";
import { Breadcrumbs } from "../Breadcrumbs/Breadcrumbs";
import { Footer } from "../Footer/Footer";
import { PhoneTabs } from "../PhoneTabs/PhoneTabs";
import { TopBar } from "./TopBar";
import type { TopBarItem } from "./TopBar";

const items: TopBarItem[] = [
  { key: "events", label: "Events", href: "#events" },
  { key: "help", label: "Help", href: "#help" },
  { key: "manage", label: "Manage", href: "#manage" },
];
/** A drop-down: two or more related pages under one word. */
const withDropDown: TopBarItem[] = [
  { key: "directory", label: "Directory", href: "#directory" },
  { key: "teams", label: "Teams", href: "#teams" },
  {
    key: "roles",
    label: "Roles",
    href: "#roles",
    pages: [
      { key: "approvals", label: "Approvals", href: "#approvals", count: 4 },
      { key: "terms", label: "Terms", href: "#terms" },
      { key: "register", label: "Register", href: "#register" },
    ],
  },
  { key: "admin", label: "Admin", href: "#admin" },
];
const openDropDown = async ({ canvasElement }: { canvasElement: HTMLElement }) => {
  const drop = canvasElement.querySelector<HTMLDetailsElement>("details.sa-topbar__drop");
  if (drop) drop.open = true;
};
const account: AccountMenuProps = {
  name: "Jordan Ellis",
  email: "jordan.ellis@example.org",
  links: [
    { href: "#profile", title: "My profile", detail: "Your details and Scout Group" },
    { href: "#subscribe", title: "My subscribe link", detail: "Add events to your calendar" },
  ],
  signOutAction: "#sign-out",
};
const phone = { viewport: { value: "phone" } };
const sampleIcon = (slug: string) => `sample-app-icons/${slug}.svg`;
const quickTools = {
  label: "For everyone",
  apps: [
    { key: "logos", name: "Logo Maker", href: "#logos", iconSrc: sampleIcon("logos") },
    { key: "signatures", name: "Signatures", href: "#signatures", iconSrc: sampleIcon("signatures") },
    { key: "qr", name: "QR codes", href: "#qr", iconSrc: sampleIcon("qr") },
  ],
};
const apps = {
  current: "calendar",
  groups: [
    {
      label: "Your apps",
      apps: [
        { key: "directory", name: "National Directory", href: "#directory", iconSrc: sampleIcon("directory") },
        { key: "calendar", name: "National Calendar", href: "#calendar", iconSrc: sampleIcon("calendar") },
      ],
    },
    quickTools,
  ],
};

const meta = {
  title: "Navigation/TopBar",
  component: TopBar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The top bar, navy or white: a skip link, the official logo (unedited), a thin divider and the app name, places to go as words from 768px, and the account menu. " +
          "Plain links and a details disclosure, so it works with no page scripts. Under 768px the words move to PhoneTabs, the logo gets smaller " +
          "and the app name may wrap onto two lines. Give the page's main content id=\"main\" for the skip link. " +
          "A new app name beside the logo is new artwork: show the lockup to the National Brand Team. " +
          "Words are places, never you: My profile lives in the account menu. Two or more related pages can share one word that opens a drop-down " +
          "(a details disclosure, one level deep); on a phone it's one tab going to a page that lists them. See Foundations/Navigation rule.\n\n" +
          "**Sticky, so the clock's strip stays navy.** The top bar sticks to the top of the page: full width, solid navy, never see-through and never " +
          "backdrop-filter. From iOS 26, a home-screen app paints the strip behind the clock in that bar's colour, and blurs it otherwise. " +
          "The page doesn't bounce past the top, so no white gap opens under the clock. Put the top bar in the body, or in one wrapper that holds the whole page, " +
          "with no overflow set around it. Use the head tags in Markup, and not apple-mobile-web-app-status-bar-style. " +
          "After changing them, remove the app's icon from the home screen and add it again. See Foundations/Installing as an app.",
      },
    },
    markup: {
      head:
        '<!DOCTYPE html>\n<html lang="en-AU">\n<head>\n  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n  <meta name="theme-color" content="#28265C">\n  <link rel="manifest" href="/manifest.webmanifest">\n</head>',
      manifest:
        '{\n  "name": "Campfire",\n  "short_name": "Campfire",\n  "start_url": "/",\n  "display": "standalone",\n  "theme_color": "#28265C",\n  "background_color": "#28265C",\n  "icons": [\n    { "src": "/icon-192.png", "sizes": "192x192", "type": "image/png" },\n    { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png" }\n  ]\n}',
    },
  },
  args: { appName: "Campfire", items, current: "events", account },
} satisfies Meta<typeof TopBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SignedIn: Story = {};
export const SignedOut: Story = { args: { account: null, signInHref: "#sign-in" } };
/** White, for apps that want a lighter page. It turns dark with the page. */
export const White: Story = { args: { tone: "white" } };
export const WhiteSignedOut: Story = { args: { tone: "white", account: null, signInHref: "#sign-in" } };
export const WhiteOnPhone: Story = { globals: { viewport: { value: "phone" } }, args: { tone: "white" } };
/** Five or more places sit on the left. Two to four sit on the right, unless there's a bell or a grid button. */
export const PlacesOnTheLeft: Story = { args: { placesSide: "left" } };
export const WithPhoto: Story = { args: { account: { ...account, photoUrl: "sample-photo.svg" } } };
/** The photo address fails, so the initials show. */
export const BrokenPhoto: Story = { args: { account: { ...account, photoUrl: "https://photos.invalid/jordan.jpg" } } };
export const MenuOpen: Story = { args: { account: { ...account, defaultOpen: true } }, parameters: { docs: { story: { height: "420px" } } } };
export const Hover: Story = { parameters: { pseudo: { hover: ["a[href='#help']"] } } };
/** You're on one of the drop-down's pages, so its word has the line under it. */
export const WithDropDown: Story = { args: { appName: "National Directory", items: withDropDown, current: "approvals" } };
export const DropDownOpen: Story = {
  args: { appName: "National Directory", items: withDropDown, current: "approvals" },
  play: openDropDown,
  parameters: { docs: { story: { height: "320px" } } },
};
export const DropDownKeyboardFocus: Story = {
  args: { appName: "National Directory", items: withDropDown, current: "teams" },
  parameters: { pseudo: { focusVisible: ["details.sa-topbar__drop > summary"] } },
};
/** No places to go: the account menu still sits at the right. */
export const NoPlaces: Story = { args: { appName: "National Calendar", items: [] } };
export const WithNotifications: Story = { name: "With the notifications bell", args: { notifications: { href: "#notifications", count: 3 } } };
export const NotificationsOver99: Story = { name: "Bell with 100 or more", args: { notifications: { href: "#notifications", count: 140 } } };
export const OnNotificationsPage: Story = { name: "On the notifications page", args: { notifications: { href: "#notifications", current: true } } };
export const OnPhoneWithNotifications: Story = { globals: phone, args: { appName: "National Directory", notifications: { href: "#notifications", count: 3 } } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: ["a", "summary"] } } };
export const WithAppSwitcher: Story = { name: "With the app switcher", args: { appName: "National Calendar", apps } };
export const AppSwitcherOpen: Story = {
  name: "App switcher open",
  args: { appName: "National Calendar", apps: { ...apps, defaultOpen: true } },
  parameters: { docs: { story: { height: "520px" } } },
};
/** More than about eight apps: a button with four squares opens tiles, and the name goes home with the logo. */
export const AppSwitcherGrid: Story = {
  name: "App switcher, many apps",
  args: { appName: "National Calendar", apps: { ...apps, from: "grid", defaultOpen: true }, notifications: { href: "#notifications", count: 3 } },
  parameters: { docs: { story: { height: "520px" } } },
};
export const QuickToolWithAppSwitcher: Story = {
  name: "Quick tool with the app switcher",
  args: {
    appName: "Logo Maker",
    items: [],
    account: null,
    apps: { groups: [quickTools], current: "logos", note: "Sign in to see the apps you can open.", defaultOpen: true },
  },
  parameters: { docs: { story: { height: "420px" } } },
};
export const OnPhoneWithAppSwitcher: Story = { globals: phone, args: { appName: "National Calendar", apps: { ...apps, defaultOpen: true } } };
export const OnPhoneWithAppSwitcherAndBell: Story = {
  globals: phone,
  args: { appName: "National Directory", apps, notifications: { href: "#notifications", count: 3 } },
};
export const OnPhone: Story = { globals: phone };
export const OnPhoneSignedOut: Story = { globals: phone, args: { account: null, signInHref: "#sign-in" } };
export const OnPhoneLongName: Story = { globals: phone, args: { appName: "Email Signature Generator" } };
export const OnPhoneMenuOpen: Story = { globals: phone, args: { account: { ...account, defaultOpen: true } } };

/** The whole shell: top bar, phone tabs under 768px, and a page that clears them. */
export const AppShell: Story = {
  render: (args) => (
    <div className="sa-has-phonetabs">
      <TopBar {...args} />
      <main id="main" style={{ padding: 16 }}>
        <Breadcrumbs items={[{ label: "Home", href: "#home" }]} />
        <h1 className="sa-type-heading-1-phone" style={{ color: "var(--sa-navy)", margin: 0 }}>Events</h1>
        <p>Tap your initials to open your account.</p>
      </main>
      <Footer links={[{ label: "Privacy", href: "#privacy" }, { label: "Contact us", href: "#contact" }]} />
      <PhoneTabs
        current="events"
        badge={{ manage: 3 }}
        items={[
          { key: "events", label: "Events", href: "#events", icon: IconCalendar },
          { key: "manage", label: "Manage", href: "#manage", icon: IconSliders },
          { key: "help", label: "Help", href: "#help", icon: IconHelp },
        ]}
      />
    </div>
  ),
};
export const AppShellOnPhone: Story = { ...AppShell, globals: phone };

const events = ["Wattle Creek Jamboree", "District hike", "Gang show rehearsal", "Canoe day", "Bush skills weekend", "Group camp", "Night navigation", "Leader training", "Mountain bike day", "Family bush dance"];
/** A long page, to scroll: the top bar stays stuck at the top, solid navy, and open menus sit above the page. */
export const LongPage: Story = {
  name: "Long page (scroll it)",
  render: (args) => (
    <div className="sa-has-phonetabs">
      <TopBar {...args} />
      <main id="main" style={{ padding: 16 }}>
        <h1 className="sa-type-heading-1-phone" style={{ color: "var(--sa-navy)", margin: 0 }}>Events</h1>
        {events.map((name) => (
          <section key={name}>
            <h2 style={{ color: "var(--sa-navy)" }}>{name}</h2>
            <p>Priya Natarajan is the contact. Bring a water bottle, a hat and closed shoes. Tell your leader by Friday if you can come.</p>
          </section>
        ))}
      </main>
      <Footer links={[{ label: "Privacy", href: "#privacy" }, { label: "Contact us", href: "#contact" }]} />
      <PhoneTabs
        current="events"
        items={[
          { key: "events", label: "Events", href: "#events", icon: IconCalendar },
          { key: "manage", label: "Manage", href: "#manage", icon: IconSliders },
          { key: "help", label: "Help", href: "#help", icon: IconHelp },
        ]}
      />
    </div>
  ),
};
export const LongPageOnPhone: Story = { ...LongPage, name: "Long page on phone (scroll it)", globals: phone };
