import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { SearchField } from "../SearchField/SearchField";
import { Select } from "../Select/Select";
import { Filters } from "./Filters";

const sections = ["Joey Scouts", "Cub Scouts", "Scouts", "Venturer Scouts", "Rover Scouts"].map((s) => ({ value: s, label: s }));
const statuses = ["Approved", "Waiting for parent", "Declined"].map((s) => ({ value: s, label: s }));

function Demo() {
  const [section, setSection] = useState("");
  const [status, setStatus] = useState("Approved");
  const active = [section, status].filter(Boolean).length;
  return (
    <Filters
      label="Filter applications"
      activeCount={active}
      onClear={() => {
        setSection("");
        setStatus("");
      }}
      resultText={`${active ? 18 : 214} applications`}
    >
      <SearchField label="Name" placeholder="Start typing a name" />
      <Select label="Section" options={sections} value={section} onChange={(e) => setSection(e.target.value)} />
      <Select label="Status" options={statuses} value={status} onChange={(e) => setStatus(e.target.value)} />
    </Filters>
  );
}

const meta = {
  title: "Lists/Filters",
  component: Filters,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Filters above a list or table. On a computer the fields sit in a row on the soft grey panel. Under 768px they fold into one Filters button, " +
          "which says how many are set. Clear Filters appears once anything is set, and the number of results is read out politely when it changes.",
      },
    },
  },
  args: { label: "Filter applications", children: null },
} satisfies Meta<typeof Filters>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OnComputer: Story = { render: () => <Demo /> };
export const OnPhoneFolded: Story = { globals: { viewport: { value: "phone" } }, render: () => <Demo /> };
export const OnPhoneOpen: Story = {
  globals: { viewport: { value: "phone" } },
  render: () => <Demo />,
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector<HTMLButtonElement>(".sa-filters__toggle");
    if (button && getComputedStyle(button).display !== "none") button.click();
  },
};

const asForm = (open?: boolean) => (
  <Filters label="Filter meetings" action="#meetings" clearHref="#meetings" activeCount={1} defaultOpen={open}>
    <Select label="Group" name="group" options={[{ value: "committees", label: "National committees" }, { value: "teams", label: "Teams" }]} defaultValue="committees" />
    <Select label="Committee or team" name="body" options={[{ value: "pc", label: "Program Committee" }, { value: "nyc", label: "Youth Council" }]} />
  </Filters>
);
/** For apps with no page scripts: the fields are a GET form with Show Results, and the server filters. */
export const AsAForm: Story = { name: "As a form, no scripts", render: () => asForm() };
export const AsAFormOnPhone: Story = { name: "As a form, on phone, open", globals: { viewport: { value: "phone" } }, render: () => asForm(true) };
