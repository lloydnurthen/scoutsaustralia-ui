import type { Preview } from "@storybook/react-vite";
import "../src/styles.css";
import "./preview.css";
import { tokens } from "../src/tokens/tokens";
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
        page: { name: "Page (sa-page)", value: tokens.color["sa-page"] },
        panel: { name: "Card (sa-panel)", value: tokens.color["sa-panel"] },
      },
    },
  },
  initialGlobals: {
    backgrounds: { value: "page" },
  },
};

export default preview;
