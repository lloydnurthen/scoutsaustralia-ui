import type { Meta, StoryObj } from "@storybook/react-vite";
import { NumberField } from "./NumberField";

const meta = {
  title: "Forms/NumberField",
  component: NumberField,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "For small numbers people nudge up or down. They can type it too. It's the browser's own number input, so it works with no page scripts; the two buttons appear once React is running. For a number nobody would nudge, such as a member number, use TextField.",
      },
    },
  },
  args: { label: "People", name: "people", min: 1, max: 40, defaultValue: 12, hint: "From 1 to 40" },
} satisfies Meta<typeof NumberField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const LowestNumber: Story = { args: { defaultValue: 1 } };
export const HighestNumber: Story = { args: { defaultValue: 40 } };
export const Error: Story = { args: { defaultValue: 48, error: "Enter a number from 1 to 40." } };
export const Disabled: Story = { args: { disabled: true } };
export const Hover: Story = { parameters: { pseudo: { hover: [".sa-box"] } } };
export const Focus: Story = { parameters: { pseudo: { focus: ["input"], focusVisible: ["input"] } } };
export const ButtonKeyboardFocus: Story = { parameters: { pseudo: { focusVisible: ["button"] } } };
