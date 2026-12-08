import type { SkillGroup } from './types';

/**
 * SKILLS, grouped. Only list tools you have used in real code.
 * No percentages or ratings on purpose: the evidence line says where to look.
 * Icons: brain, chart, sigma, bot, server, layout, database, rocket, code.
 */
export const skills: SkillGroup[] = [
  {
    name: 'Data science and machine learning',
    icon: 'brain',
    items: [
      'scikit-learn',
      'Ensembles (random forest, gradient boosting, AdaBoost)',
      'SVM, k-NN, decision trees',
      'Model selection and grid search',
      'Cross-validation',
      'SHAP explanations',
      'Feature engineering',
      'Recommender systems',
    ],
    evidence: 'AutoML Agent, Movie Recommender, modelling notebooks',
  },
  {
    name: 'Statistical programming',
    icon: 'sigma',
    items: [
      'Linear, ridge and lasso regression',
      'Logistic regression',
      'Clustering (k-means, k-medoids, hierarchical)',
      'Association rules (Apriori, FP-Growth)',
      'Naive Bayes',
      'Distributions and summary statistics',
      'Standardisation and scaling',
      'Reproducible scripted analysis',
    ],
    evidence: 'Modelling notebooks, data-mining coursework, Olympics Analysis',
  },
  {
    name: 'Data analysis and visualisation',
    icon: 'chart',
    items: ['pandas', 'NumPy', 'Exploratory data analysis', 'Plotly', 'Seaborn', 'Matplotlib', 'Streamlit dashboards', 'Recharts'],
    evidence: 'Olympics Analysis, WeatherDash, this site’s data stories',
  },
  {
    name: 'LLMs and retrieval',
    icon: 'bot',
    items: [
      'Retrieval-augmented generation',
      'LangChain',
      'LangGraph agents and tool calling',
      'Sentence-transformer embeddings',
      'Groq, OpenAI, Anthropic and Google APIs',
      'Prompt design',
    ],
    evidence: 'Intellexa, Medical RAG Chatbot, YouTube Conversational AI',
  },
  {
    name: 'Databases and vector stores',
    icon: 'database',
    items: ['SQL', 'PostgreSQL', 'SQLite', 'SQLAlchemy', 'ChromaDB', 'Pinecone'],
    evidence: 'AutoML Agent, Poll Management API, PostgreSQL CRUD apps',
  },
  {
    name: 'Back end and APIs',
    icon: 'server',
    items: ['Django and Django REST Framework', 'FastAPI', 'Flask', 'JWT authentication', 'Celery and Redis', 'pytest', 'OpenAPI and Swagger'],
    evidence: 'AutoML Agent, Poll Management API, Material Catalog Backend',
  },
  {
    name: 'Front end',
    icon: 'layout',
    items: ['React', 'TypeScript', 'JavaScript', 'Vite', 'MUI', 'Tailwind CSS', 'HTML and CSS'],
    evidence: 'AutoML Agent, WeatherDash, this site',
  },
  {
    name: 'Delivery',
    icon: 'rocket',
    items: ['Git and GitHub', 'GitHub Actions', 'Docker Compose', 'Render', 'Cloudflare Pages', 'PyPI packaging', 'Git LFS'],
    evidence: 'AutoML Agent, Poll Management API, System Info Reporter',
  },
];
