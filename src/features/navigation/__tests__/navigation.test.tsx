import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Footer, Navbar } from "@/features/navigation";
import { PORTFOLIO_DATA } from "@/shared/data/portfolio";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Navbar", () => {
  it("renders all five galaxy sector navigation links", () => {
    render(<Navbar sectors={PORTFOLIO_DATA.sectors} />);

    for (const sector of PORTFOLIO_DATA.sectors) {
      expect(
        screen.getAllByRole("link", { name: new RegExp(sector.label, "i") }).length
      ).toBeGreaterThan(0);
    }
  });

  it("toggles mobile menu and closes on Escape key", () => {
    render(<Navbar sectors={PORTFOLIO_DATA.sectors} />);

    const toggleButton = screen.getByRole("button", {
      name: /abrir menu de navegação/i,
    });
    expect(toggleButton).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggleButton);
    expect(toggleButton).toHaveAttribute("aria-expanded", "true");
    expect(document.getElementById("menu-navegacao-mobile")).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(toggleButton).toHaveAttribute("aria-expanded", "false");
    expect(document.getElementById("menu-navegacao-mobile")).not.toBeInTheDocument();
  });
});

describe("Footer", () => {
  it("renders profile name and back-to-top anchor without quick-nav menus", () => {
    render(<Footer profile={PORTFOLIO_DATA.profile} />);

    expect(
      screen.getByRole("link", { name: /Voltar ao início da página/i })
    ).toHaveAttribute("href", "#inicio");
    expect(screen.getByText(PORTFOLIO_DATA.profile.name)).toBeInTheDocument();
    expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
  });
});
