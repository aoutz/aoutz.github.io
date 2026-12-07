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
      en: 'How software is built to work: architecture, algorithms, operating systems, networks and concurrency.',
      fr: 'Comment un logiciel est construit pour fonctionner : architecture, algorithmique, systèmes d’exploitation, réseaux et concurrence.',
    },
  },
  {
    id: 'security',
    label: { en: 'Cybersecurity & reliability', fr: 'Cybersécurité et fiabilité' },
    summary: {
      en: 'Keeping systems and data trustworthy: secure design, authentication, diagnostics and testing.',
      fr: 'Garder les systèmes et les données fiables : conception sécurisée, authentification, diagnostic et tests.',
    },
  },
  {
    id: 'ai',
    label: { en: 'Applied AI & automation', fr: 'IA appliquée et automatisation' },
    summary: {
      en: 'From trained models to LLM agents and automated workflows, and how to evaluate what they really do.',
      fr: 'Des modèles entraînés aux agents LLM et aux processus automatisés, et la manière d’évaluer ce qu’ils font vraiment.',
    },
  },
  {
    id: 'data',
    label: { en: 'Data & digital systems', fr: 'Données et systèmes numériques' },
    summary: {
      en: 'Turning operational data into working tools: Python, SQL, APIs, ERP and CRM integration, analytics.',
      fr: 'Transformer des données opérationnelles en outils concrets : Python, SQL, API, intégration ERP et CRM, analyse.',
    },
  },
  {
    id: 'human',
    label: { en: 'Human & business', fr: 'Humain et entreprise' },
    summary: {
      en: 'Working with people: understanding needs, communicating, running projects and building a company.',
      fr: 'Travailler avec les autres : comprendre les besoins, communiquer, mener des projets et construire une entreprise.',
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
