import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChoiceGroup } from "../Choices/Choices";
import { SearchField } from "../SearchField/SearchField";
import { FilterPill, FilterPills } from "./FilterPills";

const sections = (
  <ChoiceGroup
    type="checkbox"
    legend="Sections"
    name="section"
    defaultValue={["cubs", "scouts"]}
    choices={[
      { value: "joeys", label: "Joey Scouts" },
      { value: "cubs", label: "Cub Scouts" },
      { value: "scouts", label: "Scouts" },
      { value: "venturers", label: "Venturer Scouts" },
    ]}
  />
);

const meta = {
  title: "Lists/FilterPills",
  component: FilterPills,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Filters in one quiet row, beside the search and in the same style. A pill in use turns soft blue and shows how many are chosen. Each opens a small panel, built on details, so it works with no page scripts: give the row an `action` and each pill a `submitLabel`. For more than about four filters, use Filters, which folds away on a phone.",
      },
    },
  },
  args: {
    label: "Filter events",
    clearHref: "#all",
    search: <SearchField compact label="Search events" placeholder="Search events" />,
    children: (
      <>
        <FilterPill label="Section" count={2}>
          {sections}
        </FilterPill>
        <FilterPill label="Place">{sections}</FilterPill>
        <FilterPill label="Length">{sections}</FilterPill>
      </>
    ),
  },
} satisfies Meta<typeof FilterPills>;

export default meta;
type Story = StoryObj<typeof meta>;
const phone = { viewport: { value: "phone" } };

export const RowWithSearch: Story = {};
export const Open: Story = {
  args: {
    search: undefined,
    clearHref: undefined,
    children: (
      <FilterPill label="Section" count={2} defaultOpen onClear={() => {}}>
        {sections}
      </FilterPill>
    ),
  },
  parameters: { docs: { story: { height: "360px" } } },
};
/** For a page with no scripts: a GET form, with a button in each panel. */
export const AsAForm: Story = {
  args: {
    action: "/events",
    search: undefined,
    children: (
      <FilterPill label="Section" count={2} defaultOpen submitLabel="Show results">
        {sections}
      </FilterPill>
    ),
  },
  parameters: { docs: { story: { height: "360px" } } },
};
/** A search over a long list of choices, and how many each would show. */
export const OpenWithSearchAndCounts: Story = {
  args: {
    search: undefined,
    clearHref: undefined,
    children: (
      <FilterPill label="Section" count={2} defaultOpen onClear={() => {}}>
        <SearchField compact label="Search Sections" placeholder="Search Sections" />
        <ChoiceGroup
          type="checkbox"
          legend={<span className="sa-visually-hidden">Sections</span>}
          name="section-counts"
          defaultValue={["cubs", "scouts"]}
          choices={[
            { value: "joeys", label: "Joey Scouts", end: 12 },
            { value: "cubs", label: "Cub Scouts", end: 31 },
            { value: "scouts", label: "Scouts", end: 42 },
            { value: "venturers", label: "Venturer Scouts", end: 18 },
          ]}
        />
      </FilterPill>
    ),
  },
  parameters: { docs: { story: { height: "420px" } } },
};
export const OneDisabled: Story = {
  name: "With one disabled",
  args: {
    search: undefined,
    clearHref: undefined,
    children: (
      <>
        <FilterPill label="Section">{sections}</FilterPill>
        <FilterPill label="Place" disabled>
          {sections}
        </FilterPill>
      </>
    ),
  },
};
export const Hover: Story = { parameters: { pseudo: { hover: ["summary"] } } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: ["summary"] } } };
export const RowOnPhone: Story = { ...RowWithSearch, globals: phone };
export const OnPhone: Story = { ...Open, globals: phone };
