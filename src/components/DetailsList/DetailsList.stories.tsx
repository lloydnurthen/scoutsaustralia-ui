import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tag } from "../Tag/Tag";
import { DetailsList } from "./DetailsList";

const meeting = [
  { label: "When", value: <>Saturday 14 March 2027<br />10:00 am to 4:00 pm, Sydney time</> },
  { label: "Type", value: <Tag tone="info">In person</Tag> },
  { label: "Where", value: "Scout Place, 1 Example Street, Lidcombe" },
  { label: "Status", value: <Tag tone="warning">Tentative</Tag> },
  { label: "Note", value: "Moved from 7 March because of the long weekend." },
];

const meta = {
  title: "Lists/DetailsList",
  component: DetailsList,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Labels and values for one thing, such as a meeting's When, How and Where, or a member's details. On narrow phones each label sits " +
          "above its value, and from 480px they sit side by side. Keep labels to one or two words. Leave a row out rather than show an empty value.",
      },
    },
  },
  args: { items: meeting },
} satisfies Meta<typeof DetailsList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const MeetingDetails: Story = { name: "Meeting details" };
export const Stacked: Story = { args: { layout: "stacked" } };
export const OnPhone: Story = { globals: { viewport: { value: "phone" } } };
