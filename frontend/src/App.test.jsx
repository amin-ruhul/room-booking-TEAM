import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "./App.jsx";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("App shell", () => {
  it("shows the page for the browser path and a not-found page for unknown paths", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true }));

    window.history.pushState({}, "", "/rooms");
    render(<App />);
    expect(screen.getByRole("heading", { level: 1, name: "Rooms" })).toBeTruthy();
    expect(screen.getByText("Coming soon")).toBeTruthy();
    expect(screen.getByTestId("nav-rooms").getAttribute("aria-current")).toBe("page");
    expect(screen.getByTestId("nav-book").getAttribute("aria-current")).toBeNull();
    expect(document.title).toBe("Rooms - Room Booker");
    await screen.findByText("API connected");
    cleanup();

    window.history.pushState({}, "", "/no-such-page");
    render(<App />);
    expect(screen.getByRole("heading", { level: 1, name: "Page not found" })).toBeTruthy();
    expect(within(screen.getByRole("main")).getByRole("link").getAttribute("href")).toBe("/book");
    await screen.findByText("API connected");
  });
});
