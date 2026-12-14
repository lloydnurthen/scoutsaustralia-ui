import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, ButtonLink, ButtonRow } from "../Button/Button";
import { Pill } from "../Pill/Pill";
import { TextField } from "../TextField/TextField";
import { Card, CardGrid } from "./Card";

const meta = {
  title: "Lists/Cards",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A soft grey panel holding one topic, with no outline and no shadow. Start every card with a heading. Text boxes inside stay white. " +
          "Keep a card to a title, at most two actions and one short line of help (`sa-card__hint`). Two actions go in a stacked ButtonRow, one above the other. " +
          "CardGrid gives one column on a phone, two from 768px and three from 1280px. With href, the whole card is one link through its heading.",
      },
    },
  },
  args: { title: "Medical details" },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithAction: Story = {
  args: {
    children: (
      <>
        <p>Two conditions and one allergy recorded. Last checked 28 October 2026.</p>
        <ButtonLink href="#medical" variant="secondary">
          Update Medical Details
        </ButtonLink>
      </>
    ),
  },
};
/** A title, two stacked full-width actions and one short hint. The second action is a form POST. */
export const WithStackedActions: Story = {
  args: {
    title: "Wattle Creek Jamboree",
    children: (
      <>
        <ButtonRow stack>
          <ButtonLink href="#apply" variant="primary">
            Start Your Application
          </ButtonLink>
          <form method="post" action="/events/in-2207/save">
            <Button type="submit" variant="secondary">
              Save for Later
            </Button>
          </form>
        </ButtonRow>
        <p className="sa-card__hint">Applications close on 30 November 2026.</p>
      </>
    ),
  },
};

export const WithStackedActionsOnPhone: Story = {
  globals: { viewport: { value: "phone" } },
  args: WithStackedActions.args,
};

export const WithField: Story = {
  args: { title: "Your Group", children: <TextField label="Scout Group" defaultValue="1st Wattle Creek Scout Group" /> },
};

const events = [
  { title: "Wattle Creek Jamboree", when: "3 to 12 January 2027", status: <Pill tone="success">Applications open</Pill> },
  { title: "Rover Moot", when: "28 December 2026 to 4 January 2027", status: <Pill tone="waiting">Closes in 9 days</Pill> },
  { title: "Cub Scout Day", when: "14 March 2027", status: <Pill tone="neutral">Not open yet</Pill> },
];

const Grid = () => (
  <CardGrid>
    {events.map((e) => (
      <Card key={e.title} title={e.title} href={`#${e.title}`} top={e.status}>
        <p>{e.when}</p>
      </Card>
    ))}
  </CardGrid>
);
export const LinkedGrid: Story = { render: () => <Grid /> };
export const LinkedGridOnPhone: Story = { globals: { viewport: { value: "phone" } }, render: () => <Grid /> };
export const LinkedHover: Story = {
  parameters: { pseudo: { hover: [".sa-card--link:first-child"] } },
  render: () => <Grid />,
};
export const LinkedFocus: Story = {
  parameters: { pseudo: { focusVisible: [".sa-card--link:first-child a"] } },
  render: () => <Grid />,
};
