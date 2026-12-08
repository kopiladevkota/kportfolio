import type { Article } from './types';

/**
 * WRITING: a curated selection, not every post. Summaries are written for
 * this site; the full articles live on Medium.
 */
export const writingProfile = 'https://medium.com/@kopiladevkota7';

export const articles: Article[] = [
  {
    title: 'Building AutoML Agent: A Journey of Code, Community, and Impact',
    date: 'August 2026',
    isoDate: '2026-08-02',
    summary:
      'How the fellowship project came together, why the LLM layer needed a deterministic fallback, and what time-boxing a Celery migration taught me about scope.',
    href: 'https://medium.com/@kopiladevkota7/building-automl-agent-a-journey-of-code-community-and-impact-d1aaa37bddd1',
  },
  {
    title: 'AI Agents & Automation: The Messy Reality Nobody Talks About',
    date: 'July 2026',
    isoDate: '2026-07-15',
    summary:
      'Where agent pipelines break in practice (schema drift, hallucinated features, silent cascading failures, cost creep) and the observability and review steps that keep them honest.',
    href: 'https://medium.com/@kopiladevkota7/ai-agents-automation-the-messy-reality-nobody-talks-about-40a8f3706206',
  },
  {
    title: 'The Hidden Reason Most AI Projects Fail: It’s Not the Model, It’s the Context',
    date: 'June 2026',
    isoDate: '2026-06-14',
    summary: 'An argument that the information around a model, not the model size, decides whether a RAG or agent system is useful.',
    href: 'https://medium.com/@kopiladevkota7/the-hidden-reason-most-ai-projects-fail-its-not-the-model-it-s-the-context-68cae2f86b4a',
  },
  {
    title: 'Agentic AI Explained: How Autonomous Agents Work, Why It Matters, and What I Learned Building One',
    date: 'June 2026',
    isoDate: '2026-06-11',
    summary: 'A practical explainer on planning, tool use and memory in autonomous agents, drawn from building one.',
    href: 'https://medium.com/@kopiladevkota7/agentic-ai-explained-how-autonomous-agents-work-why-it-matters-and-what-i-learned-building-one-def219a242a3',
  },
  {
    title: 'The Zero-Click Reality: Why Your Brand Needs an AEO/GEO Strategy to Survive the AI Shift',
    date: 'June 2026',
    isoDate: '2026-06-18',
    summary: 'What answer-engine and generative-engine optimisation mean for businesses now that people read AI summaries instead of clicking links.',
    href: 'https://medium.com/@kopiladevkota7/the-zero-click-reality-why-your-brand-needs-an-aeo-geo-strategy-to-survive-the-ai-shift-2e97cfa146d4',
  },
];
