import type { Link } from './types';
import github from '../data/github_stats.json';

/**
 * Who you are: used by the hero, About and Contact sections.
 */
export const profile = {
  firstName: 'Kopila',
  lastName: 'Devkota',
  name: 'Kopila Devkota',
  location: 'Kathmandu, Nepal',
  timezone: 'UTC+05:45',
  email: 'kopiladevkota7@gmail.com',
  /** Only shown when `showPhone` is true in site.config.ts. */
  phone: '+977 9840437091',

  /** Small label above your name. */
  kicker: 'Data science · Clinical programming · Analytics · AI/ML',

  /** Current role, shown under the hero text. Set to null to hide it. */
  now: {
    role: 'Data Scientist',
    organisation: 'Nimble Clinical Research',
    since: 'September 2026',
  } as { role: string; organisation: string; since: string } | null,
  /** The roles that cycle under your name, in order. */
  roles: ['Data Scientist', 'Data Analyst', 'Statistical Programmer', 'AI/ML Engineer'],
  /** The sentence under the roles. */
  standfirst:
    'I turn raw data into evidence people can check: clinical trial programming in SAS and R, statistical models and dashboards, and agentic AI systems in production.',

  photo: {
    src: '/images/kopila-devkota',
    width: 368,
    height: 460,
    alt: 'Portrait of Kopila Devkota in a navy blazer, arms folded, against a warm studio backdrop.',
  },

  /** About section. Each string is one paragraph. */
  about: [
    'I am a data scientist in Kathmandu. Since September 2026 I have worked at Nimble Clinical Research, a US-based clinical research company, where I program clinical trial data in SAS and R. I graduated in March 2026 with a BSc in Computer Science and Information Technology from Padma Kanya Multiple Campus, Tribhuvan University, with an overall score of 84.45%.',
    'I like the whole path from a messy dataset to a decision: cleaning and exploring the data, testing what the numbers actually support, modelling it, and presenting the result so that someone who has never opened a notebook can act on it. AutoML Agent profiles a dataset, benchmarks six model families, tunes the best and explains it with SHAP. Olympics Analysis turns 271,116 athlete records into an interactive dashboard.',
    'Before Nimble I was Lead AI Engineer at iCodify Technology, where I built a multi-level agentic system that automates answer and generative engine optimisation (AEO and GEO), and a junior AI engineer at Advanced Autonomics. I built an agentic medical RAG chatbot at Omway Technologies and write about AI engineering and AI search on Medium.',
  ],

  /** What-I-do cards in the About section. Keep each claim backed by work on this page. */
  disciplines: [
    {
      title: 'Data Scientist',
      icon: 'brain',
      body: 'End-to-end modelling: feature engineering, model selection, tuning, cross-validation and explanation with SHAP.',
      proof: 'AutoML Agent, Movie Recommender',
    },
    {
      title: 'Data Analyst',
      icon: 'chart',
      body: 'Exploratory analysis and interactive dashboards in pandas, Plotly, Seaborn and Streamlit that answer a question at a glance.',
      proof: 'Olympics Analysis, WeatherDash',
    },
    {
      title: 'Statistical Programmer',
      icon: 'sigma',
      body: 'Clinical trial and clinical research programming in SAS and R, plus scripted, reproducible statistical analysis in Python.',
      proof: 'Nimble Clinical Research, data mining implementations',
    },
    {
      title: 'AI/ML Engineer',
      icon: 'bot',
      body: 'Multi-agent systems, retrieval-augmented generation and the APIs, queues and interfaces that put models in front of users.',
      proof: 'iCodify AEO/GEO agents, Medical RAG Chatbot, Intellexa',
    },
  ] as const,

  /** Numbers shown in the hero and About. Keep them true: most are computed from data files. */
  stats: [
    { value: github.totalCommits, suffix: '', label: 'commits since 2024' },
    { value: 37, suffix: '', label: 'public repositories' },
    { value: 271, suffix: 'K', label: 'records analysed in one dashboard' },
    { value: 10, suffix: '', label: 'articles on Medium' },
  ],

  socials: [
    { label: 'GitHub', href: 'https://github.com/kopiladevkota' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kopila-devkota-830236269/' },
    { label: 'Medium', href: 'https://medium.com/@kopiladevkota7' },
    { label: 'Kaggle', href: 'https://www.kaggle.com/kopiladevkota' },
  ] satisfies Link[],
};
