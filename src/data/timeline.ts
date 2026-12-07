/**
 * Personal timeline on the About page.
 * Only add entries with dates you are sure of.
 * `href` is optional and written without language prefix.
 */
export const timeline: { when: { en: string; fr: string }; text: { en: string; fr: string }; href?: string }[] = [
  {
    when: { en: 'Before EPFL', fr: 'Avant l’EPFL' },
    text: { en: 'Twelve years of theatre at the French Institute in Meknès.', fr: 'Douze ans de théâtre à l’Institut français de Meknès.' },
    href: '/about/#theatre',
  },
  {
    when: { en: '2020', fr: '2020' },
    text: { en: 'At 16, I design and weld the chassis of an electric vehicle prototype.', fr: 'À 16 ans, je conçois et soude le châssis d’un prototype de véhicule électrique.' },
    href: '/projects/electric-vehicle-prototype/',
  },
  {
    when: { en: '2021', fr: '2021' },
    text: { en: 'Preparatory programme (CMS) at EPFL.', fr: 'Cours de mathématiques spéciales (CMS) à l’EPFL.' },
  },
  {
    when: { en: '2022', fr: '2022' },
    text: { en: 'BSc in Computer Science at EPFL.', fr: 'Bachelor en informatique à l’EPFL.' },
  },
  {
    when: { en: '2024', fr: '2024' },
    text: { en: 'Our Android app wins EPFL Battle of the Apps. I join Youloop as a developer.', fr: 'Notre application Android remporte la Battle of the Apps de l’EPFL. Je rejoins Youloop comme développeur.' },
    href: '/projects/android-service-marketplace/',
  },
  {
    when: { en: '2025', fr: '2025' },
    text: { en: 'MSc in Computer Science at EPFL. IT project manager at the City of Lausanne.', fr: 'Master en informatique à l’EPFL. Gestionnaire de projet informatique à la Ville de Lausanne.' },
    href: '/experience/city-of-lausanne/',
  },
  {
    when: { en: '2026', fr: '2026' },
    text: { en: 'I co-found sstnettoyage and become a Regional Innovation Ambassador for AIR+.', fr: 'Je cofonde sstnettoyage et deviens ambassadeur régional de l’innovation pour AIR+.' },
    href: '/experience/sstnettoyage/',
  },
];
