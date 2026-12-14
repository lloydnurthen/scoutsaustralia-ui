import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { ActionMenu } from "./ActionMenu";

const items = [
  { label: "Edit Event", onSelect: fn() },
  { label: "Copy Link", onSelect: fn() },
  { label: "Download Report", onSelect: fn() },
  { label: "Cancel Event", onSelect: fn(), danger: true },
];

const meta = {
  title: "Navigation/ActionMenu",
  component: ActionMenu,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A button that opens a short list of actions, each 48px tall. Something that removes or can't be undone is red; ask to confirm it after. " +
          "Keyboard: arrows move, Home and End jump, Escape closes and returns to the button. Use the three-dot button in table rows and cards, " +
          "with context so a screen reader knows which row it belongs to.",
      },
    },
  },
  args: { label: "Actions", items },
  decorators: [(Story) => <div style={{ minHeight: 300 }}><Story /></div>],
} satisfies Meta<typeof ActionMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};
export const Open: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Actions" }));
    await expect(canvas.getByRole("menuitem", { name: "Edit Event" })).toHaveFocus();
  },
};
export const ThreeDotsInARow: Story = {
  args: { iconOnly: true, align: "end", label: "Actions", context: "for Wattle Creek Jamboree" },
  render: (args) => (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, padding: "8px 16px", background: "var(--sa-panel)", borderRadius: 16 }}>
      <strong style={{ color: "var(--sa-navy)" }}>Wattle Creek Jamboree</strong>
      <ActionMenu {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: /Actions/ }));
  },
};
export const OnPhone: Story = { ...ThreeDotsInARow, globals: { viewport: { value: "phone" } } };
