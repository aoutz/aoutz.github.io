/**
 * Central profile configuration.
 * Edit this file to change contact details, availability or CV files.
 * See CONTENT_GUIDE.md for step-by-step instructions.
 */
export const profile = {
  name: 'Zyad Aoutir',
  site: 'https://aoutz.github.io',

  headline: {
    en: 'Technology with a visible impact.',
    fr: 'Une technologie à l’impact visible.',
  },
  positioning: {
    en: 'Computer Science at EPFL · Engineering · AI · Business Transformation',
    fr: 'Informatique à l’EPFL · Ingénierie · IA · Transformation des entreprises',
  },
  introduction: {
    en: 'I see technology from three perspectives: as a developer who builds it, a project manager who implements it, and an entrepreneur who depends on it. I am drawn to work where technology creates meaningful change and delivers results people can see.',
    fr: 'Je vois la technologie sous trois angles : celui du développeur qui la construit, du chef de projet qui la met en place et de l’entrepreneur qui en dépend. Ce qui m’attire, ce sont les projets où la technologie change vraiment les choses et produit des résultats que l’on peut voir.',
  },

  /** The three perspectives shown in the homepage composition. */
  perspectives: [
    { en: 'Developer', fr: 'Développeur', verbEn: 'builds', verbFr: 'construit' },
    { en: 'Project manager', fr: 'Chef de projet', verbEn: 'implements', verbFr: 'met en place' },
    { en: 'Entrepreneur', fr: 'Entrepreneur', verbEn: 'depends on', verbFr: 'dépend de' },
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
