import type { Meta, StoryObj } from "@storybook/react-vite";
import { fireEvent, waitFor } from "storybook/test";
import { PhoneField } from "./PhoneField";

/** Opens the list and types in it, as a person would. */
const open =
  (typed = "") =>
  async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await waitFor(() => fireEvent.click(canvasElement.querySelector("button.sa-picker__button")!));
    if (typed) await waitFor(() => fireEvent.change(canvasElement.querySelector('[role="combobox"]')!, { target: { value: typed } }));
  };

const meta = {
  title: "Forms/PhoneField",
  component: PhoneField,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Starts on Australia, or on the country we already have for the person. Anyone else can choose their country, or paste the whole number and the country is set for them. Try pasting +64 21 555 0100. Australian numbers can be a mobile, a landline, or a 13, 1300 or 1800 number. With no page scripts, the country is a plain select. The form sends the number as typed and the country's two letters; on the server, `wholePhoneNumber(number, country)` turns them into one number such as +61400000000, and `phoneProblem(number, country)` says what to fix. Both also take a whole number, such as +61 400 000 000, in case that's what was typed.",
      },
    },
  },
  args: { label: "Mobile number", name: "mobile" },
} satisfies Meta<typeof PhoneField>;

export default meta;
type Story = StoryObj<typeof meta>;
const phone = { viewport: { value: "phone" } };

export const Empty: Story = { args: { hint: "We'll only call in an emergency" } };
export const Filled: Story = { args: { defaultNumber: "0400 000 000" } };
/** A 13, 1300 or 1800 number is fine too. */
export const FreeCallNumber: Story = { args: { label: "Work phone", name: "work", defaultNumber: "1800 000 000" } };
export const FromOverseas: Story = { args: { defaultNumber: "21 555 0100", defaultCountry: "NZ" } };
export const LongCode: Story = { args: { defaultNumber: "555 0100", defaultCountry: "AG" } };
export const Optional: Story = { args: { optional: true } };
export const ChoosingACountry: Story = { play: open(), parameters: { docs: { story: { height: "480px" } } } };
export const FindingByName: Story = { play: open("new"), parameters: { docs: { story: { height: "480px" } } } };
export const NoMatch: Story = { play: open("atlantis"), parameters: { docs: { story: { height: "240px" } } } };
export const Error: Story = { args: { defaultNumber: "0400 000", error: "Enter all 10 digits, such as 0400 000 000." } };
export const Disabled: Story = { args: { defaultNumber: "0400 000 000", disabled: true } };
export const Hover: Story = { parameters: { pseudo: { hover: [".sa-box", ".sa-picker__button"] } } };
export const CountryKeyboardFocus: Story = { parameters: { pseudo: { focusVisible: [".sa-picker__button"] } } };
export const OnPhone: Story = { ...ChoosingACountry, globals: phone };
