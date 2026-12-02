export const languages = { es: 'ES', ca: 'CA', en: 'EN' } as const;
export type Lang = keyof typeof languages;
export type Localized = Record<Lang, string>;

/** Devuelve el texto en el idioma pedido (los strings sueltos son iguales en todos). */
export function pick(value: string | Localized, lang: Lang): string {
  return typeof value === 'string' ? value : value[lang];
}

// Segmento de la URL de los proyectos en cada idioma.
const projectSegment: Record<Lang, string> = { es: 'proyectos', ca: 'projectes', en: 'projects' };

/** Raíz del idioma: `/`, `/ca/` o `/en/`. */
export function homePath(lang: Lang): string {
  return lang === 'es' ? '/' : `/${lang}/`;
}

/** Página de un proyecto en un idioma: `/proyectos/foroplus/`, `/ca/projectes/foroplus/`... */
export function projectPath(lang: Lang, slug: string): string {
  return `${homePath(lang)}${projectSegment[lang]}/${slug}/`;
}

export const ui = {
  es: {
    title: 'Albert Domènech — Backend & AI Developer',
    desc: 'Albert Domènech — desarrollador backend e IA aplicada: APIs, integraciones, RAG y agentes. Una plataforma de agentes en uso en una empresa industrial, una app Android con más de 500 usuarios y software en producción para clientes.',
    ogDesc: 'Desarrollador backend e IA aplicada: APIs, integraciones, RAG y agentes. Una plataforma de agentes en uso en una empresa industrial y software en producción para clientes.',
    twDesc: 'Backend e IA aplicada: APIs, integraciones, RAG y agentes.',
    navLabel: 'Navegación principal',
    logoLabel: 'Albert Domènech — inicio',
    navSkills: 'Skills',
    navProjects: 'Proyectos',
    navContact: 'Contacto',
    heroRole: 'Desarrollador backend e IA aplicada: APIs, integraciones, RAG y agentes.',
    heroBio: 'Construyo producto de principio a fin dirigiendo agentes de IA y revisando cada línea. Ahora, en prácticas, desarrollo la plataforma de agentes de IA que usan los proyectistas de una empresa industrial dentro de Autodesk Inventor. Antes, una app Android con más de 500 usuarios y software a medida en producción para clientes reales. Me mueve la IA, la automatización y crear cosas que de verdad funcionan.',
    heroCta: 'Ver proyectos',
    cv: 'Descargar CV',
    skillsLabel: 'Skills',
    g1: 'Principal',
    g2: 'IA & Backend',
    g3: 'Frontend & DevOps',
    mcp: 'Servidores MCP',
    ovh: 'Deploy OVH',
    projectsLabel: 'Proyectos',
    closed: 'Código cerrado',
    allProjects: 'Todos los proyectos',
    factRole: 'Papel',
    factPeriod: 'Cuándo',
    factStack: 'Tecnologías',
    factLinks: 'Enlaces',
    nextProject: 'Siguiente proyecto',
    contactLabel: 'Contacto',
    linkedin: 'Albert Domènech en LinkedIn',
    noteMain: '(perfil principal)',
    noteForo: '(ForoPlus)',
  },
  ca: {
    title: 'Albert Domènech — Desenvolupador backend i IA',
    desc: "Albert Domènech — desenvolupador backend i IA aplicada: APIs, integracions, RAG i agents. Una plataforma d'agents en ús en una empresa industrial, una app Android amb més de 500 usuaris i programari en producció per a clients.",
    ogDesc: "Desenvolupador backend i IA aplicada: APIs, integracions, RAG i agents. Una plataforma d'agents en ús en una empresa industrial i programari en producció per a clients.",
    twDesc: 'Backend i IA aplicada: APIs, integracions, RAG i agents.',
    navLabel: 'Navegació principal',
    logoLabel: 'Albert Domènech — inici',
    navSkills: 'Habilitats',
    navProjects: 'Projectes',
    navContact: 'Contacte',
    heroRole: 'Desenvolupador backend i IA aplicada: APIs, integracions, RAG i agents.',
    heroBio: "Construeixo producte de principi a fi dirigint agents d'IA i revisant cada línia. Ara, de pràctiques, desenvolupo la plataforma d'agents d'IA que fan servir els projectistes d'una empresa industrial dins d'Autodesk Inventor. Abans, una app Android amb més de 500 usuaris i programari a mida en producció per a clients reals. Em mou la IA, l'automatització i crear coses que de debò funcionen.",
    heroCta: 'Veure projectes',
    cv: 'Descarregar CV',
    skillsLabel: 'Habilitats',
    g1: 'Principal',
    g2: 'IA i Backend',
    g3: 'Frontend i DevOps',
    mcp: 'Servidors MCP',
    ovh: 'Desplegament OVH',
    projectsLabel: 'Projectes',
    closed: 'Codi tancat',
    allProjects: 'Tots els projectes',
    factRole: 'Paper',
    factPeriod: 'Quan',
    factStack: 'Tecnologies',
    factLinks: 'Enllaços',
    nextProject: 'Projecte següent',
    contactLabel: 'Contacte',
    linkedin: 'Albert Domènech a LinkedIn',
    noteMain: '(perfil principal)',
    noteForo: '(ForoPlus)',
  },
  en: {
    title: 'Albert Domènech — Backend & AI Developer',
    desc: 'Albert Domènech — backend & applied AI developer: APIs, integrations, RAG and agents. An agents platform in daily use at an industrial company, an Android app with 500+ users and software running in production for clients.',
    ogDesc: 'Backend & applied AI developer: APIs, integrations, RAG and agents. An agents platform in daily use at an industrial company and software running in production for clients.',
    twDesc: 'Backend & applied AI: APIs, integrations, RAG and agents.',
    navLabel: 'Main navigation',
    logoLabel: 'Albert Domènech — home',
    navSkills: 'Skills',
    navProjects: 'Projects',
    navContact: 'Contact',
    heroRole: 'Backend & applied AI developer: APIs, integrations, RAG and agents.',
    heroBio: "I build products end to end by directing AI agents and reviewing every line. Right now, as an intern, I'm building the AI agents platform that the design engineers of an industrial company use inside Autodesk Inventor. Before that, an Android app with 500+ users and custom software running in production for real clients. I'm driven by AI, automation, and shipping things that actually work.",
    heroCta: 'View projects',
    cv: 'Download CV',
    skillsLabel: 'Skills',
    g1: 'Core',
    g2: 'AI & Backend',
    g3: 'Frontend & DevOps',
    mcp: 'MCP servers',
    ovh: 'OVH deploy',
    projectsLabel: 'Projects',
    closed: 'Closed source',
    allProjects: 'All projects',
    factRole: 'Role',
    factPeriod: 'When',
    factStack: 'Stack',
    factLinks: 'Links',
    nextProject: 'Next project',
    contactLabel: 'Contact',
    linkedin: 'Albert Domènech on LinkedIn',
    noteMain: '(main profile)',
    noteForo: '(ForoPlus)',
  },
} as const satisfies Record<Lang, Record<string, string>>;
