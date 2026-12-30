import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button";
import { Key, SelectionBar } from "./Key";

const meta = {
  title: "Lists/Key and SelectionBar",
  component: Key,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "**Key** says what each colour in a view means, such as beside a YearGrid. **SelectionBar** takes the Toolbar's place while things in a list are selected: how many, and what can be done with them.",
      },
    },
  },
  args: {
    items: [
      { tone: "info", label: "In person" },
      { tone: "success", label: "Online" },
      { tone: "neutral", label: "Cancelled" },
    ],
  },
} satisfies Meta<typeof Key>;

export default meta;
type Story = StoryObj<typeof meta>;
const phone = { viewport: { value: "phone" } };

export const Colours: Story = {};
export const Selected: Story = {
  render: () => (
    <SelectionBar text="3 people selected" onClear={() => {}}>
      <Button size="small">Send reminder</Button>
      <Button size="small" variant="outline">
        Download
      </Button>
    </SelectionBar>
  ),
};
export const SelectedOnPhone: Story = { ...Selected, globals: phone };
