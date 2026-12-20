import type { Meta, StoryObj } from "@storybook/react-vite";
import darkCss from "../theme-dark.css?raw";
import source from "../../tokens/tokens.json";
import { Button, ButtonRow } from "../components/Button/Button";
import { Card } from "../components/Card/Card";
import { Notice } from "../components/Notice/Notice";
import { SectionBadge } from "../components/SectionBadge/SectionBadge";
import { Tag } from "../components/Tag/Tag";
import { TextField } from "../components/TextField/TextField";
import { TopBar } from "../components/TopBar/TopBar";

/** The brand or Design System name of each colour the dark set uses. */
const brandName: Record<string, string> = {
  "#28265C": "Australian Navy Blue",
  "#1C4270": "Scouts Dark Blue",
  "#3D5C93": "Scouts Medium Blue",
  "#FFFFFF": "White",
  "#DCDDF0": "Design System lilac",
  "#FFC62E": "Cub Scouts yellow",
  "#9A9CAA": "Design System grey (sa-off)",
  "#00674B": "Scouts Dark Green",
  "#A4262C": "Design System danger red",
  "#7AB344": "Scouts light green (Scout Section)",
  "#F59D24": "Scouts NT orange yellow",
  "#8ED8F8": "Scouts NSW light cyan",
};

const start = darkCss.indexOf(":root:not");
const block = darkCss.slice(start, darkCss.indexOf("}", start));
const dark = [...block.matchAll(/--([a-z0-9-]+):\s*(#[0-9A-Fa-f]{6});/g)].map(
  (m) => ({ name: m[1]!, value: m[2]!.toUpperCase() }),
);
const light = Object.fromEntries(
  source.color.tokens.map((t) => [t.name, t.value.toUpperCase()]),
);

const meta = {
  title: "Foundations/Dark mode",
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          'Dark mode follows the person\'s system setting, unless the person picks Light or Dark under Appearance in the account menu, which sets data-theme on the html element. Apps don\'t build their own switch or pin data-theme. ' +
          "Every dark colour is already a brand or Design System colour, and every pair meets WCAG 2.2 AA. Navy text becomes white, and navy fills " +
          "(main buttons, the current page) become white with navy words. The TopBar stays navy. Use the Theme menu in the toolbar to compare.",
      },
    },
  },
  globals: { theme: "dark" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const swatch = (value: string) => ({
  flex: "none",
  width: 40,
  height: 40,
  borderRadius: "var(--sa-radius-control)",
  background: value,
  border: "1px solid var(--sa-control-border)",
});

/** Each token, its light value and its dark value. */
export const Palette: Story = {
  render: () => (
    <div className="sb-scroll" tabIndex={0} role="region" aria-label="Dark mode colours">
      <table className="sa-table" style={{ maxWidth: 56 * 16 }}>
        <thead>
          <tr>
            <th scope="col">Token</th>
            <th scope="col">Light</th>
            <th scope="col">Dark</th>
          </tr>
        </thead>
        <tbody>
          {dark.map(({ name, value }) => (
            <tr key={name}>
              <th scope="row" style={{ fontWeight: 700 }}>
                {name}
              </th>
              <td>
                <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <span
                    aria-hidden="true"
                    style={swatch(light[name] ?? "transparent")}
                  />
                  {light[name]}
                </span>
              </td>
              <td>
                <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <span aria-hidden="true" style={swatch(value)} />
                  <span>
                    {value}
                    <br />
                    {brandName[value] ?? ""}
                  </span>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ),
};

/** Common parts together, as a page would look. */
export const SampleScreen: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <>
      <TopBar
        appName="Campfire"
        items={[
          { key: "events", label: "Events", href: "#events" },
          { key: "manage", label: "Manage", href: "#manage" },
        ]}
        current="events"
        account={{
          name: "Jordan Ellis",
          email: "jordan.ellis@example.org",
          signOutAction: "#sign-out",
        }}
      />
      <main id="main" className="sb-stack" style={{ padding: 16 }}>
        <h1
          className="sa-type-heading-1-phone"
          style={{ color: "var(--sa-navy)", margin: 0 }}
        >
          Wattle Creek Jamboree
        </h1>
        <Notice tone="success" title="Application sent">
          Your Group Leader can see it now.
        </Notice>
        <Notice tone="warning" title="Medical form missing">
          Add it before 1 March.
        </Notice>
        <Notice tone="error" title="We couldn't save your changes">
          Check your connection and try again.
        </Notice>
        <Card title="1st Wattle Creek Scout Group">
          <p style={{ margin: 0 }}>
            <SectionBadge section="cubs" /> <SectionBadge section="scouts" />{" "}
            <Tag tone="success">Approved</Tag> <Tag tone="amber">Waiting</Tag>
          </p>
        </Card>
        <TextField label="Mobile number" hint="We'll only use it on the day." />
        <TextField
          label="Email"
          error="Enter an email address, like name@example.org"
          defaultValue="avery"
        />
        <ButtonRow>
          <Button variant="primary">Send Application</Button>
          <Button variant="secondary">Save Draft</Button>
          <Button variant="danger">Withdraw</Button>
        </ButtonRow>
      </main>
    </>
  ),
};
