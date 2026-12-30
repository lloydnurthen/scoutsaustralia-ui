import type { Meta, StoryObj } from "@storybook/react-vite";
import { TimeField } from "./TimeField";

const meta = {
  title: "Forms/TimeField",
  component: TimeField,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A time box built on the browser's own time input, so phones show their own time wheel and it needs no page scripts. It sends " +
          "24-hour HH:MM. The browser's clock button is hidden (the whole box opens the picker where the browser has one) and our clock icon " +
          "sits on the same right centre line as the Select chevron.",
      },
    },
  },
  args: { label: "Start time", name: "start" },
} satisfies Meta<typeof TimeField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Filled: Story = { args: { defaultValue: "14:30" } };
export const Error: Story = { args: { error: "Enter a start time, such as 2:30 pm." } };
export const Disabled: Story = { args: { disabled: true, defaultValue: "09:00" } };
export const Hover: Story = { parameters: { pseudo: { hover: ["input"] } } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: ["input"], focus: ["input"] } } };
export const OnPhone: Story = { args: { defaultValue: "18:00" }, globals: { viewport: { value: "phone" } } };
