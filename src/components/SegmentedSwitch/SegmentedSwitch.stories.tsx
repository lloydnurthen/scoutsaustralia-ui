import type { Meta, StoryObj } from "@storybook/react-vite";
import { SegmentedSwitch } from "./SegmentedSwitch";

const meta = {
  title: "Navigation/SegmentedSwitch",
  component: SegmentedSwitch,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Two to four views of the same list, such as Upcoming and Past. Each option is a link to its own page, so it works with no page scripts " +
          "and the view can be shared. It's a nav with aria-current, never a tab list. Put it under the page heading, above any filters; " +
          "downloads and other actions stay out of it. Full width on phones.",
      },
    },
  },
  args: {
    label: "Events to show",
    current: "upcoming",
    options: [
      { key: "upcoming", label: "Upcoming", href: "?view=upcoming" },
      { key: "past", label: "Past", href: "?view=past" },
    ],
  },
} satisfies Meta<typeof SegmentedSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TwoOptions: Story = {};
export const ThreeOptions: Story = {
  args: {
    label: "Applications to show",
    current: "waiting",
    options: [
      { key: "all", label: "All", href: "?show=all" },
      { key: "waiting", label: "Waiting", href: "?show=waiting" },
      { key: "approved", label: "Approved", href: "?show=approved" },
    ],
  },
};
export const FourOptions: Story = {
  args: {
    label: "Sections to show",
    current: "cubs",
    options: [
      { key: "joeys", label: "Joeys", href: "?s=joeys" },
      { key: "cubs", label: "Cubs", href: "?s=cubs" },
      { key: "scouts", label: "Scouts", href: "?s=scouts" },
      { key: "venturers", label: "Venturers", href: "?s=venturers" },
    ],
  },
};
export const Hover: Story = { parameters: { pseudo: { hover: ["a[href='?view=past']"] } } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: ["a[href='?view=past']"] } } };
export const Disabled: Story = { args: { disabled: true } };
export const OnPhone: Story = { ...FourOptions, globals: { viewport: { value: "phone" } } };
