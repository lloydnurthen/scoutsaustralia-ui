import type { Meta, StoryObj } from "@storybook/react-vite";
import { HomeScreenCard } from "./HomeScreenCard";

const meta = {
  title: "Feedback/HomeScreenCard",
  component: HomeScreenCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Suggests putting the app on the phone's home screen, with the steps for iPhone and Android. Show it near the top of the home page, " +
          "once, until the person adds the app or presses Not Now. It hides itself on computers (from 768px) and when the app is already " +
          "opened from the home screen. Show Me How is a details disclosure and Not Now posts a form, so the card works with no page scripts.\n\n" +
          "On iPhone, web apps can only send notifications once they are on the home screen, so apps that send them should turn on " +
          "`mentionsNotifications`. Android does not need this: Chrome sends notifications to web pages without installing them.\n\n" +
          "With React, the card shows only the steps for the person's own phone, and when Chrome offers it, Show Me How becomes a one-tap Install App.",
      },
    },
  },
  args: { appName: "Campfire", dismissAction: "#not-now", alsoOnComputers: true },
} satisfies Meta<typeof HomeScreenCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};
export const StepsOpen: Story = { args: { defaultOpen: true } };
export const IPhoneOnly: Story = { args: { platform: "ios", defaultOpen: true } };
export const AndroidOnly: Story = { args: { platform: "android", defaultOpen: true } };
export const WithNotifications: Story = {
  name: "With the notifications line",
  args: { appName: "National Directory", mentionsNotifications: true, platform: "ios" },
};
export const NoNotNow: Story = { name: "Without Not Now", args: { dismissAction: undefined } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: ["summary"] } } };
export const OnPhone: Story = {
  args: { alsoOnComputers: false, defaultOpen: true, mentionsNotifications: true },
  globals: { viewport: { value: "phone" } },
};
export const HiddenOnComputers: Story = {
  name: "Hidden on computers",
  args: { alsoOnComputers: false },
  parameters: { docs: { description: { story: "Nothing shows here from 768px wide: the card is for phones." } } },
};
