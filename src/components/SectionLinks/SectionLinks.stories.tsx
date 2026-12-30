import type { Meta, StoryObj } from "@storybook/react-vite";
import { SectionLinks } from "./SectionLinks";

const meta = {
  title: "Navigation/SectionLinks",
  component: SectionLinks,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Jumps down one long page and marks where you are. Unlike Tabs, nothing is hidden. With numbers it suits the months of a year above an EventList: an empty month keeps its place but can't be chosen. Plain links, so it works with no page scripts; the mark that follows the page needs React.",
      },
    },
  },
  args: {
    current: "#overview",
    links: [
      { href: "#overview", label: "Overview" },
      { href: "#bring", label: "What to bring" },
      { href: "#risks", label: "Risks" },
      { href: "#review", label: "Review" },
    ],
  },
} satisfies Meta<typeof SectionLinks>;

export default meta;
type Story = StoryObj<typeof meta>;
const phone = { viewport: { value: "phone" } };

export const Default: Story = {};
export const Hover: Story = { parameters: { pseudo: { hover: ['a[href="#bring"]'] } } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: ['a[href="#bring"]'] } } };
/** For the months of a year. December has nothing on, so it isn't a link. */
export const MonthsWithNumbers: Story = {
  args: {
    label: "Months",
    current: "#month-2027-01",
    links: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((label, i) => ({
      label,
      href: `#month-2027-${String(i + 1).padStart(2, "0")}`,
      count: [1, 4, 3, 1, 2, 1, 1, 3, 1, 2, 2, 0][i],
    })),
  },
};
export const MonthsOnPhone: Story = { ...MonthsWithNumbers, globals: phone };
