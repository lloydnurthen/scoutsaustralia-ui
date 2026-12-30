import type { ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconCalendar, IconHome, IconPeople, IconPlus, IconSearch } from "../../icons/icons";
import { ButtonLink } from "../Button/Button";
import { Footer } from "../Footer/Footer";
import { ManageMenu } from "../ManageMenu/ManageMenu";
import { PageHeading } from "../PageHeading/PageHeading";
import { PhoneTabs } from "../PhoneTabs/PhoneTabs";
import { ResultList, ResultRow } from "../ResultList/ResultList";
import { TopBar } from "../TopBar/TopBar";
import { PageFrame } from "./PageFrame";

const places = [
  { key: "home", label: "Home", href: "#home", icon: IconHome },
  { key: "events", label: "Events", href: "#events", icon: IconCalendar },
  { key: "people", label: "People", href: "#people", icon: IconPeople },
  { key: "search", label: "Search", href: "#search", icon: IconSearch },
];
const Shell = ({ children }: { children: ReactNode }) => (
  <div className="sa-has-phonetabs">
    <TopBar appName="Campfire" items={places} current="events" account={{ name: "Riley Chen", email: "riley.chen@example.org", signOutAction: "#sign-out" }} />
    {children}
    <Footer links={[{ label: "Privacy", href: "#privacy" }]} />
    <PhoneTabs items={places} current="events" />
  </div>
);
const people = (
  <ResultList label="Applications">
    <ResultRow title="Sam Okafor" detail="Patrol Leader" href="#sam" />
    <ResultRow title="Priya Natarajan" detail="Assistant Patrol Leader" href="#priya" />
    <ResultRow title="Jordan Ellis" detail="Member" href="#jordan" />
  </ResultList>
);

const meta = {
  title: "Layout/PageFrame",
  component: PageFrame,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The page between the TopBar and the Footer: its width, its margins and the main landmark, with room for a side menu from 900px. On a phone the main places move to tabs at the bottom. See Foundations, Navigation rule, for where each kind of navigation goes.",
      },
    },
  },
  args: { children: null },
} satisfies Meta<typeof PageFrame>;

export default meta;
type Story = StoryObj<typeof meta>;
const phone = { viewport: { value: "phone" } };

export const WithSideMenu: Story = {
  render: () => (
    <Shell>
      <PageFrame
        menu={
          <ManageMenu
            label="This event"
            sections={[
              {
                label: "This event",
                areas: [
                  { label: "Overview", href: "#overview" },
                  {
                    label: "People",
                    links: [
                      { href: "#applications", label: "Applications", count: 4, current: true },
                      { href: "#leaders", label: "Leaders" },
                    ],
                  },
                ],
              },
            ]}
          />
        }
      >
        <PageHeading
          title="Applications"
          intro="24 applications"
          actions={
            <ButtonLink variant="primary" href="#add">
              <IconPlus size={20} />
              Add person
            </ButtonLink>
          }
        />
        {people}
      </PageFrame>
    </Shell>
  ),
};
export const OneColumn: Story = {
  render: () => (
    <Shell>
      <PageFrame>
        <PageHeading title="People" intro="Leaders and helpers for this event." />
        {people}
      </PageFrame>
    </Shell>
  ),
};
export const OnPhone: Story = { ...WithSideMenu, globals: phone };
