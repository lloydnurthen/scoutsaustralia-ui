import type { Meta, StoryObj } from "@storybook/react-vite";
import { TextArea } from "./TextArea";

const meta = {
  title: "Forms/TextArea",
  component: TextArea,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A text box for a few sentences or more, such as notes or a message. It matches TextField: label, optional hint, and the error under " +
          "the box. It starts four lines tall and people can drag it taller. With `maxLength` it shows how much of the limit is used.",
      },
    },
  },
  args: { label: "Notes for the committee", hint: "Anything people should know before they come", name: "notes" },
} satisfies Meta<typeof TextArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Filled: Story = { args: { defaultValue: "Bring the draft budget. We'll finish by 4 pm so people can catch the train." } };
export const WithLimit: Story = { name: "With a character limit", args: { hint: "Shown to everyone", maxLength: 200, defaultValue: "Bring a hat and a full water bottle." } };
export const Error: Story = { args: { error: "Enter a note, or untick Add a note." } };
export const Disabled: Story = { args: { disabled: true, defaultValue: "Notes are locked once the meeting is over." } };
export const Hover: Story = { parameters: { pseudo: { hover: ["textarea"] } } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: ["textarea"], focus: ["textarea"] } } };
export const OnPhone: Story = { args: { maxLength: 200 }, globals: { viewport: { value: "phone" } } };
