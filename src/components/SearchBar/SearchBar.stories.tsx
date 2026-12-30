import type { Meta, StoryObj } from "@storybook/react-vite";
import { SearchBar } from "./SearchBar";

const meta = {
  title: "Forms/SearchBar",
  component: SearchBar,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The main search on a page, 56px tall, with one filter at its end. Use it once, near the top, on a photo or on the page itself. The filter has two to five short choices and starts on All. It's a GET form, so a search can be shared and works with no page scripts. For searching inside a list or a form, use the smaller SearchField.",
      },
    },
  },
  args: {
    label: "Find an app or Scout site",
    action: "/search",
    filter: {
      label: "Show",
      name: "kind",
      options: [
        { value: "", label: "All" },
        { value: "apps", label: "Apps" },
        { value: "sites", label: "Scout sites" },
      ],
    },
  },
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;
const phone = { viewport: { value: "phone" } };

export const OnThePage: Story = {};
export const Filled: Story = { args: { defaultValue: "logo", filter: { label: "Show", name: "kind", defaultValue: "apps", options: [{ value: "", label: "All" }, { value: "apps", label: "Apps" }, { value: "sites", label: "Scout sites" }] } } };
export const NoFilter: Story = { args: { filter: undefined } };
/** On a photo, the bar is always white. */
export const OnAPhoto: Story = {
  decorators: [
    (Story) => (
      <div style={{ padding: "72px 24px", borderRadius: 20, background: "url(sample-scene-1.svg) center/cover" }}>
        <Story />
      </div>
    ),
  ],
};
export const Hover: Story = { parameters: { pseudo: { hover: [".sa-searchbar"] } } };
export const KeyboardFocus: Story = { parameters: { pseudo: { focusVisible: ["input"] } } };
export const OnPhone: Story = { globals: phone };
