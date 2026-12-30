import type { Meta, StoryObj } from "@storybook/react-vite";
import { TextLink } from "./TextLink";

const meta = {
  title: "Actions/TextLink",
  component: TextLink,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "For going somewhere. Use a Button for doing something. On its own a link is bold; inside a sentence it also gets an underline, so colour is never the only sign. The words say where it goes.",
      },
    },
  },
  args: { href: "#packing", children: "Packing list" },
} satisfies Meta<typeof TextLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Hover: Story = { parameters: { pseudo: { hover: true } } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: ["a"] } } };
export const InASentence: Story = {
  render: () => (
    <p style={{ margin: 0 }}>
      Read the{" "}
      <TextLink inline href="#packing">
        packing list
      </TextLink>{" "}
      before you leave.
    </p>
  ),
};
export const WithAnArrow: Story = { args: { arrow: true, href: "#events", children: "Show all 12 events" } };
