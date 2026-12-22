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
  // fit 'contain' shows the whole image (charts); the default crops screenshots to fill the frame
  image?: { src: string; alt: string; fit?: 'contain' };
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
    'Final-year B.Tech student in Computer Science (AI & ML), building LLM and agent systems end to end, from model gateways to deployed apps. As an AI Agent Intern at Qenix Labs I’ve built two products on my own: UpNexa, a multi-agent marketing platform, and Hermes, an automated short-form video pipeline. Before that I built an LLM pipeline that turns SEC filings into structured financial data at Plattr.io, and a YOLOv11 detector for an autonomous drone team. I work across the stack: model training, backend APIs and deployment.',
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
        'Qenix Labs is a development lab that builds software, websites and services for a group of connected companies, including UpNexa. I’m the sole engineer on the two products below: I designed, built and deployed each one myself, from the agents and backend to the dashboard.',
        'Hermes: built a pipeline that turns a topic into a finished 60-second Short, Reel or TikTok (research, script, video, voice, captions and QA), with a human review before anything is published. Hermes is an internal tool: it has produced many finished Shorts, which aren’t public.',
        'Kept a finished Short at about $0.50 with an LLM layer that fails over across 3 models, and a Redis job queue with FastAPI workers that runs multi-stage jobs across 3 video and 3 image models. Also built an idea scorer that ranks video concepts by expected ad revenue per 1,000 views, competition and return on cost.',
        'UpNexa: built a multi-agent marketing platform for Indian SMBs, including research agents that keep the source of every claim, a model gateway that records each AI call’s cost and bills it through Razorpay, and Disha, an 11-language voice assistant. More under Projects.'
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
        'Led the machine-learning work for our college-funded team at the International Space Drone Competition (ISDC), which placed 14th of 50.',
        'Built the drone’s YOLOv11 cone detector and its on-board ONNX inference. Numbers and code under Projects.'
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
      context: 'Final-year university project · solo',
      date: 'Dec 2026',
      summary:
        'A crop-health platform for tomato growers that I built on my own, with three parts: a leaf-disease classifier that works on real field photos, not just lab images; an advisor that answers only from cited farming sources; and an ESP32-S3 sensor node, streaming live soil and air readings.',
      model3d: {
        src: assetPath('deepcrop/field-unit.json'),
        downloadUrl: assetPath('deepcrop/deepcrop-field-unit.step'),
        caption: 'The field sensor unit I modelled in build123d. Drag sideways to rotate.'
      },
      metrics: [
        { value: '27% → 63%', label: 'accuracy on 188 held-out field photos' },
        { value: '99.5%', label: 'lab-photo accuracy after the fix (PlantVillage)' },
        { value: '95%', label: 'advisor retrieval, top-3, on 20 test queries' }
      ],
      details: [
        'The problem: my first model scored 99.6% on lab photos but 27% on real field photos. Field-style augmentation plus 446 real photos in training lifted field accuracy to 63% (macro-F1 0.15 → 0.67) without losing lab accuracy.',
        'The advisor (RAG over ChromaDB) answers only from 15 extension-service and FAO documents. Retrieval was tested on 20 symptom queries (95% found the right document in the top 3). Separately, it wrote advice for 837 sets of real sensor readings, and automated checks confirmed every quoted reading, citation and number in all 837 was real.',
        'The sensor node (temperature, humidity, soil moisture, pH) sends readings over authenticated HTTPS to a React dashboard and an Android app, in a 3D-printed case I designed.'
      ],
      stack: ['PyTorch', 'EfficientNet', 'FastAPI', 'ChromaDB', 'React', 'ESP32-S3', 'build123d'],
      githubUrl: 'https://github.com/Manav-Arora4/DeepCrop'
    },
    {
      title: 'UpNexa — AI marketing for Indian SMBs',
      kind: 'internship',
      category: 'ai',
      context: 'Qenix Labs · sole engineer · Oct 2026 – present',
      image: {
        src: assetPath('project-upnexa.jpg'),
        alt: 'UpNexa’s home page: “Your business, now always visible, active and growing”, with plan, create, festival-campaign, grow and track features'
      },
      summary:
        'A marketing platform for small Indian businesses that I designed and built on my own. AI agents research a business’s market and competitors, then draft on-brand posts, images and video ads. Nothing is published until the owner approves it.',
      metrics: [],
      details: [
        'Built the research agents so every claim keeps its source and is labelled measured, cited or assumed, with a confidence level.',
        'Built a model gateway across OpenAI, Anthropic and DeepSeek that records each call’s real cost and bills it to the customer through Razorpay.',
        'Built Disha, a voice assistant in 11 Indian languages that moves around the app for the user and only acts after they confirm.',
        'Integrated the Meta, YouTube and Google Business Profile APIs, and published the platform’s first live Instagram post through them.'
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
      context: '56 stars on GitHub',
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
      title: 'ML Three Ways — NumPy vs scikit-learn vs Rust',
      kind: 'personal',
      category: 'ml',
      date: 'Dec 2026',
      summary:
        'Five models (linear and logistic regression, K-Means, a decision tree and a neural network) each built three ways: from scratch in NumPy, with scikit-learn, and in Rust called from Python. All three are trained on the same data with the same settings, then compared on accuracy, speed and memory.',
      image: {
        src: assetPath('project-ml-three-ways.png'),
        alt: 'Bar chart of training time per model for NumPy, scikit-learn and Rust on 1 core and all cores, on a log scale',
        fit: 'contain'
      },
      metrics: [
        { value: '5 of 5', label: 'models fastest in Rust on 16 threads (1M rows)' },
        { value: '15×', label: 'faster than scikit-learn (Rust tree, 1M rows)' },
        { value: '97.1%', label: 'MNIST accuracy, same in all three' }
      ],
      details: [
        'Every model gives the same result in all three versions, and the neural-network loss curves match to 6 significant digits. That took one shared config, the same data files and start weights, and switching off scikit-learn’s extras (Adam, L2, momentum, shuffling).',
        'Profiling drove the speed-ups: sorting each feature once at the root made the NumPy tree 2× faster and quicker than scikit-learn’s. Flame graphs led to running Rust linear and logistic regression over row chunks in parallel (4× and 10× on 16 threads, with bit-identical weights), so plain gradient descent now ties scikit-learn’s closed-form solve and beats its lbfgs.',
        'Bigger MNIST batches use the 16 threads better (3.6× at batch 512) but cost accuracy. Scaling the learning rate with the batch won most of it back: 95.1% → 96.9% at batch 128.',
        'A lesson from it: my first Rust linear regression was 7× slower than NumPy because it read the matrix column by column. One pass over contiguous rows brought it level.',
        'Rust is called from Python through PyO3 for a few milliseconds of overhead at most, and CI runs pytest and cargo test on every push.'
      ],
      stack: ['Python', 'NumPy', 'scikit-learn', 'Rust', 'PyO3', 'rayon'],
      githubUrl: 'https://github.com/Manav-Arora4/ML-Three-Ways'
    },
    {
      title: 'FinRAG-Mini — cited answers from 10-K filings',
      kind: 'personal',
      category: 'ai',
      date: 'Aug 2026',
      summary:
        'A personal follow-up to my Plattr.io internship, focused on the part that pipeline didn’t do: answering questions about SEC 10-K annual reports with a citation to the exact filing behind every figure.',
      metrics: [
        { value: '81%', label: 'answers with the expected figure (13 of 16)' },
        { value: '100%', label: 'citations to a passage that exists in the filing' },
        { value: '16', label: 'hand-written test questions' }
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
