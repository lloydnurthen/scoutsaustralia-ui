import { Source, useOf } from "@storybook/addon-docs/blocks";
import { composeStories } from "@storybook/react-vite";
import { renderToStaticMarkup } from "react-dom/server";

const VOID = /^<(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)\b/i;

/** Lays server-rendered HTML out one tag per line, two spaces per level. */
export function formatHtml(html: string) {
  const tokens = html
    .replace(/src="data:[^"]{200,}"/g, 'src="logo.png"')
    .replace(/<link rel="preload"[^>]*>/g, "")
    .replace(/(src|href)="https?:\/\/(127\.0\.0\.1|localhost)[^"]*\/([^"/]+?)(-[A-Za-z0-9_]{8})?(\.[a-z]+)"/g, '$1="$3$5"')
    .split(/(<[^>]+>)/)
    .map((t) => t.trim())
    .filter(Boolean);
  const lines: string[] = [];
  let depth = 0;
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i]!;
    const next = tokens[i + 1];
    const after = tokens[i + 2];
    if (t.startsWith("<") && !t.startsWith("</") && !VOID.test(t) && !t.endsWith("/>") && next?.startsWith("</")) {
      // Empty element: open and close on one line.
      lines.push("  ".repeat(depth) + t + next);
      i += 1;
    } else if (t.startsWith("</")) {
      depth = Math.max(0, depth - 1);
      lines.push("  ".repeat(depth) + t);
    } else if (t.startsWith("<") && !VOID.test(t) && !t.endsWith("/>") && next && !next.startsWith("<") && after?.startsWith("</")) {
      // Short element with only text: keep on one line.
      lines.push("  ".repeat(depth) + t + next + after);
      i += 2;
    } else if (t.startsWith("<")) {
      lines.push("  ".repeat(depth) + t);
      if (!VOID.test(t) && !t.endsWith("/>")) depth++;
    } else {
      lines.push("  ".repeat(depth) + t);
    }
  }
  return lines.join("\n");
}

/**
 * The exact HTML the first story renders on the server, before any script
 * runs. Every part works from this markup alone, so apps that block scripts
 * (such as server-rendered pages with a strict CSP) can copy it.
 */
export function Markup() {
  const meta = useOf("meta") as unknown as {
    csfFile: { moduleExports: Record<string, unknown> };
    preparedMeta?: { parameters?: { markup?: { head?: string; manifest?: string } } };
  };
  // Some parts, such as the TopBar, also need tags in the page's head.
  const head = meta.preparedMeta?.parameters?.markup?.head;
  const manifest = meta.preparedMeta?.parameters?.markup?.manifest;
  // With no "of", "story" is the docs page's primary story: the first in the file.
  const primary = useOf("story") as unknown as { story: { moduleExport: unknown } };
  const { moduleExports } = meta.csfFile;
  const stories = composeStories(moduleExports as never) as Record<string, React.ComponentType>;
  const firstExport = primary.story.moduleExport;
  const firstName = Object.keys(moduleExports).find((key) => moduleExports[key] === firstExport);
  const first = firstName ? stories[firstName] : undefined;
  if (!first) return null;
  let html = "";
  try {
    const Story = first;
    const raw = renderToStaticMarkup(
      <div>
        <Story />
      </div>,
    )
      .replace(/<link rel="preload"[^>]*>/g, "")
      .replace(/^<div>|<\/div>$/g, "");
    html = formatHtml(raw);
  } catch {
    return null;
  }
  return (
    <>
      <h2 id="markup">Markup</h2>
      <p>
        The HTML this part renders on the server, before any script runs. It works from this markup alone, so a page
        that blocks scripts can copy it. Add the library's styles.css, and start every page with{" "}
        <code>&lt;!DOCTYPE html&gt;</code>, or browsers use quirks mode and the spacing breaks.
      </p>
      {head ? (
        <>
          <p>Put these in the page&apos;s head:</p>
          <Source code={head} language="html" dark={false} />
          {manifest ? (
            <>
              <p>
                And a web app manifest, <code>manifest.webmanifest</code>, with your app&apos;s name and icons. After
                changing any of these, remove the app&apos;s icon from the home screen and add it again.
              </p>
              <Source code={manifest} language="json" dark={false} />
            </>
          ) : null}
          <p>Then the part itself:</p>
        </>
      ) : null}
      <Source code={html} language="html" dark={false} />
    </>
  );
}
