import type { Meta, StoryObj } from "@storybook/react-vite";
import { History } from "./History";

const meta = {
  title: "Lists/History",
  component: History,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "What happened to a thing, newest first, with who did it and when.",
      },
    },
  },
  args: {
    items: [
      { key: "1", person: "Riley Chen", what: "Riley Chen approved the event", when: "Today, 3:40 pm", dateTime: "2027-03-04T15:40+11:00" },
      { key: "2", person: "Priya Natarajan", what: "Priya Natarajan changed the dates", when: "Yesterday, 10:15 am", dateTime: "2027-03-03T10:15+11:00" },
      { key: "3", person: "Sam Okafor", what: "Sam Okafor created the event", when: "2 March 2027", dateTime: "2027-03-02" },
    ],
  },
} satisfies Meta<typeof History>;

export default meta;
type Story = StoryObj<typeof meta>;
const phone = { viewport: { value: "phone" } };

export const Default: Story = {};
export const OnPhone: Story = { globals: phone };
