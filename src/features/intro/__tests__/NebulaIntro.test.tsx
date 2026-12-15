import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NebulaIntro, NebulaIntroGate } from "@/features/intro";
import {
  generateIntroParticles,
  generateIntroStars,
  getIntroShootingStars,
} from "../utils/nebulaField";

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
  cleanup();
  vi.restoreAllMocks();
});

describe("nebulaField generators", () => {
  it("generates deterministic stars across all three depth layers", () => {
    const first = generateIntroStars(40);
    const second = generateIntroStars(40);

    expect(first).toHaveLength(40);
    expect(first).toEqual(second);

    const layers = new Set(first.map((star) => star.layer));
    expect(layers).toEqual(new Set(["far", "mid", "near"]));
  });

  it("generates particles and shooting stars cleanly", () => {
    expect(generateIntroParticles(14)).toHaveLength(14);
    expect(getIntroShootingStars()).toHaveLength(3);
  });
});

describe("NebulaIntro", () => {
  it("displays Mateus Lima and Full Stack Developer and triggers onComplete after ~7s", () => {
    const onComplete = vi.fn();
    render(<NebulaIntro onComplete={onComplete} />);

    expect(
      screen.getByRole("heading", { name: "Mateus Lima" })
    ).toBeInTheDocument();
    expect(screen.getByText("Full Stack Developer")).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(6999);
    });
    expect(onComplete).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(10);
    });
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it("allows skipping via button click and calls onComplete once", () => {
    const onComplete = vi.fn();
    render(<NebulaIntro onComplete={onComplete} />);

    fireEvent.click(
      screen.getByRole("button", { name: /Pular introdução animada/i })
    );

    act(() => {
      vi.advanceTimersByTime(900);
    });

    expect(onComplete).toHaveBeenCalledTimes(1);

    // Garantir que timers residuais não disparem onComplete novamente
    act(() => {
      vi.advanceTimersByTime(8000);
    });
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it("allows skipping via Escape key", () => {
    const onComplete = vi.fn();
    render(<NebulaIntro onComplete={onComplete} />);

    fireEvent.keyDown(window, { key: "Escape" });

    act(() => {
      vi.advanceTimersByTime(900);
    });

    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it("respects prefers-reduced-motion with shortened calm transition", () => {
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

    const onComplete = vi.fn();
    render(<NebulaIntro onComplete={onComplete} />);

    expect(
      screen.getByRole("heading", { name: "Mateus Lima" })
    ).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1850);
    });

    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it("restores body overflow and clears timers on unmount", () => {
    const onComplete = vi.fn();
    const { unmount } = render(<NebulaIntro onComplete={onComplete} />);

    expect(document.body.style.overflow).toBe("hidden");
    unmount();
    expect(document.body.style.overflow).toBe("");

    act(() => {
      vi.advanceTimersByTime(8000);
    });
    expect(onComplete).not.toHaveBeenCalled();
  });
});

describe("NebulaIntroGate", () => {
  it("unmounts NebulaIntro and reveals children once intro completes", () => {
    render(
      <NebulaIntroGate>
        <main>Portfólio Principal</main>
      </NebulaIntroGate>
    );

    expect(
      screen.getByRole("heading", { name: "Mateus Lima" })
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: /Pular introdução animada/i })
    );

    act(() => {
      vi.advanceTimersByTime(900);
    });

    expect(
      screen.queryByRole("heading", { name: "Mateus Lima" })
    ).not.toBeInTheDocument();
    expect(screen.getByText("Portfólio Principal")).toBeInTheDocument();
  });
});
