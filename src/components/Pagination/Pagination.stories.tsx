import type { Meta, StoryObj } from "@storybook/react-vite";
import { Pagination, ShowMore } from "./Pagination";

const meta = {
  title: "Lists/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Previous, where you are and Next, for long lists where place matters. Pages are links, so they can be shared and bookmarked. " +
          "For browsing, use ShowMore: a count over one button. With `numbers`, a computer shows the first, last and current page with one either side.",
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
export const Hover: Story = { parameters: { pseudo: { hover: ["a[rel='next']"] } } };
export const WithNumbers: Story = { name: "With page numbers", args: { numbers: true } };
export const BrowsingShowMore: Story = { name: "Show more", render: () => <ShowMore shown={24} total={86} things="events" href="#more" /> };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: ["a[rel='next']"] } } };
export const OnPhone: Story = { globals: { viewport: { value: "phone" } } };
