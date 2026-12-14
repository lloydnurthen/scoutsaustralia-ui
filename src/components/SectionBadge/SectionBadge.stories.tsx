import type { Meta, StoryObj } from "@storybook/react-vite";
import { SectionBadge } from "./SectionBadge";

const meta = {
  title: "People/Section badge",
  component: SectionBadge,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A Section's name on its official colour from the Scouts Australia Brand Guidelines: Joey Scouts brown, Cub Scouts yellow, Scouts green, " +
          "Venturer Scouts maroon and Rover Scouts red. Joey Scouts use the darkest Joey brown, because the primary brown is under 4.5:1 with white words. " +
          "Use the full name by default and the short name where space is tight. The colours stay the same in dark mode.",
      },
    },
  },
  args: { section: "cubs" },
} satisfies Meta<typeof SectionBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CubScouts: Story = {};
export const EverySection: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <SectionBadge section="joeys" />
      <SectionBadge section="cubs" />
      <SectionBadge section="scouts" />
      <SectionBadge section="venturers" />
      <SectionBadge section="rovers" />
    </div>
  ),
};
export const ShortNames: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <SectionBadge section="joeys" short />
      <SectionBadge section="cubs" short />
      <SectionBadge section="scouts" short />
      <SectionBadge section="venturers" short />
      <SectionBadge section="rovers" short />
    </div>
  ),
};
