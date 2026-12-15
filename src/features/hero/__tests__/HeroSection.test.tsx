import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HeroSection } from "@/features/hero";
import { PORTFOLIO_DATA } from "@/shared/data/portfolio";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("HeroSection", () => {
  it("displays profile info, avatar and functional CTA links", () => {
    render(<HeroSection profile={PORTFOLIO_DATA.profile} />);

    expect(screen.getByText(PORTFOLIO_DATA.profile.name)).toBeInTheDocument();
    expect(screen.getByText(PORTFOLIO_DATA.profile.role)).toBeInTheDocument();
    expect(screen.getByText(PORTFOLIO_DATA.profile.headline)).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /explorar projetos/i })
    ).toHaveAttribute("href", "#projetos");
    expect(
      screen.getByRole("link", { name: /entrar em contato/i })
    ).toHaveAttribute("href", "#contato");
    expect(
      screen.getByRole("img", { name: /Foto de perfil de Mateus/i })
    ).toBeInTheDocument();
  });

  it("respects prefers-reduced-motion without crashing", () => {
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

    render(<HeroSection profile={PORTFOLIO_DATA.profile} />);
    expect(screen.getByText(PORTFOLIO_DATA.profile.headline)).toBeInTheDocument();
  });
});
