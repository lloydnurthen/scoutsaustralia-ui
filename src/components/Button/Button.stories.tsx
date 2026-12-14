import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactNode } from "react";
import { Button, ButtonLink, ButtonRow } from "./Button";
import type { ButtonVariant } from "./Button";

const meta = {
  title: "Actions/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Rounded buttons, at least 48px tall, with labels in Title Case. " +
          "Use **primary** for the one main action on a screen, **secondary** for other actions, **blue** for a strong second action, " +
          "**outline** and **text** for quieter actions, **danger** for something that removes or refuses, and **on-dark** or **outline-on-dark** on navy. " +
          "Never more than one primary button in a group. " +
          "A disabled button stays in the keyboard order and turns solid grey: say why nearby and link the reason with `aria-describedby`. " +
          "While an action is under way, set `loading` to show a spinner and Saving.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "blue", "outline", "text", "danger", "on-dark", "outline-on-dark"],
    },
  },
  args: { variant: "primary", children: "Submit Application" },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

const light: [ButtonVariant, string][] = [
  ["primary", "Submit Application"],
  ["secondary", "Save and Finish Later"],
  ["blue", "Sign In With Passkey"],
  ["outline", "Add Emergency Contact"],
  ["text", "Cancel"],
  ["danger", "Remove From Team"],
];
const dark: [ButtonVariant, string][] = [
  ["on-dark", "Register Your Interest"],
  ["outline-on-dark", "Read the Handbook"],
];

const states = ["Rest", "Hover", "Pressed", "Keyboard focus", "Disabled", "Saving"] as const;
type State = (typeof states)[number];

const pseudo: Partial<Record<State, string>> = { Hover: "hover", Pressed: "active", "Keyboard focus": "focus-visible" };

function StateGrid({ variants, onNavy = false }: { variants: [ButtonVariant, string][]; onNavy?: boolean }) {
  return (
    <table className={onNavy ? "sb-grid sb-grid--navy" : "sb-grid"}>
      <caption className="sa-visually-hidden">Every button style in every state</caption>
      <thead>
        <tr>
          <th scope="col">Style</th>
          {states.map((s) => (
            <th scope="col" key={s}>
              {s}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {variants.map(([variant, label]) => (
          <tr key={variant}>
            <th scope="row">{variant}</th>
            {states.map((s) => (
              <td key={s} className={pseudo[s] ? `pseudo-${pseudo[s]}-all` : undefined}>
                <Button variant={variant} disabled={s === "Disabled"} loading={s === "Saving"}>
                  {label}
                </Button>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Every style in every state. Hover, pressed and focus are forced on so they can be compared. */
export const AllStates: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <div className="sb-scroll">
      <StateGrid variants={light} />
      <StateGrid variants={dark} onNavy />
    </div>
  ),
};

export const Primary: Story = { args: { variant: "primary", children: "Submit Application" } };
export const Secondary: Story = { args: { variant: "secondary", children: "Save and Finish Later" } };
export const Blue: Story = { args: { variant: "blue", children: "Sign In With Passkey" } };
export const Outline: Story = { args: { variant: "outline", children: "Add Emergency Contact" } };
export const Text: Story = { args: { variant: "text", children: "Cancel" } };
export const Danger: Story = { args: { variant: "danger", children: "Remove From Team" } };

export const Hover: Story = {
  args: { variant: "primary", children: "Submit Application" },
  parameters: { pseudo: { hover: true } },
};

export const Pressed: Story = {
  args: { variant: "primary", children: "Submit Application" },
  parameters: { pseudo: { active: true } },
};

export const KeyboardFocus: Story = {
  args: { variant: "primary", children: "Submit Application" },
  parameters: { pseudo: { focusVisible: true } },
};

/** Disabled buttons say why nearby. The reason is linked with aria-describedby so screen readers read it too. */
export const Disabled: Story = {
  render: () => (
    <div className="sb-stack">
      <Button variant="primary" disabled aria-describedby="pay-reason">
        Pay Now
      </Button>
      <p id="pay-reason" className="sa-type-small" style={{ margin: 0 }}>
        You can pay once Taylor Brooks has approved your application.
      </p>
    </div>
  ),
};

/** While saving, the button shows a spinner and Saving, and ignores more clicks. */
export const Saving: Story = {
  args: { variant: "primary", loading: true, children: "Save Changes" },
};

export const SavingWithOwnWords: Story = {
  args: { variant: "secondary", loading: true, loadingLabel: "Sending", children: "Send Reminder" },
};

/** A link that looks like a button, for going to another page. */
export const AsALink: Story = {
  render: () => (
    <ButtonRow>
      <ButtonLink variant="primary" href="#apply">
        Start Your Application
      </ButtonLink>
      <ButtonLink variant="outline" href="#handbook">
        Read the Handbook
      </ButtonLink>
    </ButtonRow>
  ),
};

/** On a phone the main action fills the width. */
export const FullWidthOnPhone: Story = {
  globals: { viewport: { value: "phone" } },
  render: () => (
    <div className="sb-stack">
      <Button variant="primary" block>
        Submit Application
      </Button>
      <Button variant="secondary" block>
        Save and Finish Later
      </Button>
    </div>
  ),
};

/** A row of buttons wraps on a narrow screen. Only one is primary. */
export const Row: Story = {
  render: () => (
    <ButtonRow>
      <Button variant="primary">Save Changes</Button>
      <Button variant="secondary">Save and Finish Later</Button>
      <Button variant="text">Cancel</Button>
    </ButtonRow>
  ),
};

function Navy({ children }: { children: ReactNode }) {
  return <div className="sb-navy">{children}</div>;
}

/** On a navy hero. Keyboard focus shows a yellow ring. */
export const OnNavy: Story = {
  render: () => (
    <Navy>
      <ButtonRow>
        <ButtonLink variant="on-dark" href="#interest">
          Register Your Interest
        </ButtonLink>
        <ButtonLink variant="outline-on-dark" href="#handbook">
          Read the Handbook
        </ButtonLink>
      </ButtonRow>
    </Navy>
  ),
};
