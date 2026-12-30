import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { IconCopy, IconDelete, IconDownload, IconEdit } from "../../icons/icons";
import { ActionMenu } from "./ActionMenu";

const items = [
  { label: "Edit event", onSelect: fn() },
  { label: "Copy link", onSelect: fn() },
  { label: "Download report", onSelect: fn() },
  { label: "Cancel event", onSelect: fn(), danger: true },
];

const meta = {
  title: "Navigation/ActionMenu",
  component: ActionMenu,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A button that opens a short list of actions, each 44px tall. Something that removes or can't be undone is red; ask to confirm it after. " +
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
    await expect(canvas.getByRole("menuitem", { name: "Edit event" })).toHaveFocus();
  },
};
const open: Story["play"] = async ({ canvasElement }) => {
  await userEvent.click(within(canvasElement).getAllByRole("button")[0]!);
};
export const WithIcons: Story = {
  args: {
    label: "Options",
    items: [
      { label: "Edit", icon: IconEdit, onSelect: fn() },
      { label: "Copy link", icon: IconCopy, onSelect: fn() },
      { label: "Download", icon: IconDownload, onSelect: fn() },
      { label: "Delete", icon: IconDelete, onSelect: fn(), danger: true },
    ],
  },
  play: open,
};
/** Headings set apart two short groups. A tick shows what's chosen, and a count sits at the end. */
export const Grouped: Story = {
  args: {
    label: "View",
    items: [
      { group: "Sort by", label: "Newest first", chosen: true, onSelect: fn() },
      { group: "Sort by", label: "Name", chosen: false, onSelect: fn() },
      { group: "Show", label: "Past events", end: 12, onSelect: fn() },
    ],
  },
  play: open,
};
export const ItemHover: Story = { args: { items: [{ label: "Edit event", onSelect: fn() }, { label: "Copy link", onSelect: fn() }] }, parameters: { pseudo: { hover: [".sa-actions__menu li:nth-child(2) button"] } }, play: open };
export const ItemDisabled: Story = {
  args: {
    items: [
      { label: "Edit event", onSelect: fn() },
      { label: "Copy link", onSelect: fn(), disabled: true },
      { label: "Cancel event", onSelect: fn(), danger: true },
    ],
  },
  play: open,
};
export const ThreeDotsClosed: Story = { args: { iconOnly: true, context: "for Wattle Creek Jamboree" } };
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
