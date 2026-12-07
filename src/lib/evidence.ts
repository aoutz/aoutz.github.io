/** Human-readable names for evidence types. */
export const evidenceLabels = {
  'employment-certificate': { en: 'Employment certificate', fr: 'Certificat de travail' },
  'professional-reference': { en: 'Professional reference', fr: 'Référence professionnelle' },
  'official-website': { en: 'Official website', fr: 'Site officiel' },
  'project-report': { en: 'Project report', fr: 'Rapport de projet' },
  'academic-publication': { en: 'Academic publication', fr: 'Publication académique' },
  diploma: { en: 'Diploma', fr: 'Diplôme' },
  award: { en: 'Award', fr: 'Distinction' },
  presentation: { en: 'Presentation', fr: 'Présentation' },
  'demo-video': { en: 'Demonstration video', fr: 'Vidéo de démonstration' },
  'source-code': { en: 'Source code', fr: 'Code source' },
  'project-website': { en: 'Project website', fr: 'Site du projet' },
  'external-link': { en: 'Link', fr: 'Lien' },
} as const;
export type EvidenceType = keyof typeof evidenceLabels;
