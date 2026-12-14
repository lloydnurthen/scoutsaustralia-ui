// Renders every part on the server, as apps with no page scripts do
// (renderToStaticMarkup, the National Calendar's way), and checks the HTML
// works on its own: no scripts, no broken links, no buttons pretending to be
// links, inputs with types, and menus built on details, links and forms.
import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import * as ui from "../src/index";

const account = { name: "Sam Okafor", email: "sam.okafor@example.org", signOutAction: "/sign-out", links: [{ href: "/profile", title: "My profile" }] };
const items = [
  { key: "teams", label: "Teams", href: "/teams" },
  { key: "roles", label: "Roles", href: "/roles", pages: [{ key: "a", label: "Approvals", href: "/a" }, { key: "t", label: "Terms", href: "/t" }] },
];
const opts = [{ value: "a", label: "Alpha" }, { value: "b", label: "Bravo" }];

const parts: [string, ReactElement][] = [
  ["Notice", <ui.Notice tone="success" title="Saved" />],
  ["Button", <ui.Button>Save</ui.Button>],
  ["Button with href", <ui.Button {...({ href: "/next" } as object)}>Next</ui.Button>],
  ["ButtonLink", <ui.ButtonLink href="/next">Next</ui.ButtonLink>],
  ["ButtonRow with a form button", <ui.ButtonRow><ui.ButtonLink href="/edit">Edit</ui.ButtonLink><form method="post" action="/cancel"><ui.Button variant="danger" type="submit">Cancel Booking</ui.Button></form></ui.ButtonRow>],
  ["ButtonRow stacked", <ui.ButtonRow stack><ui.ButtonLink variant="primary" href="/join">Join</ui.ButtonLink><ui.ButtonLink href="/later">Later</ui.ButtonLink></ui.ButtonRow>],
  ["TextField", <ui.TextField label="Name" name="name" />],
  ["TextArea", <ui.TextArea label="Notes" name="notes" maxLength={100} />],
  ["TimeField", <ui.TimeField label="Start time" name="start" />],
  ["DateField", <ui.DateField label="Date" name="date" />],
  ["Select", <ui.Select label="Branch" name="branch" options={opts} />],
  ["SearchField", <ui.SearchField label="Search" name="q" />],
  ["ChoiceGroup with no type", <ui.ChoiceGroup legend="Pick" name="p" choices={opts} />],
  ["ChoiceGroup checkbox", <ui.ChoiceGroup type="checkbox" legend="Pick" name="p" choices={opts} />],
  ["Checkbox", <ui.Checkbox label="I agree" name="agree" />],
  ["FileUpload", <ui.FileUpload label="Photo" name="photo" />],
  ["ErrorSummary with no ids", <ui.ErrorSummary errors={[{ message: "Enter a name" }, { message: "Enter a date" }]} />],
  ["ErrorSummary", <ui.ErrorSummary errors={[{ fieldId: "name", message: "Enter a name" }]} />],
  ["TopBar", <ui.TopBar appName="Campfire" items={items} current="a" account={account} notifications={{ href: "/n", count: 2 }} />],
  ["TopBar signed out", <ui.TopBar appName="Campfire" items={items} signInHref="/sign-in" />],
  ["Breadcrumbs", <ui.Breadcrumbs items={[{ label: "Home", href: "/" }]} />],
  ["Footer", <ui.Footer links={[{ label: "Privacy", href: "/privacy" }]} />],
  ["PhoneTabs", <ui.PhoneTabs items={items} current="teams" />],
  ["AccountMenu", <ui.AccountMenu {...account} />],
  ["StaticToast", <ui.StaticToast message="Saved." closeHref="/page" />],
  ["Pagination", <ui.Pagination page={2} pageCount={5} hrefFor={(p: number) => `?page=${p}`} />],
  ["PlaceList", <ui.PlaceList label="Roles" groups={[{ places: [{ key: "a", label: "Approvals", href: "/a" }] }]} />],
  ["LinkMenu", <ui.LinkMenu label="Download" items={[{ href: "/x.pdf", label: "PDF" }]} />],
  ["Filters", <ui.Filters label="Filter" action="/list" clearHref="/list" activeCount={1}><ui.Select label="Branch" name="b" options={opts} /></ui.Filters>],
  ["Toolbar", <ui.Toolbar><ui.ButtonLink href="/x">X</ui.ButtonLink></ui.Toolbar>],
  ["PageHeading", <ui.PageHeading title="Events" intro="Soonest first." crumbs={[{ label: "Home", href: "/" }]} />],
  ["DetailsList", <ui.DetailsList items={[{ label: "When", value: "Saturday" }]} />],
  ["CopyField", <ui.CopyField label="Feed" value="https://example.org/a.ics" action={{ href: "webcal://example.org/a.ics", label: "Subscribe" }} />],
  ["YearGrid", <ui.YearGrid year={2027} label="2027" rowHeading="Committee" groups={[{ label: "G", rows: [{ key: "r", label: "Row", entries: [{ key: "e", month: 3, text: "13 Sat", label: "Row, 13 March", href: "/m/1" }] }] }]} />],
  ["HomeScreenCard", <ui.HomeScreenCard appName="Campfire" dismissAction="/not-now" />],
  ["NotificationSettings", <ui.NotificationSettings appName="Campfire" action="/s" topics={[{ key: "a", label: "Alpha" }]} />],
  ["NotificationList", <ui.NotificationList items={[{ id: "n", title: "Approve", when: "Today", actions: [{ label: "Approve", action: "/ok" }] }]} />],
  ["SegmentedSwitch", <ui.SegmentedSwitch label="Year" current="a" options={[{ key: "a", label: "2026", href: "/2026" }, { key: "b", label: "2027", href: "/2027" }]} />],
];

function problems(html: string): string[] {
  const found: string[] = [];
  if (/<script/i.test(html)) found.push("holds a script");
  if (/="[^"]*undefined[^"]*"/.test(html)) found.push("has undefined in an attribute");
  if (/javascript:/i.test(html)) found.push("has a javascript: address");
  if (/<button[^>]*\shref=/.test(html)) found.push("has a button with an href");
  if (/\son[a-z]+=/i.test(html)) found.push("has an inline event handler");
  for (const input of html.match(/<input[^>]*>/g) ?? []) {
    if (/sa-choice__input/.test(input) && !/type="(radio|checkbox)"/.test(input)) found.push(`choice input with no type: ${input}`);
  }
  return found;
}

describe("Every part works as server-rendered HTML", () => {
  it.each(parts)("%s", (_name, element) => {
    expect(problems(renderToStaticMarkup(element))).toEqual([]);
  });

  it("ButtonRow keeps a form button as a real POST, and stacks with a class", () => {
    expect(renderToStaticMarkup(parts.find(([n]) => n === "ButtonRow with a form button")![1])).toMatch(/<div class="sa-button-row"><a [^>]*>Edit<\/a><form action="\/cancel" method="post"><button[^>]*type="submit"/);
    expect(renderToStaticMarkup(parts.find(([n]) => n === "ButtonRow stacked")![1])).toMatch(/^<div class="sa-button-row sa-button-row--stack">/);
  });
  it("ChoiceGroup defaults to radio buttons", () => {
    expect(renderToStaticMarkup(parts.find(([n]) => n === "ChoiceGroup with no type")![1])).toContain('type="radio"');
  });
  it("Button with an href is a link", () => {
    expect(renderToStaticMarkup(<ui.Button {...({ href: "/next" } as object)}>Next</ui.Button>)).toMatch(/^<a [^>]*href="\/next"/);
  });
  it("ErrorSummary with no field ids has no links and is an alert", () => {
    const html = renderToStaticMarkup(<ui.ErrorSummary errors={[{ message: "Enter a name" }]} />);
    expect(html).not.toContain("<a ");
    expect(html).toContain('role="alert"');
  });
  it("DateField has no calendar button and no space kept for one", () => {
    const html = renderToStaticMarkup(<ui.DateField label="Date" />);
    expect(html).not.toContain("sa-date__button");
    expect(html).not.toContain("sa-date__input--with-button");
  });
  it("Filters, LinkMenu, the TopBar drop-down and AccountMenu open with details", () => {
    for (const name of ["Filters", "LinkMenu", "TopBar", "AccountMenu"]) {
      expect(renderToStaticMarkup(parts.find(([n]) => n === name)![1])).toMatch(/<details[^>]*>\s*<summary/);
    }
  });
  it("StaticToast closes with a link and CopyField has no Copy button", () => {
    expect(renderToStaticMarkup(parts.find(([n]) => n === "StaticToast")![1])).toMatch(/<a class="sa-toast__close" href="\/page"/);
    expect(renderToStaticMarkup(parts.find(([n]) => n === "CopyField")![1])).not.toContain("<button");
  });
});
