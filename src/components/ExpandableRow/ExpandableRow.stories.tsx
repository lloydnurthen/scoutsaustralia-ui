import type { Meta, StoryObj } from "@storybook/react-vite";
import { ExpandableRow } from "./ExpandableRow";

const meta = {
  title: "Lists/ExpandableRow",
  component: ExpandableRow,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Shows more in place. Use it for detail most people can skip, never for something everyone needs. Built on details and summary, so it opens with no page scripts.",
      },
    },
  },
  args: { title: "What if it rains?", children: "We move to the hall and run the same program inside." },
} satisfies Meta<typeof ExpandableRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Several: Story = {
  render: () => (
    <div>
      <ExpandableRow title="What if it rains?">We move to the hall and run the same program inside.</ExpandableRow>
      <ExpandableRow title="Can parents stay?" defaultOpen>
        Yes, on Saturday. Tell a leader when you arrive.
      </ExpandableRow>
    </div>
  ),
};
export const Closed: Story = {};
export const Open: Story = { args: { defaultOpen: true } };
export const Hover: Story = { parameters: { pseudo: { hover: ["summary"] } } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: ["summary"] } } };
