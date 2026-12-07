/**
 * "Selected impact" figures on the homepage.
 * Each figure must say what it measures and whose result it is.
 * `href` is written without language prefix.
 */
export const impact = [
  {
    value: { en: '42', fr: '42' },
    unit: { en: 'vehicles', fr: 'véhicules' },
    label: { en: 'Municipal fleet digitalisation', fr: 'Numérisation d’une flotte municipale' },
    context: {
      en: 'The scope of the City of Lausanne fleet whose route and weighing data I investigated. Eight vehicles were migrated during my assignment.',
      fr: 'La taille de la flotte de la Ville de Lausanne dont j’ai étudié les données de tournées et de pesage. Huit véhicules ont été migrés pendant ma mission.',
    },
    source: { en: 'City of Lausanne', fr: 'Ville de Lausanne' },
    href: '/experience/city-of-lausanne/',
  },
  {
    value: { en: '125+', fr: '125+' },
    unit: { en: 'suppliers', fr: 'fournisseurs' },
    label: { en: 'A live local-food marketplace', fr: 'Une place de marché alimentaire locale' },
    context: {
      en: 'Suppliers integrated into the Youloop marketplace, a company-level figure. I worked on the operational software behind it as a part-time developer.',
      fr: 'Fournisseurs intégrés à la place de marché Youloop, un chiffre de l’entreprise. J’ai travaillé sur les outils opérationnels comme développeur à temps partiel.',
    },
    source: { en: 'Youloop', fr: 'Youloop' },
    href: '/experience/youloop/',
  },
  {
    value: { en: '2 → 7', fr: '2 → 7' },
    unit: { en: 'operators', fr: 'opérateurs' },
    label: { en: 'A company built from the ground up', fr: 'Une entreprise construite de A à Z' },
    context: {
      en: 'Growth of the sstnettoyage field team within about six months of founding. A company result; my part was the commercial and digital systems.',
      fr: 'Croissance de l’équipe de terrain de sstnettoyage en six mois environ. Un résultat de l’entreprise ; ma part, ce sont les systèmes commerciaux et numériques.',
    },
    source: { en: 'sstnettoyage', fr: 'sstnettoyage' },
    href: '/experience/sstnettoyage/',
  },
  {
    value: { en: '96–99%', fr: '96–99 %' },
    unit: { en: 'navigation success', fr: 'de réussite' },
    label: { en: 'Embodied AI experiments', fr: 'Expériences en IA incarnée' },
    context: {
      en: 'Success of trained navigation agents in the simulated conditions I tested. It does not imply the same performance in other environments.',
      fr: 'Réussite des agents de navigation entraînés dans les conditions simulées testées. Cela ne préjuge pas des performances dans d’autres environnements.',
    },
    source: { en: 'Embodied AI', fr: 'IA incarnée' },
    href: '/projects/embodied-ai-navigation/',
  },
];
