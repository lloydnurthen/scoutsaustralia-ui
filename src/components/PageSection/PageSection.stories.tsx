import type { Meta, StoryObj } from "@storybook/react-vite";
import { PageSection, SectionGroup, SectionGroups } from "./PageSection";

const meta = {
  title: "Layout/PageSection",
  component: PageSection,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Part of a page: a heading, an optional line of explanation, then its content. Space sets sections apart, so there are no boxes or lines around them. SectionGroups puts small groups side by side.",
      },
    },
  },
  args: { title: "What to bring" },
} satisfies Meta<typeof PageSection>;

export default meta;
type Story = StoryObj<typeof meta>;
const phone = { viewport: { value: "phone" } };

export const WithGroups: Story = {
  args: {
    intro: "Tents and cooking gear are shared.",
    children: (
      <SectionGroups>
        <SectionGroup title="To sleep">
          <p>Sleeping bag, mat and a warm layer.</p>
        </SectionGroup>
        <SectionGroup title="To wear">
          <p>Boots, a hat and a rain jacket.</p>
        </SectionGroup>
        <SectionGroup title="To eat">
          <p>Lunch for the first day.</p>
        </SectionGroup>
        <SectionGroup title="To carry it all">
          <p>A pack that fits you, with room to spare.</p>
        </SectionGroup>
      </SectionGroups>
    ),
  },
};
export const HeadingOnly: Story = { args: { children: <p style={{ margin: 0 }}>Everything on this list fits in one pack.</p> } };
export const OnPhone: Story = { ...WithGroups, globals: phone };
