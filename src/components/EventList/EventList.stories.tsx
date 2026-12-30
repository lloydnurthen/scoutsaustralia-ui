import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconCalendar } from "../../icons/icons";
import { EmptyState } from "../EmptyState/EmptyState";
import { SectionLinks } from "../SectionLinks/SectionLinks";
import type { EventItem } from "./EventList";
import { EventList, monthId } from "./EventList";

const events: EventItem[] = [
  { key: "training", name: "Leader training weekend", href: "#training", start: "2027-02-06", end: "2027-02-07", place: "Gumtree Reserve" },
  { key: "planning", name: "Program planning night", href: "#planning", start: "2027-02-11", online: true },
  { key: "bridge", name: "Bridge building day", href: "#bridge", start: "2027-02-20", place: "Gumtree Reserve", cancelled: true },
  { key: "autumn", name: "Autumn camp", href: "#autumn", start: "2027-03-12", end: "2027-03-14", place: "Gumtree Reserve" },
  { key: "first-aid", name: "First aid refresher", href: "#first-aid", start: "2027-03-25", online: true },
];

const meta = {
  title: "Lists/EventList",
  component: EventList,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Anything with a date: camps, training, meetings. Rows are in date order under their month, and each one opens its event. A cancelled event stays in the list, crossed out, so nobody turns up. For people and records, use ResultList. To compare groups across a year, use YearGrid. It answers to the space it's in: with plenty of room, the month sits beside its rows. Works with no page scripts.",
      },
    },
  },
  args: { events },
} satisfies Meta<typeof EventList>;

export default meta;
type Story = StoryObj<typeof meta>;
const phone = { viewport: { value: "phone" } };

export const ByMonth: Story = {};
export const OneDayOnline: Story = { args: { groupBy: "none", label: "Coming up", events: [events[1]!] } };
export const SeveralDays: Story = { args: { groupBy: "none", label: "Coming up", events: [events[0]!] } };
export const AcrossTwoMonths: Story = {
  args: { groupBy: "none", label: "Coming up", events: [{ key: "walk", name: "Bushwalking weekend", href: "#walk", start: "2027-04-30", end: "2027-05-02", place: "Ironbark Ridge" }] },
};
export const Cancelled: Story = { args: { groupBy: "none", label: "Coming up", events: [events[2]!] } };
export const LongNameAndPlace: Story = {
  args: {
    groupBy: "none",
    label: "Coming up",
    events: [{ key: "long", name: "Introduction to leading activities on and near the water, with rescue practice", href: "#long", start: "2027-08-14", place: "Wattle Creek Environmental Education Centre and Boat Shed" }],
  },
};
export const Hover: Story = { args: { groupBy: "none", label: "Coming up", events: [events[3]!] }, parameters: { pseudo: { hover: [".sa-event"] } } };
export const Pressed: Story = { args: { groupBy: "none", label: "Coming up", events: [events[3]!] }, parameters: { pseudo: { active: [".sa-event"] } } };
export const KeyboardFocus: Story = { args: { groupBy: "none", label: "Coming up", events: [events[3]!] }, parameters: { pseudo: { focusVisible: [".sa-event"] } } };
/** SectionLinks above it jumps to a month. */
export const WithMonthLinks: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 24 }}>
      <SectionLinks
        label="Months"
        links={["Jan", "Feb", "Mar", "Apr"].map((label, i) => ({ label, href: `#${monthId(`2027-0${i + 1}`)}`, count: args.events.filter((e) => e.start.startsWith(`2027-0${i + 1}`)).length }))}
      />
      <EventList {...args} />
    </div>
  ),
};
export const NothingToShow: Story = {
  args: {
    events: [],
    empty: (
      <EmptyState icon={IconCalendar} heading="No events match">
        Try another month, or clear the filters.
      </EmptyState>
    ),
  },
};
export const OnPhone: Story = { globals: phone };
