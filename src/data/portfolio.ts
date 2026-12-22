const assetPath = (fileName: string) => `${import.meta.env.BASE_URL}${fileName}`;

export type Metric = {
  value: string;
  label: string;
};

export type ProjectCategory = 'ai' | 'ml' | 'data';

export const projectCategories: { id: ProjectCategory; label: string }[] = [
  { id: 'ai', label: 'AI' },
  { id: 'ml', label: 'ML' },
  { id: 'data', label: 'Data Analytics / Science' }
];

export type ProjectKind = 'internship' | 'personal' | 'academic';

export const projectKindLabels: Record<ProjectKind, string> = {
  internship: 'Internship work',
  personal: 'Personal project',
  academic: 'Academic project'
};

export type Project = {
  title: string;
  category: ProjectCategory;
  kind: ProjectKind;
  summary: string;
  context?: string;
  date?: string;
  image?: { src: string; alt: string };
  model3d?: { src: string; downloadUrl: string; caption: string };
  metrics: Metric[];
  details: string[];
  stack: string[];
  githubUrl?: string;
  demoUrl?: string;
  // Link text for demoUrl; defaults to "Live demo". Internship products use their site name instead.
  demoLabel?: string;
  confidential?: boolean;
};

export type Role = {
  role: string;
  company: string;
  period: string;
  location: string;
  stack: string[];
  highlights: string[];
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  image: string;
  verifyUrl: string;
};

// Update this one file to refresh copy, links, projects, skills, and certificates across the site.
export const portfolio = {
  name: 'Manav Arora',
  title: 'AI & Machine Learning Engineer',
  location: 'Navi Mumbai, India',
  headline: 'I build machine learning systems that make it to production.',
  intro:
    'Final-year B.Tech student in Computer Science (AI & ML), building production LLM and agent systems end to end. As an AI Agent Intern at Qenix Labs I build UpNexa, a multi-agent marketing platform, and Hermes, an automated short-form video pipeline. Before that I built an LLM pipeline that turns SEC filings into structured financial data at Plattr.io, and a YOLOv11 detector for an autonomous drone team. I work across the stack: model training, backend APIs and deployment.',
  availability: 'Open to full-time roles in applied ML, LLM systems and recommender systems from June 2027.',
  resumeUrl: assetPath('Manav_Arora_Resume_Latest.pdf'),
  email: 'manav-manu-arora@outlook.com',
  phone: '+91 89289 86507',
  phoneHref: 'tel:+918928986507',
  links: {
    github: 'https://github.com/Manav-Arora4',
    linkedin: 'https://www.linkedin.com/in/manav-arora4'
  },
  experience: [
    {
      role: 'AI Agent Intern',
      company: 'Qenix Labs',
      period: 'Oct 2026 – present',
      location: 'Mumbai',
      stack: ['FastAPI', 'Redis', 'PostgreSQL', 'Next.js', 'TypeScript', 'FFmpeg', 'OpenRouter'],
      highlights: [
        'Hermes: built a pipeline that turns a topic into a finished 60-second Short, Reel or TikTok (research, script, video, voice, captions and QA) with human review before publishing.',
        'Kept a finished Short at about $0.50 with a multi-provider LLM layer that fails over across 3 models, and a Redis job queue with a FastAPI worker service running multi-stage jobs across 3 video and 3 image models.',
        'UpNexa: built a multi-tenant AI marketing platform for Indian SMBs where 24 specialised agents research a business and its competitors, then draft on-brand posts, images and video ads that a person approves.',
        'Built a model gateway (OpenAI, Anthropic, DeepSeek) that tracks each call’s real cost and bills it via Razorpay, and Disha, an 11-language voice assistant that acts only after the user confirms.'
      ]
    },
    {
      role: 'AI Intern',
      company: 'Plattr.io',
      period: 'May – Jul 2025',
      location: 'Remote',
      stack: ['Flask', 'OpenAI API', 'Anthropic API', 'FMP API'],
      highlights: [
        'Built an end-to-end pipeline on SEC-API that turns raw EDGAR 10-Q filings into structured datasets (18 metadata fields, 14-field exports).',
        'Designed the multi-stage flow (query, extraction, chunking, transformation, LLM analysis) and shipped 14 Flask REST endpoints for filings, insider trades, transcripts and analysis.',
        'Integrated OpenAI and Anthropic models with chunked processing to extract metrics, risks and company signals.'
      ]
    },
    {
      role: 'Machine Learning Engineer',
      company: 'OutPulse (open source)',
      period: 'Dec 2024 – Feb 2025',
      location: 'Mumbai',
      stack: ['YOLOv11', 'OpenCV', 'ONNX', 'LiDAR'],
      highlights: [
        'Trained a YOLOv11 cone detector on 962 images / 1,736 annotations with augmentation and fine-tuning over 100 epochs.',
        'Built a real-time OpenCV inference pipeline for webcam and video input, reaching 0.77 mAP50 and 0.89 precision on validation data.',
        'Exported to ONNX for edge deployment, so inference runs across embedded systems without a cloud dependency.',
        'College-funded team at the International Space Drone Competition (ISDC), placing 14th of 50.'
      ]
    }
  ] satisfies Role[],
  education: {
    school: 'Atlas SkillTech University, Mumbai',
    degree: 'B.Tech, Computer Science — Artificial Intelligence & Machine Learning',
    grade: 'CGPA 7.7 / 10',
    period: '2023 – Jun 2027'
  },
  projects: [
    {
      title: 'DeepCrop — AI crop-health platform',
      kind: 'academic',
      category: 'ai',
      context: 'Final-year university project',
      date: 'Dec 2026',
      summary:
        'A crop-health platform for tomato growers: a leaf-disease classifier that holds up in the field, a RAG advisor that answers only from cited farming sources, and an ESP32-S3 sensor node streaming live soil and air readings.',
      model3d: {
        src: assetPath('deepcrop/field-unit.json'),
        downloadUrl: assetPath('deepcrop/deepcrop-field-unit.step'),
        caption: 'The field sensor unit, modelled in build123d. Drag to rotate.'
      },
      metrics: [
        { value: '27→63%', label: 'real-world leaf accuracy' },
        { value: '95%', label: 'top-3 retrieval accuracy' },
        { value: '837/837', label: 'advisor answers passed checks' }
      ],
      details: [
        'Fixed a lab-to-field gap with field-style augmentation: macro-F1 went from 0.15 to 0.67 while EfficientNet-B0 kept 99.5% on PlantVillage.',
        'The ChromaDB advisor cites its sources; every test answer passed automated checks on citations, readings and numbers.',
        'An ESP32-S3 node (temperature, humidity, soil moisture, pH) streams over authenticated HTTPS to a React dashboard and an Android app, in a 3D-printed case I designed.'
      ],
      stack: ['PyTorch', 'FastAPI', 'ChromaDB', 'React', 'ESP32-S3', 'build123d'],
      githubUrl: 'https://github.com/Manav-Arora4/DeepCrop'
    },
    {
      title: 'UpNexa — AI marketing for Indian SMBs',
      kind: 'internship',
      category: 'ai',
      context: 'Built at Qenix Labs',
      image: {
        src: assetPath('project-upnexa.jpg'),
        alt: 'UpNexa’s home page: “Your business, now always visible, active and growing”, with plan, create, festival-campaign, grow and track features'
      },
      summary:
        'A multi-tenant marketing platform where 24 specialised agents research a business’s market and competitors, then draft on-brand posts, images and video ads that a person approves before anything is published.',
      metrics: [
        { value: '24', label: 'specialised agents' },
        { value: '11', label: 'languages in the voice assistant' },
        { value: '3', label: 'LLM providers behind one gateway' }
      ],
      details: [
        'Research keeps its sources: every claim is labelled measured, cited or assumed, with a confidence level.',
        'A model gateway across OpenAI, Anthropic and DeepSeek tracks each call’s real cost and bills it through Razorpay.',
        'Disha, the voice assistant, navigates the app and acts only after the user confirms.',
        'Meta, YouTube and Google Business Profile integrations; the first live Instagram post went out through the platform.'
      ],
      stack: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis'],
      demoUrl: 'https://upnexa.in',
      demoLabel: 'Visit upnexa.in'
    },
    {
      title: 'Steam game recommender',
      kind: 'personal',
      category: 'ml',
      date: 'Jul 2026',
      summary:
        'A full-stack hybrid recommender for Steam: Bayesian Personalized Ranking blended with 384-dim FAISS embeddings and MMR re-ranking for diversity, trained on 11M+ interactions across 50K+ games.',
      image: {
        src: assetPath('project-game-recommendation.png'),
        alt: 'The recommender’s “For You” page showing ranked game picks with match percentages'
      },
      metrics: [
        { value: '17.8%', label: 'HitRate@20' },
        { value: '<50 ms', label: 'response time' },
        { value: '11M+', label: 'interactions' }
      ],
      details: [
        'Steam sign-in and library sync, so recommendations come from what you actually own.',
        'ANN search plus Redis caching keeps responses under 50 ms.',
        'Deployed on Render and Vercel with Neon Postgres and Upstash Redis.'
      ],
      stack: ['Python', 'FastAPI', 'FAISS', 'React', 'PostgreSQL', 'Redis'],
      githubUrl: 'https://github.com/Manav-Arora4/game-recommendation-system',
      demoUrl: 'https://recommendation-btw-sand.vercel.app/'
    },
    {
      title: 'FinRAG-Mini — cited answers from 10-K filings',
      kind: 'personal',
      category: 'ai',
      date: 'Aug 2026',
      summary:
        'A RAG system that answers questions about SEC 10-K annual reports and cites the filing behind every figure. It pulls filings straight from EDGAR and covers Apple, Microsoft, JPMorgan, Tesla and Walmart by default.',
      metrics: [
        { value: '100%', label: 'citation validity' },
        { value: '81%', label: 'factual grounding' },
        { value: '1.00', label: 'MRR on the eval set' }
      ],
      details: [
        'Pipeline: EDGAR ingestion and cleaning, paragraph-aware chunking (~650 words, 100 overlap) that keeps ticker, year and accession number, BGE-small embeddings in ChromaDB, then Groq for the answer.',
        'Ships with its own evaluation: factual, strategic, comparative and refusal questions, scored on retrieval, grounding and citations.',
        'Tested to refuse, not guess, when the filings don’t hold the answer.'
      ],
      stack: ['Python', 'ChromaDB', 'sentence-transformers', 'Groq', 'SEC EDGAR'],
      githubUrl: 'https://github.com/Manav-Arora4/RAG-bot-SEC-filings'
    },
    {
      title: 'Financial statement analyzer',
      kind: 'internship',
      category: 'ai',
      context: 'Built at Plattr.io',
      summary:
        'An LLM pipeline that reads SEC 10-Q filings and produces structured financial datasets and risk signals, exposed through a REST API.',
      metrics: [
        { value: '45+', label: '10-Q filings processed' },
        { value: '14', label: 'REST endpoints' },
        { value: '18', label: 'metadata fields' }
      ],
      details: [
        'Chunked LLM processing across OpenAI and Anthropic models to stay inside context limits.',
        'Pulls filings, insider trades and earnings transcripts from SEC-API and FMP.'
      ],
      stack: ['Python', 'Flask', 'OpenAI', 'Anthropic', 'SEC-API'],
      confidential: true
    },
    {
      title: 'Project Airavat — cone detection',
      kind: 'academic',
      category: 'ml',
      context: 'OutPulse, college-funded ISDC team — placed 14th of 50',
      summary:
        'A YOLOv11 model that detects traffic cones in images, webcam feeds and aerial video so a drone can navigate in real time.',
      image: {
        src: assetPath('cone-detection.jpg'),
        alt: 'Model output on a street scene with seven cones detected at 0.91–0.98 confidence'
      },
      metrics: [
        { value: '0.77', label: 'mAP50 (validation)' },
        { value: '0.89', label: 'precision' },
        { value: '14th / 50', label: 'ISDC placing' }
      ],
      details: [
        'Trained on 962 images with 1,736 annotations, using augmentation and fine-tuning over 100 epochs.',
        'Exported to ONNX so inference runs on-board, with no cloud dependency.'
      ],
      stack: ['Python', 'YOLOv11', 'OpenCV', 'ONNX', 'LiDAR'],
      githubUrl: 'https://github.com/Manav-Arora4/ProjectAiravat'
    },
    {
      title: 'Phishing email detector',
      kind: 'personal',
      category: 'ml',
      date: 'Mar 2026',
      summary:
        'An NLP classifier for phishing emails that uses text, URL patterns and HTML structure, served through a FastAPI backend and a browser extension.',
      metrics: [
        { value: '96.7%', label: 'accuracy' },
        { value: '0.953', label: 'F1 score' },
        { value: '~1.9%', label: 'false-positive rate' }
      ],
      details: [
        'Trained on 164K+ emails with a 20K-token vocabulary.',
        'Sub-100 ms inference, with a feedback loop for retraining.'
      ],
      stack: ['Python', 'scikit-learn', 'FastAPI', 'Naive Bayes'],
      githubUrl: 'https://github.com/Manav-Arora4/PhishingDetector'
    },
    {
      title: 'Flight delay prediction — a regression benchmark',
      kind: 'personal',
      category: 'data',
      date: 'Aug 2026',
      summary:
        'A benchmark of 7 regression models on all 6.97M US domestic flights from 2024, predicting arrival delay using only what is known before take-off, written up as a full research paper.',
      metrics: [
        { value: '0.947', label: 'R² (Ridge, held-out)' },
        { value: '13.4 min', label: 'RMSE' },
        { value: '6.97M', label: 'flights' }
      ],
      details: [
        'Strict leakage protocol: every post-departure column (wheels-on, taxi times, air time, delay attributions) is removed before feature engineering.',
        'Ridge matches OLS and degree-2 polynomial models while training 4× faster than OLS, at about 2.6 µs per prediction.',
        'Shows why Random Forest collapses (R² 0.20) when square-root feature sampling meets thousands of sparse one-hot columns.',
        'A notebook per stage, 5-fold cross-validation and saved models, reproducible from the raw BTS data.'
      ],
      stack: ['Python', 'scikit-learn', 'pandas', 'Jupyter'],
      githubUrl: 'https://github.com/Manav-Arora4/regression-benchmark'
    },
    {
      title: 'FPS prediction',
      kind: 'personal',
      category: 'data',
      summary:
        'A regression model that estimates in-game frame rate from hardware configuration, resolution and graphics settings.',
      metrics: [],
      details: ['Covers data cleaning, feature encoding, model comparison and error analysis.'],
      stack: ['Python', 'scikit-learn', 'pandas'],
      githubUrl: 'https://github.com/Manav-Arora4/fpsPrediction'
    }
  ] satisfies Project[],
  skills: [
    {
      category: 'LLMs & agents',
      items: ['OpenAI API', 'Anthropic API', 'OpenRouter', 'Ollama', 'LangChain', 'RAG', 'ChromaDB', 'FAISS', 'pgvector', 'Hugging Face']
    },
    {
      category: 'ML & AI',
      items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'NLP', 'Computer vision', 'Recommender systems', 'YOLO', 'OpenCV']
    },
    { category: 'Backend & frontend', items: ['FastAPI', 'Flask', 'SQLAlchemy', 'Next.js', 'React', 'Tailwind', 'FFmpeg'] },
    { category: 'Languages', items: ['Python', 'TypeScript', 'SQL', 'C#'] },
    { category: 'Databases', items: ['PostgreSQL', 'Redis', 'MongoDB', 'MySQL'] },
    { category: 'Cloud & DevOps', items: ['Docker', 'Git', 'GitHub Actions', 'Playwright', 'ONNX Runtime', 'Vercel', 'Render', 'Neon', 'Upstash'] },
    { category: 'Data & analytics', items: ['pandas', 'NumPy', 'Matplotlib', 'Power BI', 'Jupyter'] }
  ] satisfies SkillGroup[],
  certificates: [
    {
      title: 'Advanced Learning Algorithms',
      issuer: 'DeepLearning.AI & Stanford Online',
      date: 'Nov 2024',
      image: assetPath('cert-advanced-learning-algorithms.png'),
      verifyUrl: 'https://coursera.org/verify/O06W4KNY6QWU'
    },
    {
      title: 'Supervised Machine Learning: Regression and Classification',
      issuer: 'DeepLearning.AI & Stanford Online',
      date: 'Sep 2024',
      image: assetPath('cert-supervised-machine-learning.png'),
      verifyUrl: 'https://coursera.org/verify/1ODCA1GHQ5NA'
    }
  ] satisfies Certificate[]
};
