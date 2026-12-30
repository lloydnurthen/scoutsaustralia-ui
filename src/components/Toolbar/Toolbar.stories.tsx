import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconDownload, IconPlus } from "../../icons/icons";
import { ButtonLink } from "../Button/Button";
import { ChoiceGroup } from "../Choices/Choices";
import { FilterPill, FilterPills } from "../FilterPills/FilterPills";
import { Filters } from "../Filters/Filters";
import { LinkMenu } from "../LinkMenu/LinkMenu";
import { SegmentedSwitch } from "../SegmentedSwitch/SegmentedSwitch";
import { Select } from "../Select/Select";
import { Key } from "./Key";
import { Toolbar } from "./Toolbar";

const years = (
  <SegmentedSwitch
    label="Year to show"
    current="2027"
    options={[
      { key: "2026", label: "2026", href: "?year=2026" },
      { key: "2027", label: "2027", href: "?year=2027" },
    ]}
  />
);
const download = (
  <LinkMenu
    label="Download"
    icon={IconDownload}
    items={[
      { href: "#xlsx", label: "Excel spreadsheet", detail: "All of 2027, one row per meeting", download: true },
      { href: "#pdf", label: "PDF", detail: "Laid out to print on A3", download: true },
    ]}
  />
);
const filters = (
  <Filters label="Filter meetings">
    <Select label="Team" options={[{ value: "", label: "Every team" }, { value: "nt", label: "National Team" }]} />
    <Select label="Meeting type" options={[{ value: "", label: "Any type" }, { value: "vir", label: "Online" }]} />
  </Filters>
);

const meta = {
  title: "Lists/Toolbar",
  component: Toolbar,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The controls between a page heading and its list: a view switch, the Filters button and a few actions, with 12px between every row and column. " +
          "On a phone the switch is full width and the buttons share the next row at equal widths, two to a row, Filters first. On a computer the switch sits on the left, " +
          "the actions on the right and the filter fields underneath. Put several downloads in one LinkMenu rather than a row of look-alike buttons. " +
          "Layout only, so it works with no page scripts.",
      },
      story: { height: "320px" },
    },
  },
} satisfies Meta<typeof Toolbar>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The National Calendar's year view. */
export const YearFiltersAndDownload: Story = { args: { views: years, filters, children: download } };
export const YearFiltersAndDownloadOnPhone: Story = { ...YearFiltersAndDownload, globals: { viewport: { value: "phone" } } };
export const DownloadOpenOnPhone: Story = {
  ...YearFiltersAndDownload,
  globals: { viewport: { value: "phone" } },
  play: async ({ canvasElement }) => {
    const menu = canvasElement.querySelector<HTMLDetailsElement>("details.sa-link-menu");
    if (menu) menu.open = true;
  },
};
/** Filter pills beside the view, for two or three quick filters. */
export const PillsAndActions: Story = {
  args: {
    views: years,
    pills: (
      <FilterPills label="Filter meetings">
        <FilterPill label="Team">
          <ChoiceGroup type="checkbox" legend="Team" name="team" choices={[{ value: "nt", label: "National Team" }, { value: "br", label: "Branch teams" }]} />
        </FilterPill>
        <FilterPill label="Meeting type">
          <ChoiceGroup type="checkbox" legend="Meeting type" name="type" choices={[{ value: "vir", label: "Online" }, { value: "ftf", label: "In person" }]} />
        </FilterPill>
      </FilterPills>
    ),
    children: [
      download,
      <ButtonLink key="add" href="#add" variant="primary">
        <IconPlus size={20} />
        Add event
      </ButtonLink>,
    ],
  },
};
export const PillsAndActionsOnPhone: Story = { ...PillsAndActions, globals: { viewport: { value: "phone" } } };
export const ViewsOnly: Story = { args: { views: years } };
export const ActionsOnly: Story = { args: { children: [download, <ButtonLink key="sub" href="#subscribe" variant="secondary">Subscribe</ButtonLink>] } };
export const ActionsOnlyOnPhone: Story = { ...ActionsOnly, globals: { viewport: { value: "phone" } } };
/** With the key to the colours, as on a calendar page. */
export const WithLegend: Story = {
  args: { views: years, filters, children: download },
  render: (args) => (
    <>
      <Toolbar {...args} />
      <Key
        items={[
          { tone: "info", label: "In person" },
          { tone: "success", label: "Online" },
          { tone: "neutral", label: "Cancelled" },
        ]}
      />
    </>
  ),
};
export const WithLegendOnPhone: Story = { ...WithLegend, globals: { viewport: { value: "phone" } } };
