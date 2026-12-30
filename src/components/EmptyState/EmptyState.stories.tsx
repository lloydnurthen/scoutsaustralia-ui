import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconCalendar, IconPeople, IconSearch } from "../../icons/icons";
import { Button, ButtonLink } from "../Button/Button";
import { EmptyState, ErrorPage } from "./EmptyState";

const meta = {
  title: "Feedback/Empty state",
  component: EmptyState,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Shown when a list or search has nothing in it: an icon, a heading, one sentence and one action. " +
          "Say what's empty and what to do next. Use it on search, team, register and checks pages. " +
          "**ErrorPage** is the same part as a whole page, for when a page can't load.",
      },
    },
  },
  args: { heading: "Nothing here yet" },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NoSearchResults: Story = {
  args: {
    icon: IconSearch,
    heading: "No one matches your search",
    children: "Check the spelling, or search by membership number instead.",
    action: <Button variant="secondary">Clear search</Button>,
  },
};

export const EmptyTeam: Story = {
  args: {
    icon: IconPeople,
    heading: "No one is on this team yet",
    children: "Add leaders and youth members so they can see the team's plans.",
    action: <Button variant="primary">Add team member</Button>,
  },
};

export const FirstUse: Story = {
  args: {
    icon: IconCalendar,
    heading: "No events yet",
    children: "Events you join appear here.",
    action: <Button variant="primary">Find an event</Button>,
  },
};

export const NoAction: Story = {
  args: {
    heading: "No checks to show",
    children: "When a leader's Working With Children Check needs renewing, it will appear here.",
  },
};

export const InsideACard: Story = {
  render: () => (
    <div className="sb-panel">
      <EmptyState icon={IconSearch} heading="No one matches your search" headingLevel={3}>
        Check the spelling, or search by membership number instead.
      </EmptyState>
    </div>
  ),
};

/** The page to show when a page can't load, in place of the framework's default. */
export const PageCouldNotLoad: Story = {
  render: () => (
    <ErrorPage
      action={
        <div className="sa-button-row" style={{ marginTop: 0, justifyContent: "center" }}>
          <Button variant="primary">Try again</Button>
          <ButtonLink variant="secondary" href="#home">
            Go to home
          </ButtonLink>
        </div>
      }
    />
  ),
};

export const Offline: Story = {
  render: () => <ErrorPage offline action={<Button variant="primary">Try again</Button>} />,
};

export const PageOnPhone: Story = {
  globals: { viewport: { value: "phone" } },
  render: () => <ErrorPage action={<Button variant="primary" block>Try again</Button>} />,
};
