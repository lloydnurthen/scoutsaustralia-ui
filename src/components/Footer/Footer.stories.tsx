import type { Meta, StoryObj } from "@storybook/react-vite";
import { Footer } from "./Footer";

const meta = {
  title: "Navigation/Footer",
  component: Footer,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The navy footer at the end of every page: the official stacked logo (unedited), the app's links and a line about it, then the " +
          "Acknowledgement of Country and the child safe line in lilac. The logo sits beside the words from 768px and above them on a phone. " +
          "Hidden when printing. Put sa-has-phonetabs on the body so PhoneTabs never covers the last line.",
      },
    },
  },
  args: {
    links: [
      { label: "Privacy", href: "#privacy" },
      { label: "Contact us", href: "#contact" },
      { label: "Accessibility", href: "#accessibility" },
    ],
    note: "Campfire is Scouts Australia's events platform. We look after your information as our privacy policy describes.",
  },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const NoLinks: Story = { args: { links: [], note: undefined } };
export const OnPhone: Story = { globals: { viewport: { value: "phone" } } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: ["a[href='#contact']"] } } };
