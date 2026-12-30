import type { Meta, StoryObj } from "@storybook/react-vite";
import { SkipLink } from "./SkipLink";

const meta = {
  title: "Navigation/SkipLink",
  component: SkipLink,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The first stop for anyone using a keyboard. It appears when it has focus and jumps past the navigation. TopBar already has one, so use this only on a page with no TopBar.",
      },
    },
  },
  args: {},
} satisfies Meta<typeof SkipLink>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Hidden until it has focus. Press Tab to see it. */
export const Focused: Story = {
  render: () => (
    <div style={{ position: "relative", minHeight: 72 }}>
      <SkipLink />
      <main id="main">The page starts here.</main>
    </div>
  ),
  parameters: { pseudo: { focus: [".sa-skip-link"], focusVisible: [".sa-skip-link"] } },
};
/** Over the navy bar, the ring is light so it still shows. */
export const OverTheTopBar: Story = {
  render: () => (
    <div className="sa-topbar" style={{ position: "relative", minHeight: 88 }}>
      <SkipLink />
    </div>
  ),
  parameters: { pseudo: { focus: [".sa-skip-link"], focusVisible: [".sa-skip-link"] } },
};
