import { pic } from './images';
import type { Article } from './types';

/**
 * BLOG: every article from https://medium.com/@kopiladevkota7, newest first.
 *
 * On the live site the blog also checks your Medium feed (through the small
 * function in functions/api/medium.js) and adds any newer post automatically.
 * Adding a post here as well gives it a summary and a locally hosted cover.
 * Summaries are written for this site; the full articles live on Medium.
 */
export const articles: Article[] = [
  {
    title: 'Building AutoML Agent: A Journey of Code, Community, and Impact',
    date: 'Aug 2, 2026',
    isoDate: '2026-08-02',
    summary:
      'How the Code Like Her project came together, why the LLM layer needed a deterministic fallback, and what time-boxing a Celery migration taught me about scope.',
    href: 'https://medium.com/@kopiladevkota7/building-automl-agent-a-journey-of-code-community-and-impact-d1aaa37bddd1',
    topic: 'AI engineering',
    tags: ['MLOps', 'AI agents', 'GenAI'],
    cover: pic('blog/automl-agent', 'AutoML Agent cover: a dashboard of projects, datasets, models and predictions beside a friendly robot.'),
  },
  {
    title: 'AI Agents & Automation: The Messy Reality Nobody Talks About',
    date: 'Jul 15, 2026',
    isoDate: '2026-07-15',
    summary:
      'Where agent pipelines break in practice (schema drift, hallucinated features, silent cascading failures, cost creep) and the observability and review steps that keep them honest.',
    href: 'https://medium.com/@kopiladevkota7/ai-agents-automation-the-messy-reality-nobody-talks-about-40a8f3706206',
    topic: 'AI agents',
    tags: ['Agentic AI', 'MLOps'],
    cover: pic('blog/agents-messy-reality', 'Cover: an engineer at a laptop in front of an AI agent workflow, with lists of what works and what breaks.'),
  },
  {
    title: 'AI Visibility for Seasonal Irish Businesses: Pubs, Hotels, and Tourism Operators’ Guide',
    date: 'Jun 25, 2026',
    isoDate: '2026-06-25T14:20',
    summary:
      'A guide for Irish pubs, hotels and tourism operators on staying recommended by AI assistants through the off-season, not just in summer.',
    href: 'https://medium.com/@kopiladevkota7/ai-visibility-for-seasonal-irish-businesses-pubs-hotels-and-tourism-operators-guide-to-e66958167e93',
    topic: 'AI search (AEO/GEO)',
    tags: ['AEO', 'GEO', 'SEO'],
    cover: pic('blog/irish-ai-visibility', 'Cover: an Irish coastal pub at dusk with a phone showing an AI assistant recommending it.'),
  },
  {
    title: 'The 90-Day AI Visibility Roadmap',
    date: 'Jun 25, 2026',
    isoDate: '2026-06-25T13:42',
    summary:
      'A three-phase plan for moving a business from invisible to cited in AI answers: fix the foundations, build the right signals, then measure and adjust.',
    href: 'https://medium.com/@kopiladevkota7/the-90-day-ai-visibility-roadmap-86e55a31df87',
    topic: 'AI search (AEO/GEO)',
    tags: ['AEO', 'GEO'],
    cover: pic('blog/90-day-roadmap', 'Cover: a team at laptops beside an AI visibility dashboard, with a three-step 90-day timeline.'),
  },
  {
    title: 'The Invisible Brand Paradox',
    date: 'Jun 24, 2026',
    isoDate: '2026-06-24',
    summary:
      'A story-led look at why established brands go missing from AI answers, and a diagnose-first method for finding and closing the gaps.',
    href: 'https://medium.com/@kopiladevkota7/the-invisible-brand-paradox-93a068c88726',
    topic: 'AI search (AEO/GEO)',
    tags: ['GEO', 'Business'],
    cover: pic('blog/invisible-brand', 'Cover: a four-stage methodology for AI visibility, from audit and roadmap to execution and live tracking.'),
  },
  {
    title: 'The Zero-Click Reality: Why Your Brand Needs an AEO/GEO Strategy to Survive the AI Shift',
    date: 'Jun 18, 2026',
    isoDate: '2026-06-18',
    summary:
      'What answer-engine and generative-engine optimisation mean for businesses now that people read AI summaries instead of clicking links.',
    href: 'https://medium.com/@kopiladevkota7/the-zero-click-reality-why-your-brand-needs-an-aeo-geo-strategy-to-survive-the-ai-shift-2e97cfa146d4',
    topic: 'AI search (AEO/GEO)',
    tags: ['AEO', 'GEO', 'Citations'],
    cover: pic('blog/zero-click', 'Cover: a person facing a glowing AI sphere surrounded by answers from AI assistants.'),
  },
  {
    title: 'The Hidden Reason Most AI Projects Fail: It’s Not the Model, It’s the Context',
    date: 'Jun 14, 2026',
    isoDate: '2026-06-14',
    summary:
      'An argument that the information around a model, from clean data to retrieval and context engineering, decides whether a RAG or agent system is useful.',
    href: 'https://medium.com/@kopiladevkota7/the-hidden-reason-most-ai-projects-fail-its-not-the-model-it-s-the-context-68cae2f86b4a',
    topic: 'AI engineering',
    tags: ['Context engineering', 'RAG'],
    cover: pic('blog/hidden-reason-context', 'Cover: a five-level pyramid from data and knowledge retrieval through context engineering and reasoning to action.'),
  },
  {
    title: 'Agentic AI Explained: How Autonomous Agents Work, Why It Matters, and What I Learned Building One',
    date: 'Jun 11, 2026',
    isoDate: '2026-06-11',
    summary: 'A practical explainer on the agentic loop (goal intake, task decomposition, tool use, reflection and re-planning) drawn from building one.',
    href: 'https://medium.com/@kopiladevkota7/agentic-ai-explained-how-autonomous-agents-work-why-it-matters-and-what-i-learned-building-one-def219a242a3',
    topic: 'AI agents',
    tags: ['Agentic AI', 'Workflows'],
    cover: pic('blog/agentic-ai-explained', 'Cover: a robot at a laptop working through a mission, with the six steps of the agentic workflow loop.'),
  },
  {
    title: 'Today I Learned: AI Agents and Agentic AI Are Not the Same Thing',
    date: 'Jun 7, 2026',
    isoDate: '2026-06-07',
    summary: 'Notes from a session on AI agents: why task-following agents and goal-owning agentic systems differ, with business examples of each.',
    href: 'https://medium.com/@kopiladevkota7/today-i-learned-ai-agents-and-agentic-ai-are-not-the-same-thing-and-why-businesses-keep-confusing-b79a0867036d',
    topic: 'AI agents',
    tags: ['Agentic AI', 'Business'],
    cover: pic('blog/agents-vs-agentic', 'Cover: a side-by-side comparison of an AI agent that follows orders and agentic AI that owns outcomes.'),
  },
  {
    title: 'Stop Chasing Visibility Scores: How to Win in AI Search with Citation Tracking',
    date: 'Jun 3, 2026',
    isoDate: '2026-06-03',
    summary: 'Why where AI assistants source their answers matters more than a single visibility score, and how tracking citations shows what to fix.',
    href: 'https://medium.com/@kopiladevkota7/stop-chasing-visibility-scores-how-to-win-in-ai-search-with-citation-tracking-7758ddf4ed2f',
    topic: 'AI search (AEO/GEO)',
    tags: ['AEO', 'Citations'],
    cover: pic('blog/citation-tracking', 'Cover: traditional search results transforming into AI-generated answers with cited sources.'),
  },
];
