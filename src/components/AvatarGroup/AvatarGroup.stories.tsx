import type { Meta, StoryObj } from "@storybook/react-vite";
import { AvatarGroup } from "./AvatarGroup";

const meta = {
  title: "People/AvatarGroup",
  component: AvatarGroup,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Several people in one small space. The last circle says how many more. Say the number in words beside it.",
      },
    },
  },
  args: {
    label: "People going",
    people: [
      { key: "1", name: "Sam Okafor" },
      { key: "2", name: "Riley Chen", photoUrl: "sample-photo.svg" },
      { key: "3", name: "Priya Natarajan" },
    ],
  },
} satisfies Meta<typeof AvatarGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Three: Story = {};
export const MoreThanThree: Story = {
  args: { total: 8 },
  render: (args) => (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <AvatarGroup {...args} />
      <span className="sa-type-detail">8 people going</span>
    </div>
  ),
};
export const Small: Story = { args: { size: 36, max: 2, total: 4 } };
