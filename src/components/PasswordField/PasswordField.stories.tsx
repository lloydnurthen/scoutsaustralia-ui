import type { Meta, StoryObj } from "@storybook/react-vite";
import { fireEvent, waitFor } from "storybook/test";
import { PasswordField } from "./PasswordField";

const meta = {
  title: "Forms/PasswordField",
  component: PasswordField,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Hidden by default, with a way to check what was typed. People can paste, and password managers can fill it. Show appears once React is running; with no page scripts it's a plain password box.",
      },
    },
  },
  args: { hint: "At least 12 characters", autoComplete: "new-password" },
} satisfies Meta<typeof PasswordField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Hidden: Story = { args: { defaultValue: "example only" } };
export const Shown: Story = { args: { defaultValue: "example only" }, play: async ({ canvasElement }) => {
    await waitFor(() => fireEvent.click(canvasElement.querySelector(".sa-box__show")!));
  } };
export const Error: Story = { args: { defaultValue: "word", error: "Use at least 12 characters." } };
export const Disabled: Story = { args: { disabled: true } };
