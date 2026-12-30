import type { Preview } from "@storybook/react-vite";
import "../src/styles.css";
import "./preview.css";
import { DocsPage } from "./DocsPage";

const preview: Preview = {
  parameters: {
    layout: "padded",
    controls: { expanded: true },
    docs: { page: DocsPage },
    a11y: {
      // Check against WCAG 2.2 AA. Any violation fails the build check.
      options: {
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
      },
      test: "error",
    },
    viewport: {
      options: {
        phone: { name: "Phone (360px)", styles: { width: "360px", height: "740px" } },
        phoneLarge: { name: "Phone (390px)", styles: { width: "390px", height: "844px" } },
        tablet: { name: "Tablet (768px)", styles: { width: "768px", height: "1024px" } },
        computer: { name: "Computer (1280px)", styles: { width: "1280px", height: "800px" } },
      },
    },
    backgrounds: {
      options: {
        page: { name: "Page (sa-ground)", value: "var(--sa-ground)" },
        panel: { name: "Card (sa-surface)", value: "var(--sa-surface)" },
      },
    },
  },
  initialGlobals: {
    backgrounds: { value: "page" },
    theme: "system",
  },
  globalTypes: {
    theme: {
      description: "Light or dark. System follows your computer's setting, as apps do.",
      toolbar: {
        title: "Theme",
        icon: "mirror",
        items: [
          { value: "system", title: "System setting" },
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme as string | undefined;
      if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
      else delete document.documentElement.dataset.theme;
      return Story();
    },
  ],
};

export default preview;
