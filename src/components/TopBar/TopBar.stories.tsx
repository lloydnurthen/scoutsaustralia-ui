import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconCalendar, IconHelp, IconSliders, IconUser } from "../../icons/icons";
import type { AccountMenuProps } from "../AccountMenu/AccountMenu";
import { Breadcrumbs } from "../Breadcrumbs/Breadcrumbs";
import { Footer } from "../Footer/Footer";
import { PhoneTabs } from "../PhoneTabs/PhoneTabs";
import { TopBar } from "./TopBar";
import type { TopBarItem } from "./TopBar";

const items: TopBarItem[] = [
  { key: "events", label: "Events", href: "#events" },
  { key: "profile", label: "My profile", href: "#profile" },
  { key: "manage", label: "Manage", href: "#manage" },
];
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

const meta = {
  title: "Navigation/TopBar",
  component: TopBar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The navy top bar: a skip link, the official logo (unedited), a thin divider and the app name, places to go as words from 768px, and the account menu. " +
          "Plain links and a details disclosure, so it works with no page scripts. Under 768px the words move to PhoneTabs, the logo drops to 36px tall " +
          "and the app name may wrap onto two lines. Give the page's main content id=\"main\" for the skip link. " +
          "A new app name beside the logo is new artwork: show the lockup to the National Brand Team.",
      },
    },
  },
  args: { appName: "Campfire", items, current: "events", account },
} satisfies Meta<typeof TopBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SignedIn: Story = {};
export const SignedOut: Story = { args: { account: null, signInHref: "#sign-in" } };
export const WithPhoto: Story = { args: { account: { ...account, photoUrl: "sample-photo.svg" } } };
/** The photo address fails, so the initials show. */
export const BrokenPhoto: Story = { args: { account: { ...account, photoUrl: "https://photos.invalid/jordan.jpg" } } };
export const MenuOpen: Story = { args: { account: { ...account, defaultOpen: true } }, parameters: { docs: { story: { height: "420px" } } } };
export const Hover: Story = { parameters: { pseudo: { hover: ["a[href='#profile']"] } } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: true } } };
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
          { key: "profile", label: "Profile", href: "#profile", icon: IconUser },
          { key: "manage", label: "Manage", href: "#manage", icon: IconSliders },
          { key: "help", label: "Help", href: "#help", icon: IconHelp },
        ]}
      />
    </div>
  ),
};
export const AppShellOnPhone: Story = { ...AppShell, globals: phone };
