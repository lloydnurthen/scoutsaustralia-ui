import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconInfo } from "../../icons/icons";
import { NotificationList } from "./NotificationList";

const meta = {
  title: "Feedback/NotificationList",
  component: NotificationList,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The page the bell in the TopBar opens: your notifications, newest first. A card can carry its own buttons, so people can act " +
          "without leaving, such as Approve and Not Now on an appointment request. Each button is a small form, so it works with no page " +
          "scripts. New ones have a yellow bar and are read out as New. Keep it to things that need the person.",
      },
    },
  },
  args: {
    items: [
      {
        id: "n1",
        title: "Approve Avery Ng's term as Group Leader",
        detail: "Sam Patel asked for Wattle Creek Scout Group.",
        when: "Today, 3:40 pm",
        person: { name: "Avery Ng" },
        unread: true,
        actions: [
          { label: "Approve", action: "#approve", primary: true },
          { label: "Not Now", action: "#not-now" },
        ],
      },
      {
        id: "n2",
        title: "Riley Moana's Working with Children Check ends in 30 days",
        detail: "Remind them to renew it.",
        when: "Yesterday",
        person: { name: "Riley Moana" },
        actions: [{ label: "Review Details", href: "#riley" }],
      },
      {
        id: "n3",
        title: "Campfire will be down for upkeep on Sunday morning",
        detail: "From 6 am to 8 am, Sydney time.",
        when: "18 Nov",
        icon: IconInfo,
        href: "#upkeep",
      },
    ],
  },
} satisfies Meta<typeof NotificationList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { args: { items: [] } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: [".sa-inbox__actions .sa-button--primary"] } } };
export const OnPhone: Story = { globals: { viewport: { value: "phone" } } };
