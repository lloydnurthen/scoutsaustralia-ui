import type { Meta, StoryObj } from "@storybook/react-vite";
import source from "../../tokens/tokens.json";

/**
 * Every colour in tokens.json, with what it's for. This page reads the file
 * directly, so it always shows what the components use.
 */
const meta = {
  title: "Foundations/Colours",
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const AllColours: Story = {
  render: () => (
    <ul
      style={{
        listStyle: "none",
        margin: 0,
        padding: 0,
        display: "grid",
        gap: "var(--sa-space-4)",
        gridTemplateColumns: "repeat(auto-fill, minmax(16rem, 1fr))",
      }}
    >
      {source.color.tokens.map((t) => (
        <li key={t.name} style={{ display: "flex", gap: "var(--sa-space-3)", alignItems: "flex-start" }}>
          <span
            aria-hidden="true"
            style={{
              flex: "none",
              width: "var(--sa-touch)",
              height: "var(--sa-touch)",
              borderRadius: "var(--sa-radius-control)",
              background: `var(--${t.name})`,
              border: "1px solid var(--sa-control-border)",
            }}
          />
          <span style={{ fontSize: "var(--sa-text-md)", lineHeight: 1.5 }}>
            <strong style={{ color: "var(--sa-navy)" }}>{t.name}</strong> {t.value}
            <br />
            {t.usage}
          </span>
        </li>
      ))}
    </ul>
  ),
};
