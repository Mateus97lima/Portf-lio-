import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ProjectsSection } from "@/features/projects";
import { PORTFOLIO_DATA } from "@/shared/data/portfolio";

afterEach(() => {
  cleanup();
});

describe("ProjectsSection", () => {
  it("renders external demo and GitHub links for configured projects", () => {
    const sector = PORTFOLIO_DATA.sectors.find((s) => s.id === "projetos")!;
    render(<ProjectsSection projects={PORTFOLIO_DATA.projects} sector={sector} />);

    const demoLinks = screen.getAllByRole("link", { name: /Demonstração/i });
    const githubLinks = screen.getAllByRole("link", { name: /^GitHub$/i });

    expect(demoLinks[0]).toHaveAttribute(
      "href",
      "https://memory-book-mu-pearl.vercel.app/"
    );
    expect(githubLinks[0]).toHaveAttribute(
      "href",
      "https://github.com/Mateus97lima/memory-book"
    );

    expect(demoLinks[1]).toHaveAttribute(
      "href",
      "https://mateus97limateacherraabe.vercel.app/"
    );
    expect(githubLinks[1]).toHaveAttribute(
      "href",
      "https://github.com/Mateus97lima/teacher-raabe"
    );
  });

  it("opens and closes project preview modal via Escape", () => {
    const sector = PORTFOLIO_DATA.sectors.find((s) => s.id === "projetos")!;
    render(<ProjectsSection projects={PORTFOLIO_DATA.projects} sector={sector} />);

    const previewButtons = screen.getAllByRole("button", { name: /Ver Prévia/i });
    fireEvent.click(previewButtons[0]);

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("moves focus to close button on open and restores focus on close", () => {
    const sector = PORTFOLIO_DATA.sectors.find((s) => s.id === "projetos")!;
    render(<ProjectsSection projects={PORTFOLIO_DATA.projects} sector={sector} />);

    const trigger = screen.getAllByRole("button", { name: /Ver Prévia/i })[0];
    trigger.focus();
    fireEvent.click(trigger);

    const closeBtn = screen.getByRole("button", {
      name: /Fechar prévia do projeto/i,
    });
    expect(closeBtn).toHaveFocus();

    fireEvent.click(closeBtn);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });
});
