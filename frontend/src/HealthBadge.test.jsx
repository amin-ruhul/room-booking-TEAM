import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import HealthBadge from "./HealthBadge.jsx";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("HealthBadge", () => {
  it("shows Checking API, then API connected when the health check answers ok", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);

    render(<HealthBadge />);

    expect(screen.getByTestId("health-badge").textContent).toBe("Checking API");
    expect(await screen.findByText("API connected")).toBeTruthy();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][0]).toBe("/api/health");
  });

  it("shows API not reachable on network error, non-2xx answer, or a 5 s timeout", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));
    render(<HealthBadge />);
    expect(await screen.findByText("API not reachable")).toBeTruthy();
    cleanup();

    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 503 }));
    render(<HealthBadge />);
    expect(await screen.findByText("API not reachable")).toBeTruthy();
    cleanup();

    vi.useFakeTimers();
    // Never answers on its own; only rejects when the badge aborts it.
    const hangingFetch = vi.fn(
      (url, { signal }) =>
        new Promise((resolve, reject) => {
          signal.addEventListener("abort", () => reject(new DOMException("aborted", "AbortError")));
        }),
    );
    vi.stubGlobal("fetch", hangingFetch);
    render(<HealthBadge />);
    expect(screen.getByTestId("health-badge").textContent).toBe("Checking API");

    await act(async () => {
      vi.advanceTimersByTime(4999);
    });
    expect(screen.getByTestId("health-badge").textContent).toBe("Checking API");

    await act(async () => {
      vi.advanceTimersByTime(1);
    });
    expect(screen.getByTestId("health-badge").textContent).toBe("API not reachable");
  });
});
