import type { SkillGroup } from './types';

/**
 * SKILLS, grouped. Only list tools you have used in real code.
 * No percentages or ratings on purpose: the evidence line says where to look.
 */
export const skills: SkillGroup[] = [
  {
    name: 'Languages',
    items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'HTML and CSS'],
  },
  {
    name: 'Machine learning',
    items: [
      'scikit-learn (ensembles, SVM, k-NN, decision trees)',
      'Model selection and grid search',
      'Cross-validation',
      'SHAP explanations',
      'Feature engineering',
      'Content-based recommendation',
    ],
    evidence: 'AutoML Agent, Movie Recommender',
  },
  {
    name: 'LLMs and retrieval',
    items: [
      'Retrieval-augmented generation',
      'LangChain',
      'LangGraph agents and tool calling',
      'ChromaDB',
      'Pinecone',
      'Sentence-transformer embeddings',
      'Groq, OpenAI, Anthropic and Google APIs',
      'Prompt design',
    ],
    evidence: 'Intellexa, Medical RAG Chatbot, YouTube Conversational AI',
  },
  {
    name: 'Data analysis and visualisation',
    items: ['pandas', 'NumPy', 'Plotly', 'Seaborn', 'Matplotlib', 'Streamlit', 'Recharts'],
    evidence: 'Olympics Analysis, WeatherDash',
  },
  {
    name: 'Back end and APIs',
    items: ['Django and Django REST Framework', 'FastAPI', 'Flask', 'JWT authentication', 'Celery and Redis', 'SQLAlchemy', 'pytest', 'OpenAPI and Swagger'],
    evidence: 'AutoML Agent, Poll Management API, Material Catalog Backend',
  },
  {
    name: 'Front end',
    items: ['React', 'TypeScript', 'Vite', 'MUI', 'Tailwind CSS'],
    evidence: 'AutoML Agent, WeatherDash, this site',
  },
  {
    name: 'Data stores',
    items: ['PostgreSQL', 'SQLite', 'ChromaDB', 'Pinecone'],
  },
  {
    name: 'Delivery',
    items: ['Docker Compose', 'GitHub Actions', 'Render', 'Cloudflare Pages', 'PyPI packaging', 'Git and Git LFS'],
    evidence: 'AutoML Agent, Poll Management API, System Info Reporter',
  },
];
