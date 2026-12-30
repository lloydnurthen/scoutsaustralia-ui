import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactNode } from "react";
import { IconCalendar, IconDocument, IconHelp, IconPeople, IconSearch, IconSliders } from "../icons/icons";
import type { AccountMenuProps } from "../components/AccountMenu/AccountMenu";
import { ManageMenu } from "../components/ManageMenu/ManageMenu";
import { PhoneTabs } from "../components/PhoneTabs/PhoneTabs";
import { PlaceList } from "../components/PlaceList/PlaceList";
import { TopBar } from "../components/TopBar/TopBar";
import type { TopBarItem } from "../components/TopBar/TopBar";

const RULE = `
**Tabs and the top bar are places. The photo is you.** Every Scout App follows these seven points.

1. **Places on a phone.** Up to five tabs. A top-bar drop-down counts as one tab. With six or more places, the fifth tab is More, which opens its own More page listing every place. More never goes to the profile or account page.
2. **The photo.** The right of the top bar shows the person's Scout Apps photo, 36px round with a 44px area to press, or their initials when there's no photo or it won't load. It's read out as "Your account, name".
3. **Behind the photo.** Name and email, then My profile, Password and sign-in, Email settings, and the app's own pages about you (such as My record or My emails), then Appearance (Automatic, Light or Dark), then Sign out, which posts a form. Never places to go, admin tools, Help, the More list or anything about other people.
4. **Drop-downs.** On computers, two or more related pages can share one top-bar word that opens a list, one level deep (a details disclosure, so it works with no page scripts). On a phone the drop-down is one tab that goes to a page listing the same pages (PlaceList). A group with one page is a plain link.
5. **My profile lives in one place**: behind the photo. It's never a tab, never in More and never in the footer.
6. **Side menu or drop-down.** Use a drop-down for up to seven pages. Use a side menu (ManageMenu, from 900px) for an area with more than seven pages or with groups inside it, such as Manage or Admin. On phones there's no side menu: the area's landing page lists its pages (PlaceList) and each page has a link back.

7. **One place means no tabs.** Tabs appear only for people with two or more places. With one place (often just Help), there's no tab bar: that word stays in the top bar on phones too, and the page keeps no space for tabs. So where most people only have Help and admins have more, only admins get tabs. PhoneTabs does this by itself when given fewer than two items.

**Getting to other Scout Apps.** Every Scout App, signed in or not and quick tools included, has the app switcher. With up to about eight apps, it opens from the app's own name in the top bar. With more, it's a button with four squares just left of the bell and photo, and the name goes to the app's first page. TopBar chooses for you. It lists Your apps (when signed in), the apps for everyone, and All Scout Apps. It's a way to other apps, so it never goes behind the photo, and the photo menu never lists apps. See Navigation/AppSwitcher.

**Appearance lives behind the photo.** Every Scout App offers Automatic, Light and Dark in the same place: the account menu, just above Sign out. Automatic follows the device and is the default. The choice is kept on that device only. It's never a top-bar button, a tab or a footer link, and an app's own settings page may repeat it but not move it. See Navigation/AccountMenu.

**Down one page.** SectionLinks jumps between the parts of a long page. Tabs swap one part of a page for another.

Every target is at least 44px. Words in tabs are ten letters at most, so they fit at 360px: Roles, not Appointments.
`;

const account = (open = false): AccountMenuProps => ({
  name: "Sam Okafor",
  email: "sam.okafor@example.org",
  signOutAction: "#sign-out",
  defaultOpen: open,
  links: [
    { href: "#profile", title: "My profile", detail: "Your Scout Apps details and photo" },
    { href: "#sign-in", title: "Password and sign-in", detail: "Password, passkeys and second step" },
    { href: "#email", title: "Email settings", detail: "Choose what we email you about" },
    { href: "#record", title: "My record", detail: "Your term dates and who sees your details" },
  ],
});

const roles = [
  { key: "approvals", label: "Approvals", href: "#approvals", detail: "Term requests waiting for you", count: 3 },
  { key: "terms", label: "Terms", href: "#terms", detail: "Start and end dates" },
  { key: "register", label: "Register", href: "#register", detail: "Every national appointment" },
  { key: "international", label: "International", href: "#international", detail: "Branch membership checks" },
];

/** The National Directory for an admin: eight places, five words. */
const directory: TopBarItem[] = [
  { key: "directory", label: "Directory", href: "#directory", icon: IconSearch },
  { key: "teams", label: "Teams", href: "#teams", icon: IconPeople },
  { key: "branches", label: "Branches", href: "#branches", icon: IconDocument },
  { key: "roles", label: "Roles", href: "#roles", icon: IconCalendar, pages: roles },
  { key: "admin", label: "Admin", href: "#admin", icon: IconSliders },
];

const adminSections = [
  {
    label: "Admin",
    areas: [
      {
        label: "People and teams",
        links: [
          { label: "People", href: "#people", current: true },
          { label: "Teams", href: "#admin-teams" },
          { label: "Team checks", href: "#checks", count: 2 },
          { label: "Load the spreadsheet", href: "#import" },
          { label: "Directory PDF", href: "#edition" },
        ],
      },
      { label: "Access", links: [{ label: "Access", href: "#access" }, { label: "National Team", href: "#national-team" }] },
      { label: "Appointments", links: [{ label: "Annual check", href: "#annual" }, { label: "International roles", href: "#intl" }] },
      { label: "Set-up and records", links: [{ label: "Settings", href: "#settings" }, { label: "Audit log", href: "#audit" }] },
    ],
  },
];

function Page({ title, intro, children }: { title: string; intro?: string; children?: ReactNode }) {
  return (
    <main id="main" style={{ padding: "24px var(--sa-gutter)" }}>
      <h1 className="sa-type-heading-1-phone" style={{ margin: "0 0 8px", color: "var(--sa-heading)" }}>
        {title}
      </h1>
      {intro ? <p style={{ margin: "0 0 24px" }}>{intro}</p> : null}
      {children}
    </main>
  );
}

function Shell({ current, open = false, children }: { current: string; open?: boolean; children: ReactNode }) {
  return (
    <div className="sa-has-phonetabs">
      <TopBar appName="National Directory" items={directory} current={current} account={account(open)} />
      {children}
      <PhoneTabs items={directory} current={current} badge={{ approvals: 3 }} />
    </div>
  );
}

const meta = {
  title: "Foundations/Navigation rule",
  parameters: { layout: "fullscreen", docs: { description: { component: RULE } } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;
const phone = { viewport: { value: "phone" } };

/** Computer: the four appointment pages share the Roles drop-down. */
export const DropDownOnComputer: Story = {
  render: () => (
    <Shell current="approvals">
      <Page title="Approvals" intro="Term requests waiting for your decision." />
    </Shell>
  ),
  play: async ({ canvasElement }) => {
    const drop = canvasElement.querySelector<HTMLDetailsElement>("details.sa-topbar__drop");
    if (drop) drop.open = true;
  },
  parameters: { docs: { story: { height: "420px" } } },
};

/** Computer: Admin has eleven pages in four groups, so it gets a side menu. */
export const SideMenuOnComputer: Story = {
  render: () => (
    <Shell current="admin">
      <div style={{ display: "flex", gap: 40, alignItems: "flex-start", padding: "24px var(--sa-gutter)" }}>
        <ManageMenu label="Admin" sections={adminSections} />
        <div>
          <h1 className="sa-type-heading-1" style={{ margin: "0 0 8px", color: "var(--sa-heading)" }}>People</h1>
          <p style={{ margin: 0 }}>Add someone, correct their details or mark them as left.</p>
        </div>
      </div>
    </Shell>
  ),
};

/** Computer: everything about you is behind the photo. */
export const AccountOnComputer: Story = {
  render: () => (
    <Shell current="directory" open>
      <Page title="Directory" />
    </Shell>
  ),
  parameters: { docs: { story: { height: "560px" } } },
};

/** Phone: five tabs, no More. The Roles tab opens a page listing its four pages. */
export const DropDownOnPhone: Story = {
  globals: phone,
  render: () => (
    <Shell current="roles">
      <Page title="Roles" intro="Choose what you need.">
        <PlaceList label="Roles" groups={[{ places: roles }]} />
      </Page>
    </Shell>
  ),
};

/** Phone: an admin area's landing page lists its pages, in the side menu's groups. */
export const SideMenuOnPhone: Story = {
  globals: phone,
  render: () => (
    <Shell current="admin">
      <Page title="Admin">
        <PlaceList
          label="Admin"
          groups={adminSections[0]!.areas.map((area) => ({
            label: area.label,
            places: area.links.map((l) => ({ key: l.href, label: l.label, href: l.href, count: l.count })),
          }))}
        />
      </Page>
    </Shell>
  ),
};

/** Phone: the photo panel. My profile and My record live only here. */
export const AccountOnPhone: Story = {
  globals: phone,
  render: () => (
    <Shell current="directory" open>
      <Page title="Directory" />
    </Shell>
  ),
};

const seven: TopBarItem[] = [
  { key: "home", label: "Home", href: "#home", icon: IconSearch },
  { key: "events", label: "Events", href: "#events", icon: IconCalendar },
  { key: "people", label: "People", href: "#people", icon: IconPeople },
  { key: "documents", label: "Documents", href: "#documents", icon: IconDocument },
  { key: "reports", label: "Reports", href: "#reports" },
  { key: "settings", label: "Settings", href: "#settings" },
  { key: "help", label: "Help", href: "#help", icon: IconHelp },
];

/** Phone: an app with seven places. More opens its own page, never the profile. */
export const MorePageOnPhone: Story = {
  globals: phone,
  render: () => (
    <div className="sa-has-phonetabs">
      <TopBar appName="Example App" items={seven} current="more" account={account()} />
      <Page title="More" intro="Every place in Example App.">
        <PlaceList
          label="Every place in Example App"
          groups={[
            {
              places: [
                { key: "reports", label: "Reports", href: "#reports", detail: "Numbers for your Group" },
                { key: "settings", label: "Settings", href: "#settings", detail: "How the app works for your Group" },
                { key: "help", label: "Help", href: "#help", detail: "Guides and who to contact" },
              ],
            },
          ]}
        />
      </Page>
      <PhoneTabs items={seven} current="more" moreHref="#more" />
    </div>
  ),
};

const helpOnly: TopBarItem[] = [{ key: "help", label: "Help", href: "#help", icon: IconHelp }];
const helpAndAdmin: TopBarItem[] = [
  { key: "help", label: "Help", href: "#help", icon: IconHelp },
  { key: "admin", label: "Admin", href: "#admin", icon: IconSliders },
];

/** Phone: most people only have Help. No tab bar, Help stays in the top bar, and no space is kept at the bottom. */
export const OnePlaceOnPhone: Story = {
  name: "One place on phone: no tabs",
  globals: phone,
  render: () => (
    <div className="sa-has-phonetabs">
      <TopBar appName="Email Signature Generator" items={helpOnly} account={account()} />
      <Page title="Your signature" intro="Fill in your details and copy your signature into your email app." />
      <PhoneTabs items={helpOnly} />
    </div>
  ),
};

/** Phone: an admin in the same app has two places, so tabs appear. */
export const TwoPlacesOnPhone: Story = {
  name: "Two places on phone: tabs appear",
  globals: phone,
  render: () => (
    <div className="sa-has-phonetabs">
      <TopBar appName="Email Signature Generator" items={helpAndAdmin} current="admin" account={account()} />
      <Page title="Admin" intro="Signature templates and Branch details." />
      <PhoneTabs items={helpAndAdmin} current="admin" />
    </div>
  ),
};

/** Computer: one place is a word beside the photo, the same as any other place. */
export const OnePlaceOnComputer: Story = {
  name: "One place on computer",
  render: () => (
    <div>
      <TopBar appName="Email Signature Generator" items={helpOnly} account={account()} />
      <Page title="Your signature" />
    </div>
  ),
};
