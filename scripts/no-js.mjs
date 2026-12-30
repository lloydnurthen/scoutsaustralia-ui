// Renders the app shell with the built package on the server, then opens it
// in Chromium with JavaScript turned off, as a page with a strict CSP would
// be. Fails if any of these is wrong:
//   - the markup holds a script
//   - the account menu doesn't open, or makes the page scroll sideways at 360 or 390px
//   - Sign out doesn't post a form
//   - a link doesn't go where it says
//   - the tab order isn't skip link, logo, menu, account
//   - PhoneTabs isn't floating at phone width, or the footer sits under it
//   - PhoneTabs shows at computer width
//   - a TopBar drop-down doesn't open, or its links are wrong
//   - the Download LinkMenu doesn't open, or goes off screen at 360px
//   - the Toolbar makes the page scroll sideways
//   - Filters doesn't open on a phone, or doesn't show its fields on a computer
//   - the home screen card's steps don't open, or Not now doesn't post
//   - the bell doesn't go to the notifications page
//   - notification settings don't post, or a device's Remove doesn't
//   - a server toast sits on the phone tabs, or its Close link doesn't work
//   - Filters as a form doesn't send its choices in the address
//   - the year grid shows the wrong layout for the width, or its links fail
//   - the copy-a-link row shows a Copy button that can't work
//   - an open menu doesn't close on a tap outside it
//   - a page with one place shows tabs, keeps space for them, or hides that place on a phone
//   - the TopBar doesn't stay stuck to the top, full width and solid, when the page scrolls,
//     the page can bounce past its top, or an open menu sits under the page after scrolling
//
//   npm run build && node scripts/no-js.mjs
// Set CHROMIUM_PATH to use a Chromium that is already installed.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { chromium } from "playwright";
import {
  Breadcrumbs,
  Button,
  ButtonLink,
  ButtonRow,
  CopyField,
  DetailsList,
  Filters,
  Footer,
  HomeScreenCard,
  LinkMenu,
  NotificationSettings,
  PageHeading,
  PhoneTabs,
  SegmentedSwitch,
  Select,
  StaticToast,
  Tag,
  TextArea,
  Toolbar,
  TopBar,
  YearGrid,
} from "../dist/index.js";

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
        notifications: { href: "/notifications", count: 3 },
      }),
      h(
        "main",
        { id: "main", style: { padding: 16 } },
        h(Breadcrumbs, { items: [{ label: "Home", href: "/" }, { label: "Wattle Creek Jamboree", href: "/jamboree" }] }),
        h(HomeScreenCard, { appName: "Campfire", dismissAction: "/home-screen/not-now" }),
        h("h1", null, "Events"),
        h(
          Toolbar,
          {
            filters: h(
              Filters,
              { label: "Filter events" },
              h(Select, {
                label: "Branch",
                name: "branch",
                options: [
                  { value: "nsw", label: "New South Wales" },
                  { value: "vic", label: "Victoria" },
                ],
              }),
            ),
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

function settings() {
  const body = renderToStaticMarkup(
    h(NotificationSettings, {
      appName: "Campfire",
      action: "/settings/notifications",
      removeDeviceAction: "/devices/remove",
      topics: [
        { key: "approvals", label: "Appointments waiting for you", push: true },
        { key: "safety", label: "Safety notices", emailAlways: true },
      ],
      devices: [{ id: "d1", name: "iPhone, Safari", thisDevice: true }],
    }),
  );
  return `<!doctype html><html lang="en-AU"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>Settings</title>
<link rel="stylesheet" href="/styles.css"></head><body style="margin:0;padding:16px"><main>${body}</main></body></html>`;
}

function parts() {
  const entry = (month, d, extra = {}) => ({ key: `${month}-${d}`, month, text: `Sat ${d}`, label: `Program Committee, ${d}/${month}/2027`, href: `/m/${month}-${d}`, ...extra });
  const body = renderToStaticMarkup(
    h(
      "div",
      null,
      h(TopBar, { appName: "National Calendar", items, current: "events", account }),
      h(
        "main",
        { id: "main", style: { padding: 16 } },
        h(PageHeading, { title: "2027 at a glance", intro: "Sydney times.", crumbs: [{ label: "Calendar", href: "/" }] }),
        h(
          Filters,
          { label: "Filter meetings", action: "/year/2027", clearHref: "/year/2027" },
          h(Select, { label: "Group", name: "group", options: [{ value: "committees", label: "National committees" }], placeholder: null }),
        ),
        h(YearGrid, {
          year: 2027,
          label: "2027 meetings",
          rowHeading: "Committee or team",
          groups: [{ label: "Committees", rows: [{ key: "pc", label: "Program Committee", entries: [entry(3, 13), entry(6, 5, { note: "Location TBC" }), entry(11, 13)] }] }],
        }),
        h(DetailsList, { items: [{ label: "When", value: "Saturday 13 March 2027" }, { label: "Where", value: "Online" }] }),
        h(CopyField, { label: "All meetings", value: "https://calendar.example.org/feeds/abc/all.ics", action: { href: "webcal://calendar.example.org/feeds/abc/all.ics", label: "Subscribe" } }),
        h("form", { method: "post", action: "/notes" }, h(TextArea, { label: "Notes", name: "notes", defaultValue: "Bring the budget." }), h("button", { type: "submit" }, "Save notes")),
        h(
          ButtonRow,
          { className: "nojs-row" },
          h(ButtonLink, { href: "/edit" }, "Edit booking"),
          h("form", { method: "post", action: "/cancel" }, h(Button, { variant: "danger", type: "submit" }, "Cancel booking")),
          h(ButtonLink, { variant: "text", href: "/bookings" }, "Back to bookings"),
        ),
        h(
          "section",
          { className: "sa-card" },
          h("h2", { className: "sa-card__title" }, "Wattle Creek Jamboree"),
          h(
            "div",
            { className: "sa-card__body" },
            h(ButtonRow, { stack: true, className: "nojs-stack" }, h(ButtonLink, { variant: "primary", href: "/apply" }, "Start your application"), h("form", { method: "post", action: "/save" }, h(Button, { type: "submit" }, "Save for later"))),
          ),
        ),
        h("div", { style: { height: 600 } }),
      ),
      h(StaticToast, { message: "Meeting saved.", closeHref: "/closed" }),
      h(PhoneTabs, { items, current: "events" }),
    ),
  );
  return `<!doctype html><html lang="en-AU"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>Parts</title>
<link rel="stylesheet" href="/styles.css"></head><body class="sa-has-phonetabs" style="margin:0">${body}</body></html>`;
}

function onePlace() {
  const help = [{ key: "help", label: "Help", href: "/help" }];
  const body = renderToStaticMarkup(
    h("div", null, h(TopBar, { appName: "Email Signature Generator", items: help, account }), h("main", { id: "main" }, h("h1", null, "Your signature")), h(PhoneTabs, { items: help })),
  );
  return `<!doctype html><html lang="en-AU"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>One place</title>
<link rel="stylesheet" href="/styles.css"></head><body class="sa-has-phonetabs" style="margin:0">${body}</body></html>`;
}

const pages = { "/": shell(true), "/signed-out": shell(false), "/settings": settings(), "/parts": parts(), "/one-place": onePlace() };
const types = { ".css": "text/css", ".ttf": "font/ttf", ".png": "image/png" };
const server = createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  if (req.method === "POST") {
    let data = "";
    for await (const chunk of req) data += chunk;
    res.writeHead(200, { "content-type": "text/html" }).end(`<p id="posted">${req.method} ${url.pathname}</p><p id="data">${data}</p>`);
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
  await page.click("text=Sign out");
  if ((await page.locator("#posted").textContent().catch(() => "")) !== "POST /sign-out") fail("Sign out didn't post to /sign-out");
  await context.close();
}
{
  const { page, context } = await open(360);
  await page.click(".sa-phonetabs a[href='/manage']");
  if ((await page.locator("#landed").textContent().catch(() => "")) !== "/manage") fail("A PhoneTabs link didn't go to its page");
  await context.close();
}
{
  const { page, context } = await open(360);
  if (await page.locator(".sa-filters__fields").isVisible()) fail("360px: the filter fields show before Filters is pressed");
  await page.click("summary.sa-filters__toggle");
  if (!(await page.locator(".sa-filters__fields").isVisible())) fail("360px: Filters didn't open");
  if ((await sideways(page)) > 0) fail("360px: the open Filters make the page scroll sideways");
  await page.click(".sa-homescreen summary");
  if (!(await page.locator(".sa-homescreen__steps").isVisible())) fail("360px: the home screen steps didn't open");
  await page.click("text=Not now");
  if ((await page.locator("#posted").textContent().catch(() => "")) !== "POST /home-screen/not-now") fail("Not now didn't post");
  await context.close();
}
{
  const { page, context } = await open(360);
  await page.click(".sa-topbar__bell");
  if ((await page.locator("#landed").textContent().catch(() => "")) !== "/notifications") fail("The bell didn't go to the notifications page");
  await context.close();
}
{
  const { page, context } = await open(360, "/settings");
  if ((await sideways(page)) > 0) fail("360px: notification settings scroll sideways");
  await page.click("text=Save settings");
  const data = await page.locator("#data").textContent().catch(() => "");
  if ((await page.locator("#posted").textContent().catch(() => "")) !== "POST /settings/notifications" || !data.includes("push=approvals") || !data.includes("summary=each"))
    fail(`Notification settings didn't post their choices (${data})`);
  await context.close();
}
{
  const { page, context } = await open(360, "/settings");
  await page.click("text=Remove");
  if ((await page.locator("#data").textContent().catch(() => "")) !== "device=d1") fail("A device's Remove didn't post its id");
  await context.close();
}
{
  const { page, context } = await open(1280);
  if (!(await page.locator(".sa-filters__fields").isVisible())) fail("1280px: the filter fields don't show on a computer");
  if (await page.locator(".sa-homescreen").isVisible()) fail("1280px: the home screen card shows on a computer");
  await context.close();
}
{
  const { page, context } = await open(360, "/parts");
  if ((await sideways(page)) > 0) fail("360px parts: the page scrolls sideways");
  await page.waitForTimeout(600); // Let the toast finish sliding in.
  const toast = await page.locator(".sa-toast").boundingBox();
  const tabs = await page.locator(".sa-phonetabs").boundingBox();
  if (!toast || !tabs || toast.y + toast.height > tabs.y) fail(`360px: the server toast overlaps the phone tabs (toast ends ${toast?.y + toast?.height}, tabs start ${tabs?.y})`);
  if (await page.locator(".sa-year__box").isVisible()) fail("360px: the year table shows on a phone");
  if (!(await page.locator(".sa-year__list").isVisible())) fail("360px: the year cards don't show on a phone");
  if (await page.locator(".sa-copy button").count()) fail("The copy-a-link row shows a Copy button with no scripts");
  if ((await page.locator(".sa-copy__input").getAttribute("readonly")) === null) fail("The copy-a-link box isn't read-only");
  await page.click("summary.sa-filters__toggle");
  await page.click("text=Show results");
  if ((await page.locator("#landed").textContent().catch(() => "")) !== "/year/2027?group=committees") fail("Filters as a form didn't send its choice in the address");
  await context.close();
}
for (const width of [360, 1280]) {
  const { page, context } = await open(width, "/parts");
  const boxes = await page.locator(".nojs-row .sa-button").evaluateAll((els) => els.map((e) => e.getBoundingClientRect()).map((r) => ({ top: Math.round(r.top), height: Math.round(r.height) })));
  if (boxes.some((b) => b.height !== 44)) fail(`${width}px: a ButtonRow button isn't 44px tall (${JSON.stringify(boxes)})`);
  if (width === 1280 && new Set(boxes.map((b) => b.top)).size !== 1) fail(`1280px: the form button in a ButtonRow doesn't line up (${JSON.stringify(boxes)})`);
  const stack = await page.locator(".nojs-stack").boundingBox();
  const stacked = await page.locator(".nojs-stack .sa-button").evaluateAll((els) => els.map((e) => e.getBoundingClientRect()).map((r) => ({ top: r.top, bottom: r.bottom, width: Math.round(r.width), height: Math.round(r.height) })));
  if (stacked.some((b) => b.width !== Math.round(stack.width) || b.height < 44)) fail(`${width}px: stacked ButtonRow buttons don't fill the width (${JSON.stringify(stacked)})`);
  if (!(stacked[1].top > stacked[0].bottom)) fail(`${width}px: stacked ButtonRow buttons aren't one above the other`);
  const gap = await page.evaluate(() => { const b = document.querySelector(".nojs-stack").getBoundingClientRect().top; const t = document.querySelector(".nojs-stack").closest(".sa-card").querySelector(".sa-card__title").getBoundingClientRect().bottom; return Math.round(b - t); });
  if (gap > 16) fail(`${width}px: the stacked ButtonRow keeps its top margin in a card (${gap}px below the title)`);
  await page.click(".nojs-row form button");
  if ((await page.locator("#posted").textContent().catch(() => "")) !== "POST /cancel") fail(`${width}px: the form button in a ButtonRow didn't post`);
  await context.close();
}
{
  const { page, context } = await open(360, "/parts");
  await page.click(".sa-toast__close");
  if ((await page.locator("#landed").textContent().catch(() => "")) !== "/closed") fail("The server toast's Close link didn't go to its page");
  await context.close();
}
{
  const { page, context } = await open(360, "/parts");
  await page.click(".sa-year__list a[href='/m/3-13']");
  if ((await page.locator("#landed").textContent().catch(() => "")) !== "/m/3-13") fail("360px: a year card entry didn't go to its page");
  await context.close();
}
{
  const { page, context } = await open(1280, "/parts");
  if (!(await page.locator(".sa-year__box").isVisible())) fail("1280px: the year table doesn't show on a computer");
  if (await page.locator(".sa-year__list").isVisible()) fail("1280px: the year cards show on a computer");
  if ((await sideways(page)) > 0) fail("1280px parts: the page scrolls sideways");
  await page.click(".sa-year__box a[href='/m/11-13']");
  if ((await page.locator("#landed").textContent().catch(() => "")) !== "/m/11-13") fail("1280px: a year grid entry didn't go to its page");
  await context.close();
}
for (const [width, summary, details] of [
  [360, ".sa-link-menu > summary", "details.sa-link-menu"],
  [360, "summary.sa-account-menu__button", "details.sa-account-menu"],
  [1280, "summary:has-text('Roles')", "details.sa-topbar__drop"],
  [1280, ".sa-link-menu > summary", "details.sa-link-menu"],
]) {
  const { page, context } = await open(width);
  await page.click(summary);
  if (!(await page.locator(details).first().evaluate((d) => d.open))) fail(`${width}px: ${details} didn't open`);
  // The top left corner, on the logo: outside every menu panel.
  await page.mouse.click(4, 8);
  if (page.url() !== base + "/") { fail(`${width}px: the tap outside ${details} went to ${page.url()}`); await context.close(); continue; }
  if (await page.locator(details).first().evaluate((d) => d.open)) fail(`${width}px: ${details} didn't close on a tap outside it`);
  if (await page.locator("#landed").count()) fail(`${width}px: the tap outside ${details} also followed a link`);
  await context.close();
}
{
  const { page, context } = await open(360, "/one-place");
  if (await page.locator(".sa-phonetabs").count()) fail("360px: a page with one place shows PhoneTabs");
  if ((await page.evaluate(() => getComputedStyle(document.body).paddingBottom)) !== "0px") fail("360px: a page with one place keeps space for tabs");
  if ((await sideways(page)) > 0) fail("360px: a page with one place scrolls sideways");
  if (!(await page.locator(".sa-topbar__nav a[href='/help']").isVisible())) fail("360px: the one place (Help) isn't in the top bar on a phone");
  await page.click(".sa-topbar__nav a[href='/help']");
  if ((await page.locator("#landed").textContent().catch(() => "")) !== "/help") fail("360px: the one place's link didn't go to its page");
  await context.close();
}
{
  const { page, context } = await open(360, "/signed-out");
  if ((await sideways(page)) > 0) fail("360px signed out: the page scrolls sideways");
  await page.click("text=Sign in");
  if ((await page.locator("#landed").textContent().catch(() => "")) !== "/sign-in") fail("Sign in didn't go to its page");
  await context.close();
}
{
  const { page, context } = await open(1280);
  if (await page.locator(".sa-phonetabs").isVisible()) fail("1280px: PhoneTabs shows on a computer");
  const order = [];
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press("Tab");
    order.push(
      await page.evaluate(() => {
        const el = document.activeElement;
        return el?.getAttribute("aria-label") ?? el?.textContent?.trim() ?? "";
      }),
    );
  }
  const want = ["Skip to main content", "Email Signature Generator, Scouts Australia, home", "Events", "Roles", "Manage", "Help", "Notifications, 3 new", "Your account, Jordan Ellis, JE"];
  if (order.join("|") !== want.join("|")) fail(`1280px: tab order is ${order.join(", ")}`);
  await page.click("summary.sa-account-menu__button");
  if ((await sideways(page)) > 0) fail("1280px: the open account menu makes the page scroll sideways");
  await context.close();
}

// The TopBar sticks to the top, full width and solid navy, so iOS 26 home-screen apps paint the
// strip behind the clock navy. The page doesn't bounce, and open menus sit above the page.
for (const width of [360, 1280]) {
  for (const colorScheme of ["light", "dark"]) {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width, height: 740 }, colorScheme });
    const page = await context.newPage();
    await page.goto(base + "/");
    const label = `${width}px ${colorScheme}`;
    const looks = () =>
      page.evaluate(() => {
        const bar = document.querySelector(".sa-topbar");
        const css = getComputedStyle(bar);
        const box = bar.getBoundingClientRect();
        return {
          top: box.top,
          left: box.left,
          width: box.width,
          position: css.position,
          paddingTop: css.paddingTop,
          backdrop: css.backdropFilter,
          background: css.backgroundColor,
          bounce: [getComputedStyle(document.documentElement).overscrollBehaviorY, getComputedStyle(document.body).overscrollBehaviorY],
          viewport: document.documentElement.clientWidth,
        };
      });
    await page.mouse.wheel(0, 900);
    await page.waitForTimeout(200);
    const scrolled = await page.evaluate(() => window.scrollY);
    const bar = await looks();
    if (scrolled < 800) fail(`${label}: the long page didn't scroll (${scrolled}px)`);
    if (bar.position !== "sticky" || Math.abs(bar.top) > 0.5) fail(`${label}: the TopBar didn't stay at the top when the page scrolled (${bar.position}, top ${bar.top})`);
    if (bar.left !== 0 || Math.round(bar.width) !== bar.viewport) fail(`${label}: the TopBar isn't full width (${bar.left}, ${bar.width} of ${bar.viewport})`);
    if (bar.background !== "rgb(40, 38, 92)") fail(`${label}: the TopBar isn't solid navy (${bar.background})`);
    if (bar.backdrop !== "none") fail(`${label}: the TopBar has a backdrop-filter (${bar.backdrop})`);
    if (bar.paddingTop !== "0px") fail(`${label}: the TopBar pads its top (${bar.paddingTop})`);
    if (bar.bounce.some((b) => b !== "none")) fail(`${label}: the page can bounce past its top (${bar.bounce.join(", ")})`);
    // An open menu, after scrolling, is above the page: the thing at its middle is inside it.
    const menus = width === 360 ? [["summary.sa-account-menu__button", ".sa-account-menu__panel"]] : [["summary.sa-account-menu__button", ".sa-account-menu__panel"], ["details.sa-topbar__drop > summary", ".sa-topbar__panel"]];
    for (const [button, panel] of menus) {
      await page.click(button);
      const onTop = await page.locator(panel).evaluate((el) => {
        const r = el.getBoundingClientRect();
        const hit = document.elementFromPoint(r.left + r.width / 2, r.top + Math.min(r.height / 2, 40));
        return r.height > 0 && el.contains(hit);
      });
      if (!onTop) fail(`${label}: ${panel} isn't above the page after scrolling`);
      await page.click(button);
    }
    await context.close();
  }
}

await browser.close();
server.close();
if (problems.length) {
  console.error(problems.map((p) => `- ${p}`).join("\n"));
  process.exit(1);
}
console.log("No-scripts check passed: menu opens, Sign out posts, links work, no sideways scroll at 360 and 390px, tab order right, PhoneTabs floating, drop-down, Download menu and Filters open, home screen card and notification settings post, server toast clear of the tabs, Filters form, year grid and copy-a-link row work, one place shows no tabs, ButtonRow form buttons line up and post, stacked ButtonRow fills the card, TopBar stays stuck, full width and solid with open menus above the page and no bounce.");
