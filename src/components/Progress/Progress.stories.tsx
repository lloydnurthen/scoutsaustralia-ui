import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProgressBar, StepList } from "./Progress";

const meta = {
  title: "Feedback/Progress",
  parameters: {
    docs: {
      description: {
        component:
          "ProgressBar for uploads and long jobs, always with the label and amount in words. StepList for step-by-step forms such as My profile: " +
          "a green tick when done, a filled number for the step you're on, an outline for what's to come and a red mark for a problem. Down the side or across the top. On a phone the steps across become bars with one line, \"Step 2 of 4: Medical\".",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Bars: Story = {
  render: () => (
    <div className="sb-stack" style={{ maxWidth: 480 }}>
      <ProgressBar label="Uploading photos" value={40} />
      <ProgressBar label="Uploading photos" value={3} max={5} valueText="3 of 5 files" />
      <ProgressBar label="Building the medical report" />
      <ProgressBar label="Upload finished" value={100} valueText="Done" state="done" />
      <ProgressBar label="Upload stopped" value={40} valueText="Try again" state="failed" />
    </div>
  ),
};

const steps = [
  { label: "Personal details", href: "#personal", state: "done" as const },
  { label: "Medical", href: "#medical", state: "started" as const, current: true, note: "Add your Medicare number" },
  { label: "Emergency contacts", href: "#contacts", state: "todo" as const },
  { label: "Passport", href: "#passport", state: "todo" as const },
];

export const Steps: Story = { render: () => <div style={{ maxWidth: 320 }}><StepList steps={steps} label="My profile steps" /></div> };
export const StepsOnPhone: Story = {
  globals: { viewport: { value: "phone" } },
  render: () => <StepList steps={steps} label="My profile steps" />,
};
/** A problem says how much there is to fix. */
export const StepsWithAProblem: Story = {
  parameters: { pseudo: { hover: ["a[href='#personal']"] } },
  render: () => (
    <div style={{ maxWidth: 320 }}>
      <StepList
        label="My profile steps"
        steps={[steps[0]!, { label: "Medical", href: "#medical", state: "problem", note: "One thing to fix" }, { ...steps[2]!, current: true }]}
      />
    </div>
  ),
};
export const StepsKeyboardFocus: Story = {
  parameters: { pseudo: { focusVisible: ["a[href='#contacts']"] } },
  render: () => <div style={{ maxWidth: 320 }}><StepList steps={steps} label="My profile steps" /></div>,
};
