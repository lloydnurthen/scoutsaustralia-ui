import type { Meta, StoryObj } from "@storybook/react-vite";
import { Loading, Skeleton, SkeletonCard, SkeletonRows } from "./Skeleton";

const meta = {
  title: "Feedback/Loading skeleton",
  component: Loading,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Grey placeholder shapes while a page or list loads, laid out like what's coming so nothing jumps. Screen readers hear the label once, not the shapes. " +
          "The shapes pulse gently and stay still when reduced motion is on. If loading takes more than a few seconds, say so in words.",
      },
    },
  },
} satisfies Meta<typeof Loading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ListRows: Story = { args: { label: "Loading applications" } };
export const Cards: Story = {
  render: () => (
    <Loading label="Loading your events">
      <div className="sb-stack">
        <SkeletonCard />
        <SkeletonCard />
      </div>
    </Loading>
  ),
};
export const PageHeadingAndText: Story = {
  render: () => (
    <Loading label="Loading event">
      <Skeleton width="55%" height="2.5rem" />
      <div style={{ height: 16 }} />
      <Skeleton />
      <Skeleton />
      <Skeleton width="80%" />
      <div style={{ height: 24 }} />
      <Skeleton shape="block" />
    </Loading>
  ),
};
export const OnPhone: Story = {
  globals: { viewport: { value: "phone" } },
  render: () => (
    <Loading label="Loading applications">
      <SkeletonRows rows={4} />
    </Loading>
  ),
};
