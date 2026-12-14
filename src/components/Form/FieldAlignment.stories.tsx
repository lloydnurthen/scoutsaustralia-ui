import type { Meta, StoryObj } from "@storybook/react-vite";
import { DateField } from "../DateField/DateField";
import { SearchField } from "../SearchField/SearchField";
import { Select } from "../Select/Select";
import { TextField } from "../TextField/TextField";
import { Form } from "./Form";

const branches = ["Scouts ACT", "Scouts NSW", "Scouts NT", "Scouts QLD", "Scouts SA", "Scouts TAS", "Scouts VIC", "Scouts WA"].map(
  (b) => ({ value: b, label: b }),
);
const types = ["Scout Group", "Sea Scout Group", "District", "Region"].map((t) => ({ value: t, label: t }));

const meta = {
  title: "Forms/Field alignment",
  parameters: {
    docs: {
      description: {
        component:
          "Every box in a form is the same height, edge, corner and padding, and every icon inside a box (drop-down chevron, search icon, calendar button) " +
          "sits on the same line on the right. Never use a drop-down with the browser's own arrow: the accessibility run fails any story that does. " +
          "Check every form at 360px as well as on a computer.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const Fields = () => (
  <Form aria-label="Your formation">
    <Select label="Your Branch" options={branches} />
    <SearchField
      label="Your Group or formation"
      placeholder="Choose your Branch first"
      hint="Choose from the official list, so your name is always spelt the right way."
    />
    <Select label="Type of formation" options={types} defaultValue="Scout Group" hint="Set for you from your formation's name." />
    <TextField label="Contact email" type="email" defaultValue="leader@wattlecreek.example" />
    <DateField label="Date it opened" today={new Date(2026, 11, 14)} />
  </Form>
);

export const OnComputer: Story = { render: () => <Fields /> };
export const OnPhone: Story = { globals: { viewport: { value: "phone" } }, render: () => <Fields /> };
