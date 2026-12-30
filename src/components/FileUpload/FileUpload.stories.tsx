import type { Meta, StoryObj } from "@storybook/react-vite";
import { FileUpload } from "./FileUpload";

const meta = {
  title: "Forms/FileUpload",
  component: FileUpload,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Choose a file from the device. Press the box to open the device's own file picker, or the camera on a phone, or drop a file on it. " +
          "Say which kinds of file and how big in the hint. Chosen files are listed with a Remove button each.",
      },
    },
  },
  args: { label: "Copy of your passport", hint: "A PDF, JPG or PNG, up to 10 MB", accept: ".pdf,.jpg,.jpeg,.png" },
} satisfies Meta<typeof FileUpload>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Multiple: Story = { args: { label: "Photos from the hike", hint: "JPG or PNG, up to 5 MB each", multiple: true, accept: ".jpg,.jpeg,.png" } };
export const Hover: Story = { parameters: { pseudo: { hover: [".sa-upload__pick"] } } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: [".sa-upload__input"] } } };
export const Error: Story = { name: "Error", args: { error: "Choose a file that's 10 MB or smaller." } };
export const Disabled: Story = { args: { disabled: true } };
