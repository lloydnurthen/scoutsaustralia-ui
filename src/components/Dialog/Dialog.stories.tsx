import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn } from "storybook/test";
import { Button } from "../Button/Button";
import { TextField } from "../TextField/TextField";
import { Dialog } from "./Dialog";

const meta = {
  title: "Feedback/Dialog",
  component: Dialog,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A modal dialog for confirming a choice or a short form. Focus moves in and goes back when it closes, Tab stays inside, Escape closes it. " +
          'Use kind="alert" when the person must answer, such as before cancelling an event: the backdrop won\'t close it. ' +
          "Centred on a computer; a sheet from the bottom on a phone. Keep it short: a longer task deserves its own page.",
      },
      story: { inline: false, iframeHeight: 520 },
    },
  },
  args: { open: true, onClose: fn(), title: "Add a leader" },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ShortForm: Story = {
  args: {
    children: <TextField label="Leader's email" type="email" hint="We'll send them an invitation to join the event team." />,
    actions: (
      <>
        <Button variant="primary">Send Invitation</Button>
        <Button variant="text">Cancel</Button>
      </>
    ),
  },
};

export const ConfirmCancel: Story = {
  args: {
    kind: "alert",
    title: "Cancel Wattle Creek Jamboree?",
    children: (
      <p>
        We'll email the 214 people who applied and refund their fees. You can't undo this.
      </p>
    ),
    actions: (
      <>
        <Button variant="danger">Cancel Event</Button>
        <Button variant="secondary">Keep Event</Button>
      </>
    ),
  },
};

export const OnPhone: Story = { ...ConfirmCancel, globals: { viewport: { value: "phone" } } };

export const OpenAndClose: Story = {
  args: { open: false },
  render: function Demo(args) {
    const [open, setOpen] = useState(false);
    return (
      <div style={{ padding: 24 }}>
        <Button variant="primary" onClick={() => setOpen(true)}>
          Add Leader
        </Button>
        <Dialog
          {...args}
          open={open}
          onClose={() => setOpen(false)}
          actions={
            <>
              <Button variant="primary" onClick={() => setOpen(false)}>
                Send Invitation
              </Button>
              <Button variant="text" onClick={() => setOpen(false)}>
                Cancel
              </Button>
            </>
          }
        >
          <TextField label="Leader's email" type="email" />
        </Dialog>
      </div>
    );
  },
};
