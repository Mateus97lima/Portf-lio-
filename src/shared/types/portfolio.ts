export type GalaxySectorId =
  | "inicio"
  | "sobre"
  | "tecnologias"
  | "projetos"
  | "contato";

export interface GalaxySectorNavItem {
  id: GalaxySectorId;
  label: string;
  sectorCode: string;
  subtitle: string;
}

export interface OwnerProfile {
  /** Nome exibido no Hero e metadados. Substitua pelo seu nome real. */
  name: string;
  /** Título profissional principal. */
  role: string;
  /** Frase curta de destaque abaixo do título. */
  headline: string;
  /** Breve apresentação pessoal para a seção Início. */
  intro: string;
  /** Status atual de disponibilidade (opcional). */
  availabilityLabel: string;
  /** Caminho da foto de perfil (ex: /images/profile-avatar.png). */
  avatarUrl?: string;
  /** Texto alternativo acessível para a foto de perfil. */
  avatarAlt?: string;
  /** Indica se os dados ainda são modelos para preenchimento. */
  isTemplate: boolean;
}

export interface JourneyChapter {
  id: string;
  phase: string;
  title: string;
  description: string;
}

export interface AboutContent {
  title: string;
  lead: string;
  paragraphs: string[];
  highlights: string[];
  chapters: JourneyChapter[];
}

export type TechCategory = "frontend" | "backend" | "database" | "tooling";

export type TechIconKey =
  | "javascript"
  | "typescript"
  | "react"
  | "nextjs"
  | "nodejs"
  | "nestjs"
  | "express"
  | "html"
  | "css"
  | "sass"
  | "tailwind"
  | "postgresql"
  | "mongodb"
  | "git";

export interface TechnologyItem {
  id: string;
  name: string;
  iconKey: TechIconKey;
  category: TechCategory;
  /** Anel orbital na visualização em constelação (1 = interno, 2 = médio, 3 = externo). */
  orbitRing: 1 | 2 | 3;
  /** Ângulo inicial em graus para distribuição na constelação. */
  angleDeg: number;
  /** Cor de brilho característica da tecnologia em hexadecimal. */
  glowColor: string;
  /** Breve descrição de uso no ecossistema. */
  summary: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  /** Caminho de imagem em /public ou gradiente de prévia quando ausente. */
  previewImage?: string;
  previewAccent: "nebula" | "aurora" | "quasar";
  /** URL externa de demonstração (se configurada). */
  demoUrl?: string;
  /** URL do repositório no GitHub (se configurada). */
  githubUrl?: string;
  /** Marca se o card é um template aguardando preenchimento real do proprietário. */
  isTemplate?: boolean;
}

export interface ContactChannel {
  id: "email" | "github" | "linkedin";
  label: string;
  value: string;
  href: string;
  helperText: string;
}

export interface ContactContent {
  title: string;
  description: string;
  email: string;
  channels: ContactChannel[];
}

export interface PortfolioData {
  profile: OwnerProfile;
  sectors: GalaxySectorNavItem[];
  about: AboutContent;
  technologies: TechnologyItem[];
  projects: ProjectItem[];
  contact: ContactContent;
}
