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
          "A white surface with a soft outline, on the pale grey page, holding one topic. Start every card with a heading. " +
          "Keep a card to a title, at most two actions and one short line of help (`sa-card__hint`). Two actions go in a stacked ButtonRow, one above the other. " +
          "CardGrid gives one column on a phone, two from 600px and three (or four) from 960px. With href, the whole card is one link through its heading, and it lifts under the pointer.",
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
          Update medical details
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
            Start your application
          </ButtonLink>
          <form method="post" action="/events/in-2207/save">
            <Button type="submit" variant="secondary">
              Save for later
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
