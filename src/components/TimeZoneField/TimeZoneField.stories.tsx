import type { Meta, StoryObj } from "@storybook/react-vite";
import { fireEvent, waitFor } from "storybook/test";
import { EventTime } from "./EventTime";
import { Notice } from "../Notice/Notice";
import { TimeZoneField } from "./TimeZoneField";

const open =
  (typed = "") =>
  async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await waitFor(() => fireEvent.click(canvasElement.querySelector("button.sa-picker__button")!));
    if (typed) await waitFor(() => fireEvent.change(canvasElement.querySelector('[role="combobox"]')!, { target: { value: typed } }));
  };

const meta = {
  title: "Forms/TimeZoneField",
  component: TimeZoneField,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Every time belongs to a place. An event in person uses the time at its venue. An event online shows the time where it's run, then the time where the reader is. **TimeZoneField** asks for a time and its place; **EventTime** shows it. The form sends the time as 24-hour HH:MM and the zone's name, such as Australia/Sydney. Daylight saving is worked out for the day of the event.",
      },
    },
  },
  args: { label: "Start time", name: "start", defaultTime: "14:30", date: "2027-03-13" },
} satisfies Meta<typeof TimeZoneField>;

export default meta;
type Story = StoryObj<typeof meta>;
const phone = { viewport: { value: "phone" } };

export const Filled: Story = {};
export const SetByTheVenue: Story = { args: { defaultPlace: "Adelaide", fixedPlace: true, hint: "The venue's time" } };
export const LongName: Story = { args: { defaultPlace: "Lord Howe Island" } };
export const ChoosingAPlace: Story = { play: open(), parameters: { docs: { story: { height: "480px" } } } };
export const FindingByState: Story = { play: open("tas"), parameters: { docs: { story: { height: "240px" } } } };
export const NoMatch: Story = { play: open("atlantis"), parameters: { docs: { story: { height: "240px" } } } };
export const Error: Story = { args: { defaultTime: "", error: "Enter a time, such as 2:30 pm." } };
export const Disabled: Story = { args: { disabled: true } };
export const PlaceKeyboardFocus: Story = { parameters: { pseudo: { focusVisible: [".sa-picker__button"] } } };
export const OnPhone: Story = { ...ChoosingAPlace, globals: phone };

const sydney = { place: "Sydney", zone: "Australia/Sydney" };
const perth = { place: "Perth", zone: "Australia/Perth" };
export const TimeInPerson: Story = { render: () => <EventTime date="2027-03-13" start="10:00" end="16:00" at={{ place: "Adelaide", zone: "Australia/Adelaide" }} /> };
export const TimeOnline: Story = { render: () => <EventTime online date="2027-03-13" start="14:30" at={sydney} reader={perth} /> };
/** A Notice beside the time when daylight saving starts or ends during the event. */
export const WhenTheClocksChange: Story = {
  render: () => (
    <Notice tone="info" title="Clocks go back during this camp">
      Daylight saving ends at 3:00 am on Sunday 4 April, so that night is an hour longer.
    </Notice>
  ),
};
/** The reader is in the same time zone, so one time is enough. */
export const TimeOnlineSameZone: Story = { render: () => <EventTime online date="2027-03-13" start="14:30" at={sydney} reader={sydney} /> };
export const TimeOnlineAnotherDay: Story = { render: () => <EventTime online date="2027-03-13" start="22:00" at={perth} reader={sydney} /> };
export const TimeOnline24Hour: Story = { render: () => <EventTime online hour24 date="2027-03-13" start="14:30" at={sydney} reader={perth} /> };
