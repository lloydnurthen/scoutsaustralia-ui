// Takes the screenshots for a pull request: each story at phone (360px) and
// computer (1280px) width, in light and dark mode, saved as JPEGs in
// docs/pr-screenshots/<pr>/ so the PR description can show them.
//
//   npm run build-storybook
//   node scripts/pr-screenshots.mjs 45 navigation-footer--default forms-select--default
//
// Then link them in the PR's Screenshots section as
// https://github.com/lloydnurthen/scoutsaustralia-ui/blob/main/docs/pr-screenshots/<pr>/<file>?raw=true
// Set CHROMIUM_PATH to use a Chromium that is already installed.
import { createServer } from "node:http";
import { mkdir, readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { chromium } from "playwright";

const [pr, ...ids] = process.argv.slice(2);
if (!pr || !ids.length) {
  console.error("Usage: node scripts/pr-screenshots.mjs <pr number> <story id> [story id ...]");
  process.exit(1);
}
const dir = "storybook-static";
const out = join("docs", "pr-screenshots", pr);
await mkdir(out, { recursive: true });
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".ttf": "font/ttf", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".png": "image/png" };
const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^(\.\.[/\\])+/, "");
  try {
    const body = await readFile(join(dir, path.endsWith("/") ? path + "index.html" : path));
    res.writeHead(200, { "content-type": types[extname(path)] ?? "application/octet-stream" }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
for (const scheme of ["light", "dark"]) {
  for (const width of [360, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 800 }, deviceScaleFactor: 2, colorScheme: scheme });
    for (const id of ids) {
      await page.goto(`${base}/iframe.html?id=${id}&viewMode=story`);
      await page.waitForSelector("#storybook-root > *", { state: "attached", timeout: 15000 });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(500);
      const name = id.split("--").join("-");
      await page.screenshot({ path: join(out, `${name}-${width}-${scheme}.jpg`), type: "jpeg", quality: 80, fullPage: true });
    }
    await page.close();
  }
}
await browser.close();
server.close();
console.log(`Saved ${ids.length * 4} screenshots to ${out}`);
