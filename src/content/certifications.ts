import type { Certification, CertificationGroup } from './types';
import { pic } from './images';

/**
 * CERTIFICATIONS, shown in groups (in the order of `certificationGroups`).
 *
 * - `credential`: a public verification URL, if the issuer has one.
 * - `image`: a photo or scan of the certificate (export it with
 *   scripts/export-image.py into certificates/, then use pic()).
 */
export const certificationGroups: { name: CertificationGroup; icon: string }[] = [
  { name: 'Internships and programmes', icon: 'briefcase' },
  { name: 'Data science and machine learning', icon: 'brain' },
  { name: 'Research', icon: 'microscope' },
];

export const certifications: Certification[] = [
  {
    title: 'Internship Certificate: AI/ML Developer Intern',
    issuer: 'Omway Technologies',
    group: 'Internships and programmes',
    date: 'Sep 2025',
    summary:
      'Confirms the AI/ML developer internship from 25 Jestha to 31 Bhadra 2082 (June to September 2025), signed by the company’s CEO.',
    image: pic('certificates/omway-internship', 'Omway Technologies internship certificate for Kopila Devkota, AI/ML Developer Intern.'),
  },
  {
    title: 'Certificate of Internship: Nobel Fundamentals Program',
    issuer: 'Nobel Learning PBC',
    group: 'Internships and programmes',
    date: 'Aug 30, 2025',
    summary:
      '90-hour international learner-to-leader programme. Courses taken: Introduction to Web Design, Pitch and Presentation, Basics of Internet Troubleshooting and Communication, Leadership. Course led: Pitch and Presentation.',
    image: pic('certificates/nobel-fundamentals', 'Nobel certificate of internship for Kopila Devkota, 90-hour Fundamentals Program.'),
  },
  {
    title: 'Intro to Machine Learning',
    issuer: 'Kaggle Learn',
    group: 'Data science and machine learning',
    date: 'May 16, 2024',
    summary: 'Decision trees and random forests in scikit-learn, model validation, and underfitting versus overfitting.',
    credential: 'https://www.kaggle.com/learn/certification/kopiladevkota/intro-to-machine-learning',
    image: pic('certificates/kaggle-intro-ml', 'Kaggle certificate of completion for Kopila Devkota, Intro to Machine Learning.'),
  },
  {
    title: 'Pandas',
    issuer: 'Kaggle Learn',
    group: 'Data science and machine learning',
    date: 'May 2024',
    summary: 'Selecting, grouping, sorting, combining and cleaning tabular data with pandas.',
    credential: 'https://www.kaggle.com/learn/certification/kopiladevkota/pandas',
  },
  {
    title: 'Intro to Programming',
    issuer: 'Kaggle Learn',
    group: 'Data science and machine learning',
    date: 'May 2024',
    summary: 'Python fundamentals: functions, data types, conditions and lists.',
    credential: 'https://www.kaggle.com/learn/certification/kopiladevkota/intro-to-programming',
  },
  {
    title: 'Machine Learning',
    issuer: 'Analytics Vidhya',
    group: 'Data science and machine learning',
  },
  {
    title: 'Natural Language Processing',
    issuer: 'Analytics Vidhya',
    group: 'Data science and machine learning',
  },
  {
    title: '2-Day Workshop on Research Writing',
    issuer: 'CAIR-Nepal',
    group: 'Research',
    date: 'Feb 1–2, 2025',
    summary: 'A two-day workshop on structuring and writing research, run by CAIR-Nepal.',
    credential: 'https://verify.cair-nepal.org',
    credentialLabel: 'Verify at verify.cair-nepal.org',
    certificateId: 'CERT-20250202-0001-4841B2',
    image: pic('certificates/cair-research-writing', 'CAIR-Nepal certificate of completion for Kopila Devkota, 2-Day Workshop on Research Writing.'),
  },
];
