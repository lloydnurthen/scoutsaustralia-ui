// Renders the app shell with the built package on the server, then opens it
// in Chromium with JavaScript turned off, as a page with a strict CSP would
// be. Fails if any of these is wrong:
//   - the markup holds a script
//   - the account menu doesn't open, or makes the page scroll sideways at 360 or 390px
//   - Sign Out doesn't post a form
//   - a link doesn't go where it says
//   - the tab order isn't skip link, logo, menu, account
//   - PhoneTabs isn't floating at phone width, or the footer sits under it
//   - PhoneTabs shows at computer width
//   - a TopBar drop-down doesn't open, or its links are wrong
//   - the Download LinkMenu doesn't open, or goes off screen at 360px
//   - the Toolbar makes the page scroll sideways
//
//   npm run build && node scripts/no-js.mjs
// Set CHROMIUM_PATH to use a Chromium that is already installed.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { chromium } from "playwright";
import { Breadcrumbs, Footer, LinkMenu, PhoneTabs, SegmentedSwitch, Tag, Toolbar, TopBar } from "../dist/index.js";

const items = [
  { key: "events", label: "Events", href: "/events" },
  {
    key: "roles",
    label: "Roles",
    href: "/roles",
    pages: [
      { key: "approvals", label: "Approvals", href: "/approvals" },
      { key: "terms", label: "Terms", href: "/terms" },
    ],
  },
  { key: "manage", label: "Manage", href: "/manage" },
  { key: "help", label: "Help", href: "/help" },
];
const account = {
  name: "Jordan Ellis",
  email: "jordan.ellis@example.org",
  links: [{ href: "/profile", title: "My profile", detail: "Your details and Scout Group" }],
  signOutAction: "/sign-out",
};

function shell(signedIn) {
  const body = renderToStaticMarkup(
    h(
      "div",
      null,
      h(TopBar, {
        appName: "Email Signature Generator",
        items,
        current: "events",
        account: signedIn ? account : null,
        signInHref: "/sign-in",
      }),
      h(
        "main",
        { id: "main", style: { padding: 16 } },
        h(Breadcrumbs, { items: [{ label: "Home", href: "/" }, { label: "Wattle Creek Jamboree", href: "/jamboree" }] }),
        h("h1", null, "Events"),
        h(
          Toolbar,
          {
            views: h(SegmentedSwitch, {
              label: "Events to show",
              current: "upcoming",
              options: [
                { key: "upcoming", label: "Upcoming", href: "/events?view=upcoming" },
                { key: "past", label: "Past", href: "/events?view=past" },
              ],
            }),
          },
          h(LinkMenu, {
            label: "Download",
            items: [
              { href: "/events.xlsx", label: "Excel spreadsheet", detail: "Every event, one row each" },
              { href: "/events.pdf", label: "PDF" },
            ],
          }),
        ),
        h("p", null, h(Tag, { tone: "success" }, "Approved")),
        h("div", { style: { height: 1200 } }),
      ),
      h(Footer, { links: [{ label: "Privacy", href: "/privacy" }], note: "Campfire is Scouts Australia's events platform." }),
      h(PhoneTabs, { items, current: "events", badge: { manage: 2 } }),
    ),
  );
  return `<!doctype html><html lang="en-AU"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>No scripts</title><link rel="stylesheet" href="/styles.css"></head>
<body class="sa-has-phonetabs" style="margin:0">${body}</body></html>`;
}

const pages = { "/": shell(true), "/signed-out": shell(false) };
const types = { ".css": "text/css", ".ttf": "font/ttf", ".png": "image/png" };
const server = createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  if (req.method === "POST") {
    res.writeHead(200, { "content-type": "text/html" }).end(`<p id="posted">${req.method} ${url.pathname}</p>`);
    return;
  }
  if (pages[url.pathname]) {
    res.writeHead(200, { "content-type": "text/html" }).end(pages[url.pathname]);
    return;
  }
  try {
    const path = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, "");
    const body = await readFile(join("dist", path));
    res.writeHead(200, { "content-type": types[extname(path)] ?? "application/octet-stream" }).end(body);
  } catch {
    res.writeHead(200, { "content-type": "text/html" }).end(`<p id="landed">${url.pathname}${url.search}</p>`);
  }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;

const problems = [];
const fail = (msg) => problems.push(msg);
for (const [name, html] of Object.entries(pages)) if (/<script/i.test(html)) fail(`${name}: the markup holds a script`);

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const open = async (width, path = "/") => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width, height: 740 } });
  const page = await context.newPage();
  await page.goto(base + path);
  await page.evaluate(() => document.fonts.ready).catch(() => {});
  return { page, context };
};
const sideways = (page) => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

for (const width of [360, 390]) {
  const { page, context } = await open(width);
  if ((await sideways(page)) > 0) fail(`${width}px: the page scrolls sideways`);
  await page.click("summary.sa-account-menu__button");
  if (!(await page.locator("details.sa-account-menu").evaluate((d) => d.open))) fail(`${width}px: the account menu didn't open`);
  if ((await sideways(page)) > 0) fail(`${width}px: the open account menu makes the page scroll sideways`);
  const panel = await page.locator(".sa-account-menu__panel").boundingBox();
  if (!panel || panel.x < 0 || panel.x + panel.width > width || panel.width < 200) fail(`${width}px: the account panel is off screen or squeezed (${JSON.stringify(panel)})`);

  const tabs = await page.locator(".sa-phonetabs").boundingBox();
  if (!tabs || Math.round(tabs.y + tabs.height) !== 728 || tabs.x < 0 || tabs.x + tabs.width > width) fail(`${width}px: PhoneTabs isn't floating 12px above the bottom of the screen (${JSON.stringify(tabs)})`);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  const footer = await page.locator(".sa-footer").boundingBox();
  const tabsAfter = await page.locator(".sa-phonetabs").boundingBox();
  if (!tabsAfter || Math.round(tabsAfter.y + tabsAfter.height) !== 728) fail(`${width}px: PhoneTabs moved when the page scrolled`);
  if (!footer || !tabsAfter || footer.y + footer.height > tabsAfter.y + 0.5) fail(`${width}px: the footer sits under PhoneTabs (footer ends ${footer?.y + footer?.height}, tabs start ${tabsAfter?.y})`);
  await context.close();
}

{
  const { page, context } = await open(360);
  await page.click(".sa-link-menu > summary");
  if (!(await page.locator("details.sa-link-menu").evaluate((d) => d.open))) fail("360px: the Download menu didn't open");
  if ((await sideways(page)) > 0) fail("360px: the open Download menu makes the page scroll sideways");
  const box = await page.locator(".sa-link-menu__panel").boundingBox();
  if (!box || box.x < 0 || box.x + box.width > 360) fail(`360px: the Download menu is off screen (${JSON.stringify(box)})`);
  await page.click("text=Excel spreadsheet");
  if ((await page.locator("#landed").textContent().catch(() => "")) !== "/events.xlsx") fail("A Download menu link didn't go to its file");
  await context.close();
}
{
  const { page, context } = await open(360);
  await page.click(".sa-phonetabs a[href='/roles']");
  if ((await page.locator("#landed").textContent().catch(() => "")) !== "/roles") fail("The drop-down's phone tab didn't go to its list page");
  await context.close();
}
{
  const { page, context } = await open(1280);
  await page.click("summary:has-text('Roles')");
  if (!(await page.locator("details.sa-topbar__drop").evaluate((d) => d.open))) fail("1280px: the Roles drop-down didn't open");
  if ((await sideways(page)) > 0) fail("1280px: the open drop-down makes the page scroll sideways");
  await page.click(".sa-topbar__panel a[href='/terms']");
  if ((await page.locator("#landed").textContent().catch(() => "")) !== "/terms") fail("A drop-down link didn't go to its page");
  await context.close();
}
{
  const { page, context } = await open(360);
  await page.click("summary.sa-account-menu__button");
  await page.click("text=Sign Out");
  if ((await page.locator("#posted").textContent().catch(() => "")) !== "POST /sign-out") fail("Sign Out didn't post to /sign-out");
  await context.close();
}
{
  const { page, context } = await open(360);
  await page.click(".sa-phonetabs a[href='/manage']");
  if ((await page.locator("#landed").textContent().catch(() => "")) !== "/manage") fail("A PhoneTabs link didn't go to its page");
  await context.close();
}
{
  const { page, context } = await open(360, "/signed-out");
  if ((await sideways(page)) > 0) fail("360px signed out: the page scrolls sideways");
  await page.click("text=Sign In");
  if ((await page.locator("#landed").textContent().catch(() => "")) !== "/sign-in") fail("Sign In didn't go to its page");
  await context.close();
}
{
  const { page, context } = await open(1280);
  if (await page.locator(".sa-phonetabs").isVisible()) fail("1280px: PhoneTabs shows on a computer");
  const order = [];
  for (let i = 0; i < 7; i++) {
    await page.keyboard.press("Tab");
    order.push(
      await page.evaluate(() => {
        const el = document.activeElement;
        return el?.getAttribute("aria-label") ?? el?.textContent?.trim() ?? "";
      }),
    );
  }
  const want = ["Skip to content", "Email Signature Generator, Scouts Australia, home", "Events", "Roles", "Manage", "Help", "Your account, Jordan Ellis, JE"];
  if (order.join("|") !== want.join("|")) fail(`1280px: tab order is ${order.join(", ")}`);
  await page.click("summary.sa-account-menu__button");
  if ((await sideways(page)) > 0) fail("1280px: the open account menu makes the page scroll sideways");
  await context.close();
}

await browser.close();
server.close();
if (problems.length) {
  console.error(problems.map((p) => `- ${p}`).join("\n"));
  process.exit(1);
}
console.log("No-scripts check passed: menu opens, Sign Out posts, links work, no sideways scroll at 360 and 390px, tab order right, PhoneTabs floating, drop-down and Download menu open.");
