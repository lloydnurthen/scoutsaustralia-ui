import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { HomeScreenCard } from "../src/components/HomeScreenCard/HomeScreenCard";
import { axeViolations } from "./axe";

describe("HomeScreenCard", () => {
  it("shows both phones' steps in a details disclosure and posts Not Now with no scripts", async () => {
    const { container } = render(<HomeScreenCard appName="Campfire" dismissAction="/home-screen/not-now" />);
    expect(screen.getByRole("heading", { name: "Put Campfire on your home screen" })).toBeTruthy();
    const details = container.querySelector("details.sa-homescreen__how");
    expect(details?.querySelector("summary")?.textContent).toBe("Show Me How");
    expect(screen.getByText("On iPhone or iPad")).toBeTruthy();
    expect(screen.getByText("On Android")).toBeTruthy();
    const form = container.querySelector("form");
    expect(form?.getAttribute("method")).toBe("post");
    expect(form?.getAttribute("action")).toBe("/home-screen/not-now");
    expect(await axeViolations(container)).toEqual([]);
  });

  it("shows one phone's steps when told, and the iPhone notifications line", () => {
    render(<HomeScreenCard appName="National Directory" platform="ios" mentionsNotifications />);
    expect(screen.queryByText("On Android")).toBeNull();
    expect(screen.getByText(/notifications only work once National Directory is on your home screen/)).toBeTruthy();
    expect(screen.queryByText("Not Now")).toBeNull();
  });

  it("hides when Not Now is pressed with React", () => {
    const onDismiss = vi.fn();
    const { container } = render(<HomeScreenCard appName="Campfire" onDismiss={onDismiss} />);
    fireEvent.click(screen.getByRole("button", { name: "Not Now" }));
    expect(onDismiss).toHaveBeenCalled();
    expect(container.querySelector(".sa-homescreen")).toBeNull();
  });

  it("offers a one-tap Install App when Chrome allows it", async () => {
    render(<HomeScreenCard appName="Campfire" />);
    const prompt = vi.fn().mockResolvedValue(undefined);
    const event = Object.assign(new Event("beforeinstallprompt"), {
      prompt,
      userChoice: Promise.resolve({ outcome: "accepted" as const }),
    });
    act(() => {
      window.dispatchEvent(event);
    });
    const button = screen.getByRole("button", { name: "Install App" });
    await act(async () => {
      fireEvent.click(button);
    });
    expect(prompt).toHaveBeenCalled();
    expect(screen.queryByText("Put Campfire on your home screen")).toBeNull();
  });
});
