import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar } from "./Avatar";

const meta = {
  title: "People/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A person's photo, or their initials. Give their Section, and a photo gets a small dot in its colour while initials sit on a tint of it. " +
          "Only https: photos are shown, with referrerpolicy=\"no-referrer\". Take the photo from the login's picture claim and keep it in the session only. " +
          "Works with no scripts: a photo that fails to load shows the initials underneath.",
      },
    },
  },
  args: { name: "Jordan Ellis" },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Initials: Story = {};
/** Initials on a tint of the person's Section colour. */
export const SectionInitials: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
      <Avatar name="Sam Okafor" section="joeys" />
      <Avatar name="Riley Chen" section="cubs" />
      <Avatar name="Priya Natarajan" section="scouts" />
      <Avatar name="Jordan Ellis" section="venturers" />
      <Avatar name="Avery Nguyen" section="rovers" />
    </div>
  ),
};
/** A photo gets a small dot in the Section's colour. */
export const PhotoWithSection: Story = { args: { section: "scouts", photoUrl: "sample-photo.svg" } };
export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <Avatar name="Avery Nguyen" size={28} />
      <Avatar name="Avery Nguyen" size={36} />
      <Avatar name="Avery Nguyen" />
      <Avatar name="Avery Nguyen" size={64} />
      <Avatar name="Avery Nguyen" size={96} />
    </div>
  ),
};
export const Photo: Story = { args: { photoUrl: "sample-photo.svg" } };
export const BrokenPhotoShowsInitials: Story = {
  args: { photoUrl: "https://photos.invalid/jordan-ellis.jpg" },
};
export const NotHttpsIsIgnored: Story = { args: { photoUrl: "http://photos.invalid/jordan.jpg" } };
