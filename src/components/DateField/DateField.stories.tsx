import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { DateField } from "./DateField";

const today = new Date(2026, 10, 2);

const meta = {
  title: "Forms/DateField",
  component: DateField,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Type the date as DD/MM/YYYY, or open our own calendar, which looks the same on every device. " +
          "In the calendar: arrow keys move by day and week, Page Up and Page Down by month, Enter picks, Escape closes. " +
          "Today has a blue ring, the chosen day is navy, and days that can't be picked are crossed out. On a phone the calendar slides up from the bottom.",
      },
    },
  },
  args: { label: "Date of birth", today },
} satisfies Meta<typeof DateField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Hover: Story = { parameters: { pseudo: { hover: ["input"] } } };
export const Focus: Story = { parameters: { pseudo: { focus: ["input"], focusVisible: ["input"] } } };
export const Filled: Story = { args: { defaultValue: "14/11/2011" } };
export const Error: Story = {
  name: "Error",
  args: { defaultValue: "31/02/2011", error: "Enter a real date, such as 14/11/2011." },
};
export const Disabled: Story = { args: { disabled: true, defaultValue: "14/11/2011" } };

/** The calendar open, with today ringed, a chosen day and days that can't be picked. */
export const CalendarOpen: Story = {
  parameters: { docs: { story: { height: "520px" } } },
  args: {
    label: "First day of camp",
    defaultValue: "14/11/2026",
    min: new Date(2026, 10, 2),
    isDateDisabled: (d: Date) => d.getDate() === 3 || d.getDate() === 4,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(await canvas.findByRole("button", { name: /Choose date/ }));
    await expect(canvas.getByRole("dialog", { name: "Choose a date" })).toBeInTheDocument();
  },
};

export const CalendarOnPhone: Story = {
  globals: { viewport: { value: "phone" } },
  args: CalendarOpen.args,
  play: CalendarOpen.play,
};
