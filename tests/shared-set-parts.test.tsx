import { fireEvent, render, screen, within } from "@testing-library/react";
import { useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import {
  AnnouncementBar,
  AvatarGroup,
  EventList,
  EventTime,
  ExpandableRow,
  FeatureBanner,
  FilterPill,
  FilterPills,
  GlossaryTerm,
  History,
  ImageCard,
  Key,
  NumberField,
  PageFrame,
  PageSection,
  PasswordField,
  PhoneField,
  phoneProblem,
  Popover,
  ReorderList,
  SearchBar,
  SectionLinks,
  TagPicker,
  TextLink,
  TimeZoneField,
  wholePhoneNumber,
} from "../src";
import type { EventItem, ReorderItem } from "../src";
import { axeViolations } from "./axe";

const events: EventItem[] = [
  { key: "camp", name: "Autumn camp", href: "/camp", start: "2027-03-12", end: "2027-03-14", place: "Gumtree Reserve" },
  { key: "bridge", name: "Bridge building day", href: "/bridge", start: "2027-02-20", place: "Gumtree Reserve", cancelled: true },
  { key: "planning", name: "Program planning night", href: "/planning", start: "2027-02-11", online: true },
];

describe("EventList", () => {
  it("sorts by date under a heading for each month", async () => {
    const { container } = render(<EventList events={events} />);
    expect(screen.getAllByRole("heading").map((h) => h.textContent)).toEqual([expect.stringContaining("February"), expect.stringContaining("March")]);
    expect(screen.getAllByRole("link").map((a) => a.getAttribute("href"))).toEqual(["/planning", "/bridge", "/camp"]);
    expect(container.querySelector("#month-2027-02")).not.toBeNull();
    expect(await axeViolations(container)).toEqual([]);
  });
  it("says when an event is cancelled, in words", () => {
    render(<EventList events={events} groupBy="none" label="Coming up" />);
    expect(screen.getByRole("link", { name: /Bridge building day/ })).toHaveTextContent("Cancelled");
  });
});

describe("phone numbers", () => {
  it("makes one number from what the form sends", () => {
    expect(wholePhoneNumber("0400 000 000", "AU")).toBe("+61400000000");
    expect(wholePhoneNumber("21 555 0100", "NZ")).toBe("+64215550100");
    expect(wholePhoneNumber("+64 21 555 0100", "AU")).toBe("+64215550100");
    expect(wholePhoneNumber("0400 000", "AU")).toBe("");
  });
  it("says what to fix, in plain words", () => {
    expect(phoneProblem("0400 000 000")).toBe("");
    expect(phoneProblem("0400 000")).toMatch(/10 digits/);
    expect(phoneProblem("1800 000")).toMatch(/1800 numbers have 10 digits/);
    expect(phoneProblem("13 90 0")).toMatch(/6 digits/);
    expect(phoneProblem("1234")).toMatch(/^Start with 04/);
  });
  it.each([
    ["1800 000 000", "+611800000000"],
    ["1300 000 000", "+611300000000"],
    ["13 90 00", "+61139000"],
    ["+61 1800 000 000", "+611800000000"],
    ["02 5550 0000", "+61255500000"],
  ])("takes the Australian number %s", (typed, stored) => {
    expect(phoneProblem(typed)).toBe("");
    expect(wholePhoneNumber(typed)).toBe(stored);
  });
  // With no page scripts nothing tidies the number, so the server gets just what was typed.
  it.each([["+61 400 000 000"], ["+61400000000"], ["+61 (0)400 000 000"], ["(+61) 400 000 000"], ["0011 61 400 000 000"]])(
    "takes %s on the server, as it was typed",
    (typed) => {
      expect(phoneProblem(typed, "AU")).toBe("");
      expect(phoneProblem(typed, "NZ")).toBe("");
      expect(wholePhoneNumber(typed, "AU")).toBe("+61400000000");
    },
  );
  it("still finds what's wrong with a whole number", () => {
    expect(phoneProblem("+61 400 000", "AU")).toMatch(/10 digits/);
    expect(wholePhoneNumber("+61 400 000", "AU")).toBe("");
  });
  it("spaces a free call number when the person leaves the box, with no error", () => {
    render(<PhoneField label="Work phone" name="work" />);
    const box = screen.getByRole("textbox", { name: "Work phone" });
    fireEvent.change(box, { target: { value: "1800000000" } });
    fireEvent.blur(box);
    expect(box).toHaveValue("1800 000 000");
    expect(box).not.toHaveAttribute("aria-invalid");
  });
  it("sets the country when someone pastes a whole number", () => {
    const { container } = render(<PhoneField label="Mobile number" name="mobile" />);
    const box = screen.getByRole("textbox", { name: "Mobile number" });
    fireEvent.change(box, { target: { value: "+64 21 555 0100" } });
    fireEvent.blur(box);
    const form = Object.fromEntries([...container.querySelectorAll<HTMLInputElement>("input[name], select[name]")].map((i) => [i.name, i.value]));
    expect(form.mobileCountry).toBe("NZ");
    expect(wholePhoneNumber(form.mobile!, form.mobileCountry)).toBe("+64215550100");
  });
  it("finds a country from the keyboard", async () => {
    const { container } = render(<PhoneField label="Mobile number" name="mobile" />);
    fireEvent.click(screen.getByRole("button", { name: /Australia/ }));
    const find = screen.getByRole("combobox");
    fireEvent.change(find, { target: { value: "new z" } });
    expect(await axeViolations(container)).toEqual([]);
    fireEvent.keyDown(find, { key: "Enter" });
    expect(screen.queryByRole("combobox")).toBeNull();
    expect(screen.getByRole("button", { name: /New Zealand/ })).toBeInTheDocument();
  });
});

describe("EventTime", () => {
  const sydney = { place: "Sydney", zone: "Australia/Sydney" };
  const perth = { place: "Perth", zone: "Australia/Perth" };
  it("works out daylight saving for the day of the event", () => {
    const { rerender, container } = render(<EventTime online date="2027-01-15" start="14:30" at={sydney} reader={perth} />);
    expect(container).toHaveTextContent("2:30 pm Sydney time");
    expect(container).toHaveTextContent("11:30 am where you are, in Perth");
    rerender(<EventTime online date="2027-07-15" start="14:30" at={sydney} reader={perth} />);
    expect(container).toHaveTextContent("12:30 pm where you are, in Perth");
  });
  it("says the day when it's a different one for the reader", () => {
    const { container } = render(<EventTime online date="2027-03-13" start="22:00" at={perth} reader={sydney} />);
    expect(container).toHaveTextContent("1:00 am on Sunday 14 March where you are, in Sydney");
  });
  it("leaves out the reader's time in person, or in the same zone", () => {
    const { rerender, container } = render(<EventTime date="2027-03-13" start="10:00" at={sydney} />);
    expect(container).not.toHaveTextContent("where you are");
    rerender(<EventTime online date="2027-03-13" start="10:00" at={sydney} reader={sydney} />);
    expect(container).not.toHaveTextContent("where you are");
  });
});

describe("NumberField", () => {
  it("nudges the number and stops at the ends", async () => {
    const { container } = render(<NumberField label="People" name="people" min={1} max={3} defaultValue={2} />);
    const box = screen.getByRole("spinbutton", { name: "People" });
    const [less, more] = screen.getAllByRole("button");
    fireEvent.click(more!);
    expect(box).toHaveValue(3);
    fireEvent.click(more!);
    expect(box).toHaveValue(3);
    fireEvent.click(less!);
    fireEvent.click(less!);
    fireEvent.click(less!);
    expect(box).toHaveValue(1);
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("PasswordField", () => {
  it("shows and hides what was typed", async () => {
    const { container } = render(<PasswordField defaultValue="example only" />);
    const box = screen.getByLabelText("Password");
    expect(box).toHaveAttribute("type", "password");
    fireEvent.click(screen.getByRole("button", { name: /Show/ }));
    expect(box).toHaveAttribute("type", "text");
    fireEvent.click(screen.getByRole("button", { name: /Hide/ }));
    expect(box).toHaveAttribute("type", "password");
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("TagPicker", () => {
  const options = ["Outdoor", "Walking", "Water"].map((label) => ({ value: label.toLowerCase(), label }));
  it("adds with Enter and removes with Backspace", async () => {
    const onValueChange = vi.fn();
    const { container } = render(<TagPicker label="Tags" name="tags" options={options} defaultValue={["outdoor"]} onValueChange={onValueChange} />);
    const box = screen.getByRole("combobox", { name: /Tags/ });
    fireEvent.change(box, { target: { value: "wat" } });
    expect(await axeViolations(container)).toEqual([]);
    fireEvent.keyDown(box, { key: "Enter" });
    expect(onValueChange).toHaveBeenLastCalledWith(["outdoor", "water"]);
    fireEvent.keyDown(box, { key: "Backspace" });
    expect(onValueChange).toHaveBeenLastCalledWith(["outdoor"]);
  });
});

describe("ReorderList", () => {
  const start: ReorderItem[] = [
    { id: "a", label: "Welcome" },
    { id: "b", label: "Knots in pairs" },
    { id: "c", label: "Pack up" },
  ];
  function Program() {
    const [items, setItems] = useState(start);
    return <ReorderList label="Program, in order" items={items} onReorder={setItems} />;
  }
  it("moves a row from its menu and reads out the move", async () => {
    const { container } = render(<Program />);
    fireEvent.click(screen.getByRole("button", { name: /Knots in pairs/ }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Move up" }));
    expect(within(screen.getByRole("list", { name: "Program, in order" })).getAllByRole("listitem").map((li) => li.textContent)).toEqual([
      expect.stringContaining("Knots in pairs"),
      expect.stringContaining("Welcome"),
      expect.stringContaining("Pack up"),
    ]);
    expect(screen.getByRole("status")).toHaveTextContent(/Knots in pairs/);
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("the new parts", () => {
  const all = (
    <PageFrame>
      <AnnouncementBar dismissHref="/dismiss">Offline for upkeep on Sunday.</AnnouncementBar>
      <FeatureBanner title="First camp" text="Four ideas." photoSrc="https://photos.example.org/camp.jpg" steps={{ number: 1, of: 2, previousHref: "/2", nextHref: "/2" }} />
      <SearchBar label="Find an app" action="/search" />
      <FilterPills label="Filter events" action="/events">
        <FilterPill label="Section" count={1} submitLabel="Show results">
          <TextLink href="/cubs">Cub Scouts</TextLink>
        </FilterPill>
      </FilterPills>
      <SectionLinks links={[{ href: "#a", label: "Overview" }, { href: "#b", label: "Risks" }]} current="#a" />
      <PageSection title="What to bring">
        <p>
          Each <GlossaryTerm term="Patrol">A small team.</GlossaryTerm> brings a tent.
        </p>
        <Popover label="Who can see this?" title="Who can see this">
          Your leaders.
        </Popover>
      </PageSection>
      <Key items={[{ tone: "info", label: "In person" }]} />
      <ExpandableRow title="What if it rains?">We move to the hall.</ExpandableRow>
      <History items={[{ key: "1", person: "Riley Chen", what: "Riley Chen approved the event", when: "Today", dateTime: "2027-03-04" }]} />
      <AvatarGroup label="People going" people={[{ key: "1", name: "Sam Okafor" }]} total={4} />
      <ImageCard title="Sunset ridge walk" images={["https://photos.example.org/ridge.jpg"]} facts="2h" href="/walk" />
      <EventList events={events} />
    </PageFrame>
  );
  it("pass axe together on one page", async () => {
    const { container } = render(all);
    expect(await axeViolations(container)).toEqual([]);
  });
  it("work from their HTML alone", () => {
    const html = renderToStaticMarkup(
      <>
        {all}
        <PhoneField label="Mobile number" name="mobile" />
        <TimeZoneField label="Start time" name="start" />
        <TagPicker label="Tags" name="tags" options={[{ value: "a", label: "Outdoor" }]} />
        <PasswordField />
        <NumberField label="People" name="people" />
      </>,
    );
    expect(html).not.toMatch(/<script|\son[a-z]+=|javascript:/i);
    // Before scripts run, the pickers are plain selects and tick boxes with names.
    expect(html).toMatch(/<select[^>]*name="mobileCountry"/);
    expect(html).toMatch(/<select[^>]*name="startZone"/);
    expect(html).toMatch(/<input[^>]*type="checkbox"[^>]*name="tags"/);
    // Buttons that need scripts aren't shown until there are some.
    expect(html).not.toMatch(/>Show</);
  });
  it("reject addresses that run code", () => {
    const bad = "javascript:alert(1)";
    const html = renderToStaticMarkup(
      <>
        <TextLink href={bad}>Go</TextLink>
        <AnnouncementBar dismissHref={bad}>Hello</AnnouncementBar>
        <FeatureBanner title="Camp" photoSrc={bad} steps={{ number: 1, of: 2, previousHref: bad, nextHref: bad }} />
        <SearchBar label="Find" action={bad} />
        <FilterPills label="Filter" action={bad} clearHref={bad}>
          <FilterPill label="Section">x</FilterPill>
        </FilterPills>
        <SectionLinks links={[{ href: bad, label: "Overview" }]} />
        <GlossaryTerm term="Patrol" moreHref={bad}>
          A small team.
        </GlossaryTerm>
        <ImageCard title="Walk" images={[bad]} href={bad} />
        <EventList events={[{ ...events[0]!, href: bad }]} />
      </>,
    );
    expect(html).not.toContain("javascript:");
  });
});
