import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconCalendar, IconDocument, IconDownload } from "../../icons/icons";
import { PhoneTabs } from "../PhoneTabs/PhoneTabs";
import { useEffect } from "react";
import { Button, ButtonRow } from "../Button/Button";
import { StaticToast, ToastProvider, useToast } from "./Toast";
import type { ToastOptions } from "./Toast";

const meta = {
  title: "Feedback/Toast",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A short message that something saved or failed. Put ToastProvider around the app once, then call useToast().show(). " +
          "A plain message is only words, or words and one action such as Undo. Success and error have an icon and a close button. Success and plain toasts go after 10 seconds, but the clock stops while the pointer or keyboard focus is on them; errors stay until closed. " +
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
const failed: ToastOptions = { tone: "error", message: "Not saved. Check your connection.", action: { label: "Try again", onClick: () => {} } };
const plain: ToastOptions = { tone: "info", message: "Changes saved" };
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
export const Plain: Story = {
  render: () => (
    <ToastProvider>
      <Show toasts={[plain]} />
    </ToastProvider>
  ),
};
export const WithUndo: Story = {
  render: () => (
    <ToastProvider>
      <Show toasts={[removed]} />
    </ToastProvider>
  ),
};
export const OnPhone: Story = { ...AllTones, globals: { viewport: { value: "phone" } } };

function Buttons() {
  const { show } = useToast();
  return (
    <ButtonRow>
      <Button variant="primary" onClick={() => show(saved)}>
        Save changes
      </Button>
      <Button variant="secondary" onClick={() => show(removed)}>
        Remove from patrol
      </Button>
      <Button variant="danger" onClick={() => show(failed)}>
        Fail to save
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

/** For apps with no page scripts: the server renders it once after a form posts. Close is a link. */
export const FromTheServer: Story = {
  name: "From the server, no scripts",
  render: () => <StaticToast message="Meeting saved. Everyone subscribed will see it within an hour." closeHref="#meeting" />,
};
export const FromTheServerError: Story = {
  name: "From the server, error",
  render: () => <StaticToast tone="error" message="That meeting has been changed by someone else. Check it and try again." closeHref="#meeting" />,
};
/** Above the floating PhoneTabs, never on top of them. */
export const AbovePhoneTabs: Story = {
  name: "Above the phone tabs",
  globals: { viewport: { value: "phone" } },
  render: () => (
    <div style={{ minHeight: 600 }}>
      <StaticToast message="Meeting saved." closeHref="#meeting" />
      <PhoneTabs
        current="calendar"
        items={[
          { key: "calendar", label: "Calendar", href: "#calendar", icon: IconCalendar },
          { key: "year", label: "Year", href: "#year", icon: IconDocument },
          { key: "subscribe", label: "Subscribe", href: "#subscribe", icon: IconDownload },
        ]}
      />
    </div>
  ),
};
