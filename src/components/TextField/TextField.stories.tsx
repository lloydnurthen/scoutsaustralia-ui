import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconPin } from "../../icons/icons";
import { TextField } from "./TextField";

const meta = {
  title: "Forms/TextField",
  component: TextField,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A label, an optional hint and a 52px white text box. Hover darkens the edge, focus turns it blue with the focus ring, " +
          "and an error turns it red with an icon and a line that says how to fix it. " +
          "Labels are sentence case. Error messages say what to do: \"Enter a 10-digit Australian mobile number, starting with 04.\"",
      },
    },
  },
  args: { label: "Preferred name", hint: "What people call you at Scouts" },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Rest: Story = {};
export const Hover: Story = { parameters: { pseudo: { hover: true } } };
export const Focus: Story = { parameters: { pseudo: { focus: ["input"], focusVisible: ["input"] } } };
export const Filled: Story = { args: { defaultValue: "Jordan" } };

export const Optional: Story = { args: { label: "Nickname", optional: true, hint: undefined } };
export const WithLimit: Story = { name: "With a limit", args: { label: "Short title", hint: "Shown on the card", maxLength: 60, showCount: true, defaultValue: "Autumn camp" } };
export const WithIcon: Story = { name: "With an icon", args: { label: "Place", hint: undefined, icon: IconPin, placeholder: "Suburb or postcode" } };

export const Error: Story = {
  name: "Error",
  args: {
    label: "Mobile number",
    hint: undefined,
    type: "tel",
    autoComplete: "tel",
    defaultValue: "0412 34",
    error: "Enter a 10-digit Australian mobile number, starting with 04.",
  },
};

export const Disabled: Story = {
  render: (args) => (
    <div className="sb-stack">
      <TextField {...args} disabled defaultValue="Avery Nguyen" aria-describedby="name-locked" />
      <p id="name-locked" className="sa-type-small" style={{ margin: 0 }}>
        Your name comes from your membership record. Ask your Group Leader to change it.
      </p>
    </div>
  ),
  args: { label: "Full name", hint: undefined },
};

/** Every state together, inside a grey card as it sits in a form. */
export const AllStates: Story = {
  render: () => (
    <div className="sb-panel sb-form">
      <TextField label="Preferred name" hint="What people call you at Scouts" />
      <div className="pseudo-hover-all">
        <TextField label="Hover" defaultValue="Jordan" />
      </div>
      <TextField label="Mobile number" type="tel" defaultValue="0412 34" error="Enter a 10-digit Australian mobile number, starting with 04." />
      <TextField label="Full name" disabled defaultValue="Avery Nguyen" />
    </div>
  ),
};
