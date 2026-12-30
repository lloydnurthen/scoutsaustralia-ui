import type { ReactElement } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconClock, IconStar } from "../../icons/icons";
import { IconButton } from "../IconButton/IconButton";
import { Loading } from "../Skeleton/Skeleton";
import { CardGrid } from "./Card";
import { ImageCard, ImageCardSkeleton } from "./ImageCard";

const narrow = (Story: () => ReactElement) => (
  <div style={{ maxWidth: 280 }}>
    <Story />
  </div>
);

const meta = {
  title: "Lists/ImageCard",
  component: ImageCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A card led by a picture, for things people pick by how they look. The image is 16:9 and runs to the edges, with a name and one line of facts under it. Put them in a CardGrid with four columns. The pictures here are drawings; in an app, use photos.",
      },
    },
  },
  args: { title: "Sunset ridge walk", images: ["sample-scene-1.svg"], facts: "2h", factsIcon: IconClock, href: "#walk" },
} satisfies Meta<typeof ImageCard>;

export default meta;
type Story = StoryObj<typeof meta>;
const phone = { viewport: { value: "phone" } };

export const Grid: Story = {
  render: () => (
    <CardGrid columns={4}>
      <ImageCard title="Campfire songs" images={["sample-scene-1.svg"]} facts="1h 30m" factsIcon={IconClock} href="#songs" action={<IconButton variant="over" icon={IconStar} label="Add Campfire songs to favourites" />} />
      <ImageCard title="Sunset ridge walk" images={["sample-scene-2.svg"]} facts="2h" factsIcon={IconClock} href="#walk" />
      <ImageCard title="Creek bed cook-up" images={["sample-scene-3.svg"]} facts="45m" factsIcon={IconClock} href="#cook" />
      <ImageCard title="Night navigation" images={["sample-scene-4.svg"]} facts="1h 15m" factsIcon={IconClock} href="#night" />
    </CardGrid>
  ),
};
export const One: Story = { decorators: [narrow] };
export const Hover: Story = { decorators: [narrow], parameters: { pseudo: { hover: [".sa-image-card"] } } };
export const Pressed: Story = { ...Hover, parameters: { pseudo: { active: [".sa-image-card"] } } };
export const KeyboardFocus: Story = { decorators: [narrow], parameters: { pseudo: { focusVisible: [".sa-image-card__name a"] } } };
export const ToChoose: Story = { decorators: [narrow], args: { href: undefined, choice: { name: "walk", value: "ridge" } } };
export const Chosen: Story = { decorators: [narrow], args: { href: undefined, choice: { name: "walk", value: "ridge", defaultChecked: true } } };
export const NoImage: Story = { decorators: [narrow], args: { title: "Rainy night games", images: [], facts: "1h" } };
export const SeveralImages: Story = { decorators: [narrow], args: { title: "First camp", images: ["sample-scene-4.svg", "sample-scene-3.svg"], imageCount: 4, facts: "4 ideas", factsIcon: undefined } };
export const LoadingCard: Story = {
  name: "Loading",
  decorators: [narrow],
  render: () => (
    <Loading label="Loading activities">
      <ImageCardSkeleton />
    </Loading>
  ),
};
export const OnPhone: Story = { ...Grid, globals: phone };
