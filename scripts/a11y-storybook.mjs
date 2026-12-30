// Opens every story in the built Storybook in a real browser, at phone and
// computer widths, and fails if any of these is wrong:
//   - axe finds a WCAG 2.2 AA problem (including colour contrast)
//   - the page scrolls sideways
//   - something you press has less than 44 by 44px to press
//   - (with --dark, all of the above in dark mode)
//   - Nunito Sans did not load
//   - a story logs an error, or its own steps fail
//
//   npm run build-storybook && npm run a11y
// Set CHROMIUM_PATH to use a Chromium that is already installed.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { extname, join, normalize } from "node:path";
import { chromium } from "playwright";

const require = createRequire(import.meta.url);
const dir = process.argv.slice(2).find((a) => !a.startsWith("--")) ?? "storybook-static";
// --only=text checks just the stories whose id contains that text.
const only = process.argv.find((a) => a.startsWith("--only="))?.slice(7);
// --part=1/2 checks half the stories, so two computers (or two windows) can share the work.
const [part, parts] = (process.argv.find((a) => a.startsWith("--part="))?.slice(7) ?? "1/1").split("/").map(Number);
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
const stories = Object.values(index.entries).filter((e) => e.type === "story" && (!only || only.split(",").some((t) => e.id.includes(t)))).filter((_, i) => i % parts === part - 1);
const axeSource = await readFile(require.resolve("axe-core/axe.min.js"), "utf8");

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const problems = [];
// Several tabs share the work, so the whole Storybook takes a few minutes.
const started = Date.now();
const queue = widths.flatMap((width) => stories.map((story) => ({ width, story })));
const TABS = 6;
async function work() {
  const page = await browser.newPage({ colorScheme: scheme });
  let threw = "";
  // A story whose own steps fail says so in the console, not on the page.
  page.on("console", (m) => {
    if (m.type() === "error" && !/^Failed to load resource/.test(m.text())) threw ||= m.text().split("\n")[0];
  });
  for (let next = queue.shift(); next; next = queue.shift()) {
    const { width, story } = next;
    threw = "";
    if (process.env.A11Y_PROGRESS) console.log(`${Math.round((Date.now() - started) / 1000)}s ${story.id} ${width}`);
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`${base}/iframe.html?id=${story.id}&viewMode=story&globals=a11y.manual:!true`); // This script runs axe, so the a11y panel needn't.
    await page.waitForSelector("#storybook-root > *", { timeout: 15000, state: "attached" });
    // Let a story's own steps finish, such as opening a list.
    await page.waitForFunction(() => /^(completed|finished|errored|aborted)$/.test(window.__STORYBOOK_PREVIEW__?.currentRender?.phase ?? ""), null, { timeout: 15000 });
    await page.evaluate(async () => {
      await document.fonts.load('400 16px "Nunito Sans"');
      await document.fonts.load('600 16px "Nunito Sans"');
      await document.fonts.ready;
      // Let entrance animations (such as a toast fading in) finish, so axe
      // checks colours as people see them. Endless ones (skeleton pulse) are
      // skipped, and nothing waits longer than two seconds.
      const settled = (async () => {
        await new Promise((ok) => requestAnimationFrame(ok));
        await Promise.all(
          document
            .getAnimations()
            .filter((a) => a.effect?.getComputedTiming().iterations !== Infinity)
            .map((a) => a.finished.catch(() => {})),
        );
      })();
      await Promise.race([settled, new Promise((ok) => setTimeout(ok, 2000))]);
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
          // Presses out from the middle of each control, so an area made
          // bigger with ::after counts and one covered by a neighbour doesn't.
          small: [...document.querySelectorAll("#storybook-root :is(a[href], button, input, select, textarea, summary, [role=button])")].flatMap((el) => {
            if (el.disabled || el.ariaDisabled === "true" || !el.checkVisibility({ visibilityProperty: true }) || el.closest(".sa-skip-link")) return [];
            // While a row is being dragged, nothing else can be pressed.
            if (el.closest(".sa-reorder--moving")) return [];
            // A tick box is pressed through its label.
            const target = (/^(checkbox|radio|file)$/.test(el.type) && (el.closest("label") ?? el.labels?.[0])) || el;
            // Words inside a sentence are as tall as the sentence.
            if (getComputedStyle(target).display.startsWith("inline") && [...target.parentElement.childNodes].some((n) => n.nodeType === 3 && n.data.trim())) return [];
            target.scrollIntoView({ block: "center", inline: "center" });
            const box = target.getBoundingClientRect();
            const [x, y] = [box.left + box.width / 2, box.top + box.height / 2];
            const hits = (dx, dy) => {
              const at = document.elementFromPoint(x + dx, y + dy);
              return !!at && (target.contains(at) || at.closest("label")?.control === el);
            };
            if (box.width < 2 || !hits(0, 0)) return []; // Hidden, or under something that's open.
            const reach = (dx, dy) => {
              let n = 0;
              while (n < 44 && hits(dx * (n + 1), dy * (n + 1))) n++;
              return n;
            };
            const [w, h] = [reach(-1, 0) + reach(1, 0) + 1, reach(0, -1) + reach(0, 1) + 1];
            const name = (el.getAttribute("aria-label") || target.textContent.trim() || el.name || el.id).slice(0, 40);
            return w < 43 || h < 43 ? [`"${name}" has ${w} by ${h}px to press, not 44`] : [];
          }),
          // Icons at the end of 52px boxes share one centre line, 23px in from the right.
          icons: [
            ...[...document.querySelectorAll("#storybook-root .sa-select-wrap")].filter((w) => w.getClientRects().length).map((w) => {
              const a = getComputedStyle(w, "::after");
              return { what: "drop-down chevron", centre: parseFloat(a.right) + parseFloat(a.width) / 2 };
            }),
          ]
            .filter((x) => Math.abs(x.centre - 23) > 1)
            .map((x) => `${x.what} is ${x.centre.toFixed(1)}px from the right edge, not 23px`),
          // One variable font file holds every weight.
          font: [...document.fonts].some((f) => f.family.includes("Nunito Sans") && f.status === "loaded"),
        };
      },
      tags,
    );
    const where = `${story.id} at ${width}px`;
    for (const v of result.violations) problems.push(`${where}: ${v}`);
    for (const v of [...result.selects, ...new Set(result.small), ...result.icons]) problems.push(`${where}: ${v}`);
    if (threw) problems.push(`${where}: the story logged an error: ${threw}`);
    if (result.sideways) problems.push(`${where}: the page scrolls sideways`);
    if (!result.font) problems.push(`${where}: Nunito Sans did not load`);
  }
  await page.close();
}
await Promise.all(Array.from({ length: TABS }, work));
await browser.close();
server.close();

const checked = stories.length * widths.length;
if (problems.length) {
  console.error(`a11y (${scheme}): ${problems.length} problem(s) in ${checked} checks\n` + problems.join("\n"));
  process.exit(1);
}
console.log(`a11y (${scheme}): ${stories.length} stories at ${widths.join(" and ")}px, ${checked} checks, no problems`);
