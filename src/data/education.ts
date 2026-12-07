/**
 * Education timeline (About page).
 * Diploma and transcript links are optional and empty by default:
 * only add a file after you have decided to make it public (see CONTENT_GUIDE.md, "Privacy").
 */
export interface EducationEntry {
  institution: string;
  url: string;
  degree: { en: string; fr: string };
  period: string;
  results: { course: { en: string; fr: string }; grade: string }[];
  /** Optional public documents, e.g. '/documents/awards/diploma.pdf'. */
  diploma?: string;
  transcript?: string;
}

export const education: EducationEntry[] = [
  {
    institution: 'EPFL',
    url: 'https://www.epfl.ch/',
    degree: { en: 'MSc Computer Science', fr: 'Master en informatique' },
    period: '2025 – ',
    results: [],
  },
  {
    institution: 'EPFL',
    url: 'https://www.epfl.ch/',
    degree: { en: 'BSc Computer Science', fr: 'Bachelor en informatique' },
    period: '2022 – 2025',
    results: [],
  },
  {
    institution: 'EPFL',
    url: 'https://www.epfl.ch/',
    degree: { en: 'CMS Preparatory Programme', fr: 'Cours de mathématiques spéciales (CMS)' },
    period: '2021 – 2022',
    results: [],
  },
];
