import type { Link } from './types';

/**
 * Who you are: used by the hero, About and Contact sections.
 */
export const profile = {
  name: 'Kopila Devkota',
  role: 'AI/ML engineer',
  location: 'Kathmandu, Nepal',
  timezone: 'UTC+05:45',
  email: 'kopiladevkota7@gmail.com',
  /** Only shown when `showPhone` is true in site.config.ts. */
  phone: '+977 9840437091',

  /** The sentence under your name in the hero. */
  standfirst:
    'I build machine-learning systems people can check: assistants that answer from their sources, agents that know when to look things up, and AutoML pipelines that explain the models they train.',

  photo: {
    src: '/images/kopila-devkota',
    width: 368,
    height: 460,
    alt: 'Portrait of Kopila Devkota in a navy blazer, arms folded, against a warm studio backdrop.',
  },

  /** About section. Each string is one paragraph. */
  about: [
    'I am an AI/ML engineer in Kathmandu and a final-year BSc CSIT student at Padma Kanya Multiple Campus. Most of what I build sits where language models meet data that someone needs to trust: a medical reference book, a two-hour lecture, a churn spreadsheet headed for a business review.',
    'My route there was hands-on. Internships at Omway Technologies, Advanced Autonomics and Quasar Technology put me on retrieval-augmented chatbots, multi-agent orchestration, classical machine learning and full-stack delivery. Through the Code Like Her Fellowship I built AutoML Agent, a platform that takes a raw CSV to a tuned, explained model and writes up what it found in plain language.',
    'The thread running through the work is accountability. A retrieval system should show where an answer came from; a trained model should come with the features that drive it; an agent pipeline should keep working, and say so, when a third-party API fails. I write about these trade-offs on Medium, and I am looking for teams and research groups that care about the same things.',
  ],

  /** Short facts shown in the margin beside the About text. */
  facts: [
    { term: 'Based in', value: 'Kathmandu, Nepal' },
    { term: 'Studying', value: 'BSc CSIT, Padma Kanya Multiple Campus, Tribhuvan University' },
    { term: 'Focus', value: 'Retrieval-augmented generation, LangGraph agents, explainable AutoML, applied analytics' },
    { term: 'Programming languages', value: 'Python, TypeScript, SQL' },
  ],

  socials: [
    { label: 'GitHub', href: 'https://github.com/kopiladevkota' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kopila-devkota-830236269/' },
    { label: 'Medium', href: 'https://medium.com/@kopiladevkota7' },
    { label: 'Kaggle', href: 'https://www.kaggle.com/kopiladevkota' },
  ] satisfies Link[],

  /**
   * Figure 1 in the hero: the stages of your work. Each stage links to the
   * project (by id from projects.ts) that best demonstrates it.
   */
  workflow: [
    { stage: 'Data', detail: 'pandas, Plotly and Streamlit analysis', project: 'olympics' },
    { stage: 'Models', detail: 'scikit-learn, feature vectors, similarity', project: 'movie-recommender' },
    { stage: 'Retrieval', detail: 'Chroma, Pinecone and MMR search', project: 'intellexa' },
    { stage: 'Agents', detail: 'LangGraph tools, routing and memory', project: 'youtube-assistant' },
    { stage: 'Explanation', detail: 'SHAP and plain-language model reports', project: 'automl-agent' },
  ],
};
