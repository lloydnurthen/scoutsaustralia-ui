import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { IconFilter } from "../../icons/icons";
import { SearchField } from "./SearchField";

const meta = {
  title: "Forms/SearchField",
  component: SearchField,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A text box with a search icon at the start. `compact` makes it a small pill to sit beside filter pills. It's for searching inside a list or a form; " +
          "for the main search on a page, use SearchBar. The browser's own clear button is hidden so every browser looks the same.",
      },
    },
  },
  args: { label: "Your Group or formation", placeholder: "Start typing a name" },
} satisfies Meta<typeof SearchField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Filled: Story = { args: { defaultValue: "1st Wattle Creek Scout Group" } };
export const WithHint: Story = {
  args: { hint: "Choose from the official list, so your name is always spelt the right way." },
};
export const Hover: Story = { parameters: { pseudo: { hover: true } } };
export const Focus: Story = { parameters: { pseudo: { focus: ["input"], focusVisible: ["input"] } } };
export const Error: Story = { name: "Error", args: { error: "Choose a formation from the list." } };
export const Disabled: Story = { args: { disabled: true, placeholder: "Choose your Branch first" } };
const small = { compact: true, label: "Search events", placeholder: "Search events" };
export const Compact: Story = { args: small };
export const CompactHover: Story = { args: small, parameters: { pseudo: { hover: ["input"] } } };
export const CompactFocus: Story = { args: small, parameters: { pseudo: { focus: ["input"], focusVisible: ["input"] } } };
export const CompactFilled: Story = { name: "Compact, filled", args: { ...small, defaultValue: "camp" } };
export const CompactDisabled: Story = { args: { ...small, disabled: true } };
export const CompactWithAction: Story = { name: "Compact, with an action", args: { ...small, action: { label: "Filters", icon: IconFilter, onClick: fn() } } };
export const OnPhone: Story = {
  globals: { viewport: { value: "phone" } },
  args: { defaultValue: "1st Brownsea Island Sea Scout Group and Venturer Unit" },
};
