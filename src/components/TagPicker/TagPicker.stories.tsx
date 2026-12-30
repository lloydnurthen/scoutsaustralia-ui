import type { Meta, StoryObj } from "@storybook/react-vite";
import { fireEvent, waitFor } from "storybook/test";
import { TagPicker } from "./TagPicker";

const type =
  (typed: string) =>
  async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await waitFor(() => fireEvent.change(canvasElement.querySelector('[role="combobox"]')!, { target: { value: typed } }));
  };

const meta = {
  title: "Forms/TagPicker",
  component: TagPicker,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "For choosing several from a long list. What's chosen sits in the field, and each can be removed. Type to find one; arrow keys and Enter choose it; Backspace in the empty box removes the last. With no page scripts it's a list of tick boxes that scrolls. For six choices or fewer, use a ChoiceGroup with tick boxes.",
      },
    },
  },
  args: {
    label: "Tags",
    name: "tags",
    max: 5,
    hint: "Choose up to five.",
    options: ["At night", "Cooking", "Indoors", "Navigation", "Outdoor", "Rainy day", "Walking", "Water", "Wattle"].map((label) => ({ value: label.toLowerCase().replace(" ", "-"), label })),
  },
} satisfies Meta<typeof TagPicker>;

export default meta;
type Story = StoryObj<typeof meta>;
const phone = { viewport: { value: "phone" } };

export const Empty: Story = {};
export const Chosen: Story = { args: { defaultValue: ["outdoor", "at-night"] } };
export const Focus: Story = { args: { defaultValue: ["outdoor"] }, parameters: { pseudo: { focus: ["input"], focusVisible: ["input"] } } };
export const Open: Story = { args: { defaultValue: ["outdoor"] }, play: type("wa"), parameters: { docs: { story: { height: "280px" } } } };
export const NoMatch: Story = { play: type("xyz"), parameters: { docs: { story: { height: "200px" } } } };
export const Error: Story = { args: { error: "Choose at least one tag." } };
export const Disabled: Story = { args: { defaultValue: ["outdoor", "at-night"], disabled: true } };
export const OnPhone: Story = { ...Open, globals: phone };
