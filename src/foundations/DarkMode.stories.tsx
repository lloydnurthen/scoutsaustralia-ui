import type { Meta, StoryObj } from "@storybook/react-vite";
import source from "../../tokens/tokens.json";
import { Button, ButtonRow } from "../components/Button/Button";
import { Card } from "../components/Card/Card";
import { Notice } from "../components/Notice/Notice";
import { SectionBadge } from "../components/SectionBadge/SectionBadge";
import { Tag } from "../components/Tag/Tag";
import { TextField } from "../components/TextField/TextField";
import { TopBar } from "../components/TopBar/TopBar";

/** Every colour that changes in dark mode, or on a navy band. */
const roles = source.color.tokens.filter((t) => t.dark !== t.value);

const meta = {
  title: "Foundations/Dark mode",
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          'Dark mode follows the person\'s system setting, unless the person picks Light or Dark under Appearance in the account menu, which sets data-theme on the html element. Apps don\'t build their own switch or pin data-theme. ' +
          "Each colour has one role and two values: one on a light page, and one on navy. The dark page is Scouts navy, and a card is a little lighter than the page. " +
          "The same dark values are used on a navy band in a light page. Every pair meets WCAG 2.2 AA. Use the Theme menu in the toolbar to compare.",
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
  border: "1px solid var(--sa-line-field)",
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
          {roles.map((t) => (
            <tr key={t.name}>
              <th scope="row">
                {t.name}
                <br />
                <span style={{ fontWeight: 400 }}>{t.usage}</span>
              </th>
              {[t.value, t.dark].map((value, i) => (
                <td key={i}>
                  <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <span aria-hidden="true" style={swatch(value)} />
                    {value}
                  </span>
                </td>
              ))}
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
          style={{ color: "var(--sa-heading)", margin: 0 }}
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
          <Button variant="primary">Send application</Button>
          <Button variant="secondary">Save draft</Button>
          <Button variant="danger">Withdraw</Button>
        </ButtonRow>
      </main>
    </>
  ),
};
