import type { ExperienceEntry } from './types';

/**
 * EXPERIENCE, newest first. Shown as a timeline.
 * To add a role, copy an entry and edit it. `points` and `link` are optional.
 */
export const experience: ExperienceEntry[] = [
  {
    organisation: 'Code Like Her Fellowship, Code Rush',
    role: 'Fellow',
    period: '2026',
    location: 'Kathmandu',
    kind: 'fellowship',
    summary:
      'An intensive fellowship run by Code Rush for women in technology in Nepal, with mentored, deadline-driven project work.',
    points: [
      'Designed and built AutoML Agent end to end: Django REST API, Celery and Redis task queue, scikit-learn and SHAP pipeline, and a React and TypeScript dashboard.',
      'Moved model training from a synchronous endpoint to queued Celery jobs mid-project, keeping the old endpoint live as a fallback while the migration settled.',
      'Presented the project in a technical review and published a write-up of the build.',
    ],
    link: {
      label: 'Read the write-up',
      href: 'https://medium.com/@kopiladevkota7/building-automl-agent-a-journey-of-code-community-and-impact-d1aaa37bddd1',
    },
  },
  {
    organisation: 'Omway Technologies',
    role: 'AI/ML Developer Intern',
    period: 'May – Sep 2025',
    location: 'Kathmandu',
    kind: 'internship',
    summary:
      'Built retrieval-augmented generation for a medical question-answering assistant, from document ingestion to the user interface.',
    points: [
      'Developed a medical RAG chatbot on Pinecone and Groq-hosted Llama models, grounded in a reference text.',
      'Designed a formal, responsive interface suited to a clinical setting and wired it to a Flask back end.',
    ],
  },
];

/**
 * Internships mentioned without full details. Move one into `experience`
 * above once you add its role title, dates and a short summary.
 */
export const otherInternships = {
  organisations: ['Advanced Autonomics', 'Quasar Technology'],
  note: 'Further internships covered multi-agent orchestration, classical machine learning and full-stack deployment.',
};
