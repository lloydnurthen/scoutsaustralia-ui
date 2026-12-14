import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Dialog } from "../src/components/Dialog/Dialog";
import { ProgressBar, StepList } from "../src/components/Progress/Progress";
import { Loading } from "../src/components/Skeleton/Skeleton";
import { ToastProvider, useToast } from "../src/components/Toast/Toast";
import type { ToastOptions } from "../src/components/Toast/Toast";
import { axeViolations } from "./axe";

function DialogHarness({ kind }: { kind?: "dialog" | "alert" }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Add Leader
      </button>
      <Dialog open={open} onClose={() => setOpen(false)} title="Add a leader" kind={kind} actions={<button type="button">Send Invitation</button>}>
        <p>We'll send them an invitation.</p>
      </Dialog>
    </>
  );
}

describe("Dialog", () => {
  it("is a labelled modal that takes focus, stops the page scrolling, and returns focus on Escape", async () => {
    const { container } = render(<DialogHarness />);
    const opener = screen.getByRole("button", { name: "Add Leader" });
    opener.focus();
    fireEvent.click(opener);
    const dialog = screen.getByRole("dialog", { name: "Add a leader" });
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveAccessibleDescription("We'll send them an invitation.");
    expect(dialog).toHaveFocus();
    expect(document.body.style.overflow).toBe("hidden");
    expect(await axeViolations(container)).toEqual([]);
    fireEvent.keyDown(dialog, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(opener).toHaveFocus();
    expect(document.body.style.overflow).toBe("");
  });
  it("keeps Tab inside", () => {
    render(<DialogHarness />);
    fireEvent.click(screen.getByRole("button", { name: "Add Leader" }));
    const dialog = screen.getByRole("dialog");
    const last = screen.getByRole("button", { name: "Send Invitation" });
    last.focus();
    fireEvent.keyDown(dialog, { key: "Tab" });
    expect(screen.getByRole("button", { name: "Close" })).toHaveFocus();
  });
  it("as an alert, has no Close button and the backdrop doesn't close it", () => {
    const { container } = render(<DialogHarness kind="alert" />);
    fireEvent.click(screen.getByRole("button", { name: "Add Leader" }));
    expect(screen.getByRole("alertdialog", { name: "Add a leader" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
    fireEvent.click(container.querySelector(".sa-dialog__backdrop")!);
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
  });
});

function ShowButton({ toast }: { toast: ToastOptions }) {
  const { show } = useToast();
  return (
    <button type="button" onClick={() => show(toast)}>
      Show
    </button>
  );
}

describe("Toast", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("announces success politely, with the tone in words, and goes after 10 seconds", async () => {
    render(
      <ToastProvider>
        <ShowButton toast={{ tone: "success", message: "Saved." }} />
      </ToastProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Show" }));
    expect(within(screen.getByRole("status")).getByText(/Saved\./)).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Done: Saved.");
    act(() => vi.advanceTimersByTime(9000));
    expect(screen.getByRole("status")).toHaveTextContent("Saved.");
    act(() => vi.advanceTimersByTime(1500));
    expect(screen.getByRole("status")).toHaveTextContent("");
  });
  it("stops the clock while the pointer is on it", () => {
    render(
      <ToastProvider>
        <ShowButton toast={{ tone: "info", message: "Moved to Patrol 2." }} />
      </ToastProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Show" }));
    const toast = screen.getByText(/Moved to Patrol 2/).closest(".sa-toast")!;
    act(() => vi.advanceTimersByTime(5000));
    fireEvent.mouseEnter(toast);
    act(() => vi.advanceTimersByTime(60000));
    expect(screen.getByText(/Moved to Patrol 2/)).toBeInTheDocument();
    fireEvent.mouseLeave(toast);
    act(() => vi.advanceTimersByTime(5500));
    expect(screen.queryByText(/Moved to Patrol 2/)).toBeNull();
  });
  it("keeps errors, in an alert region, until closed", () => {
    render(
      <ToastProvider>
        <ShowButton toast={{ tone: "error", message: "We couldn't save." }} />
      </ToastProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Show" }));
    act(() => vi.advanceTimersByTime(600000));
    expect(screen.getByRole("alert")).toHaveTextContent("Error: We couldn't save.");
    fireEvent.click(screen.getByRole("button", { name: "Close message" }));
    expect(screen.queryByText(/We couldn't save/)).toBeNull();
  });
  it("has no axe problems", async () => {
    vi.useRealTimers();
    const { container } = render(
      <ToastProvider>
        <ShowButton toast={{ tone: "info", message: "Removed.", action: { label: "Undo", onClick: () => {} } }} />
      </ToastProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Show" }));
    expect(screen.getByRole("button", { name: "Undo" })).toBeInTheDocument();
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("Loading", () => {
  it("is a busy status read as its label, with the shapes hidden", async () => {
    const { container } = render(<Loading label="Loading applications" />);
    const status = screen.getByRole("status");
    expect(status).toHaveAttribute("aria-busy", "true");
    expect(status).toHaveTextContent("Loading applications");
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("ProgressBar and StepList", () => {
  it("gives the bar a name, value and words", async () => {
    const { container } = render(<ProgressBar label="Uploading photos" value={3} max={5} valueText="3 of 5 files" />);
    const bar = screen.getByRole("progressbar", { name: "Uploading photos" });
    expect(bar).toHaveAttribute("aria-valuenow", "3");
    expect(bar).toHaveAttribute("aria-valuetext", "3 of 5 files");
    expect(await axeViolations(container)).toEqual([]);
  });
  it("says Working when the amount isn't known", () => {
    render(<ProgressBar label="Building the report" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuetext", "Working");
    expect(screen.getByRole("progressbar")).not.toHaveAttribute("aria-valuenow");
  });
  it("marks the current step and says each step's state in words", async () => {
    const { container } = render(
      <StepList
        steps={[
          { label: "Personal details", href: "#a", state: "done" },
          { label: "Medical", href: "#b", state: "started", current: true },
          { label: "Passport", href: "#c", state: "todo" },
        ]}
      />,
    );
    expect(screen.getByText(/Step 2 of 3/)).toBeInTheDocument();
    const links = container.querySelectorAll(".sa-steps__full a");
    expect(links[0]).toHaveAccessibleName("Personal details, done");
    expect(links[1]).toHaveAttribute("aria-current", "step");
    expect(links[2]).toHaveAccessibleName("Passport, not started");
    expect(await axeViolations(container)).toEqual([]);
  });
});
