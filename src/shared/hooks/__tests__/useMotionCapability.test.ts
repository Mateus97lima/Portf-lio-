import { renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useMotionCapability } from "@/shared/hooks/useMotionCapability";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("useMotionCapability", () => {
  it("returns reduced tier when prefers-reduced-motion matches", () => {
    vi.spyOn(window, "matchMedia").mockImplementation((query: string) => ({
      matches: query === "(prefers-reduced-motion: reduce)",
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const { result } = renderHook(() => useMotionCapability());
    expect(result.current.prefersReducedMotion).toBe(true);
    expect(result.current.tier).toBe("reduced");
  });

  it("returns low tier on narrow mobile viewports", () => {
    vi.spyOn(window, "matchMedia").mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
    Object.defineProperty(window, "innerWidth", {
      value: 390,
      configurable: true,
    });

    const { result } = renderHook(() => useMotionCapability());
    expect(result.current.isLowPower).toBe(true);
    expect(result.current.tier).toBe("low");
  });
});
