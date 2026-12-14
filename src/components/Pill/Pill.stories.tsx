import type { Meta, StoryObj } from "@storybook/react-vite";
import { Pill } from "./Pill";

const meta = {
  title: "Lists/Status pill",
  component: Pill,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A small rounded word that shows a state. Always a word, never only a colour: the colour just helps people scan. " +
          "success for done, approved or on; waiting for partly done; neutral for not started or off; error for declined.",
      },
    },
  },
  args: { tone: "success", children: "Approved" },
} satisfies Meta<typeof Pill>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AllTones: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <Pill tone="success">Approved</Pill>
      <Pill tone="waiting">Waiting for parent</Pill>
      <Pill tone="neutral">Not started</Pill>
      <Pill tone="error">Declined</Pill>
      <Pill tone="info">New</Pill>
      <Pill tone="success">On</Pill>
      <Pill tone="neutral">Off</Pill>
    </div>
  ),
};
export const InACard: Story = {
  render: () => (
    <div className="sb-panel" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <Pill tone="success">Approved</Pill>
      <Pill tone="waiting">Waiting for parent</Pill>
      <Pill tone="neutral">Not started</Pill>
      <Pill tone="error">Declined</Pill>
    </div>
  ),
};
export const Single: Story = {};
