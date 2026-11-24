export const SITE = {
  name: "Samuel Mendes",
  title: "samuel-portifolio",
  role: "CTO na OstaPechem e Full Stack Developer",
  email: "samuelmendestcsom98@gmail.com",
  phone: "+55 (48) 99983-0056",
  whatsapp: "5548999830056",
  github: "samukaadore",
  linkedin: "samuel-mendes-b20303324",
  resumeUrl: "/SAMUEL-CURRICULO-DEVA.pdf",
  education: "Engenharia de Software",
  educationStatus: "Cursando",
  ogImage: "/images/samuel-mendes.jpg",
} as const;

/** Texto da hero — reutilizado em meta tags (WhatsApp, LinkedIn, etc.) */
export const HERO_BIO = {
  before:
    "CTO na OstaPechem e desenvolvedor Full Stack especializado em React, Next.js, Node.js e TypeScript. Atualmente curso ",
  after:
    ", unindo fundamentos acadêmicos à experiência prática em produtos digitais de ponta a ponta.",
} as const;

export function getHeroBioText(): string {
  return `${HERO_BIO.before}${SITE.education}${HERO_BIO.after}`;
}

export const NAV_LINKS = [
  { href: "#work", label: "Projects" },
  { href: "#integrations", label: "Integrations" },
  { href: "#stacks", label: "Stacks" },
] as const;

export const TERMINAL_LINES = [
  "> const dev = new Developer('Samuel Mendes');",
  "> dev.stack = ['React', 'Next.js', 'Node.js', 'TypeScript'];",
  "> dev.role = 'CTO @ OstaPechem';",
  "> dev.education = 'Software Engineering (in progress)';",
  "> dev.experience = ['CTO @ OstaPechem', 'CTO @ Target Mídia Digital'];",
  "> dev.languages = ['PT (native)', 'EN (basic)'];",
  "> dev.status = 'open to new opportunities ✓';",
] as const;

export const SERVICES = [
  {
    title: "Desenvolvimento Full Stack",
    description:
      "Aplicações completas com React, Next.js no front-end e Node.js no back-end, do banco de dados à interface.",
    accent: "primary" as const,
  },
  {
    title: "Landing Pages de Conversão",
    description:
      "Páginas otimizadas para campanhas digitais, com testes A/B e integração com ferramentas de analytics.",
    accent: "secondary" as const,
  },
  {
    title: "GTM & Analytics",
    description:
      "Implementação e auditoria de Google Tag Manager, GA4 e pixels para rastreamento preciso.",
    accent: "primary" as const,
  },
  {
    title: "Integrações & APIs",
    description:
      "Conexão com CRMs, WhatsApp Business API e serviços REST para automação de fluxos.",
    accent: "tertiary" as const,
  },
] as const;
