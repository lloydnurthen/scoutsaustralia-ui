import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tag } from "./Tag";

const meta = {
  title: "Lists/Tag",
  component: Tag,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A short label that describes a thing: its status, type or Section. One to three words in sentence case, never wrapped, never struck through. " +
          "Tags describe; Pills are for counts and on or off. Pick the tone that matches the words, and let the words carry the meaning.",
      },
    },
  },
  args: { children: "Approved", tone: "success" },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {};
export const Warning: Story = { args: { tone: "warning", children: "Form missing" } };
export const Info: Story = { args: { tone: "info", children: "Online" } };
export const Amber: Story = { args: { tone: "amber", children: "Waiting" } };
export const Danger: Story = { args: { tone: "danger", children: "Cancelled" } };
export const Neutral: Story = { args: { tone: "neutral", children: "Draft" } };
export const EveryTone: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <Tag tone="success">Approved</Tag>
      <Tag tone="warning">Form missing</Tag>
      <Tag tone="info">Online</Tag>
      <Tag tone="amber">Waiting</Tag>
      <Tag tone="danger">Cancelled</Tag>
      <Tag tone="neutral">Draft</Tag>
    </div>
  ),
};
export const WithScreenReaderLabel: Story = { args: { srLabel: "Status: approved" } };
export const OnNavy: Story = {
  render: () => (
    <div className="sa-on-navy sb-navy" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <Tag tone="success">Approved</Tag>
      <Tag tone="info">Online</Tag>
      <Tag tone="amber">Waiting</Tag>
      <Tag tone="danger">Cancelled</Tag>
      <Tag tone="neutral">Draft</Tag>
    </div>
  ),
};
