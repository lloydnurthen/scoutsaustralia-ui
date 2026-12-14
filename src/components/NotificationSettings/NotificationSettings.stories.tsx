import type { Meta, StoryObj } from "@storybook/react-vite";
import { NotificationSettings } from "./NotificationSettings";

const phone = { viewport: { value: "phone" } };

const meta = {
  title: "Forms/NotificationSettings",
  component: NotificationSettings,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The notification settings page, reached from the account menu behind the photo. It has four parts: whether push is on for " +
          "this device, what to tell you about (Push and Email for each topic), when to send them, and the devices that get push.\n\n" +
          "It is a plain form, so it works with no page scripts. Turning push on is the one step that needs a script, because only the " +
          "browser can ask for permission. On iPhone, push only works once the app is on the home screen, so show the home screen note " +
          "there and link to the HomeScreenCard steps. Android and computers don't need it.\n\n" +
          "Keep topics to things people act on, and send urgent safety notices by email always.",
      },
    },
  },
  args: {
    appName: "National Directory",
    action: "#save",
    removeDeviceAction: "#remove",
    pushState: "on",
    topics: [
      { key: "approvals", label: "Appointments waiting for you", hint: "When someone in your team asks for an appointment", push: true, email: true },
      { key: "expiring", label: "Appointments about to end", hint: "Thirty days before a term ends", email: true },
      { key: "team", label: "Changes to your team", hint: "When someone joins or leaves a team you lead", push: true },
      { key: "safety", label: "Safety notices", hint: "From the National Team, for every adult member", push: true, emailAlways: true },
    ],
    devices: [
      { id: "d1", name: "iPhone, Safari", detail: "Last used today", thisDevice: true },
      { id: "d2", name: "Windows computer, Edge", detail: "Last used 3 weeks ago" },
    ],
  },
} satisfies Meta<typeof NotificationSettings>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PushOn: Story = { name: "Push on" };
export const PushOff: Story = { name: "Push off", args: { pushState: "off", onTurnOnPush: () => {} } };
export const PushBlocked: Story = { name: "Push blocked", args: { pushState: "blocked" } };
export const NeedsHomeScreen: Story = { name: "iPhone, not on the home screen", args: { pushState: "needs-home-screen", homeScreenHref: "#home-screen" } };
export const Unsupported: Story = { name: "Browser can't show notifications", args: { pushState: "unsupported" } };
export const DailySummary: Story = { name: "Daily summary", args: { summary: "daily", summaryTime: "18:00" } };
export const NoScripts: Story = { name: "With no page scripts", args: { pushState: undefined } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: [".sa-notify__channel input"] } } };
export const OnPhone: Story = { globals: phone };
export const OnPhoneNeedsHomeScreen: Story = { name: "On phone, not on the home screen", globals: phone, args: { pushState: "needs-home-screen", homeScreenHref: "#home-screen" } };
