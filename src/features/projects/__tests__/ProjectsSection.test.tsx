import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ProjectsSection } from "@/features/projects";
import { PORTFOLIO_DATA } from "@/shared/data/portfolio";
import type { ProjectItem } from "@/shared/types/portfolio";

afterEach(() => {
  cleanup();
});

const MODAL_FIXTURE_PROJECTS: ProjectItem[] = [
  {
    id: "preview-fixture",
    title: "Projeto Sem URL",
    subtitle: "Teste de Modal",
    description: "Projeto de teste para validar abertura e acessibilidade do modal.",
    technologies: ["React", "TypeScript"],
    previewAccent: "nebula",
    isTemplate: true,
  },
];

describe("ProjectsSection", () => {
  it("renders external Prévia and GitHub links for configured projects", () => {
    const sector = PORTFOLIO_DATA.sectors.find((s) => s.id === "projetos")!;
    render(<ProjectsSection projects={PORTFOLIO_DATA.projects} sector={sector} />);

    const demoLinks = screen.getAllByRole("link", { name: /^Prévia$/i });
    const githubLinks = screen.getAllByRole("link", { name: /^GitHub$/i });

    expect(demoLinks).toHaveLength(3);
    expect(githubLinks).toHaveLength(3);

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

    expect(demoLinks[2]).toHaveAttribute(
      "href",
      "https://adopt-a-friend-chi.vercel.app/"
    );
    expect(githubLinks[2]).toHaveAttribute(
      "href",
      "https://github.com/Mateus97lima/Adopt-a-Friend"
    );
  });

  it("opens and closes project preview modal via Escape", () => {
    const sector = PORTFOLIO_DATA.sectors.find((s) => s.id === "projetos")!;
    render(<ProjectsSection projects={MODAL_FIXTURE_PROJECTS} sector={sector} />);

    const previewButtons = screen.getAllByRole("button", { name: /Ver Prévia/i });
    fireEvent.click(previewButtons[0]);

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("moves focus to close button on open and restores focus on close", () => {
    const sector = PORTFOLIO_DATA.sectors.find((s) => s.id === "projetos")!;
    render(<ProjectsSection projects={MODAL_FIXTURE_PROJECTS} sector={sector} />);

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
