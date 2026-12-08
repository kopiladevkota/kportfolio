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
  kicker: 'Data science · Analytics · Statistical programming · AI/ML',
  /** The roles that cycle under your name, in order. */
  roles: ['Data Scientist', 'Data Analyst', 'Statistical Programmer', 'AI/ML Engineer'],
  /** The sentence under the roles. */
  standfirst:
    'I turn raw data into models, dashboards and AI assistants that people can check: from cleaning and statistical modelling to retrieval-augmented LLM systems in production.',

  photo: {
    src: '/images/kopila-devkota',
    width: 368,
    height: 460,
    alt: 'Portrait of Kopila Devkota in a navy blazer, arms folded, against a warm studio backdrop.',
  },

  /** About section. Each string is one paragraph. */
  about: [
    'I am a data scientist and AI/ML engineer in Kathmandu, in the final year of a BSc in Computer Science and Information Technology at Padma Kanya Multiple Campus. I like the whole path from a messy CSV to a decision: cleaning and exploring the data, testing what the numbers actually support, modelling it, and presenting the result so that someone who has never opened a notebook can act on it.',
    'That is what my projects do. AutoML Agent profiles a dataset, benchmarks six model families, tunes the best, explains it with SHAP and writes the findings up in plain language. Olympics Analysis turns 271,116 athlete records into an interactive dashboard. My retrieval-augmented assistants answer from medical references, lectures and papers rather than from a language model’s memory.',
    'I have interned at Omway Technologies, Advanced Autonomics and Quasar Technology, and built AutoML Agent through the Code Like Her Fellowship. I write about AI engineering on Medium, and I am looking for data science, analytics and AI/ML roles where careful analysis matters as much as clever models.',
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
      body: 'Scripted, reproducible analysis in Python: regression, classification, clustering, association rules and distribution analysis.',
      proof: 'Data mining implementations, AutoML Agent',
    },
    {
      title: 'AI/ML Engineer',
      icon: 'bot',
      body: 'Retrieval-augmented generation, LangGraph agents and the APIs, queues and interfaces that put models in front of users.',
      proof: 'Intellexa, Medical RAG Chatbot, YouTube Conversational AI',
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
