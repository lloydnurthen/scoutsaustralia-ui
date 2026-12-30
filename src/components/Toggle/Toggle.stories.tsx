import type { Meta, StoryObj } from "@storybook/react-vite";
import { Toggle } from "./Toggle";

const meta = {
  title: "Forms/Toggle",
  component: Toggle,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A switch for a setting that takes effect straight away, such as email alerts. The knob moves across when it's on, so the state is never shown by colour alone. " +
          "For a choice that's saved with a form, use a Checkbox instead.",
      },
    },
  },
  args: { label: "Email me when someone applies", hint: "We'll send one email a day at most" },
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Off: Story = {};
export const On: Story = { args: { defaultChecked: true } };
export const Hover: Story = { parameters: { pseudo: { hover: true } } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: ["button"] } } };
export const Disabled: Story = { args: { disabled: true } };
export const DisabledOn: Story = { args: { disabled: true, defaultChecked: true } };
export const OnPhone: Story = {
  globals: { viewport: { value: "phone" } },
  args: { label: "Show my mobile number to my Patrol Leader", defaultChecked: true },
};
