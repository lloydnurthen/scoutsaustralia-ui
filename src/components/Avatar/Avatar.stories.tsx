import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar } from "./Avatar";

const meta = {
  title: "People/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A person's photo, or their initials on sa-tonal when there's none. sa-yellow initials are kept for the signed-in person in the TopBar. " +
          "Use photos only with consent. Set decorative when the name is written beside it.",
      },
    },
  },
  args: { name: "Jordan Ellis" },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Initials: Story = {};
export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <Avatar name="Avery Nguyen" size="small" />
      <Avatar name="Avery Nguyen" />
      <Avatar name="Avery Nguyen" size="large" />
      <Avatar name="Sam" />
    </div>
  ),
};
