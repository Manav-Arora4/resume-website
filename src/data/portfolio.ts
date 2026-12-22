const assetPath = (fileName: string) => `${import.meta.env.BASE_URL}${fileName}`;

export type Metric = {
  value: string;
  label: string;
};

export type ProjectCategory = 'ai' | 'ml' | 'data';

export const projectCategories: { id: ProjectCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI' },
  { id: 'ml', label: 'ML' },
  { id: 'data', label: 'Data Analytics / Science' }
];

export type ProjectKind = 'internship' | 'personal' | 'academic' | 'competition';

export const projectKindLabels: Record<ProjectKind, string> = {
  internship: 'Internship work',
  personal: 'Personal project',
  academic: 'Academic project',
  competition: 'Competition'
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
  title: 'Final-year AI/ML student',
  location: 'Navi Mumbai, India',
  headline: 'I build LLM and ML systems, from model training to deployed APIs.',
  intro:
    'Final-year B.Tech student in Computer Science (AI & ML), building production LLM and agent systems end to end. As an AI Agent Intern at Qenix Labs I work on UpNexa, a multi-agent marketing platform, and Hermes, an automated short-form video pipeline. Before that I built an LLM pipeline that turns SEC filings into structured financial data at Plattr.io, and a YOLOv11 detector for an autonomous drone team. I work across the stack: model training, backend APIs and deployment.',
  availability: 'Open to full-time roles in applied ML, LLM systems and recommender systems from June 2027.',
  availableFrom: 'Full-time from June 2027',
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
      role: 'Machine Learning Lead',
      company: 'OutPulse, college-funded drone team (ISDC)',
      period: 'Dec 2024 – Feb 2025',
      location: 'Mumbai',
      stack: ['YOLOv11', 'OpenCV', 'ONNX'],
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
        'A crop-health platform for tomato growers with three parts: a leaf-disease classifier that works on real field photos, not just lab images; an advisor that answers only from cited farming sources; and an ESP32-S3 sensor node I designed and built, streaming live soil and air readings.',
      model3d: {
        src: assetPath('deepcrop/field-unit.json'),
        downloadUrl: assetPath('deepcrop/deepcrop-field-unit.step'),
        caption: 'The field sensor unit I modelled in build123d. Drag to rotate.'
      },
      metrics: [
        { value: '27% → 63%', label: 'accuracy on 188 held-out field photos' },
        { value: '99.5%', label: 'accuracy on lab photos (PlantVillage), kept' },
        { value: '95%', label: 'advisor retrieval, top-3, on 20 test queries' }
      ],
      details: [
        'The problem: my first model scored 99.6% on lab photos but 27% on real field photos. Field-style augmentation plus 446 real photos in training lifted field accuracy to 63% (macro-F1 0.15 → 0.67) without losing lab accuracy.',
        'The advisor (RAG over ChromaDB) answers only from 15 extension-service and FAO documents. Automated checks confirmed that every quoted reading, citation and number in all 837 test answers was real.',
        'The sensor node (temperature, humidity, soil moisture, pH) sends readings over authenticated HTTPS to a React dashboard and an Android app, in a 3D-printed case I designed.'
      ],
      stack: ['PyTorch', 'EfficientNet', 'FastAPI', 'ChromaDB', 'React', 'ESP32-S3', 'build123d'],
      githubUrl: 'https://github.com/Manav-Arora4/DeepCrop'
    },
    {
      title: 'UpNexa — AI marketing for Indian SMBs',
      kind: 'internship',
      category: 'ai',
      context: 'Qenix Labs, Oct 2026 – present',
      image: {
        src: assetPath('project-upnexa.jpg'),
        alt: 'UpNexa’s home page: “Your business, now always visible, active and growing”, with plan, create, festival-campaign, grow and track features'
      },
      summary:
        'A marketing platform for small Indian businesses. AI agents research a business’s market and competitors, then draft on-brand posts, images and video ads. Nothing is published until the owner approves it.',
      metrics: [],
      details: [
        'Built the research agents so every claim keeps its source and is labelled measured, cited or assumed, with a confidence level.',
        'Built a model gateway across OpenAI, Anthropic and DeepSeek that records each call’s real cost and bills it to the customer through Razorpay.',
        'Built Disha, a voice assistant in 11 Indian languages that moves around the app for the user and only acts after they confirm.',
        'Integrated the Meta, YouTube and Google Business Profile APIs, so approved posts publish to Instagram straight from the platform.'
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
        'A full-stack recommender for Steam players. You sign in with Steam, it reads your library, and it suggests games you don’t own yet. Trained on 11M+ user–game interactions across 50K+ games.',
      image: {
        src: assetPath('project-game-recommendation.png'),
        alt: 'The recommender’s “For You” page showing ranked game picks with match percentages'
      },
      metrics: [
        { value: '17.8%', label: 'HitRate@20, vs 1.0% for a popularity baseline' },
        { value: '<50 ms', label: 'response time' },
        { value: '11M+', label: 'interactions' }
      ],
      details: [
        'Combines collaborative filtering (Bayesian Personalized Ranking) with 384-dim content embeddings searched through FAISS.',
        'A final MMR re-ranking step adds variety, trading a little hit rate (17.8% → 17.2%) for less repetitive lists.',
        'Approximate nearest-neighbour search plus Redis caching keep responses under 50 ms. Deployed on Render and Vercel with Neon Postgres and Upstash Redis.'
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
        'A personal follow-up to my Plattr.io internship, focused on the part that pipeline didn’t do: answering questions about SEC 10-K annual reports with a citation to the exact filing behind every figure.',
      metrics: [
        { value: '81%', label: 'answers fully grounded in the filing' },
        { value: '100%', label: 'citations pointing to a real passage' },
        { value: '16', label: 'questions in the hand-written eval set' }
      ],
      details: [
        'Pulls 10-Ks straight from SEC EDGAR (Apple, Microsoft, JPMorgan, Tesla and Walmart by default), cleans them and splits them into chunks that keep ticker, year and accession number.',
        'BGE-small embeddings in ChromaDB for retrieval; Groq writes the answer from the retrieved passages only.',
        'The eval set mixes factual, strategic, comparative and refusal questions. 3 of the 16 answers missed the expected figure; every citation still pointed to a real passage.'
      ],
      stack: ['Python', 'ChromaDB', 'sentence-transformers', 'Groq', 'SEC EDGAR'],
      githubUrl: 'https://github.com/Manav-Arora4/RAG-bot-SEC-filings'
    },
    {
      title: 'Project Airavat — cone detection',
      kind: 'competition',
      category: 'ml',
      date: 'Feb 2025',
      context: 'ML lead, OutPulse (college-funded ISDC team) — placed 14th of 50',
      summary:
        'The vision model for our team’s drone at the International Space Drone Competition: a YOLOv11 detector that finds traffic cones in camera and aerial video so the drone can navigate in real time.',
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
        'Exported to ONNX so inference runs on the drone, with no cloud dependency.'
      ],
      stack: ['Python', 'YOLOv11', 'OpenCV', 'ONNX'],
      githubUrl: 'https://github.com/Manav-Arora4/ProjectAiravat'
    },
    {
      title: 'Flight delay prediction — a regression benchmark',
      kind: 'personal',
      category: 'data',
      date: 'Aug 2026',
      summary:
        'A benchmark of 7 regression models on all 6.97M US domestic flights from 2024. It predicts arrival delay from what is known when the flight departs, including the departure delay itself, with nothing recorded after take-off.',
      metrics: [
        { value: '0.947', label: 'R² (Ridge, held-out test set)' },
        { value: '13.4 min', label: 'RMSE' },
        { value: '6.97M', label: 'flights' }
      ],
      details: [
        'Departure delay does most of the work: arrival delay is close to departure delay plus a carrier and route offset, which is why simple linear models match decision trees here.',
        'Leakage protocol: every post-departure column (wheels-on, taxi times, air time, delay causes) is removed before feature engineering.',
        'Ridge matched plain linear regression while training 4× faster, at about 2.6 µs per prediction.',
        'A documented failure case: Random Forest with default square-root feature sampling scored R² 0.20, because among ~12,450 one-hot columns it rarely got to split on departure delay.'
      ],
      stack: ['Python', 'scikit-learn', 'pandas', 'Jupyter'],
      githubUrl: 'https://github.com/Manav-Arora4/regression-benchmark'
    },
    {
      title: 'Financial statement analyzer',
      kind: 'internship',
      category: 'ai',
      context: 'Plattr.io, May – Jul 2025',
      summary:
        'An LLM pipeline that reads SEC 10-Q quarterly filings and turns them into structured financial datasets and risk signals, served through a REST API.',
      metrics: [],
      details: [
        'Splits long filings into chunks so OpenAI and Anthropic models can extract metrics, risk factors and company signals within their context limits.',
        'Outputs 18 metadata fields per filing; 14 Flask endpoints serve filings, insider trades and earnings transcripts pulled from SEC-API and FMP.'
      ],
      stack: ['Python', 'Flask', 'OpenAI', 'Anthropic', 'SEC-API'],
      confidential: true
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
        'Under 100 ms per prediction, with a feedback loop for retraining.'
      ],
      stack: ['Python', 'scikit-learn', 'FastAPI', 'Naive Bayes'],
      githubUrl: 'https://github.com/Manav-Arora4/PhishingDetector'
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
