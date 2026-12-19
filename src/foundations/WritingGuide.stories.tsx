import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactNode } from "react";
import { IconError, IconSuccess } from "../icons/icons";
import { Button, ButtonRow } from "../components/Button/Button";
import { EmptyState } from "../components/EmptyState/EmptyState";
import { Notice } from "../components/Notice/Notice";
import { TextField } from "../components/TextField/TextField";

/** A Do or Don't panel. The word and icon say which, not only the colour. */
function Example({ kind, children, why }: { kind: "do" | "dont"; children: ReactNode; why: ReactNode }) {
  const isDo = kind === "do";
  const Icon = isDo ? IconSuccess : IconError;
  return (
    <figure className={`sb-example sb-example--${kind}`}>
      <figcaption className="sb-example__label">
        <Icon size={20} />
        {isDo ? "Do" : "Don't"}
      </figcaption>
      <div className="sb-example__body">{children}</div>
      <p className="sb-example__why">{why}</p>
    </figure>
  );
}

function Pair({ title, intro, children }: { title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <section className="sb-guide">
      <h2 className="sb-guide__title">{title}</h2>
      <p className="sb-guide__intro">{intro}</p>
      <div className="sb-guide__pair">{children}</div>
    </section>
  );
}

const meta = {
  title: "Foundations/Writing guide",
  parameters: {
    docs: {
      description: {
        component:
          "The Design System's writing rules with examples. Write for a parent on a phone, not a developer: Australian English, plain words, short sentences. " +
          "Talk to the person as \"you\"; the app or team is \"we\". No middle dots as separators, no emoji, and made-up names in every example.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const PlainLanguage: Story = {
  render: () => (
    <Pair title="Plain Australian English" intro="Short sentences, everyday words, Australian spelling. Explain any jargon or leave it out.">
      <Example kind="do" why="Says what happens, in the reader's words.">
        <p>We'll email you when your Group Leader approves your application.</p>
      </Example>
      <Example kind="dont" why="Passive, technical, and US spelling.">
        <p>Upon authorization by the relevant approver, a notification will be dispatched to the applicant.</p>
      </Example>
    </Pair>
  ),
};

export const SentenceCaseAndSections: Story = {
  render: () => (
    <Pair
      title="Sentence case, and Section names in full"
      intro="Everything except button words is sentence case: headings, labels, table headings, navigation menus, tabs, links, tags and messages. Use the full Section names every time: Joey Scouts, Cub Scouts, Scouts, Venturer Scouts, Rover Scouts."
    >
      <Example kind="do" why="Sentence case heading, full Section name.">
        <h3 className="sb-guide__h">Emergency contacts for Venturer Scouts</h3>
      </Example>
      <Example kind="dont" why="Title case heading, short Section name.">
        <h3 className="sb-guide__h">Emergency Contacts For Venturers</h3>
      </Example>
    </Pair>
  ),
};

export const ButtonLabels: Story = {
  render: () => (
    <>
      <Pair
        title="Button labels"
        intro="Button words are Title Case and say exactly what they do, verb first. Avoid OK, Submit or Yes on their own. This covers buttons, links drawn as buttons, icon button tooltips and action menu items."
      >
        <Example kind="do" why="Title Case, and the label says what will happen.">
          <ButtonRow>
            <Button variant="primary">Save Emergency Contact</Button>
            <Button variant="text">Cancel</Button>
          </ButtonRow>
        </Example>
        <Example kind="dont" why="Vague, and not Title Case.">
          <ButtonRow>
            <Button variant="primary">OK</Button>
            <Button variant="text">Go back</Button>
          </ButtonRow>
        </Example>
      </Pair>
      <Pair
        title="Small words in button labels"
        intro="Capitalise every word except a, an, and, as, at, but, by, for, from, in, of, on, or, the, to and with. Capitalise those too when they come first or belong to the verb, as in Sign In, Turn On or Fill In."
      >
        <Example kind="do" why="Small words lower case, verb words capitalised.">
          <ButtonRow>
            <Button variant="primary">Sign In with Passkey</Button>
            <Button variant="secondary">Remove from Team</Button>
          </ButtonRow>
        </Example>
        <Example kind="dont" why="Every small word capitalised.">
          <ButtonRow>
            <Button variant="primary">Sign In With Passkey</Button>
            <Button variant="secondary">Remove From Team</Button>
          </ButtonRow>
        </Example>
      </Pair>
    </>
  ),
};

export const ErrorMessages: Story = {
  render: () => (
    <Pair
      title="Error messages"
      intro="Say what's wrong and how to fix it, in plain words, next to the field and in a summary at the top. Never blame the person."
    >
      <Example kind="do" why="Says how to fix it.">
        <TextField label="Mobile number" defaultValue="0412 34" error="Enter a 10-digit Australian mobile number, starting with 04" />
      </Example>
      <Example kind="dont" why="Technical and gives no way forward.">
        <TextField label="Mobile number" defaultValue="0412 34" error="Invalid input (ERR_PHONE_422)" />
      </Example>
    </Pair>
  ),
};

export const SuccessMessages: Story = {
  render: () => (
    <Pair title="Messages after an action" intro="Say what happened and what happens next.">
      <Example kind="do" why="Confirms it, then says what's next.">
        <Notice tone="success" title="Saved">
          Your Contingent Leader can see your changes now.
        </Notice>
      </Example>
      <Example kind="dont" why="Says nothing useful.">
        <Notice tone="success" title="Success!">
          Operation completed successfully.
        </Notice>
      </Example>
    </Pair>
  ),
};

export const EmptyStates: Story = {
  render: () => (
    <Pair title="Empty states" intro="Say why it's empty and what the person can do about it.">
      <Example kind="do" why="Explains and offers the next step.">
        <EmptyState
          heading="No applications yet"
          headingLevel={3}
          action={<Button variant="primary">Share Event Link</Button>}
        >
          When people apply for Wattle Creek Jamboree, they'll show here.
        </EmptyState>
      </Example>
      <Example kind="dont" why="A dead end.">
        <EmptyState heading="No data" headingLevel={3}>There are no records to display.</EmptyState>
      </Example>
    </Pair>
  ),
};

export const Dates: Story = {
  render: () => (
    <Pair title="Dates" intro='Write dates in full: "14 March 2027". Typed dates are DD/MM/YYYY. Ranges use "to".'>
      <Example kind="do" why="Clear in every country, and easy to read aloud.">
        <p>Applications close on 14 March 2027.</p>
        <p>The camp runs from 3 to 12 January 2027.</p>
      </Example>
      <Example kind="dont" why="03/12 means different dates in different countries.">
        <p>Applications close 03/14/27.</p>
        <p>Camp: 3 Jan – 12 Jan</p>
      </Example>
    </Pair>
  ),
};

export const NamesAndSeparators: Story = {
  render: () => (
    <Pair
      title="Names and separators"
      intro="Every example, mock-up and test uses made-up names, never real people. Separate items with words or commas, never middle dots, and no emoji."
    >
      <Example kind="do" why="Made-up name, words between the parts.">
        <p>Avery Nguyen, Patrol Leader, 1st Wattle Creek Scout Group</p>
      </Example>
      <Example kind="dont" why="Middle dots between the parts.">
        <p>Avery Nguyen · Patrol Leader · 1st Wattle Creek</p>
      </Example>
    </Pair>
  ),
};
