import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { CopyField } from "./CopyField";

const meta = {
  title: "Forms/CopyField",
  component: CopyField,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A link people copy into another app, such as a calendar feed. With no page scripts it's a read-only box people select and copy; " +
          "with React a Copy button appears and says Copied. An optional button opens the link another way, such as Subscribe.",
      },
    },
  },
  args: {
    label: "All national meetings",
    value: "https://calendar.example.org/feeds/7f3k2q/all.ics",
    action: { href: "webcal://calendar.example.org/feeds/7f3k2q/all.ics", label: "Subscribe", srLabel: "to All national meetings" },
  },
} satisfies Meta<typeof CopyField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithSubscribe: Story = { name: "With Subscribe" };
export const CopyOnly: Story = { name: "Copy only", args: { action: undefined, hint: "Paste it into Outlook: Add calendar, then Subscribe from web." } };
export const Copied: Story = {
  args: CopyOnly.args,
  beforeEach: () => {
    // Pretend to copy, so opening this story never changes the reader's clipboard.
    const real = Object.getOwnPropertyDescriptor(navigator, "clipboard");
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async () => {} } });
    return () => {
      if (real) Object.defineProperty(navigator, "clipboard", real);
      else Reflect.deleteProperty(navigator, "clipboard");
    };
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(await within(canvasElement).findByRole("button", { name: "Copy" }));
  },
};
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: [".sa-copy__button"] } } };
export const OnPhone: Story = { globals: { viewport: { value: "phone" } } };
