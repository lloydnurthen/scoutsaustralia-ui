import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconChevronLeft, IconEdit, IconFilter, IconMore, IconPlus, IconStar } from "../../icons/icons";
import { IconButton } from "./IconButton";
import { SectionHeading } from "./SectionHeading";

const meta = {
  title: "Actions/IconButton",
  component: IconButton,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A round 44px button with one icon and no words, for a small action beside a heading, such as Filter or Add person. Its label is read out " +
          "and shown as a tooltip. Use a Button with words for anything people might not recognise from the icon. SectionHeading puts them beside a heading.",
      },
    },
  },
  args: { label: "Add person", icon: IconPlus, href: "#add" },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Secondary: Story = {};
export const Outline: Story = { args: { variant: "outline" } };
export const Hover: Story = { parameters: { pseudo: { hover: true } } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: [".sa-icon-button"] } } };
export const Pressed: Story = { parameters: { pseudo: { active: [".sa-icon-button"] } } };
export const TextOnly: Story = { name: "Text, no fill", args: { variant: "text", label: "More", icon: IconMore } };
export const Disabled: Story = { args: { href: undefined, disabled: true, label: "Edit", icon: IconEdit } };
export const Loading: Story = { args: { href: undefined, loading: true, label: "Saving", icon: IconEdit } };
export const OnAPhoto: Story = {
  args: { variant: "over", label: "Favourite", icon: IconStar },
  decorators: [(Story) => <div style={{ display: "inline-block", padding: 24, borderRadius: 20, background: "url(sample-scene-1.svg) center/cover" }}><Story /></div>],
};
export const InASectionHeading: Story = {
  render: () => (
    <SectionHeading title="Members">
      <IconButton label="Filter members" icon={IconFilter} onClick={() => {}} />
      <IconButton label="Add person" icon={IconPlus} href="#add" />
    </SectionHeading>
  ),
};
export const BackBesideAPageHeading: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <IconButton label="Back to settings" icon={IconChevronLeft} href="#settings" variant="outline" />
      <h1 className="sa-type-heading-1-phone" style={{ margin: 0, color: "var(--sa-navy)" }}>Email settings</h1>
    </div>
  ),
};
export const OnPhone: Story = { ...InASectionHeading, globals: { viewport: { value: "phone" } } };
