import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ChoiceGroup, Checkbox } from "../src/components/Choices/Choices";
import { DateField } from "../src/components/DateField/DateField";
import { formatDate, parseDate } from "../src/components/DateField/dates";
import { FileUpload } from "../src/components/FileUpload/FileUpload";
import { ErrorSummary } from "../src/components/Form/Form";
import { Select } from "../src/components/Select/Select";
import { SearchField } from "../src/components/SearchField/SearchField";
import { TextField } from "../src/components/TextField/TextField";
import { Toggle } from "../src/components/Toggle/Toggle";
import { axeViolations } from "./axe";

const sections = [
  { value: "scout", label: "Scouts" },
  { value: "rover", label: "Rover Scouts" },
];

describe("Select", () => {
  it("starts on Select… and is labelled", () => {
    render(<Select label="Section" options={sections} />);
    const select = screen.getByLabelText("Section") as HTMLSelectElement;
    expect(select.value).toBe("");
    expect(screen.getByRole("option", { name: "Select…" })).toBeDisabled();
  });

  it("shows an error and marks the box invalid", () => {
    render(<Select label="Section" options={sections} error="Choose your section." />);
    expect(screen.getByLabelText("Section")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByLabelText("Section")).toHaveAccessibleDescription(/Choose your section/);
  });

  it("has no axe violations", async () => {
    const { container } = render(<Select label="Section" hint="Now" options={sections} defaultValue="scout" />);
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("ChoiceGroup", () => {
  const choices = [
    { value: "a", label: "Members apply themselves" },
    { value: "b", label: "A parent applies for them" },
  ];

  it("is a named group of radios", () => {
    render(<ChoiceGroup type="radio" name="apply" legend="How do people apply?" choices={choices} />);
    expect(screen.getByRole("group", { name: "How do people apply?" })).toBeInTheDocument();
    expect(screen.getAllByRole("radio")).toHaveLength(2);
  });

  it("reports one value for radios", () => {
    const onChange = vi.fn();
    render(<ChoiceGroup type="radio" name="apply" legend="Q" choices={choices} onChange={onChange} />);
    fireEvent.click(screen.getByLabelText("A parent applies for them"));
    expect(onChange).toHaveBeenCalledWith("b", expect.anything());
  });

  it("reports every ticked value for tick boxes", () => {
    const onChange = vi.fn();
    render(<ChoiceGroup type="checkbox" name="diet" legend="Q" choices={choices} value={["a"]} onChange={onChange} />);
    fireEvent.click(screen.getByLabelText("A parent applies for them"));
    expect(onChange).toHaveBeenCalledWith(["a", "b"], expect.anything());
  });

  it("links the error to the group", () => {
    render(<ChoiceGroup type="radio" name="apply" legend="Q" choices={choices} error="Choose how people apply." />);
    expect(screen.getByRole("group")).toHaveAccessibleDescription(/Choose how people apply/);
  });

  it("has no axe violations, with a single Checkbox too", async () => {
    const { container } = render(
      <div>
        <ChoiceGroup type="checkbox" name="d" legend="Q" hint="All that apply" choices={choices} error="Pick one" />
        <Checkbox name="c" label="I've read the code of conduct" />
      </div>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("Toggle", () => {
  it("is a named switch that flips", () => {
    const onChange = vi.fn();
    render(<Toggle label="Email me" onChange={onChange} />);
    const sw = screen.getByRole("switch", { name: "Email me" });
    expect(sw).toHaveAttribute("aria-checked", "false");
    fireEvent.click(sw);
    expect(sw).toHaveAttribute("aria-checked", "true");
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it("does nothing when disabled", () => {
    const onChange = vi.fn();
    render(<Toggle label="Email me" disabled onChange={onChange} />);
    fireEvent.click(screen.getByRole("switch"));
    expect(onChange).not.toHaveBeenCalled();
  });

  it("has no axe violations", async () => {
    const { container } = render(<Toggle label="Email me" hint="Once a day" defaultChecked />);
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("dates", () => {
  it("reads DD/MM/YYYY and refuses dates that don't exist", () => {
    expect(parseDate("14/11/2026")).toEqual(new Date(2026, 10, 14));
    expect(parseDate("31/02/2026")).toBeNull();
    expect(parseDate("2026-11-14")).toBeNull();
    expect(formatDate(new Date(2027, 2, 4))).toBe("04/03/2027");
  });
});

describe("DateField", () => {
  const today = new Date(2026, 10, 2);

  it("opens the calendar on the chosen day and moves by arrow keys", () => {
    render(<DateField label="Date of birth" defaultValue="14/11/2026" today={today} />);
    fireEvent.click(screen.getByRole("button", { name: /Choose date/ }));
    expect(screen.getByRole("dialog", { name: "Choose a date" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Saturday 14 November 2026" })).toHaveFocus();
    fireEvent.keyDown(screen.getByRole("grid"), { key: "ArrowRight" });
    expect(screen.getByRole("button", { name: "Sunday 15 November 2026" })).toHaveFocus();
    fireEvent.keyDown(screen.getByRole("grid"), { key: "PageDown" });
    expect(screen.getByRole("button", { name: "Tuesday 15 December 2026" })).toHaveFocus();
  });

  it("picks a day, closes and returns focus to the button", () => {
    const onChange = vi.fn();
    render(<DateField label="Date of birth" today={today} onChange={onChange} />);
    const button = screen.getByRole("button", { name: "Choose date" });
    fireEvent.click(button);
    fireEvent.click(screen.getByRole("button", { name: "Friday 20 November 2026" }));
    expect(onChange).toHaveBeenCalledWith("20/11/2026");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByLabelText("Date of birth")).toHaveValue("20/11/2026");
    expect(screen.getByRole("button", { name: /Choose date/ })).toHaveFocus();
  });

  it("won't pick a day that can't be chosen", () => {
    const onChange = vi.fn();
    render(<DateField label="Camp" today={today} min={today} onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Choose date" }));
    fireEvent.click(screen.getByRole("button", { name: "Sunday 1 November 2026, can't be chosen" }));
    expect(onChange).not.toHaveBeenCalled();
  });

  it("closes on Escape", () => {
    render(<DateField label="Date of birth" today={today} />);
    fireEvent.click(screen.getByRole("button", { name: "Choose date" }));
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("has no axe violations, open or closed", async () => {
    const { container } = render(<DateField label="Date of birth" defaultValue="14/11/2026" today={today} />);
    expect(await axeViolations(container)).toEqual([]);
    fireEvent.click(screen.getByRole("button", { name: /Choose date/ }));
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("FileUpload", () => {
  it("lists chosen files and removes them", () => {
    const onChange = vi.fn();
    render(<FileUpload label="Copy of your passport" onChange={onChange} />);
    const input = screen.getByLabelText(/Copy of your passport/);
    const file = new File(["x".repeat(2048)], "passport.pdf", { type: "application/pdf" });
    fireEvent.change(input, { target: { files: [file] } });
    expect(onChange).toHaveBeenCalledWith([file]);
    expect(screen.getByText("1 file chosen")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Remove passport.pdf" }));
    expect(screen.getByText("No file chosen")).toBeInTheDocument();
  });

  it("names the file input by the label and the button words", () => {
    render(<FileUpload label="Copy of your passport" />);
    expect(screen.getByLabelText("Copy of your passport Choose a file, or drop it here")).toHaveAttribute("type", "file");
  });

  it("has no axe violations", async () => {
    const { container } = render(<FileUpload label="Copy of your passport" hint="PDF, up to 10 MB" error="Too big" />);
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("ErrorSummary", () => {
  it("takes focus, counts the problems and moves to a field", () => {
    Element.prototype.scrollIntoView = vi.fn();
    render(
      <div>
        <ErrorSummary
          errors={[
            { fieldId: "mobile", message: "Enter a mobile number" },
            { fieldId: "name", message: "Enter your name" },
          ]}
        />
        <TextField id="mobile" label="Mobile number" />
        <TextField id="name" label="Full name" />
      </div>,
    );
    expect(screen.getByText("Two things need fixing before you can continue").closest(".sa-notice")).toHaveFocus();
    act(() => {
      fireEvent.click(screen.getByRole("link", { name: "Enter your name" }));
    });
    expect(screen.getByLabelText("Full name")).toHaveFocus();
  });

  it("shows nothing when there are no errors", () => {
    const { container } = render(<ErrorSummary errors={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("SearchField", () => {
  it("is a labelled search box with a hidden icon and its error described", async () => {
    const { container } = render(<SearchField label="Your Group or formation" error="Choose a formation from the list." />);
    const box = screen.getByRole("searchbox", { name: "Your Group or formation" });
    expect(box).toHaveAttribute("aria-invalid", "true");
    expect(box).toHaveAccessibleDescription(/Choose a formation from the list/);
    expect(container.querySelector(".sa-search__icon")).toHaveAttribute("aria-hidden", "true");
    expect(await axeViolations(container)).toEqual([]);
  });
});
