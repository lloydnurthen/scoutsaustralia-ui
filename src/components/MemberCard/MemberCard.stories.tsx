import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { ActionMenu } from "../ActionMenu/ActionMenu";
import { CardGrid } from "../Card/Card";
import { Pill } from "../Pill/Pill";
import { MemberCard } from "./MemberCard";

const meta = {
  title: "People/Member card",
  component: MemberCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A member's name, avatar, role, Section and Group. Write the Section in full (Venturer Scouts, never Venturers). " +
          "The circle matches the Section: a dot on a photo, or tinted initials. Show only what the person looking needs, and only made-up members in examples.",
      },
    },
  },
  args: {
    name: "Jordan Ellis",
    role: "Venturer Scout Unit Leader",
    section: "Venturer Scouts",
    group: "1st Wattle Creek Scout Group",
  },
} satisfies Meta<typeof MemberCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithStatusAndActions: Story = {
  args: {
    status: <Pill tone="waiting">Waiting for parent</Pill>,
    actions: (
      <ActionMenu
        iconOnly
        align="end"
        label="Actions"
        context="for Jordan Ellis"
        items={[
          { label: "View profile", onSelect: fn() },
          { label: "Remove from patrol", onSelect: fn(), danger: true },
        ]}
      />
    ),
  },
};
export const Linked: Story = { args: { href: "#jordan" } };
export const LinkedHover: Story = { args: { href: "#jordan" }, parameters: { pseudo: { hover: [".sa-member"] } } };
export const LinkedFocus: Story = { args: { href: "#jordan" }, parameters: { pseudo: { focusVisible: ["a"] } } };
export const WithAPhoto: Story = { args: { photo: "sample-photo.svg" } };
export const LongNames: Story = {
  args: {
    name: "Alexandra Okafor-Whitlock-Montgomery",
    role: "Assistant Cub Scout Leader",
    section: "Cub Scouts",
    group: "1st Brownsea Island Sea Scout Group and Venturer Unit",
  },
};
const people = [
  { name: "Jordan Ellis", role: "Unit Leader", section: "Venturer Scouts" },
  { name: "Avery Nguyen", role: "Patrol Leader", section: "Scouts", status: <Pill tone="success">Approved</Pill> },
  { name: "Riley Tanaka", role: "Rover Scout", section: "Rover Scouts", status: <Pill tone="error">Declined</Pill> },
];
const Grid = () => (
  <CardGrid>
    {people.map((p) => (
      <MemberCard key={p.name} {...p} group="1st Wattle Creek Scout Group" href={`#${p.name}`} />
    ))}
  </CardGrid>
);
export const InAGrid: Story = { render: () => <Grid /> };
export const InAGridOnPhone: Story = { globals: { viewport: { value: "phone" } }, render: () => <Grid /> };
