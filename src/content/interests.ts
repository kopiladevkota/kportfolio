import type { Interest } from './types';

/** RESEARCH INTERESTS. Each one should point to work that shows it. */
export const interests: Interest[] = [
  {
    title: 'Grounded and verifiable retrieval',
    body: 'How retrieval-augmented systems can show their sources at the right granularity (a timestamp, a page, a passage) and decline cleanly when the source is silent.',
    evidence: { label: 'Intellexa', href: '#work-intellexa' },
  },
  {
    title: 'Reliability of agentic systems',
    body: 'Failure modes in multi-step LLM pipelines: tool-choice errors, cascading failures and cost. I am interested in evaluation and observability that make agents safe to automate with.',
    evidence: {
      label: 'AI Agents & Automation (article)',
      href: 'https://medium.com/@kopiladevkota7/ai-agents-automation-the-messy-reality-nobody-talks-about-40a8f3706206',
    },
  },
  {
    title: 'Explainable machine learning for non-specialists',
    body: 'Turning feature attributions such as SHAP values into explanations that an analyst or manager can act on, and testing whether LLM-written summaries stay faithful to the numbers.',
    evidence: { label: 'AutoML Agent', href: '#work-automl-agent' },
  },
  {
    title: 'Trustworthy AI for health information',
    body: 'Keeping medical question answering inside an approved evidence base, and making the limits of an assistant clear to the person asking.',
    evidence: { label: 'Medical RAG Chatbot', href: '#work-medical-chatbot' },
  },
];
