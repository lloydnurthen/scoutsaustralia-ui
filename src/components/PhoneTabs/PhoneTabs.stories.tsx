import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconCalendar, IconHelp, IconSliders, IconUser } from "../../icons/icons";
import { PhoneTabs } from "./PhoneTabs";

const three = [
  { label: "Events", href: "#events", current: true, icon: IconCalendar },
  { label: "My profile", href: "#profile", icon: IconUser },
  { label: "Manage", href: "#manage", icon: IconSliders },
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
          "Under 768px, places to go become three or four tabs fixed to the bottom of the screen. Hidden from 768px, where the TopBar shows them as words. " +
          "View these stories at phone width.",
      },
    },
  },
  globals: { viewport: { value: "phone" } },
  args: { items: three },
} satisfies Meta<typeof PhoneTabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ThreeTabs: Story = {};
export const FourTabs: Story = { args: { items: [...three, { label: "Help", href: "#help", icon: IconHelp }] } };
export const Hover: Story = { parameters: { pseudo: { hover: ["a[href='#profile']"] } } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: ["a[href='#manage']"] } } };
