import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { PersonChip, PersonChipList } from "./PersonChip";

const people = [
  { id: "1", name: "Jordan Ellis" },
  { id: "2", name: "Avery Nguyen" },
  { id: "3", name: "Sam Okafor-Whitlock" },
  { id: "4", name: "Riley Tanaka" },
];

const meta = {
  title: "Lists/People chips",
  component: PersonChipList,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Chips show people or tags you've chosen, each with a remove button that's 44px to press and that names the person (\"Remove Avery Nguyen\"). They wrap onto new lines on a phone. " +
          "After a remove, move focus somewhere sensible, such as the next chip or the field used to add people.",
      },
    },
  },
  args: { label: "Leaders chosen", people },
} satisfies Meta<typeof PersonChipList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Removable: Story = {
  render: function Demo(args) {
    const [list, setList] = useState(args.people);
    return <PersonChipList {...args} people={list} onRemove={(id) => setList((l) => l.filter((p) => p.id !== id))} />;
  },
};
export const ReadOnly: Story = {};
export const RemoveHover: Story = { ...Removable, parameters: { pseudo: { hover: ["[aria-label='Remove Avery Nguyen']"] } } };
export const RemoveFocus: Story = { ...Removable, parameters: { pseudo: { focusVisible: ["[aria-label='Remove Avery Nguyen']"] } } };
export const OnPhone: Story = { ...Removable, globals: { viewport: { value: "phone" } } };
export const OneChip: Story = { render: () => <PersonChip name="Jordan Ellis" onRemove={() => {}} /> };
