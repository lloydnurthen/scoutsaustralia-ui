import { Controls, Description, Primary, Stories, Subtitle, Title } from "@storybook/addon-docs/blocks";
import { Markup } from "./Markup";

/** Every docs page: the usual blocks, plus the part's exact HTML markup. */
export function DocsPage() {
  return (
    <>
      <Title />
      <Subtitle />
      <Description />
      <Primary />
      <Controls />
      <Markup />
      <Stories />
    </>
  );
}
