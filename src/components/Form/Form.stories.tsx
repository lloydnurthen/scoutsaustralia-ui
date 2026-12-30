import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, ButtonRow } from "../Button/Button";
import { ChoiceGroup, Checkbox } from "../Choices/Choices";
import { DateField } from "../DateField/DateField";
import { Select } from "../Select/Select";
import { TextField } from "../TextField/TextField";
import { ErrorSummary, Form, FormSection } from "./Form";

const meta = {
  title: "Forms/Form layout",
  component: Form,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Fields sit 24px apart in one column, phone first, and groups 32px apart. Group related fields in a FormSection with a heading. " +
          "After a failed submit, show an **ErrorSummary** at the top: it takes focus, lists each problem in the same words as the field's own error, and each link moves to its field.",
      },
    },
  },
} satisfies Meta<typeof Form>;

export default meta;
type Story = StoryObj<typeof meta>;

const today = new Date(2026, 10, 2);

export const ApplicationForm: Story = {
  render: () => (
    <Form aria-label="Your details">
      <FormSection title="About you">
        <TextField id="preferred" label="Preferred name" hint="What people call you at Scouts" defaultValue="Jordan" />
        <DateField id="dob" label="Date of birth" hint="For example, 27/06/2012" today={today} />
        <Select id="section" label="Section" options={[{ value: "scout", label: "Scouts" }, { value: "venturer", label: "Venturer Scouts" }]} />
      </FormSection>
      <FormSection title="Emergency contact" description="Someone we can call if something happens while you're away.">
        <TextField id="contact" label="Full name" autoComplete="off" />
        <TextField id="mobile" label="Mobile number" type="tel" />
        <ChoiceGroup
          type="radio"
          name="relationship"
          legend="How do you know them?"
          choices={[
            { value: "parent", label: "Parent or carer" },
            { value: "other", label: "Someone else" },
          ]}
        />
      </FormSection>
      <Checkbox name="conduct" label="I've read the code of conduct" />
      <ButtonRow>
        <Button variant="primary" type="submit">Submit application</Button>
        <Button variant="secondary">Save and finish later</Button>
      </ButtonRow>
    </Form>
  ),
};

/** After a failed submit: the summary at the top, and the same words under each field. */
export const WithErrors: Story = {
  render: () => (
    <Form aria-label="Your details">
      <ErrorSummary
        errors={[
          { fieldId: "dob2", message: "Enter your date of birth as DD/MM/YYYY" },
          { fieldId: "mobile2", message: "Enter a 10-digit Australian mobile number, starting with 04" },
        ]}
      />
      <DateField id="dob2" label="Date of birth" hint="For example, 27/06/2012" defaultValue="14/13/2011" error="Enter your date of birth as DD/MM/YYYY" today={today} />
      <TextField id="mobile2" label="Mobile number" type="tel" defaultValue="0412 34" error="Enter a 10-digit Australian mobile number, starting with 04" />
      <ButtonRow>
        <Button variant="primary" type="submit">Submit application</Button>
      </ButtonRow>
    </Form>
  ),
};

export const WithErrorsOnPhone: Story = { globals: { viewport: { value: "phone" } }, render: WithErrors.render };
