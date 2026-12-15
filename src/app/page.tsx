import { AboutSection } from "@/features/about";
import { ContactSection } from "@/features/contact";
import { CosmicBackdrop } from "@/features/cosmic-backdrop";
import { HeroSection } from "@/features/hero";
import { NebulaIntroGate } from "@/features/intro";
import { Footer, Navbar } from "@/features/navigation";
import { ProjectsSection } from "@/features/projects";
import { TechUniverseSection } from "@/features/technologies";
import { GalaxyDivider } from "@/shared/components/ui";
import { PORTFOLIO_DATA } from "@/shared/data/portfolio";

export default function HomePage() {
  const { profile, sectors, about, technologies, projects, contact } =
    PORTFOLIO_DATA;

  const sectorMap = {
    sobre: sectors.find((s) => s.id === "sobre") ?? sectors[1],
    tecnologias: sectors.find((s) => s.id === "tecnologias") ?? sectors[2],
    projetos: sectors.find((s) => s.id === "projetos") ?? sectors[3],
    contato: sectors.find((s) => s.id === "contato") ?? sectors[4],
  };

  return (
    <NebulaIntroGate>
      <div className="relative min-h-screen">
        <CosmicBackdrop />
        <Navbar sectors={sectors} />

        <main id="conteudo-principal" className="relative z-10">
          <HeroSection profile={profile} />
          <GalaxyDivider />
          <AboutSection about={about} sector={sectorMap.sobre} />
          <GalaxyDivider />
          <TechUniverseSection
            technologies={technologies}
            sector={sectorMap.tecnologias}
          />
          <GalaxyDivider />
          <ProjectsSection projects={projects} sector={sectorMap.projetos} />
          <GalaxyDivider />
          <ContactSection contact={contact} sector={sectorMap.contato} />
        </main>

        <Footer profile={profile} />
      </div>
    </NebulaIntroGate>
  );
}
