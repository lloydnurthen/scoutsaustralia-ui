import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconDownload } from "../../icons/icons";
import { LinkMenu } from "./LinkMenu";

const meta = {
  title: "Actions/LinkMenu",
  component: LinkMenu,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A button that opens a short list of links, such as the formats to download. Use one in place of a row of look-alike buttons " +
          "(Download Excel, Download PDF). Built on details and summary, so it opens with no page scripts. For actions that run code, use ActionMenu.",
      },
      story: { height: "240px" },
    },
  },
  args: {
    label: "Download",
    items: [
      { href: "#xlsx", label: "Excel spreadsheet", detail: "All of 2027, one row per meeting", download: true },
      { href: "#pdf", label: "PDF", detail: "Laid out to print on A3", download: true },
    ],
  },
} satisfies Meta<typeof LinkMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};
export const Open: Story = { args: { defaultOpen: true } };
export const WithIcon: Story = { args: { icon: IconDownload } };
export const Outline: Story = { args: { variant: "outline" } };
export const Hover: Story = { parameters: { pseudo: { hover: ["summary"] } } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: ["summary"] } } };
export const OnPhone: Story = { args: { defaultOpen: true }, globals: { viewport: { value: "phone" } } };
