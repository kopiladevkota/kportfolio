import type { ExperienceEntry } from './types';

/**
 * EXPERIENCE, oldest first: the order the timeline reads in.
 * To show the newest role at the top instead, set `experienceOrder` to
 * 'newest-first' in site.config.ts (no need to reorder this list).
 *
 * To add a role, copy an entry and edit it. `tags`, `points`, `learned`,
 * `current` and `link` are optional.
 */
export const experience: ExperienceEntry[] = [
  {
    organisation: 'iTech Karnali',
    role: 'Executive Member',
    period: 'Aug 2023 – Jan 2024',
    location: 'Nepal',
    kind: 'volunteer',
    tags: ['Volunteer'],
    summary:
      'iTech Karnali is a tech innovation committee that introduces AI and the digital world to students and people in rural areas of Nepal, such as Karnali Province, and makes these tools easier to learn and use.',
    points: [
      'Helped organise events that introduced AI and digital tools to students and rural communities.',
      'Guided participants through new tools and connected the committee with people and partners.',
    ],
    learned: ['Event planning', 'Networking', 'Communication', 'Guiding others'],
  },
  {
    organisation: 'Quasar Technology',
    role: 'AI/ML Intern',
    period: 'Jan – Apr 2025',
    location: 'Remote',
    kind: 'internship',
    tags: ['Part-time', 'Remote'],
    summary: 'A remote, part-time internship covering the machine learning workflow from raw data to evaluated models.',
    points: [
      'Explored and cleaned datasets with exploratory data analysis (EDA) before any modelling.',
      'Built and evaluated machine learning models on the prepared data.',
    ],
    learned: ['Exploratory data analysis', 'Data cleaning', 'Machine learning models', 'Model evaluation'],
  },
  {
    organisation: 'Nobel Learning PBC',
    role: 'Intern, Nobel Fundamentals Program',
    period: 'May – Aug 2025',
    location: 'Remote',
    kind: 'internship',
    tags: ['International cohort', 'Remote'],
    summary:
      'An international learner-to-leader programme that brings together people from more than 52 countries to build technical and non-technical skills, then strengthen them by teaching others.',
    points: [
      'Completed the 90-hour programme: Introduction to Web Design, Pitch and Presentation, Basics of Internet Troubleshooting and Communication, and Leadership.',
      'Led the Pitch and Presentation course for other learners.',
      'Passed the programme’s speaking capstone project.',
    ],
    learned: ['Leadership', 'Public speaking', 'Internet troubleshooting', 'Teaching'],
  },
  {
    organisation: 'Omway Technologies',
    role: 'AI/ML Developer Intern',
    period: 'Jun – Sep 2025',
    location: 'Kathmandu',
    kind: 'internship',
    summary: 'Built an agentic medical RAG chatbot with complete ownership, from document ingestion to the user interface.',
    points: [
      'Designed the retrieval and agent logic that keeps answers grounded in a medical reference text, on Pinecone and Groq-hosted Llama models.',
      'Built the Flask back end and a formal, responsive interface suited to a clinical setting.',
    ],
    learned: ['Agentic RAG', 'Vector search', 'LLM integration', 'Project ownership'],
  },
  {
    organisation: 'Advanced Autonomics',
    role: 'Junior AI Engineer / Software Developer',
    period: 'Jan – Mar 2026',
    location: 'US-based company',
    kind: 'job',
    summary: 'Worked on the company’s ROI calculation and sales system and built AI agents that crawl websites.',
    points: [
      'Contributed to the ROI calculation and sales system as a software developer.',
      'Built AI agents that crawl and read websites automatically.',
    ],
    learned: ['AI agents', 'Web crawling', 'Product engineering'],
  },
  {
    organisation: 'iCodify Technology',
    role: 'Lead AI Engineer',
    period: 'Mar – Oct 2026',
    kind: 'job',
    summary:
      'Led the AI engineering for aireachly-llm-api, a multi-level agentic system that automates answer engine optimisation (AEO) and generative engine optimisation (GEO): making brands easier for AI assistants such as ChatGPT, Gemini, Claude and Perplexity to find, understand and cite.',
    points: [
      'Designed and built the multi-level agent system that runs the AEO and GEO optimisation process end to end.',
      'Turned the optimisation process into automated agent workflows behind an LLM API.',
      'Wrote about AI visibility, citation tracking and zero-click search on Medium.',
    ],
    learned: ['Multi-agent systems', 'AEO and GEO', 'LLM APIs', 'Technical leadership'],
    // The repository is private, so a link would show "page not found" to visitors.
    // Uncomment once it is public:
    // link: { label: 'View the code', href: 'https://github.com/icodifytechnology/aireachly-llm-api' },
    link: { label: 'Read my articles on AI search', href: '#blog' },
  },
  {
    organisation: 'Code Like Her, Code Rush',
    role: 'Full Stack Development Trainee',
    period: '2026',
    location: 'Kathmandu',
    kind: 'training',
    tags: ['Training programme'],
    summary:
      'A training programme run by Code Rush for women in technology in Nepal, with mentored, deadline-driven full-stack project work.',
    points: [
      'Designed and built AutoML Agent end to end: Django REST API, Celery and Redis task queue, scikit-learn and SHAP pipeline, and a React and TypeScript dashboard.',
      'Moved model training from a synchronous endpoint to queued Celery jobs mid-project, keeping the old endpoint live as a fallback while the migration settled.',
      'Presented the project in a technical review and published a write-up of the build.',
    ],
    learned: ['Full-stack development', 'Django REST', 'React and TypeScript', 'Task queues'],
    link: {
      label: 'Read the write-up',
      href: 'https://medium.com/@kopiladevkota7/building-automl-agent-a-journey-of-code-community-and-impact-d1aaa37bddd1',
    },
  },
  {
    organisation: 'Nimble Clinical Research',
    role: 'Data Scientist (junior level)',
    period: 'Sep 2026 – present',
    location: 'US-based company',
    kind: 'job',
    current: true,
    summary: 'Programming clinical trial and clinical research data in SAS and R for a US-based clinical research company.',
    points: [
      'Write SAS and R programs that prepare and analyse clinical trial data.',
      'Trained in CDISC-standard clinical programming: SDTM domains, ADaM analysis datasets (such as ADSL, ADAE and ADLB) and tables, listings and figures.',
      'Carry out the day-to-day work of a data scientist: cleaning, analysing and reporting on data.',
    ],
    learned: ['SAS', 'R', 'CDISC SDTM and ADaM', 'Clinical data analysis'],
  },
];
