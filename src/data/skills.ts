/**
 * The five competency categories (domains) of the "How I work" map.
 * `summary` is shown when a visitor opens the category.
 * Individual competencies live in src/content/competencies.yaml.
 */
export const domains = [
  {
    id: 'engineering',
    label: { en: 'Engineering foundations', fr: 'Fondamentaux de l’ingénierie' },
    summary: {
      en: 'Architecture, algorithms, operating systems, networks, concurrency, and the languages C, Go, Java and Kotlin.',
      fr: 'Architecture, algorithmique, systèmes d’exploitation, réseaux, concurrence, et les langages C, Go, Java et Kotlin.',
    },
  },
  {
    id: 'security',
    label: { en: 'Cybersecurity & reliability', fr: 'Cybersécurité et fiabilité' },
    summary: {
      en: 'Secure design, authentication, network diagnostics and data protection.',
      fr: 'Conception sécurisée, authentification, diagnostic réseau et protection des données.',
    },
  },
  {
    id: 'ai',
    label: { en: 'Applied AI & automation', fr: 'IA appliquée et automatisation' },
    summary: {
      en: 'Machine learning, LLMs, AI agents, agentic workflows and how to evaluate them.',
      fr: 'Apprentissage automatique, LLM, agents IA, workflows agentiques et leur évaluation.',
    },
  },
  {
    id: 'data',
    label: { en: 'Data & digital systems', fr: 'Données et systèmes numériques' },
    summary: {
      en: 'Python, SQL, APIs, ERP and CRM integration, data visualisation and analytics.',
      fr: 'Python, SQL, API, intégration ERP et CRM, visualisation et analyse de données.',
    },
  },
  {
    id: 'human',
    label: { en: 'Human & business', fr: 'Humain et entreprise' },
    summary: {
      en: 'User needs, stakeholder communication, project management and entrepreneurship.',
      fr: 'Besoins des utilisateurs, communication, gestion de projet et entrepreneuriat.',
    },
  },
] as const;

export type DomainId = (typeof domains)[number]['id'];
export const domainIds = domains.map((d) => d.id) as [DomainId, ...DomainId[]];

/** Project categories used by the project explorer. */
export const categories = [
  { id: 'ai-data', letter: 'A', label: { en: 'AI & Data', fr: 'IA et données' } },
  { id: 'software-systems', letter: 'B', label: { en: 'Software & Systems', fr: 'Logiciel et systèmes' } },
  { id: 'product-business', letter: 'C', label: { en: 'Product & Business', fr: 'Produit et entreprise' } },
  { id: 'personal-engineering', letter: 'D', label: { en: 'Personal Engineering', fr: 'Ingénierie personnelle' } },
] as const;

export type CategoryId = (typeof categories)[number]['id'];
export const categoryIds = categories.map((c) => c.id) as [CategoryId, ...CategoryId[]];
