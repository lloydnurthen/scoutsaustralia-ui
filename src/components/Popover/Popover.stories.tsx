import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconShare } from "../../icons/icons";
import { IconButton } from "../IconButton/IconButton";
import { TextLink } from "../TextLink/TextLink";
import { GlossaryTerm, Popover, Tooltip } from "./Popover";

const openFirst = async ({ canvasElement }: { canvasElement: HTMLElement }) => canvasElement.querySelector<HTMLButtonElement>("[popovertarget]")?.click();

const meta = {
  title: "Feedback/Popover and tooltip",
  component: Popover,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A tooltip names an icon. A popover explains something where it is, and opens with a tap, a click or the keyboard. **GlossaryTerm** marks a word that has a meaning to open: a dotted underline means the word opens here, while a link has no dots. Mark a word the first time it appears on a page, and leave headings and buttons alone. All of them work with no page scripts.",
      },
    },
  },
  args: { label: "Who can see this?", title: "Who can see this", children: "Your leaders and the people running this event." },
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;
const phone = { viewport: { value: "phone" } };

export const Term: Story = {
  render: () => (
    <p style={{ margin: 0, maxWidth: 440 }}>
      Each{" "}
      <GlossaryTerm term="Patrol" moreHref="#patrol">
        A small team of six to eight Scouts who plan and camp together.
      </GlossaryTerm>{" "}
      brings its own{" "}
      <GlossaryTerm term="groundsheet" moreHref="#groundsheet">
        A waterproof sheet that goes under your tent or mat.
      </GlossaryTerm>
      . Read the{" "}
      <TextLink inline href="#packing">
        packing list
      </TextLink>{" "}
      before you leave.
    </p>
  ),
};
export const TermOpen: Story = { ...Term, play: openFirst, parameters: { docs: { story: { height: "240px" } } } };
export const TermHover: Story = { ...Term, parameters: { pseudo: { hover: [".sa-term"] } } };
export const TermKeyboardFocus: Story = { ...Term, parameters: { pseudo: { focusVisible: [".sa-term"] } } };
/** A dotted line opens a meaning here. A solid colour goes to another page. */
export const TermBesideALink: Story = {
  render: () => (
    <p style={{ margin: 0, maxWidth: 440 }}>
      Bring a <GlossaryTerm term="groundsheet">A waterproof sheet that goes under your tent or sleeping mat.</GlossaryTerm> each, and read the <TextLink href="#packing">packing list</TextLink> before you leave.
    </p>
  ),
};
export const PopoverOpen: Story = { play: openFirst, parameters: { docs: { story: { height: "240px" } } } };
export const TooltipShown: Story = {
  render: () => (
    <div style={{ padding: "56px 40px 0" }}>
      <Tooltip text="Share">
        <IconButton label="Share" icon={IconShare} noTitle />
      </Tooltip>
    </div>
  ),
  parameters: { pseudo: { hover: [".sa-tooltip"] } },
};
export const TermOnPhone: Story = { ...TermOpen, globals: phone };
