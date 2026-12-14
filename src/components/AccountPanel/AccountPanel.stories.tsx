import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { AccountPanel } from "./AccountPanel";

const meta = {
  title: "Navigation/AccountPanel",
  component: AccountPanel,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Slides in from the right when you tap your initials in the TopBar: who you are, your account links and Sign Out. " +
          "A modal dialog, 360px wide on a computer and full screen on a phone. Escape, Close or a tap on the backdrop closes it.",
      },
      story: { inline: false, iframeHeight: 640 },
    },
  },
  args: {
    open: true,
    onClose: fn(),
    onSignOut: fn(),
    name: "Jordan Ellis",
    email: "jordan.ellis@example.org",
    initials: "JE",
    links: [
      { label: "My profile", description: "Your details, Scout Group and emergency contacts", href: "#profile" },
      { label: "Password and sign-in", description: "Change your password or sign-in email", href: "#password" },
      { label: "Email settings", description: "Choose which emails we send you", href: "#emails" },
    ],
  },
} satisfies Meta<typeof AccountPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {};
export const OnPhone: Story = { globals: { viewport: { value: "phone" } } };
export const LongEmail: Story = { args: { email: "jordan.ellis.venturer.leader@wattlecreekscouts.example.org" } };
