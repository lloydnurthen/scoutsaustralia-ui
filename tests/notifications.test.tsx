import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { NotificationSettings, PushStatus } from "../src/components/NotificationSettings/NotificationSettings";
import { TopBar } from "../src/components/TopBar/TopBar";
import { axeViolations } from "./axe";

const topics = [
  { key: "approvals", label: "Appointments waiting for you", hint: "When someone asks", push: true, email: false },
  { key: "safety", label: "Safety notices", emailAlways: true },
];

describe("NotificationSettings", () => {
  it("is a plain form with Push and Email boxes for each topic", async () => {
    const { container } = render(
      <NotificationSettings appName="National Directory" action="/settings/notifications" topics={topics} pushState="on" />,
    );
    const form = container.querySelector("form.sa-notify__form");
    expect(form?.getAttribute("method")).toBe("post");
    const group = screen.getByRole("group", { name: "Appointments waiting for you" });
    const push = within(group).getByRole("checkbox", { name: "Push" }) as HTMLInputElement;
    expect(push.checked).toBe(true);
    expect(push.name).toBe("push");
    expect(push.value).toBe("approvals");
    const safety = screen.getByRole("group", { name: "Safety notices" });
    const email = within(safety).getByRole("checkbox", { name: "Email" }) as HTMLInputElement;
    expect(email.checked && email.disabled).toBe(true);
    expect(screen.getByRole("combobox", { name: "Time for the daily summary" })).toBeTruthy();
    expect(await axeViolations(container)).toEqual([]);
  });

  it("gives each device its own Remove form, outside the settings form", () => {
    const { container } = render(
      <NotificationSettings
        appName="Campfire"
        action="/s"
        topics={topics}
        removeDeviceAction="/devices/remove"
        devices={[{ id: "d1", name: "iPhone, Safari", thisDevice: true }]}
      />,
    );
    const remove = screen.getByRole("button", { name: "Remove iPhone, Safari" });
    const form = remove.closest("form");
    expect(form?.getAttribute("action")).toBe("/devices/remove");
    expect(container.querySelector(".sa-notify__form form")).toBeNull();
    expect(screen.getByText("This device")).toBeTruthy();
  });

  it("explains each push state, with Turn On when it's off", () => {
    const onTurnOn = vi.fn();
    const { rerender } = render(<PushStatus appName="Campfire" state="off" onTurnOn={onTurnOn} />);
    fireEvent.click(screen.getByRole("button", { name: "Turn On Notifications" }));
    expect(onTurnOn).toHaveBeenCalled();
    rerender(<PushStatus appName="Campfire" state="needs-home-screen" homeScreenHref="#how" />);
    expect(screen.getByText("Put Campfire on your home screen first")).toBeTruthy();
    expect(screen.getByRole("link", { name: "Show me how" }).getAttribute("href")).toBe("#how");
    rerender(<PushStatus appName="Campfire" state="blocked" />);
    expect(screen.getByText("Notifications are blocked for this device")).toBeTruthy();
  });
});

describe("TopBar bell", () => {
  const account = { name: "Jordan Avery", email: "jordan.avery@example.org", signOutAction: "/sign-out" };
  it("reads out the count and caps it at 99+", () => {
    render(<TopBar appName="Campfire" account={account} notifications={{ href: "/notifications", count: 140 }} />);
    const bell = screen.getByRole("link", { name: "Notifications, 99+ new" });
    expect(bell.textContent).toBe("99+");
  });
  it("shows no bell when signed out", () => {
    render(<TopBar appName="Campfire" signInHref="/sign-in" notifications={{ href: "/notifications", count: 2 }} />);
    expect(screen.queryByRole("link", { name: /Notifications/ })).toBeNull();
  });
});

describe("NotificationList", () => {
  it("gives each action its own form with the notification's id, and reads New first", async () => {
    const { NotificationList } = await import("../src/components/NotificationList/NotificationList");
    const { container } = render(
      <NotificationList
        items={[
          {
            id: "n1",
            title: "Approve Avery Ng's term",
            when: "Today",
            person: { name: "Avery Ng" },
            unread: true,
            actions: [
              { label: "Approve", action: "/approve", primary: true },
              { label: "Not Now", action: "/not-now" },
            ],
          },
        ]}
      />,
    );
    const approve = screen.getByRole("button", { name: "Approve" });
    const form = approve.closest("form")!;
    expect(form.getAttribute("action")).toBe("/approve");
    expect(form.querySelector<HTMLInputElement>("input[name=notification]")!.value).toBe("n1");
    expect(container.querySelector(".sa-inbox__title")!.textContent).toBe("New: Approve Avery Ng's term");
    expect(await axeViolations(container)).toEqual([]);
  });
  it("says so when there's nothing", () => {
    return import("../src/components/NotificationList/NotificationList").then(({ NotificationList }) => {
      render(<NotificationList items={[]} />);
      expect(screen.getByText(/Nothing new/)).toBeTruthy();
    });
  });
});
