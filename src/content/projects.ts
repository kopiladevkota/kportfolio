import type { MinorProject, Project } from './types';

/**
 * FEATURED PROJECTS, shown in the "Selected work" section in this order.
 *
 * To add a project: copy one object below, change every field, and put it where
 * you want it in the list. Figures are optional: use `kind: 'image'` for a
 * screenshot in /public/images/projects (export -640.webp, -1000.webp and -1400.webp),
 * or `kind: 'diagram'` to have the site draw a flow diagram from plain steps.
 *
 * Every claim here is taken from the project's code, README or write-up.
 */
export const projects: Project[] = [
  {
    id: 'automl-agent',
    title: 'AutoML Agent',
    summary:
      'A full-stack platform that takes a raw CSV to a tuned, explained and downloadable model, with an LLM narrating each stage in plain language.',
    period: 'Jun – Jul 2026',
    role: 'Sole developer, Code Like Her Fellowship project',
    problem:
      'Building a model still means hand-cleaning every new dataset, guessing an algorithm, tuning it by trial and error, and handing stakeholders a metric with no story behind it. Analysts who need to know what drives churn are left waiting on a data scientist’s calendar.',
    approach:
      'I designed one orchestrator, an AIAgent class, that owns the whole model lifecycle the way a senior data scientist would walk a junior through it. It profiles the upload, cleans and encodes features, benchmarks six scikit-learn algorithm families, tunes the winner with grid search, explains it with feature importances and SHAP values, and asks an LLM to write a readable report. A Django REST API exposes projects, datasets, models and predictions behind JWT authentication, and a React and TypeScript dashboard drives it.',
    highlights: [
      'Training runs as Celery jobs on Redis, so the interface stays responsive while a model trains and the dashboard polls a status endpoint until the job completes.',
      'The LLM provider (OpenAI, Anthropic or Google) is pluggable. Its availability is checked once at start-up, and every call falls back to a deterministic report built from the same metrics, so a missing key or provider outage can no longer crash a training run.',
      'Classification and regression are detected from the target column; imbalanced classes are flagged and handled with class weighting, and results are cross-validated.',
      'Five-entity schema (Project, Dataset, Model, TrainingJob, Export) in PostgreSQL, with Docker Compose for the full stack and a GitHub Actions workflow that runs the test suite against Postgres.',
      'Trained models can be downloaded, along with CSV exports of predictions, metrics and feature importance.',
    ],
    applications:
      'Churn analysis, fraud screening, pricing and other tabular problems where the person asking the question is not the person who usually trains the model; also a transparent teaching tool for students learning how a full pipeline fits together.',
    stack: ['Python', 'Django REST Framework', 'Celery', 'Redis', 'PostgreSQL', 'scikit-learn', 'SHAP', 'React', 'TypeScript', 'MUI', 'Docker', 'GitHub Actions'],
    repo: 'https://github.com/kopiladevkota/mlworkflow_automation',
    writeup: {
      label: 'Write-up on Medium',
      href: 'https://medium.com/@kopiladevkota7/building-automl-agent-a-journey-of-code-community-and-impact-d1aaa37bddd1',
    },
    figures: [
      {
        kind: 'diagram',
        steps: [
          { label: 'React dashboard', detail: 'TypeScript, MUI' },
          { label: 'REST API', detail: 'Django REST, JWT' },
          { label: 'Task queue', detail: 'Celery on Redis' },
          {
            branch: [
              { label: 'Profile and clean', detail: 'encode, impute, scale' },
              { label: 'Select and tune', detail: '6 model families, grid search' },
              { label: 'Explain', detail: 'SHAP, LLM report with fallback' },
            ],
            note: 'AIAgent pipeline',
          },
          { label: 'Results', detail: 'PostgreSQL, model files, CSV exports' },
        ],
        caption:
          'AutoML Agent request flow. Training is queued rather than run inside the request, so the browser polls for status while the agent works through each stage.',
      },
    ],
  },
  {
    id: 'intellexa',
    title: 'Intellexa',
    summary:
      'A multi-format research assistant that answers questions about YouTube videos, PDFs, arXiv papers and web articles, by text or by voice.',
    period: 'Nov 2025',
    problem:
      'Knowledge arrives in fragments: a lecture on YouTube, a paper on arXiv, a PDF report, a news article. General chatbots answer from memory rather than from the material in front of you, and they rarely say where in a two-hour video an answer came from.',
    approach:
      'Intellexa loads a source, detects its format and indexes it in a ChromaDB collection of its own. A LangGraph state machine routes each question through layered checks (active source, regular-expression patterns, keywords, then LLM intent) to a handler for video questions, web content or general chat. Answers are generated by Llama 3.3 70B on Groq from passages retrieved with maximal marginal relevance, so the context is relevant without being repetitive.',
    highlights: [
      'Transcripts are chunked by minute with timestamps kept in metadata, so answers about a video can point to when something was said.',
      'Format-aware loaders: PyPDF2 for PDFs with page metadata, the arXiv API for papers, newspaper3k for news, and trafilatura with a BeautifulSoup fallback for other pages.',
      'Multilingual embeddings (paraphrase-multilingual-mpnet-base-v2, 768 dimensions) let it work with transcripts in languages other than English.',
      'Voice in, voice out: questions can be spoken through the browser microphone, and answers can be read aloud with Edge text-to-speech.',
    ],
    applications:
      'Literature review, studying from recorded lectures, and briefing on long reports where the reader needs to trace each answer back to the source.',
    stack: ['Python', 'LangGraph', 'LangChain', 'ChromaDB', 'Groq (Llama 3.3 70B)', 'Hugging Face embeddings', 'Streamlit', 'Edge TTS'],
    repo: 'https://github.com/kopiladevkota/Intellexa-ContentAnalysisAI',
    figures: [
      {
        kind: 'image',
        src: '/images/projects/intellexa',
        width: 1592,
        height: 958,
        alt: 'Intellexa interface: a sidebar for choosing a YouTube video or web source, and a chat in which the assistant lists five key points from a loaded video, each with a timestamp.',
        caption: 'Intellexa summarising a loaded YouTube lecture in five points, each tied to a timestamp in the video.',
      },
      {
        kind: 'diagram',
        steps: [
          { label: 'Question', detail: 'typed or spoken' },
          { label: 'Router', detail: 'source, regex, keywords, LLM intent' },
          {
            branch: [
              { label: 'Video Q&A', detail: 'timestamped transcript chunks' },
              { label: 'Web and papers', detail: 'PDF, arXiv, articles' },
              { label: 'General chat', detail: 'no retrieval needed' },
            ],
          },
          { label: 'Answer', detail: 'Llama 3.3 70B, text and speech' },
        ],
        caption: 'How Intellexa routes a question. Each source has its own vector collection, searched with maximal marginal relevance.',
      },
    ],
  },
  {
    id: 'medical-chatbot',
    title: 'Medical RAG Chatbot',
    summary:
      'A health-information assistant that answers questions from a medical reference book rather than from a language model’s memory.',
    period: 'Sep – Oct 2025',
    problem:
      'General-purpose chatbots answer medical questions fluently and sometimes wrongly. For health information, an answer needs to come from a vetted source, stay short, and admit when the source does not cover the question.',
    approach:
      'The reference PDF is split into overlapping chunks, embedded with all-MiniLM-L6-v2 and stored in a Pinecone serverless index. For each question the app retrieves the three closest passages and passes them to Llama 3.3 70B on Groq through a LangChain retrieval chain. The system prompt limits answers to three sentences and tells the model to say it does not know when the context is silent.',
    highlights: [
      'An indexing script creates the Pinecone index on first run (384 dimensions, cosine similarity, AWS us-east-1) and loads it, keeping ingestion separate from serving.',
      'Chunks of 500 characters with 200 overlap keep definitions and their qualifications in the same passage.',
      'A Flask back end serves a purpose-built clinical interface, packaged as an installable module with its helper functions and prompt kept apart from the app.',
    ],
    applications:
      'Patient-education kiosks, first-line triage of reference questions for clinic staff, and any domain where answers must stay inside an approved document set.',
    stack: ['Python', 'LangChain', 'Pinecone', 'Groq (Llama 3.3 70B)', 'Hugging Face embeddings', 'Flask', 'Bootstrap'],
    repo: 'https://github.com/kopiladevkota/medicalchatbotwith-LLMs-Langchain-pinecone-flaskaws',
    figures: [
      {
        kind: 'image',
        src: '/images/projects/medical-chatbot',
        width: 1901,
        height: 1002,
        alt: 'Medical Chatbot interface over a hospital-room backdrop: the user asks about Alzheimer’s disease and the assistant gives a short definition, then answers a follow-up about whether young people can develop it.',
        caption: 'The chatbot answering a question about Alzheimer’s disease, then a follow-up, from passages retrieved out of the reference text.',
      },
      {
        kind: 'diagram',
        steps: [
          { label: 'Medical reference', detail: 'PDF source' },
          { label: 'Chunk', detail: '500 characters, 200 overlap' },
          { label: 'Embed', detail: 'MiniLM, 384 dimensions' },
          { label: 'Pinecone index', detail: 'cosine, serverless' },
          { label: 'Answer', detail: 'top 3 passages to Llama 3.3' },
        ],
        caption: 'Ingestion and answering pipeline. Indexing runs once; each question then retrieves three passages before generation.',
      },
    ],
  },
  {
    id: 'youtube-assistant',
    title: 'YouTube Conversational AI',
    summary:
      'A LangGraph agent that holds a conversation about any YouTube video and goes to the web when a question falls outside it.',
    period: 'Oct 2025',
    problem:
      'Long videos are slow to search, and a plain retrieval chatbot fails awkwardly on follow-up questions or on anything the video does not cover.',
    approach:
      'The agent is a LangGraph graph in which Llama 3.3 70B is bound to two tools: a vector-store tool over the video transcript in Chroma, and DuckDuckGo search for questions the transcript cannot answer. The model decides which tool to call, the result flows back into the graph, and a final answer is written from it. A MemorySaver checkpointer keeps the thread, so follow-up questions resolve against earlier turns.',
    highlights: [
      'Tool choice is left to the model rather than hard-coded, which is what lets one interface handle both “summarise this” and “what happened after the video was made”.',
      'Transcript language is selectable, so non-English videos can be loaded.',
      'A Streamlit interface shows how many transcript chunks were indexed, so the user knows the video loaded before asking.',
    ],
    stack: ['Python', 'LangGraph', 'LangChain', 'ChromaDB', 'Groq (Llama 3.3 70B)', 'DuckDuckGo search', 'Streamlit'],
    repo: 'https://github.com/kopiladevkota/Youtube-conversational-ai',
    figures: [
      {
        kind: 'diagram',
        steps: [
          { label: 'User question', detail: 'with conversation memory' },
          { label: 'LLM with tools', detail: 'decides how to answer' },
          {
            branch: [
              { label: 'Transcript search', detail: 'Chroma vector store' },
              { label: 'Web search', detail: 'DuckDuckGo, out-of-video questions' },
            ],
            note: 'tool calls',
          },
          { label: 'Final response', detail: 'grounded in the tool result' },
        ],
        caption: 'The agent loop. The model picks a tool, reads its result, and only then writes the answer.',
      },
    ],
  },
  {
    id: 'olympics',
    title: 'Olympics Analysis',
    summary:
      'An interactive dashboard for 120 years of Summer Olympic history: medal tallies, national trends and athlete demographics.',
    period: 'Oct 2025',
    problem:
      'The public athlete-events dataset holds 271,116 rows from 1896 to 2016. It answers interesting questions, but only for someone willing to write pandas for each one.',
    approach:
      'A preprocessing step keeps the Summer Games, joins National Olympic Committee codes to country names, removes duplicate rows and one-hot encodes medals so they can be summed. Helper functions compute each view, and a Streamlit app with sidebar filters renders them with Plotly, Seaborn and Matplotlib.',
    highlights: [
      'Medal tally filterable by year and country, with team events handled so that a shared gold counts once.',
      'Participating nations, events and athletes over time; the most successful athletes overall or by sport.',
      'Per-country views: medals over the years, a sport-by-year heatmap, and top athletes.',
      'Athlete analysis: age distributions for medallists against all athletes, height against weight by sport, and participation of men and women over time.',
    ],
    stack: ['Python', 'pandas', 'Plotly', 'Seaborn', 'Matplotlib', 'Streamlit'],
    repo: 'https://github.com/kopiladevkota/olympics-analysis',
    figures: [
      {
        kind: 'image',
        src: '/images/projects/olympics',
        width: 1389,
        height: 904,
        alt: 'Olympics Analysis dashboard showing top statistics (28 editions, 23 hosts, 52 sports, 651 events, 205 nations, 116,122 athletes) and a line chart of participating nations rising over the years.',
        caption: 'Overall analysis view: headline counts for the Summer Games and the rise in participating nations since 1896.',
      },
    ],
  },
  {
    id: 'movie-recommender',
    title: 'Movie Recommender',
    summary: 'A content-based recommender that suggests five films similar to the one you pick, with posters from the TMDB API.',
    period: 'Oct 2025',
    problem:
      'Collaborative filtering needs a history of user ratings. A new service, or a new user, has none, so recommendations have to come from what the films themselves are about.',
    approach:
      'I merged the TMDB 5000 movies and credits tables and built one tag string per film from its overview, genres, keywords, top three cast members and director. After lower-casing and Porter stemming, a CountVectorizer turns the tags into 5,000-dimensional vectors, and cosine similarity between them ranks the nearest films.',
    highlights: [
      'The similarity matrix is computed once offline and loaded at start-up, so recommendations are instant.',
      'Large artefacts stay out of normal Git history: the pickled film data through Git LFS, and the 176 MB similarity matrix as a separate download.',
      'The Streamlit front end fetches each recommendation’s poster live from the TMDB API.',
    ],
    stack: ['Python', 'pandas', 'scikit-learn', 'NLTK', 'Streamlit', 'TMDB API', 'Git LFS'],
    repo: 'https://github.com/kopiladevkota/movierecommendersystem',
    figures: [
      {
        kind: 'diagram',
        steps: [
          { label: 'TMDB 5000', detail: 'movies and credits' },
          { label: 'Tags', detail: 'overview, genres, keywords, cast, director' },
          { label: 'Vectorise', detail: 'stemming, 5,000-term counts' },
          { label: 'Similarity', detail: 'cosine, precomputed' },
          { label: 'Top five', detail: 'with posters from TMDB' },
        ],
        caption: 'From metadata to recommendations. Everything up to the similarity matrix runs offline.',
      },
    ],
  },
];

/**
 * SMALLER PROJECTS, shown as a compact table under "Also built".
 */
export const moreProjects: MinorProject[] = [
  {
    title: 'Poll Management API',
    description:
      'REST API for creating polls, voting and live results, with JWT auth, rate limiting, search and pagination, Swagger documentation and a bulk-voting web interface. Deployed on Render’s free tier, so the first request can take a minute to wake it.',
    stack: 'Django REST Framework, SimpleJWT, drf-yasg, WhiteNoise',
    year: '2026',
    links: [
      { label: 'Code', href: 'https://github.com/kopiladevkota/poll_mgmt_api_system' },
      { label: 'Live API', href: 'https://poll-mgmt-api-system.onrender.com/' },
    ],
  },
  {
    title: 'Material Catalog Backend',
    description:
      'Catalogue service for construction materials: products with flexible JSON attributes, suppliers and offers, automatic metric-to-imperial conversion, view tracking with a trending endpoint, and a pytest suite.',
    stack: 'FastAPI, SQLAlchemy, JWT with Argon2, pytest',
    year: '2026',
    links: [{ label: 'Code', href: 'https://github.com/kopiladevkota/backend_task' }],
  },
  {
    title: 'WeatherDash',
    description:
      'Responsive weather dashboard with current conditions, air quality, forecasts, charts, city search and location detection.',
    stack: 'React, Vite, Tailwind CSS, Recharts, OpenWeatherMap API',
    year: '2026',
    links: [{ label: 'Code', href: 'https://github.com/kopiladevkota/weather-app-dashboard' }],
  },
  {
    title: 'System Info Reporter',
    description: 'Command-line monitor for CPU, memory and disk usage with high-usage alerts, packaged and published to PyPI.',
    stack: 'Python, psutil, setuptools',
    year: '2026',
    links: [
      { label: 'Code', href: 'https://github.com/kopiladevkota/system-info-reporter' },
      { label: 'PyPI', href: 'https://pypi.org/project/system-info-reporter-kopila/' },
    ],
  },
];
