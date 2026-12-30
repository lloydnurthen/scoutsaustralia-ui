import type { Meta, StoryObj } from "@storybook/react-vite";
import { Select } from "./Select";

const sections = [
  { value: "joey", label: "Joey Scouts" },
  { value: "cub", label: "Cub Scouts" },
  { value: "scout", label: "Scouts" },
  { value: "venturer", label: "Venturer Scouts" },
  { value: "rover", label: "Rover Scouts" },
];

const meta = {
  title: "Forms/Select",
  component: Select,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A drop-down that looks like a text box, with our own chevron set 16px in from the edge so it looks the same in every browser. " +
          "It starts on a short \"Select…\": the label already asks the question. Use it for more than six options; for two to six, use ChoiceGroup.",
      },
    },
  },
  args: { label: "Section", options: sections },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Chosen: Story = { args: { defaultValue: "venturer" } };
export const WithHint: Story = { args: { hint: "The section you're in now, not the one you're moving to" } };
export const Hover: Story = { parameters: { pseudo: { hover: true } } };
export const Focus: Story = { parameters: { pseudo: { focus: ["select"], focusVisible: ["select"] } } };
export const Grouped: Story = {
  args: {
    label: "Role",
    defaultValue: "cubs",
    options: [
      { group: "Youth", value: "joeys", label: "Joey Scouts" },
      { group: "Youth", value: "cubs", label: "Cub Scouts" },
      { group: "Adults", value: "leaders", label: "Leaders" },
      { group: "Adults", value: "helpers", label: "Helpers" },
    ],
  },
};
export const Error: Story = { name: "Error", args: { error: "Choose your section." } };
export const Disabled: Story = { args: { disabled: true, defaultValue: "scout" } };
export const LongOptionOnPhone: Story = {
  globals: { viewport: { value: "phone" } },
  args: {
    label: "Scout Group",
    defaultValue: "a",
    options: [{ value: "a", label: "1st Brownsea Island Sea Scout Group and Rover Scout Unit" }],
  },
};
