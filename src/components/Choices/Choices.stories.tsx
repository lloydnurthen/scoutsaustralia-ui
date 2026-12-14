import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox, ChoiceGroup } from "./Choices";

const meta = {
  title: "Forms/Choice boxes",
  component: ChoiceGroup,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Radio buttons and tick boxes as white boxes you can tap anywhere on. The chosen box turns blue with a pale blue fill, as well as showing the tick or dot. " +
          "Use for two to six options; for more, use Select. **Checkbox** is one tick box on its own.",
      },
    },
  },
  args: {
    type: "radio",
    name: "apply",
    legend: "How do people apply?",
    choices: [
      { value: "self", label: "Members apply themselves" },
      { value: "parent", label: "A parent applies for them" },
      { value: "team", label: "The event team adds them" },
    ],
    defaultValue: "self",
  },
} satisfies Meta<typeof ChoiceGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Radio: Story = {};

export const Checkboxes: Story = {
  args: {
    type: "checkbox",
    name: "diet",
    legend: "Dietary needs",
    hint: "Choose all that apply",
    choices: [
      { value: "veg", label: "Vegetarian" },
      { value: "gf", label: "Gluten free" },
      { value: "nut", label: "Nut allergy", hint: "We'll also ask about this in your medical details" },
      { value: "halal", label: "Halal" },
    ],
    defaultValue: ["gf"],
  },
};

export const Hover: Story = { parameters: { pseudo: { hover: [".sa-choice:nth-child(2)"] } } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: [".sa-choice:first-child .sa-choice__input"] } } };

export const Error: Story = {
  name: "Error",
  args: { defaultValue: undefined, error: "Choose how people apply." },
};

export const DisabledChoice: Story = {
  args: {
    choices: [
      { value: "self", label: "Members apply themselves" },
      { value: "parent", label: "A parent applies for them" },
      { value: "team", label: "The event team adds them", disabled: true, hint: "Only for national events" },
    ],
  },
};

export const SingleCheckbox: Story = {
  render: () => <Checkbox name="agree" label="I've read the code of conduct" hint="You'll find it in the event handbook" />,
};

export const SingleCheckboxError: Story = {
  render: () => <Checkbox name="agree" label="I've read the code of conduct" error="Tick the box to say you've read the code of conduct." />,
};
