import type { Meta, StoryObj } from "@storybook/react-vite";
import { AnnouncementBar } from "./AnnouncementBar";

const meta = {
  title: "Feedback/AnnouncementBar",
  component: AnnouncementBar,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "One message for everyone, across the top of every page. Use it rarely, and take it down when it's over. For a message about one page, use Notice.",
      },
    },
  },
  args: { children: "Offline for upkeep on Sunday 14 March, 6:00 am to 8:00 am.", dismissHref: "#dismiss" },
} satisfies Meta<typeof AnnouncementBar>;

export default meta;
type Story = StoryObj<typeof meta>;
const phone = { viewport: { value: "phone" } };

export const Information: Story = {};
export const WarningWithALink: Story = {
  args: {
    tone: "warning",
    children: (
      <>
        Emails are running late today. <a href="#affected">What&apos;s affected</a>
      </>
    ),
  },
};
export const CannotBeDismissed: Story = { args: { dismissHref: undefined } };
export const OnPhone: Story = { ...WarningWithALink, globals: phone };
