import { describe, it, expect, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";

import { useDebounce } from "../../hooks/useDebounce";
import { useMediaQuery } from "../../hooks/useMediaQuery";

describe("useDebounce", () => {
  it("returns the initial value immediately", () => {
    const { result } = renderHook(() =>
      useDebounce("Rahul", 300)
    );

    expect(result.current).toBe("Rahul");
  });

  it("delays value updates", () => {
    vi.useFakeTimers();

    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 300),
      {
        initialProps: {
          value: "Rahul",
        },
      }
    );

    rerender({ value: "Priya" });

    expect(result.current).toBe("Rahul");

    act(() => {
      vi.advanceTimersByTime(299);
    });

    expect(result.current).toBe("Rahul");

    act(() => {
      vi.advanceTimersByTime(1);
    });

    expect(result.current).toBe("Priya");
  });

  it("cancels previous pending updates", () => {
    vi.useFakeTimers();

    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 300),
      {
        initialProps: {
          value: "",
        },
      }
    );

    rerender({ value: "R" });

    act(() => {
      vi.advanceTimersByTime(100);
    });

    rerender({ value: "Rahul" });

    act(() => {
      vi.advanceTimersByTime(200);
    });

    expect(result.current).toBe("");

    act(() => {
      vi.advanceTimersByTime(100);
    });

    expect(result.current).toBe("Rahul");
  });
});

describe("useMediaQuery", () => {
  it("returns false for unmatched queries", () => {
    const { result } = renderHook(() =>
      useMediaQuery("(min-width: 1024px)")
    );

    expect(result.current).toBe(false);
  });

  it("returns true for matched queries", () => {
    window.matchMedia.mockImplementation((query) => ({
      matches: true,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));

    const { result } = renderHook(() =>
      useMediaQuery("(min-width: 1024px)")
    );

    expect(result.current).toBe(true);
  });

  it("updates when the media query changes", () => {
    let matches = false;
    let listener;

    const mediaQuery = {
      get matches() {
        return matches;
      },

      addEventListener: vi.fn((event, callback) => {
        listener = callback;
      }),

      removeEventListener: vi.fn(),
    };

    window.matchMedia.mockReturnValue(mediaQuery);

    const { result } = renderHook(() =>
      useMediaQuery("(min-width: 1024px)")
    );

    expect(result.current).toBe(false);

    act(() => {
      matches = true;
      listener();
    });

    expect(result.current).toBe(true);
  });

  it("removes its listener on unmount", () => {
    const mediaQuery = {
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    };

    window.matchMedia.mockReturnValue(mediaQuery);

    const { unmount } = renderHook(() =>
      useMediaQuery("(min-width: 1024px)")
    );

    const callback =
      mediaQuery.addEventListener.mock.calls[0][1];

    unmount();

    expect(
      mediaQuery.removeEventListener
    ).toHaveBeenCalledWith("change", callback);
  });
});