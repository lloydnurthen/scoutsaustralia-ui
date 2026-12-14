import type { Meta, StoryObj } from "@storybook/react-vite";
import { ButtonLink } from "../Button/Button";
import { PageHeading } from "./PageHeading";

const meta = {
  title: "Layout/PageHeading",
  component: PageHeading,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The top of every page: breadcrumbs, an optional eyebrow, the page's one h1 and a short intro. Page-wide actions sit on the right " +
          "from 768px and under the intro on a phone. Keep the intro to one or two plain sentences that say what's on the page.",
      },
    },
  },
  args: { title: "National Calendar", intro: "National meetings, soonest first. All times are Sydney time." },
} satisfies Meta<typeof PageHeading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TitleAndIntro: Story = { name: "Title and intro" };
export const TitleOnly: Story = { name: "Title only", args: { intro: undefined } };
export const WithCrumbsAndEyebrow: Story = {
  name: "With breadcrumbs and eyebrow",
  args: {
    crumbs: [
      { label: "Calendar", href: "#calendar" },
      { label: "National Operations Committee", href: "#noc" },
    ],
    eyebrow: "NOC",
    title: "National Operations Committee",
    intro: "Saturday 14 March 2027",
  },
};
export const WithActions: Story = {
  name: "With page actions",
  args: { actions: <ButtonLink href="#new" variant="primary">Add Meeting</ButtonLink> },
};
export const OnPhone: Story = { ...WithActions, name: "On phone, with actions", globals: { viewport: { value: "phone" } } };
export const OnPhoneWithCrumbs: Story = { ...WithCrumbsAndEyebrow, name: "On phone, with breadcrumbs", globals: { viewport: { value: "phone" } } };
