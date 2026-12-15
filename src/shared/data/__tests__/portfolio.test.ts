import { describe, expect, it } from "vitest";
import { PORTFOLIO_DATA } from "@/shared/data/portfolio";

const REQUIRED_TECHNOLOGIES = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "NestJS",
  "Express",
  "HTML",
  "CSS",
  "Sass",
  "Tailwind CSS",
  "PostgreSQL",
  "MongoDB",
  "Git e GitHub",
];

describe("PORTFOLIO_DATA integrity", () => {
  it("contains all 14 required technologies", () => {
    const names = PORTFOLIO_DATA.technologies.map((tech) => tech.name);
    expect(names).toHaveLength(14);
    for (const required of REQUIRED_TECHNOLOGIES) {
      expect(names).toContain(required);
    }
  });

  it("defines all five navigation sectors", () => {
    const sectorIds = PORTFOLIO_DATA.sectors.map((sector) => sector.id);
    expect(sectorIds).toEqual([
      "inicio",
      "sobre",
      "tecnologias",
      "projetos",
      "contato",
    ]);
  });

  it("marks template owner data clearly until real details are added", () => {
    expect(PORTFOLIO_DATA.profile.isTemplate).toBe(true);
    expect(PORTFOLIO_DATA.projects.length).toBeGreaterThan(0);
  });
});
