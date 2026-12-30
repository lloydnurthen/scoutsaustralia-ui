import type { Meta, StoryObj } from "@storybook/react-vite";
import { ButtonLink } from "../Button/Button";
import { FeatureBanner } from "./FeatureBanner";

const meta = {
  title: "Layout/FeatureBanner",
  component: FeatureBanner,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "One thing worth noticing at the top of a page, over a photo. Use one to a page. It never moves by itself: with several, people step through them. The pictures here are drawings; in an app, use a photo with a quiet left side.",
      },
    },
  },
  args: {
    title: "Nights under the stars",
    text: "Four ideas for a first camp, close to home.",
    photoSrc: "sample-scene-1.svg",
    action: (
      <ButtonLink variant="primary" href="#collection">
        View collection
      </ButtonLink>
    ),
  },
} satisfies Meta<typeof FeatureBanner>;

export default meta;
type Story = StoryObj<typeof meta>;
const phone = { viewport: { value: "phone" } };

export const Default: Story = {};
export const OneOfThree: Story = { args: { steps: { number: 1, of: 3, previousHref: "#3", nextHref: "#2" } } };
export const OnPhone: Story = { ...OneOfThree, globals: phone };
