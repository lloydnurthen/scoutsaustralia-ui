// Opens every story in the built Storybook in a real browser, at phone and
// computer widths, and fails if any of these is wrong:
//   - axe finds a WCAG 2.2 AA problem (including colour contrast)
//   - the page scrolls sideways
//   - (with --dark, all of the above in dark mode)
//   - Nunito Sans (Regular, Bold or ExtraBold) did not load
//
//   npm run build-storybook && npm run a11y
// Set CHROMIUM_PATH to use a Chromium that is already installed.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { extname, join, normalize } from "node:path";
import { chromium } from "playwright";

const require = createRequire(import.meta.url);
const dir = process.argv[2] ?? "storybook-static";
// --dark checks every story again with the system set to dark mode.
const scheme = process.argv.includes("--dark") ? "dark" : "light";
const widths = [360, 1280];
const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".ttf": "font/ttf", ".svg": "image/svg+xml", ".woff2": "font/woff2" };

const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^(\.\.[/\\])+/, "");
  try {
    const body = await readFile(join(dir, path.endsWith("/") ? path + "index.html" : path));
    res.writeHead(200, { "content-type": types[extname(path)] ?? "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;

const index = await (await fetch(`${base}/index.json`)).json();
const stories = Object.values(index.entries).filter((e) => e.type === "story");
const axeSource = await readFile(require.resolve("axe-core/axe.min.js"), "utf8");

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const problems = [];
for (const width of widths) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, colorScheme: scheme });
  for (const story of stories) {
    await page.goto(`${base}/iframe.html?id=${story.id}&viewMode=story`);
    await page.waitForSelector("#storybook-root > *", { timeout: 15000, state: "attached" });
    await page.evaluate(async () => {
      await document.fonts.load('400 16px "Nunito Sans"');
      await document.fonts.load('700 16px "Nunito Sans"');
      await document.fonts.load('800 16px "Nunito Sans"');
      await document.fonts.ready;
      // Let entrance animations (such as a toast fading in) finish, so axe
      // checks colours as people see them. Endless ones (skeleton pulse) are skipped.
      await new Promise((ok) => requestAnimationFrame(ok));
      await Promise.all(
        document
          .getAnimations()
          .filter((a) => a.effect?.getComputedTiming().iterations !== Infinity)
          .map((a) => a.finished.catch(() => {})),
      );
    });
    await page.addScriptTag({ content: axeSource });
    const result = await page.evaluate(
      async (tags) => {
        // Storybook's a11y panel may be running its own axe check: wait for it.
        let r;
        for (let i = 0; i < 50 && !r; i++) {
          try {
            r = await window.axe.run(document.querySelector("#storybook-root"), { runOnly: { type: "tag", values: tags } });
          } catch (e) {
            if (!String(e).includes("already running")) throw e;
            await new Promise((ok) => setTimeout(ok, 200));
          }
        }
        return {
          violations: r.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`),
          sideways: document.documentElement.scrollWidth > window.innerWidth,
          // Drop-downs must use our own chevron, never the browser's arrow,
          // and leave room so text never runs under it.
          selects: [...document.querySelectorAll("#storybook-root select")].flatMap((el) => {
            const cs = getComputedStyle(el);
            const name = el.getAttribute("aria-label") || el.id || "a drop-down";
            const out = [];
            if (cs.appearance !== "none") out.push(`${name} shows the browser's own arrow`);
            if (parseFloat(cs.paddingRight) < 28) out.push(`${name} has too little room for its arrow`);
            return out;
          }),
          // Icons inside 52px boxes share one centre line, 23px in from the right.
          icons: [
            ...[...document.querySelectorAll("#storybook-root .sa-select-wrap")].filter((w) => w.getClientRects().length).map((w) => {
              const a = getComputedStyle(w, "::after");
              return { what: "drop-down chevron", centre: parseFloat(a.right) + parseFloat(a.width) / 2 };
            }),
            ...[...document.querySelectorAll("#storybook-root .sa-search")].filter((w) => w.getClientRects().length).map((w) => {
              const box = w.getBoundingClientRect();
              const i = w.querySelector(".sa-search__icon").getBoundingClientRect();
              return { what: "search icon", centre: box.right - (i.left + i.width / 2) };
            }),
          ]
            .filter((x) => Math.abs(x.centre - 23) > 1)
            .map((x) => `${x.what} is ${x.centre.toFixed(1)}px from the right edge, not 23px`),
          font: ["400", "700", "800"].every((w) =>
            [...document.fonts].some((f) => f.family.includes("Nunito Sans") && f.weight === w && f.status === "loaded"),
          ),
        };
      },
      tags,
    );
    const where = `${story.id} at ${width}px`;
    for (const v of result.violations) problems.push(`${where}: ${v}`);
    for (const v of [...result.selects, ...result.icons]) problems.push(`${where}: ${v}`);
    if (result.sideways) problems.push(`${where}: the page scrolls sideways`);
    if (!result.font) problems.push(`${where}: Nunito Sans did not load`);
  }
  await page.close();
}
await browser.close();
server.close();

const checked = stories.length * widths.length;
if (problems.length) {
  console.error(`a11y (${scheme}): ${problems.length} problem(s) in ${checked} checks\n` + problems.join("\n"));
  process.exit(1);
}
console.log(`a11y (${scheme}): ${stories.length} stories at ${widths.join(" and ")}px, ${checked} checks, no problems`);
