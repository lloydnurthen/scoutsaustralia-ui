import type { Meta, StoryObj } from "@storybook/react-vite";
import { AccountMenu } from "./AccountMenu";

const meta = {
  title: "Navigation/AccountMenu",
  component: AccountMenu,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The round button on the right of the TopBar: the person's photo or yellow initials. It opens a panel with their name and email, the app's own links and Sign Out. " +
          "Built on details and summary, so it opens with no page scripts; Sign Out posts a form, never a plain link. With React, Escape and a tap outside close it " +
          "and focus goes back to the button. The panel is 360px wide at most and, on a phone, fixed between the page edges just under the TopBar, " +
          "so it never makes the page scroll sideways.",
      },
      story: { height: "460px" },
    },
  },
  args: {
    name: "Jordan Ellis",
    email: "jordan.ellis@example.org",
    links: [
      { href: "#profile", title: "My profile", detail: "Your details and Scout Group" },
      { href: "#subscribe", title: "My subscribe link", detail: "Add events to your calendar" },
    ],
    signOutAction: "#sign-out",
  },
  decorators: [
    (Story) => (
      <div style={{ background: "var(--sa-navy)", minHeight: "var(--sa-header-height)", display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 16px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AccountMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};
export const Open: Story = { args: { defaultOpen: true } };
export const OpenWithPhoto: Story = { args: { defaultOpen: true, photoUrl: "sample-photo.svg" } };
export const OpenNoLinks: Story = { args: { defaultOpen: true, links: [] } };
export const LongEmail: Story = { args: { defaultOpen: true, name: "Sam Okafor-Whitlock", email: "sam.okafor-whitlock.group-leader@wattlecreekscouts.example.org" } };
export const OpenOnPhone: Story = { args: { defaultOpen: true }, globals: { viewport: { value: "phone" } } };
export const OpenOnPhone390: Story = { args: { defaultOpen: true }, globals: { viewport: { value: "phoneLarge" } } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: ["summary"] } } };
