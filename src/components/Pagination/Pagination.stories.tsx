import type { Meta, StoryObj } from "@storybook/react-vite";
import { Pagination } from "./Pagination";

const meta = {
  title: "Lists/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Previous and Next with page numbers for long lists. Pages are links, so they can be shared and bookmarked. " +
          "Shows the first, last and current page with one either side. On a phone it shows only Previous, \"Page 3 of 12\" and Next.",
      },
    },
  },
  args: { page: 3, pageCount: 12, hrefFor: (p: number) => `#page-${p}`, label: "Pages of applications" },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Middle: Story = {};
export const FirstPage: Story = { args: { page: 1 } };
export const LastPage: Story = { args: { page: 12 } };
export const FewPages: Story = { args: { page: 2, pageCount: 3 } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: ["a[href='#page-4']"] } } };
export const OnPhone: Story = { globals: { viewport: { value: "phone" } } };
