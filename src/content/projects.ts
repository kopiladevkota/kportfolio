import { pic } from './images';
import type { Project } from './types';

/**
 * PROJECTS, shown as a filterable gallery. Featured projects come first and
 * get larger cards; clicking a card opens its full case study.
 *
 * To add a project: copy one object, change every field, and put it where you
 * want it. Card image: `cover: pic('projects/<name>', 'alt text')` after
 * exporting the image (README, "Add a project"), or a drawn cover:
 * 'recommender' | 'api' | 'terminal' | 'notebook'.
 *
 * Every claim here is taken from the project's code, README or write-up.
 * Metrics are only numbers the project itself recorded.
 */
export const projects: Project[] = [
  {
    id: 'automl-agent',
    title: 'AutoML Agent',
    summary:
      'Full-stack AutoML platform: upload a CSV and get a tuned, SHAP-explained, downloadable model with a plain-language report.',
    category: 'Machine learning',
    featured: true,
    period: 'Jun – Jul 2026',
    role: 'Sole developer, Code Like Her full-stack training programme',
    cover: pic('projects/automl-cover', 'AutoML Agent promotional graphic: a dark dashboard with model counts, a performance line chart, a model table and feature-importance bars.'),
    metrics: [
      { value: '89.3%', label: 'accuracy, bank-marketing model' },
      { value: '6', label: 'model families benchmarked' },
      { value: '94.0%', label: 'accuracy, fraud model' },
    ],
    problem:
      'Building a model still means hand-cleaning every new dataset, guessing an algorithm, tuning it by trial and error, and handing stakeholders a metric with no story behind it. Analysts who need to know what drives churn are left waiting on a data scientist’s calendar.',
    approach:
      'One orchestrator, an AIAgent class, owns the model lifecycle the way a senior data scientist would walk a junior through it. It profiles the upload, cleans and encodes features, benchmarks six scikit-learn algorithm families, tunes the winner with grid search, explains it with feature importances and SHAP values, and asks an LLM to write a readable report. A Django REST API exposes projects, datasets, models and predictions behind JWT authentication, and a React and TypeScript dashboard drives it.',
    highlights: [
      'Training runs as Celery jobs on Redis, so the interface stays responsive while a model trains and the dashboard polls a status endpoint until the job completes.',
      'The LLM provider (OpenAI, Anthropic or Google) is pluggable. Availability is checked once at start-up, and every call falls back to a deterministic report built from the same metrics, so a provider outage can no longer crash a training run.',
      'Classification and regression are detected from the target column; imbalanced classes are flagged and handled with class weighting, and results are cross-validated.',
      'Five-entity PostgreSQL schema (Project, Dataset, Model, TrainingJob, Export), Docker Compose for the full stack, and a GitHub Actions workflow that runs the tests against Postgres.',
    ],
    applications:
      'Churn analysis, fraud screening and other tabular problems where the person asking the question is not the person who usually trains the model.',
    stack: ['Python', 'Django REST', 'Celery', 'Redis', 'PostgreSQL', 'scikit-learn', 'SHAP', 'React', 'TypeScript', 'MUI', 'Docker'],
    repo: 'https://github.com/kopiladevkota/mlworkflow_automation',
    writeup: {
      label: 'Read the write-up',
      href: 'https://medium.com/@kopiladevkota7/building-automl-agent-a-journey-of-code-community-and-impact-d1aaa37bddd1',
    },
    gallery: [
      pic('projects/automl-architecture', 'AutoML Agent system architecture: React client, Django REST API layer, ML and task layer with scikit-learn, SHAP, LLM connector and Celery with Redis, and a PostgreSQL persistence layer.', 'System architecture, from the client to persistence.'),
      pic('projects/automl-models', 'Table of trained models with type, status, accuracy, precision, recall and F1 score.', 'Trained models with their evaluation metrics.'),
      pic('projects/automl-model-details', 'Model detail view for the bank model: features used, precision 87.48%, recall 89.30%, F1 87.01%, and feature-importance bars led by call duration.', 'Model details and feature importance for the bank-marketing model.'),
      pic('projects/automl-prediction', 'Prediction screen: the user selects the bank model, enters 16 feature values and receives a prediction with class probabilities.', 'Making a prediction with a trained model.'),
    ],
    diagram: {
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
        { label: 'Results', detail: 'PostgreSQL, models, CSV exports' },
      ],
      caption: 'Request flow. Training is queued rather than run inside the request, so the browser polls while the agent works.',
    },
    story: 'automl',
  },
  {
    id: 'intellexa',
    title: 'Intellexa',
    summary: 'Multi-format research assistant: ask questions about YouTube videos, PDFs, arXiv papers and web articles, by text or by voice.',
    category: 'AI & LLMs',
    featured: true,
    period: 'Nov 2025',
    cover: pic('projects/intellexa', 'Intellexa interface: a sidebar for choosing a YouTube video, and a chat in which the assistant lists five key points from the video, each with a timestamp.'),
    metrics: [
      { value: '4', label: 'source formats' },
      { value: '768-d', label: 'multilingual embeddings' },
      { value: 'Voice', label: 'speech in, speech out' },
    ],
    problem:
      'Knowledge arrives in fragments: a lecture on YouTube, a paper on arXiv, a PDF report, a news article. General chatbots answer from memory rather than from the material in front of you, and rarely say where in a two-hour video an answer came from.',
    approach:
      'Intellexa detects a source’s format and indexes it in its own ChromaDB collection. A LangGraph state machine routes each question through layered checks (active source, regular expressions, keywords, then LLM intent) to a handler for video questions, web content or general chat. Answers come from Llama 3.3 70B on Groq, using passages retrieved with maximal marginal relevance so the context is relevant without being repetitive.',
    highlights: [
      'Transcripts are chunked by minute with timestamps kept in metadata, so answers can point to when something was said.',
      'Format-aware loaders: PyPDF2 for PDFs, the arXiv API for papers, newspaper3k for news, and trafilatura with a BeautifulSoup fallback for other pages.',
      'Multilingual embeddings (paraphrase-multilingual-mpnet-base-v2) let it work with transcripts in other languages.',
      'Questions can be spoken through the browser microphone, and answers read aloud with Edge text-to-speech.',
    ],
    applications: 'Literature review, studying from recorded lectures, and briefings on long reports where each answer must trace back to its source.',
    stack: ['Python', 'LangGraph', 'LangChain', 'ChromaDB', 'Groq', 'Llama 3.3', 'Hugging Face', 'Streamlit'],
    repo: 'https://github.com/kopiladevkota/Intellexa-ContentAnalysisAI',
    gallery: [
      pic('projects/intellexa-voice', 'Intellexa summarising a video’s content into timestamped sections, with audio settings in the sidebar.', 'Timestamped summary of a loaded video.'),
      pic('projects/intellexa-usecase', 'Use-case diagram: the user loads content, selects a type and language and asks questions; the content-analysis AI and conversational engine process, embed and answer, including speech output.', 'Use-case diagram of the system.'),
    ],
    diagram: {
      steps: [
        { label: 'Question', detail: 'typed or spoken' },
        { label: 'Router', detail: 'source, regex, keywords, intent' },
        {
          branch: [
            { label: 'Video Q&A', detail: 'timestamped chunks' },
            { label: 'Web and papers', detail: 'PDF, arXiv, articles' },
            { label: 'General chat', detail: 'no retrieval' },
          ],
        },
        { label: 'Answer', detail: 'Llama 3.3, text and speech' },
      ],
      caption: 'Question routing. Each source has its own vector collection, searched with maximal marginal relevance.',
    },
  },
  {
    id: 'medical-chatbot',
    title: 'Medical RAG Chatbot',
    summary: 'Health-information assistant that answers from a medical reference book, not from a model’s memory, and says when it does not know.',
    category: 'AI & LLMs',
    featured: true,
    period: 'Sep – Oct 2025',
    role: 'Built during an AI/ML internship at Omway Technologies',
    cover: pic('projects/medical-chatbot', 'Medical Chatbot over a hospital-room backdrop: the assistant defines Alzheimer’s disease and answers a follow-up question.'),
    metrics: [
      { value: 'Top 3', label: 'passages retrieved per question' },
      { value: '384-d', label: 'embeddings in Pinecone' },
      { value: '≤ 3', label: 'sentences per answer' },
    ],
    problem:
      'General-purpose chatbots answer medical questions fluently and sometimes wrongly. Health information needs to come from a vetted source, stay short, and admit when the source is silent.',
    approach:
      'The reference PDF is split into overlapping chunks, embedded with all-MiniLM-L6-v2 and stored in a Pinecone serverless index. For each question the app retrieves the three closest passages and passes them to Llama 3.3 70B on Groq through a LangChain retrieval chain, with a system prompt that limits answers to three sentences and tells the model to say it does not know when the context does not cover the question.',
    highlights: [
      'A separate indexing script creates the Pinecone index on first run (cosine similarity, AWS us-east-1), keeping ingestion apart from serving.',
      'Chunks of 500 characters with 200 overlap keep definitions and their qualifications together.',
      'Flask back end with a purpose-built clinical interface, packaged as an installable module.',
    ],
    applications: 'Patient-education kiosks, first-line reference questions for clinic staff, and any domain where answers must stay inside an approved document set.',
    stack: ['Python', 'LangChain', 'Pinecone', 'Groq', 'Llama 3.3', 'Hugging Face', 'Flask'],
    repo: 'https://github.com/kopiladevkota/medicalchatbotwith-LLMs-Langchain-pinecone-flaskaws',
    diagram: {
      steps: [
        { label: 'Medical reference', detail: 'PDF source' },
        { label: 'Chunk', detail: '500 chars, 200 overlap' },
        { label: 'Embed', detail: 'MiniLM, 384 dims' },
        { label: 'Pinecone', detail: 'cosine, serverless' },
        { label: 'Answer', detail: 'top 3 passages to Llama 3.3' },
      ],
      caption: 'Ingestion and answering. Indexing runs once; each question then retrieves three passages before generation.',
    },
  },
  {
    id: 'olympics',
    title: 'Olympics Analysis',
    summary: 'Interactive dashboard over 120 years of Summer Olympic history: medal tallies, national trends, sport heatmaps and athlete demographics.',
    category: 'Data analytics',
    featured: true,
    period: 'Oct 2025',
    cover: pic('projects/olympics', 'Olympics dashboard: headline counts (28 editions, 23 hosts, 52 sports, 651 events, 205 nations, 116,122 athletes) and a rising line of participating nations.'),
    metrics: [
      { value: '271,116', label: 'athlete-event records' },
      { value: '1896–2016', label: 'Games covered' },
      { value: '205', label: 'nations' },
    ],
    problem:
      'The public athlete-events dataset holds 271,116 rows from 1896 to 2016. It answers interesting questions, but only for someone willing to write pandas for each one.',
    approach:
      'A preprocessing step keeps the Summer Games, joins National Olympic Committee codes to countries, removes duplicate rows and one-hot encodes medals so they can be summed. Helper functions compute each view, and a Streamlit app with sidebar filters renders them with Plotly, Seaborn and Matplotlib.',
    highlights: [
      'Medal tally filterable by year and country, with team events de-duplicated so a shared gold counts once.',
      'Nations, events and athletes over time; most successful athletes overall or by sport.',
      'Per-country medals over time, a sport-by-year heatmap and top athletes.',
      'Age distributions of medallists against all athletes, height against weight by sport, and participation of men and women over time.',
    ],
    stack: ['Python', 'pandas', 'NumPy', 'Plotly', 'Seaborn', 'Matplotlib', 'Streamlit'],
    repo: 'https://github.com/kopiladevkota/olympics-analysis',
    gallery: [
      pic('projects/olympics-heatmap', 'Country-wise view for Germany: medal tally over the years and a heatmap of sports by year.', 'Country view: medals over time and a sport-by-year heatmap.'),
      pic('projects/olympics-age', 'Athlete-wise view: distribution of age for all athletes and medallists, and age distributions by sport.', 'Athlete view: age distributions overall and by sport.'),
    ],
    story: 'olympics',
  },
  {
    id: 'youtube-assistant',
    title: 'YouTube Conversational AI',
    summary: 'LangGraph agent that chats about any YouTube video and searches the web when a question falls outside it.',
    category: 'AI & LLMs',
    featured: false,
    period: 'Oct 2025',
    cover: pic('projects/youtube-flow', 'Hand-drawn agent flow: the user query goes to an LLM with tools, which calls a vector-store tool over the transcript or a DuckDuckGo search tool, then writes the final response.'),
    problem: 'Long videos are slow to search, and a plain retrieval chatbot fails awkwardly on follow-ups or on anything the video does not cover.',
    approach:
      'A LangGraph graph binds Llama 3.3 70B to two tools: a vector store over the transcript in Chroma, and DuckDuckGo search for questions the transcript cannot answer. The model chooses the tool, reads its result and writes the answer; a MemorySaver checkpointer keeps the thread so follow-ups resolve against earlier turns.',
    highlights: [
      'Tool choice is left to the model, so one interface handles both “summarise this” and “what happened after the video was made”.',
      'Selectable transcript language for non-English videos.',
      'The interface reports how many transcript chunks were indexed before you ask.',
    ],
    stack: ['Python', 'LangGraph', 'LangChain', 'ChromaDB', 'Groq', 'DuckDuckGo search', 'Streamlit'],
    repo: 'https://github.com/kopiladevkota/Youtube-conversational-ai',
  },
  {
    id: 'movie-recommender',
    title: 'Movie Recommender',
    summary: 'Content-based recommender over 4,806 films: five similar titles from overview, genre, cast and crew similarity.',
    category: 'Machine learning',
    featured: false,
    period: 'Oct 2025',
    cover: 'recommender',
    metrics: [
      { value: '4,806', label: 'films vectorised' },
      { value: '5,000', label: 'term features' },
    ],
    problem: 'Collaborative filtering needs a history of ratings. A new service or a new user has none, so recommendations must come from what the films are about.',
    approach:
      'The TMDB 5000 movies and credits tables are merged and each film becomes one tag string from its overview, genres, keywords, top three cast members and director. After lower-casing and Porter stemming, a CountVectorizer turns the tags into 5,000-dimensional vectors and cosine similarity ranks the nearest films.',
    highlights: [
      'The similarity matrix is computed once offline and loaded at start-up, so recommendations are instant.',
      'Large artefacts stay out of normal Git history: the film data through Git LFS and the 176 MB matrix as a separate download.',
      'Posters are fetched live from the TMDB API in the Streamlit app.',
    ],
    stack: ['Python', 'pandas', 'scikit-learn', 'NLTK', 'Streamlit', 'TMDB API'],
    repo: 'https://github.com/kopiladevkota/movierecommendersystem',
    story: 'recommender',
  },
  {
    id: 'ml-notebooks',
    title: 'Predictive Modelling Notebooks',
    summary: 'Supervised-learning studies on health and transport data: diabetes, heart disease, sonar signals and taxi trip duration.',
    category: 'Machine learning',
    featured: false,
    period: '2024',
    cover: 'notebook',
    metrics: [
      { value: '80.5%', label: 'test accuracy, heart disease' },
      { value: '77.9%', label: 'test accuracy, diabetes' },
    ],
    approach:
      'Each notebook goes from exploration and scaling to a train/test split and evaluation: a support vector machine for diabetes, logistic regression for heart disease and for sonar rock-versus-mine signals, and a trip-duration study comparing linear, ridge, lasso, k-nearest-neighbour and decision-tree regressors under 5-fold cross-validation.',
    stack: ['Python', 'pandas', 'scikit-learn', 'Matplotlib', 'Seaborn', 'Google Colab'],
    repo: 'https://github.com/kopiladevkota/ML-projects',
  },
  {
    id: 'poll-api',
    title: 'Poll Management API',
    summary: 'Production-style REST API for polls and voting with JWT auth, rate limiting, Swagger docs and a bulk-voting interface, live on Render.',
    category: 'Back end & APIs',
    featured: false,
    period: 'May – Jul 2026',
    cover: pic('projects/poll-api', 'Poll voting interface: cards for favourite poet, song, hobby, show, book and bird, each with vote buttons and a results button.'),
    approach:
      'Django REST Framework with SimpleJWT authentication, throttling, search and pagination, Swagger and ReDoc documentation through drf-yasg, bulk poll creation and bulk voting, served with WhiteNoise on Render’s free tier (the first request can take a minute to wake it).',
    stack: ['Django REST', 'SimpleJWT', 'drf-yasg', 'PostgreSQL', 'Render'],
    repo: 'https://github.com/kopiladevkota/poll_mgmt_api_system',
    demo: 'https://poll-mgmt-api-system.onrender.com/',
  },
  {
    id: 'catalog-backend',
    title: 'Material Catalog Backend',
    summary: 'FastAPI service for construction-material products, suppliers and offers, with unit conversion, view analytics and a pytest suite.',
    category: 'Back end & APIs',
    featured: false,
    period: 'Jan 2026',
    cover: 'api',
    approach:
      'Products carry flexible JSON attributes with automatic metric-to-imperial conversion; suppliers are tiered; product views are recorded as events and a trending endpoint ranks them. Authentication uses JWT with Argon2 password hashing.',
    stack: ['FastAPI', 'SQLAlchemy', 'JWT', 'Argon2', 'pytest'],
    repo: 'https://github.com/kopiladevkota/backend_task',
  },
  {
    id: 'weatherdash',
    title: 'WeatherDash',
    summary: 'Responsive weather dashboard with live conditions, air quality, forecasts, interactive charts and location detection.',
    category: 'Web & tools',
    featured: false,
    period: 'May – Jul 2026',
    cover: pic('projects/weatherdash', 'WeatherDash showing Pokhara at 26 degrees, clear sky, above a temperature-trend line chart for the week.'),
    stack: ['React', 'Vite', 'Tailwind CSS', 'Recharts', 'OpenWeatherMap API'],
    repo: 'https://github.com/kopiladevkota/weather-app-dashboard',
  },
  {
    id: 'system-info-reporter',
    title: 'System Info Reporter',
    summary: 'Command-line monitor for CPU, memory and disk usage with high-usage alerts, published on PyPI.',
    category: 'Web & tools',
    featured: false,
    period: 'Mar 2026',
    cover: 'terminal',
    stack: ['Python', 'psutil', 'PyPI packaging'],
    repo: 'https://github.com/kopiladevkota/system-info-reporter',
    demo: 'https://pypi.org/project/system-info-reporter-kopila/',
  },
];
