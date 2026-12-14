import type { Meta, StoryObj } from "@storybook/react-vite";
import { Breadcrumbs } from "./Breadcrumbs";

const meta = {
  title: "Navigation/Breadcrumbs",
  component: Breadcrumbs,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The pages above this one, above the page heading. The heading names the current page, so the trail never repeats it. " +
          "On a phone the trail shortens to a link back to the page just above. Pages opened from the TopBar get no trail.",
      },
    },
  },
  args: {
    items: [
      { label: "Home", href: "#home" },
      { label: "Wattle Creek Jamboree", href: "#jamboree" },
      { label: "Applications", href: "#applications" },
    ],
  },
} satisfies Meta<typeof Breadcrumbs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Trail: Story = {};
export const OneStep: Story = { args: { items: [{ label: "My profile", href: "#profile" }] } };
export const LongNames: Story = {
  args: {
    items: [
      { label: "Home", href: "#home" },
      { label: "1st Wattle Creek Scout Group", href: "#group" },
      { label: "Wattle Creek Jamboree contingent", href: "#contingent" },
      { label: "Medical and dietary details", href: "#medical" },
    ],
  },
};
export const OnPhone: Story = { globals: { viewport: { value: "phone" } } };
export const OnPhoneLongName: Story = { ...LongNames, globals: { viewport: { value: "phone" } } };
export const Hover: Story = { parameters: { pseudo: { hover: ["a[href='#jamboree']"] } } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: ["a[href='#jamboree']"] } } };
