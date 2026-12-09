import type { EducationEntry } from './types';

/** EDUCATION, newest first. `results` show as highlighted figures on the card. */
export const education: EducationEntry[] = [
  {
    institution: 'Padma Kanya Multiple Campus, Tribhuvan University',
    qualification: 'BSc in Computer Science and Information Technology (CSIT)',
    period: '2022 – 2026',
    results: [{ label: 'Overall', value: '84.45%' }],
    detail:
      'Completed in March 2026. Coursework included machine learning, data mining and warehousing, deep learning, algorithms, and software project management.',
  },
  {
    institution: 'Herald International College',
    qualification: 'Higher Secondary Education (+2)',
    period: '2019 – 2021',
    results: [
      { label: 'Class 11 GPA', value: '3.76' },
      { label: 'Class 12 GPA', value: '3.59' },
    ],
  },
  {
    institution: 'Gyan Bhumi Secondary School',
    qualification: 'Secondary Education Examination (SEE)',
    period: '2019',
    results: [{ label: 'GPA', value: '3.95' }],
    detail: 'SEE 2019 batch.',
  },
];
