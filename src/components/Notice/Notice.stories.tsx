import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button";
import { Notice } from "./Notice";

const meta = {
  title: "Feedback/Notice",
  component: Notice,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A soft coloured box that says what happened, with an icon and a bold first line. " +
          "Use **success** when something worked, **error** when something needs fixing (put it at the top of the form and move focus to it), " +
          "**warning** for something to watch out for, **info** for help, and **neutral** for a plain fact that needs no colour. " +
          "The words always say what happened, so colour and the icon are never the only signal. " +
          "Screen readers hear the tone word first (Success, Error, Warning, Information or Note).",
      },
    },
  },
  argTypes: {
    tone: { control: "inline-radio", options: ["success", "error", "warning", "info", "neutral"] },
    title: { control: "text" },
    children: { control: "text" },
  },
  args: { tone: "info" },
} satisfies Meta<typeof Notice>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {
  args: {
    tone: "success",
    title: "Saved",
    children: "Your Contingent Leader can see your changes now.",
  },
};

export const ErrorTone: Story = {
  name: "Error",
  args: {
    tone: "error",
    title: "Two things need fixing before you can submit",
    children: "Check the fields marked below, then select Submit application again.",
  },
};

export const Warning: Story = {
  args: {
    tone: "warning",
    title: "Your passport expires soon",
    children: "It expires within six months of the event. Renew it before you travel.",
  },
};

export const Info: Story = {
  args: {
    tone: "info",
    title: "You're viewing as Riley Tan",
    children: "You can't change anything on this page.",
  },
};

/** One plain line, for a fact that needs no colour. */
export const Neutral: Story = {
  args: { tone: "neutral", children: "Applications close on 5 March 2027." },
};

/** One button, for the one thing to do about it. */
export const WithAction: Story = {
  args: {
    tone: "info",
    title: "A newer version is ready",
    children: (
      <>
        <p>Your draft is based on the older one.</p>
        <p>
          <Button variant="primary" size="small">Update my draft</Button>
        </p>
      </>
    ),
  },
};

/** All five tones together, so they can be compared side by side. */
export const AllTones: Story = {
  render: () => (
    <div className="sb-stack">
      <Notice tone="success" title="Saved">Your Contingent Leader can see your changes now.</Notice>
      <Notice tone="error" title="Two things need fixing before you can submit">
        Check the fields marked below.
      </Notice>
      <Notice tone="warning" title="Your passport expires soon">
        It expires within six months of the event.
      </Notice>
      <Notice tone="info" title="You're viewing as Riley Tan">You can't change anything on this page.</Notice>
      <Notice tone="neutral">Applications close on 5 March 2027.</Notice>
    </div>
  ),
};

/** Only a bold first line, for short messages. */
export const TitleOnly: Story = {
  args: { tone: "success", title: "Emergency contact added" },
};

/** No bold line: plain text with the icon. Use it when a heading would repeat the sentence. */
export const TextOnly: Story = {
  args: { tone: "info", children: "Applications close on 14 March 2027." },
};

/**
 * The problems at the top of a form after a failed submit. Focus moves to the
 * notice so keyboard and screen reader users land on it. Each link jumps to its field.
 */
export const ErrorSummary: Story = {
  args: {
    tone: "error",
    focusOnMount: true,
    title: "Two things need fixing before you can submit",
    children: (
      <ul>
        <li>
          <a href="#date-of-birth">Enter your date of birth as DD/MM/YYYY</a>
        </li>
        <li>
          <a href="#medicare">Enter your Medicare number, or select I don't have one</a>
        </li>
      </ul>
    ),
  },
};

/** A link inside the text takes the notice's text colour, so it keeps the same contrast. */
export const WithLink: Story = {
  args: {
    tone: "warning",
    title: "Your Working With Children Check needs renewing",
    children: (
      <p>
        It expires on 2 February 2027. <a href="#renew">Find out how to renew it</a>.
      </p>
    ),
  },
};

/** Long words and long text wrap inside the box on a narrow phone, and nothing scrolls sideways. */
export const LongTextOnPhone: Story = {
  globals: { viewport: { value: "phone" } },
  args: {
    tone: "error",
    title: "We couldn't send the email to avery.nguyen.contingent-leader@example.org.au",
    children:
      "Check the address is right, then try again. If it keeps happening, ask your Group Leader to check the address on your profile.",
  },
};

/** Notices sit on the white page or inside a grey card. The text contrast is the same on both. */
export const InsideACard: Story = {
  render: () => (
    <div className="sb-panel sb-stack">
      <Notice tone="success" title="Kit collected">Jordan Ellis collected their kit on 3 December 2026.</Notice>
      <Notice tone="info">Kit can be collected at the Scout Hall on Saturday mornings.</Notice>
    </div>
  ),
};
