/**
 * Central profile configuration.
 * Edit this file to change contact details, availability or CV files.
 * See CONTENT_GUIDE.md for step-by-step instructions.
 */
export const profile = {
  name: 'Zyad Aoutir',
  site: 'https://aoutz.github.io',

  headline: {
    en: 'Cybersecurity, networks and applied AI.',
    fr: 'Cybersécurité, réseaux et IA appliquée.',
  },
  positioning: {
    en: 'Computer Science at EPFL · Engineering · AI · Business Transformation',
    fr: 'Informatique à l’EPFL · Ingénierie · IA · Transformation des entreprises',
  },
  introduction: {
    en: 'MSc Computer Science student at EPFL with more than two years of professional experience, from startups to large organisations. Creative, agile, flexible and resilient, I combine cybersecurity, networking and AI literacy to automate processes and make better use of data. I am looking for projects where technology concretely changes how people work and produces visible results.',
    fr: 'Étudiant en Master d’informatique à l’EPFL, avec plus de 2 ans d’expérience professionnelle, de la startup aux grandes structures. Créatif, agile, flexible et résilient, j’associe cybersécurité, réseaux et maîtrise des usages de l’IA (AI literacy) pour automatiser les processus et valoriser les données. Je recherche des projets où la technologie transforme concrètement les usages et produit des résultats visibles.',
  },

  /** The three roles shown in the homepage composition, each with where it was held. */
  perspectives: [
    { en: 'Developer', fr: 'Développeur', whereEn: 'Youloop', whereFr: 'Youloop' },
    { en: 'IT project manager', fr: 'Gestionnaire de projet informatique', whereEn: 'City of Lausanne', whereFr: 'Ville de Lausanne' },
    { en: 'Co-founder', fr: 'Cofondateur', whereEn: 'sstnettoyage', whereFr: 'sstnettoyage' },
  ],

  /**
   * Availability banner on the homepage and contact page.
   * Set `enabled: false` to hide it everywhere.
   */
  availability: {
    enabled: true,
    en: 'Seeking a six-month Master’s internship from February–March 2027.',
    fr: 'À la recherche d’un stage de master de six mois dès février–mars 2027.',
  },

  /**
   * Optional portrait. Put the file in src/assets/images/profile/
   * and write its path relative to src/assets/images, e.g. 'profile/portrait.jpg'.
   * Leave null to show the geometric composition instead.
   */
  photo: null as null | { src: string; alt: { en: string; fr: string } },

  location: { en: 'Lausanne, Switzerland', fr: 'Lausanne, Suisse' },
  email: 'zyad.aoutir@outlook.fr',

  /** Telephone is hidden by default. Set enabled: true and fill in number to publish it. */
  phone: { enabled: false, number: '' },

  /**
   * Search engines.
   * false (default): every page carries "noindex, nofollow" and robots.txt lists no sitemap,
   *   so the site stays out of Google, Bing and image search. People with the link can still visit it.
   * true: pages may be indexed. Documents (PDFs) and photos stay blocked in robots.txt either way.
   */
  indexing: false,

  /**
   * "Request" form used by items marked `visibility: on-request` (references, certificates…).
   * Visitors fill in their name, email, organisation and purpose; you then send the document yourself.
   *
   * provider:
   *   'mailto'    — no account needed. The form opens the visitor's email app with a prefilled
   *                 message addressed to you. You are notified when they press Send.
   *   'web3forms' — the request is sent directly and you receive an email. Create a free access key
   *                 at https://web3forms.com with the address that should receive requests, then paste
   *                 it in web3formsKey. (The key is designed to be public.)
   *   'formspree' — same idea with https://formspree.io: create a form, paste its id (e.g. 'xyzabcd').
   * If the chosen service has no key/id, the form falls back to 'mailto'.
   */
  requests: {
    provider: 'mailto' as 'mailto' | 'web3forms' | 'formspree',
    web3formsKey: '',
    formspreeId: '',
  },

  links: {
    linkedin: 'https://www.linkedin.com/in/zyad-aoutir',
    github: 'https://github.com/aoutz',
  },

  /**
   * CV files in /public. Download buttons only appear when the file exists.
   * Replace the PDF files to update your CV; keep the same names.
   */
  cv: {
    en: '/documents/cv/Zyad_Aoutir_CV_EN.pdf',
    fr: '/documents/cv/Zyad_Aoutir_CV_FR.pdf',
  },

  languages: [
    { name: { en: 'French', fr: 'Français' }, level: { en: 'Fluent', fr: 'Courant' } },
    { name: { en: 'English', fr: 'Anglais' }, level: { en: 'Fluent', fr: 'Courant' } },
    { name: { en: 'Arabic', fr: 'Arabe' }, level: { en: 'Fluent', fr: 'Courant' } },
    { name: { en: 'German', fr: 'Allemand' }, level: { en: 'Learning', fr: 'En apprentissage' } },
    { name: { en: 'Italian', fr: 'Italien' }, level: { en: 'Learning', fr: 'En apprentissage' } },
  ],
};
