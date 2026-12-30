import type { Meta, StoryObj } from "@storybook/react-vite";
import { fireEvent, waitFor } from "storybook/test";
import { useState } from "react";
import type { ReorderItem } from "./ReorderList";
import { ReorderList } from "./ReorderList";

const start: ReorderItem[] = [
  { id: "welcome", label: "Welcome" },
  { id: "knots", label: "Knots in pairs" },
  { id: "pack", label: "Pack up" },
];

const meta = {
  title: "Lists/ReorderList",
  component: ReorderList,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Drag the handle, or press it for Move up and Move down. It works with one finger or a keyboard, and each move is read out. With no page scripts the rows show in order without handles, so give those pages another way to set the order.",
      },
    },
  },
  args: { label: "Program, in order", items: start, onReorder: () => {} },
} satisfies Meta<typeof ReorderList>;

export default meta;
type Story = StoryObj<typeof meta>;
const phone = { viewport: { value: "phone" } };

export const Default: Story = {
  render: (args) => {
    const [items, setItems] = useState(args.items);
    return <ReorderList {...args} items={items} onReorder={setItems} onRemove={(id) => setItems(items.filter((i) => i.id !== id))} />;
  },
};
export const HandleMenu: Story = {
  ...Default,
  play: async ({ canvasElement }) => {
    await waitFor(() => fireEvent.click(canvasElement.querySelectorAll(".sa-reorder__handle button")[1]!));
  },
  parameters: { docs: { story: { height: "260px" } } },
};
/** The row lifts, and a slot shows where it would land. */
export const Dragging: Story = {
  ...Default,
  play: async ({ canvasElement }) => {
    const handle = await waitFor(() => {
      const el = canvasElement.querySelectorAll<HTMLElement>(".sa-reorder__handle")[1];
      if (!el) throw new TypeError("The handles aren't there yet");
      return el;
    });
    // A pretend pointer can't be captured, so leave that step out here.
    handle.setPointerCapture = () => {};
    const { top } = handle.getBoundingClientRect();
    await fireEvent.pointerDown(handle, { button: 0, clientY: top });
    await fireEvent.pointerMove(handle, { clientY: top + 16 });
  },
};
export const CannotRemove: Story = {};
export const OnPhone: Story = { ...Default, globals: phone };
