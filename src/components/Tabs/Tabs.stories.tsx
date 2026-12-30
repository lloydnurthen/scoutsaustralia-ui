import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tabs } from "./Tabs";

const tabs = [
  { id: "applications", label: "Applications", count: 214, content: <p>214 applications, 18 waiting for a parent.</p> },
  { id: "leaders", label: "Leaders", count: 26, content: <p>26 leaders on the event team.</p> },
  { id: "patrols", label: "Patrols", content: <p>Patrols are set once applications close.</p> },
  { id: "medical", label: "Medical", content: <p>Medical details for everyone attending.</p> },
  { id: "payments", label: "Payments", content: <p>Fees paid and owing.</p> },
];

const meta = {
  title: "Lists/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Tabs switch between views of one page. Left and Right move and open tabs, Home and End jump to the ends, Tab moves into the panel. " +
          "On a phone the row scrolls sideways inside itself, never the page. For different pages, use links instead.",
      },
    },
  },
  args: { label: "Event views", tabs },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const SecondOpen: Story = { args: { defaultTab: "leaders" } };
export const Hover: Story = { parameters: { pseudo: { hover: ["#storybook-root [role='tab']:nth-child(3)"] } } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: ["[role='tab'][aria-selected='true']"] } } };
export const OneDisabled: Story = { name: "With one disabled", args: { tabs: tabs.map((t) => (t.id === "payments" ? { ...t, disabled: true } : t)) } };
export const OnPhone: Story = { globals: { viewport: { value: "phone" } } };
