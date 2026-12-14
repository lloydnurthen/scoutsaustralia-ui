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
          "A person's photo, or their initials. tone=\"account\" is the signed-in person (navy on sa-yellow, as in the TopBar); anyone else is on sa-tonal. " +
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
export const AccountInitials: Story = { args: { tone: "account" } };
export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <Avatar name="Avery Nguyen" size={32} />
      <Avatar name="Avery Nguyen" />
      <Avatar name="Avery Nguyen" size={64} />
      <Avatar name="Sam" tone="account" />
    </div>
  ),
};
export const Photo: Story = { args: { tone: "account", photoUrl: "sample-photo.svg" } };
export const BrokenPhotoShowsInitials: Story = {
  args: { tone: "account", photoUrl: "https://photos.invalid/jordan-ellis.jpg" },
};
export const NotHttpsIsIgnored: Story = { args: { photoUrl: "http://photos.invalid/jordan.jpg" } };
