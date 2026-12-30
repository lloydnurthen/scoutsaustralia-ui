import type { Meta, StoryObj } from "@storybook/react-vite";
import { fireEvent, fn } from "storybook/test";
import { Button } from "../Button/Button";
import { ChosenImage, FileRow, FileUpload } from "./FileUpload";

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
export const Hover: Story = { parameters: { pseudo: { hover: [".sa-upload__input"] } } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: [".sa-upload__input"] } } };
export const Error: Story = { name: "Error", args: { error: "Choose a file that's 10 MB or smaller." } };
export const Disabled: Story = { args: { disabled: true, buttonLabel: "Uploads are closed" } };
export const Dropping: Story = {
  name: "Dropping a file",
  play: async ({ canvasElement }) => {
    const pick = canvasElement.querySelector(".sa-upload__pick");
    if (pick) await fireEvent.dragEnter(pick);
  },
};
/** Files on their way: one done, one uploading and one that didn't work. */
export const Files: Story = {
  render: () => (
    <ul className="sa-upload__list" aria-label="Chosen files">
      <FileRow name="Consent form.pdf" detail="1.2 MB" onRemove={fn()} />
      <FileRow name="Hike photo.jpg" image progress={64} onRemove={fn()} />
      <FileRow name="Map.tiff" image error="Not uploaded. Choose a PDF, JPG or PNG." onRemove={fn()} />
    </ul>
  ),
};
export const ImageChosen: Story = {
  render: () => (
    <ChosenImage src="sample-scene-1.svg" alt="A campsite by a river">
      <Button>Replace</Button>
      <Button variant="text">Remove</Button>
    </ChosenImage>
  ),
};
export const OnPhone: Story = { globals: { viewport: { value: "phone" } } };
