import type { Meta, StoryObj } from "@storybook/react-vite";
import { PlaceList } from "./PlaceList";
import { IconBell, IconCalendar, IconDownload, IconUser } from "../../icons/icons";

const meta = {
  title: "Navigation/PlaceList",
  component: PlaceList,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A full-width list of places, one 64px row each. It's the phone's version of a drop-down or side menu: the page a drop-down's tab goes to, " +
          "an admin area's landing page, and the More page. Plain links, so it works with no page scripts. It never lists My profile or other things about you.",
      },
    },
  },
  args: {
    label: "Roles",
    groups: [
      {
        places: [
          { key: "approvals", label: "Approvals", href: "#approvals", detail: "Term requests waiting for you", count: 3 },
          { key: "terms", label: "Terms", href: "#terms", detail: "Start and end dates" },
          { key: "register", label: "Register", href: "#register", detail: "Every national appointment" },
          { key: "international", label: "International", href: "#international", detail: "Branch membership checks" },
        ],
      },
    ],
  },
} satisfies Meta<typeof PlaceList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** An admin area's landing page on a phone: the same groups as its side menu. */
export const Grouped: Story = {
  args: {
    label: "Admin",
    current: "people",
    groups: [
      {
        label: "People and teams",
        places: [
          { key: "people", label: "People", href: "#people", detail: "Add, correct or mark as left" },
          { key: "checks", label: "Team checks", href: "#checks", detail: "Ask owners to confirm their lists", count: 2 },
        ],
      },
      { label: "Set-up and records", places: [{ key: "audit", label: "Audit log", href: "#audit", detail: "Who did what, and when" }] },
    ],
  },
};
export const Hover: Story = { parameters: { pseudo: { hover: ["a[href='#terms']"] } } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: ["a[href='#terms']"] } } };
export const OnPhone: Story = { globals: { viewport: { value: "phone" } } };

const settings = {
  label: "Settings",
  groups: [
    {
      label: "Your account",
      places: [
        { key: "profile", href: "#profile", label: "My profile", icon: IconUser, value: "Jordan Ellis" },
        { key: "notifications", href: "#notifications", label: "Notifications", icon: IconBell, value: "Push and email" },
      ],
    },
    {
      label: "Calendar",
      places: [
        { key: "summary", href: "#summary", label: "Daily summary", icon: IconCalendar, value: "7:00 am" },
        { key: "export", href: "#export", label: "Download my events", icon: IconDownload },
      ],
    },
  ],
};
export const SettingsList: Story = { name: "Settings, with icons and values", args: settings };
export const SettingsListOnPhone: Story = { name: "Settings on phone", args: settings, globals: { viewport: { value: "phone" } } };
