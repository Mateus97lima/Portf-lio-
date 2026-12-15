import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { TechUniverseSection } from "@/features/technologies";
import { PORTFOLIO_DATA } from "@/shared/data/portfolio";

afterEach(() => {
  cleanup();
});

describe("TechUniverseSection", () => {
  it("renders all 14 technologies and updates telemetry on interaction", () => {
    const sector = PORTFOLIO_DATA.sectors.find((s) => s.id === "tecnologias")!;
    render(
      <TechUniverseSection
        technologies={PORTFOLIO_DATA.technologies}
        sector={sector}
      />
    );

    const nestButton = screen.getByRole("button", { name: /NestJS —/i });
    fireEvent.click(nestButton);

    expect(nestButton).toHaveAttribute("aria-pressed", "true");
    const telemetry = screen.getByRole("complementary");
    expect(
      within(telemetry).getByRole("heading", { name: "NestJS" })
    ).toBeInTheDocument();
    expect(
      within(telemetry).getByText(/Framework back-end modular em TypeScript/i)
    ).toBeInTheDocument();
  });

  it("filters technologies and switches to grid mode", () => {
    const sector = PORTFOLIO_DATA.sectors.find((s) => s.id === "tecnologias")!;
    render(
      <TechUniverseSection
        technologies={PORTFOLIO_DATA.technologies}
        sector={sector}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /Constelação em Grade/i }));
    fireEvent.click(screen.getByRole("button", { name: /Bancos de Dados/i }));

    expect(screen.getByRole("heading", { name: "PostgreSQL" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "MongoDB" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "React" })).not.toBeInTheDocument();
  });
});
