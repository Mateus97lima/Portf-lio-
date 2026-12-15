import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { AboutSection } from "@/features/about";
import { PORTFOLIO_DATA } from "@/shared/data/portfolio";

afterEach(() => {
  cleanup();
});

describe("AboutSection", () => {
  it("renderiza sobre nos textos", () => {
    const sector = PORTFOLIO_DATA.sectors.find((s) => s.id === "sobre")!;
    render(<AboutSection about={PORTFOLIO_DATA.about} sector={sector} />);

    expect(screen.getByText(PORTFOLIO_DATA.about.title)).toBeInTheDocument();
    for (const chapter of PORTFOLIO_DATA.about.chapters) {
      expect(screen.getByText(chapter.title)).toBeInTheDocument();
    }
  });
});
