import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconSearch } from "../../icons/icons";
import { Button } from "../Button/Button";
import { EmptyState } from "../EmptyState/EmptyState";
import { ResultList, ResultRow } from "./ResultList";

const meta = {
  title: "Lists/Result list",
  component: ResultList,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Search results and lists of people as rows in one white card, with thin lines between them. " +
          "Each row shows a photo or initials, the name in bold, one line of detail and a chevron, and the whole row is the link. " +
          "It fits more people on a phone screen than a separate card for each result. Use it for people search and team lists.",
      },
    },
  },
  args: { label: "Search results", children: null },
} satisfies Meta<typeof ResultList>;

export default meta;
type Story = StoryObj<typeof meta>;

const people = [
  { id: "1", name: "Avery Nguyen", detail: "Scout, 1st Brownsea Scout Group" },
  { id: "2", name: "Jordan Ellis", detail: "Rover Scout, Baywater Sea Scout Group" },
  { id: "3", name: "Mia Kowalski", detail: "Venturer Scout, 2nd Riverbend Scout Group" },
  { id: "4", name: "Taylor Brooks", detail: "Contingent Leader" },
];

export const SearchResults: Story = {
  render: () => (
    <ResultList label="Search results">
      {people.map((p) => (
        <ResultRow key={p.id} href={`#person-${p.id}`} title={p.name} detail={p.detail} />
      ))}
    </ResultList>
  ),
};

export const OnPhone: Story = {
  globals: { viewport: { value: "phone" } },
  render: SearchResults.render,
};

/** Something on the right before the chevron, such as how many people are on a team. */
export const WithDetailOnTheRight: Story = {
  render: () => (
    <ResultList label="Teams">
      <ResultRow href="#t1" title="Kookaburra Patrol" detail="Australian Jamboree 2028" aside="8 people" />
      <ResultRow href="#t2" title="Wombat Patrol" detail="Australian Jamboree 2028" aside="6 people" />
    </ResultList>
  ),
};

export const Hover: Story = {
  parameters: { pseudo: { hover: [".sa-results__item:first-child .sa-results__row"] } },
  render: SearchResults.render,
};

export const KeyboardFocus: Story = {
  parameters: { pseudo: { focusVisible: [".sa-results__item:nth-child(2) .sa-results__row"] } },
  render: SearchResults.render,
};

/** The row that's open beside the list. */
export const Selected: Story = {
  render: () => (
    <ResultList label="Search results">
      {people.map((p, i) => (
        <ResultRow key={p.id} href={`#person-${p.id}`} title={p.name} detail={p.detail} current={i === 0} />
      ))}
    </ResultList>
  ),
};

/** When nothing matches, show an empty state in place of the list. */
export const NothingFound: Story = {
  render: () => (
    <EmptyState
      icon={IconSearch}
      heading="No one matches your search"
      action={<Button variant="secondary">Clear search</Button>}
    >
      Check the spelling, or search by membership number instead.
    </EmptyState>
  ),
};
