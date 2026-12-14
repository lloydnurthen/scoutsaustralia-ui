import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect } from "react";
import { Button, ButtonRow } from "../Button/Button";
import { ToastProvider, useToast } from "./Toast";
import type { ToastOptions } from "./Toast";

const meta = {
  title: "Feedback/Toast",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A short message that something saved or failed. Put ToastProvider around the app once, then call useToast().show(). " +
          "Success and info toasts go after 10 seconds, but the clock stops while the pointer or keyboard focus is on them; errors stay until closed. " +
          "Say what happened and what to do next. For anything that must not be missed, use a Notice on the page instead.",
      },
      story: { inline: false, iframeHeight: 360 },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function Show({ toasts }: { toasts: ToastOptions[] }) {
  const { show } = useToast();
  useEffect(() => {
    toasts.forEach((t) => show({ duration: 600000, ...t }));
  }, [show, toasts]);
  return null;
}

const saved: ToastOptions = { tone: "success", message: "Saved. Your Contingent Leader can see your changes now." };
const failed: ToastOptions = { tone: "error", message: "We couldn't save your changes. Check your connection and try again." };
const removed: ToastOptions = {
  tone: "info",
  message: "Avery Nguyen was removed from Patrol 3.",
  action: { label: "Undo", onClick: () => {} },
};

export const AllTones: Story = {
  render: () => (
    <ToastProvider>
      <Show toasts={[saved, removed, failed]} />
    </ToastProvider>
  ),
};
export const OnPhone: Story = { ...AllTones, globals: { viewport: { value: "phone" } } };

function Buttons() {
  const { show } = useToast();
  return (
    <ButtonRow>
      <Button variant="primary" onClick={() => show(saved)}>
        Save Changes
      </Button>
      <Button variant="secondary" onClick={() => show(removed)}>
        Remove From Patrol
      </Button>
      <Button variant="danger" onClick={() => show(failed)}>
        Fail to Save
      </Button>
    </ButtonRow>
  );
}
export const TryIt: Story = {
  render: () => (
    <ToastProvider>
      <div style={{ padding: 24 }}>
        <Buttons />
      </div>
    </ToastProvider>
  ),
};
