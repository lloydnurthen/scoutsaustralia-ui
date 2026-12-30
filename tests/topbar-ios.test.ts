import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/** CSS with comments removed, so a rule mentioned in a comment doesn't count. */
const css = (file: string) => readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

/** The first `.sa-topbar { … }` block. */
function topbarBlock() {
  const text = css("src/components/TopBar/TopBar.css");
  const start = text.indexOf(".sa-topbar {");
  return text.slice(start, text.indexOf("}", start));
}

function cssFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return cssFiles(path);
    return path.endsWith(".css") ? [path] : [];
  });
}

describe("TopBar keeps the iPhone clock on solid navy (iOS 26 and later)", () => {
  it("is sticky at the top, above the page, on a solid navy background", () => {
    const block = topbarBlock();
    expect(block).toMatch(/position:\s*sticky;/);
    expect(block).toMatch(/top:\s*0;/);
    expect(block).toMatch(/z-index:\s*30;/);
    expect(block).toMatch(/background:\s*var\(--sa-brand-navy\);/);
  });

  it("never pads by the status bar's height", () => {
    expect(css("src/components/TopBar/TopBar.css")).not.toContain("safe-area-inset-top");
    expect(css("src/components/AccountMenu/AccountMenu.css")).not.toContain("safe-area-inset-top");
  });

  it("never uses backdrop-filter on the top bar or anything inside it", () => {
    for (const file of cssFiles("src")) {
      for (const rule of css(file).matchAll(/([^{}]+)\{([^}]*)\}/g)) {
        if (rule[1]!.includes("sa-topbar") || rule[1]!.includes("sa-account-menu")) {
          expect(rule[2], `${file}: ${rule[1]!.trim()}`).not.toMatch(/backdrop-filter/);
        }
      }
    }
  });

  it("stops the page bouncing past the top", () => {
    expect(css("src/base.css")).toMatch(/html,\s*body\s*\{\s*overscroll-behavior-y:\s*none;\s*\}/);
  });

  it("tells apps not to use the black-translucent status bar tag", () => {
    const head = readFileSync("src/components/TopBar/TopBar.stories.tsx", "utf8");
    expect(head).not.toContain('content="black-translucent"');
    expect(readFileSync("src/Introduction.mdx", "utf8")).not.toContain('content="black-translucent"');
    expect(readFileSync("src/foundations/InstallingAsAnApp.mdx", "utf8")).not.toContain('content="black-translucent"');
  });
});
