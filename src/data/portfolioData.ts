export type ProjectCategory =
  | 'All'
  | 'Agentic AI'
  | 'Data Science'
  | 'NLP'
  | 'Computer Vision';

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  role: string;
  duration: string;
  problemSolved: string;
  description: string;
  techStack: string[];
  keyFiles: string[];
  githubUrl: string;
  liveUrl?: string;
  col1Image1?: string;
  col1Image2?: string;
  col2Image?: string;
  bentoSpan: 'col-span-1 md:col-span-7' | 'col-span-1 md:col-span-5';
  aspectClass: string;
}

export interface CodeSampleItem {
  id: string;
  title: string;
  subtitle: string;
  project: string;
  readTime: string;
  date: string;
  image: string;
  language: string;
  filePath: string;
  githubUrl: string;
  explanation: string;
  code: string;
}

export interface ExplorationItem {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  image: string;
  galleryImages?: string[];
  fullCaption?: string[];
  rotation: string;
  offsetY: number;
  linkUrl: string;
  tech: string;
  imageScaleClass?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  category: 'Cloud & ML' | 'AI Engineering' | 'Leadership';
  certificateUrl?: string;
  description: string;
  image?: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  title: string;
  organization: string;
  type: 'Education' | 'AI Engineering' | 'AI & Data Science' | 'AI Training';
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export const PROFILE_DATA = {
  fullName: 'Amr Mohamed Khalafalla',
  displayName: 'Amr',
  monogram: 'AK',
  handle: 'amr-ai',
  title: 'AI Engineer | Generative AI & Agentic Systems',
  roles: ['AI Engineer', 'Generative AI Engineer', 'Agentic Systems Builder'],
  school: 'Menoufia University, Faculty of Artificial Intelligence',
  location: 'Cairo, Egypt',
  email: 'amrkhalafalla607@gmail.com',
  portraitName: 'Amr',
  portraitUrl: '/assets/Amr.jpeg',
  graphitePortraitUrl: '/assets/Amr-graphite.png',
  heroTagline:
    'Building multi-agent workflows, retrieval-augmented generation systems, and real-time AI applications with Python, LangGraph, and FastAPI.',
  aboutBio:
    'I am an AI engineer based in Cairo, Egypt, specializing in generative AI, agentic systems, and machine learning. My work spans multi-agent data analysis, real-time conversational AI, and computer vision. I build end-to-end AI applications with Python, LangGraph, FastAPI, and modern LLM tools.',
  socials: {
    github: 'https://github.com/amr-ai',
    linkedin: 'https://www.linkedin.com/in/amr-mohamed8545/',
    portfolio: 'https://portfolio-mty8.vercel.app/',
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'virtual-internship',
    number: '01',
    name: 'Virtual Internship',
    subtitle: 'Agentic AI System',
    category: 'Agentic AI',
    year: '2026',
    role: 'Sprints Project',
    duration: 'Oct - Nov 2026',
    problemSolved:
      'Helps learners find suitable internship tasks and lets meeting participants ask a voice teammate about the discussion.',
    description:
      'The internship work paired a LangGraph task recommender with a real-time meeting assistant. The recommender explains matches using learner skills, task requirements, and dependencies. The linked assistant combines Gemini Live, LiveKit, and Recall.ai for Egyptian Arabic and English voice interactions, with four selectable personas and context handoff between them. The repository documents local simulations and identifies live provider meetings as a pilot step.',
    techStack: ['Python', 'FastAPI', 'LangGraph', 'Gemini Live', 'LiveKit', 'Recall.ai', 'SQLite', 'Supabase'],
    keyFiles: ['README.md', 'docs/SEQUENTIAL_PERSONA_SWITCHING.md', 'docs/MEETING_CHAT.md'],
    githubUrl: 'https://github.com/amr-ai/Meeting-Agent',
    col1Image1: '/assets/projects/virtual-internship.png',
    bentoSpan: 'col-span-1 md:col-span-7',
    aspectClass: 'aspect-[16/11]',
  },
  {
    id: 'daas',
    number: '02',
    name: 'DAAS',
    subtitle: 'Data Analysis Automation System',
    category: 'Data Science',
    year: '2026',
    role: 'Digilians Graduation Project',
    duration: 'Aug 2026',
    problemSolved:
      'Gives small businesses a single workflow for bringing together retail data, tracking KPIs, and understanding changes in sales and customer behavior.',
    description:
      'DAAS ingests files, Google Sheets, and linked databases into project-specific PostgreSQL schemas. It detects table relationships and normalizes Arabic business data during ingestion. Review checkpoints let users approve cleaning steps before the analytics pipeline runs. Specialized agents generate dashboards, forecasts, customer segments, and churn analyses. A LangGraph copilot routes questions and explains results using metrics computed by the analytics code.',
    techStack: ['Python', 'LangGraph', 'FastAPI', 'Next.js', 'PostgreSQL', 'Pandas', 'Scikit-learn', 'Prophet', 'Plotly'],
    keyFiles: ['README.md', 'ARCHITECTURE_DIAGRAMS.md', 'TECHNICAL_OVERVIEW.md'],
    githubUrl: 'https://github.com/amr-ai/Graduation-Project',
    col1Image1: '/assets/projects/daas.png',
    bentoSpan: 'col-span-1 md:col-span-5',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'argus-ai',
    number: '03',
    name: 'ARGUS AI',
    subtitle: 'AI-Powered Exam Monitoring System',
    category: 'Computer Vision',
    year: '2025',
    role: 'University Graduation Project',
    duration: 'Jun 2025',
    problemSolved:
      'Brings live exam monitoring, attendance, incident review, and reporting into one interface for invigilators.',
    description:
      'ARGUS AI uses YOLOv8 to flag suspected incidents and phones, while ByteTrack keeps track of people across video frames. FaceNet supports identity matching for attendance. A Django dashboard shows live alerts and records stored in SQLite. A retrieval assistant uses LangChain, FAISS, and Ollama so invigilators can query attendance and incident logs in natural language.',
    techStack: ['Python', 'Django', 'YOLOv8', 'ByteTrack', 'FaceNet', 'OpenCV', 'SQLite', 'LangChain', 'FAISS', 'Ollama'],
    keyFiles: ['README.md', 'manage.py', 'requirements.txt'],
    githubUrl: 'https://github.com/amr-ai/Monitoring-Student-Cheating-detetion',
    col1Image1: '/assets/projects/argus-ai.png',
    bentoSpan: 'col-span-1 md:col-span-7',
    aspectClass: 'aspect-[16/11]',
  },
  {
    id: 'arabic-dialect-to-msa',
    number: '04',
    name: 'Arabic Dialect to MSA',
    subtitle: 'Transformer Fine-Tuning for Arabic Translation',
    category: 'NLP',
    year: '2026',
    role: 'Machine Translation Project',
    duration: 'MADAR Parallel Corpus',
    problemSolved:
      'Converts regional Arabic into Modern Standard Arabic so text from different dialects can be read in a common form.',
    description:
      'Prepared parallel dialect and MSA examples from the MADAR corpus, covering varieties including Egyptian, Gulf, and Levantine Arabic. Fine-tuned and compared AraT5, mT5-small, NLLB-600M, and AraBART. The repository reports its strongest results for AraT5 and serves that model through a Flask translation interface and API.',
    techStack: ['Python', 'PyTorch', 'Hugging Face Transformers', 'AraT5', 'MADAR', 'Flask', 'Pandas', 'SacreBLEU'],
    keyFiles: ['README.md', 'app.py', 'notebooks/01_FineTune_AraT5.ipynb'],
    githubUrl: 'https://github.com/amr-ai/Arabic-Dialect-to-MSA',
    col1Image1: '/assets/projects/arabic-dialect-to-msa.png',
    bentoSpan: 'col-span-1 md:col-span-5',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'medai',
    number: '05',
    name: 'MedAI',
    subtitle: 'Lab Report Analysis and Explanatory Chat',
    category: 'Data Science',
    year: '2026',
    role: 'Applied Machine Learning Project',
    duration: 'Document Processing',
    problemSolved:
      'Turns lab report PDFs and images into structured results that can be visualized and explored in one place.',
    description:
      'MedAI is an educational prototype that combines OCR and Gemini Vision to extract lab values, normalize units, and validate missing fields. It separates analyses for blood counts, liver panels, and kidney-risk modeling. A Flask interface displays results and trends, while an OpenRouter-powered chat explains the extracted information.',
    techStack: ['Python', 'Flask', 'Gemini Vision', 'Scikit-learn', 'OpenRouter', 'PyMuPDF', 'Pandas', 'Matplotlib'],
    keyFiles: ['README.md', 'app.py', 'requirements.txt'],
    githubUrl: 'https://github.com/amr-ai/Medical-Ai',
    col1Image1: '/assets/projects/medai.png',
    bentoSpan: 'col-span-1 md:col-span-7',
    aspectClass: 'aspect-[16/11]',
  },
  {
    id: 'character-simulator-rag',
    number: '06',
    name: 'RAG Personas Chat',
    subtitle: 'Character Simulator with Document Retrieval',
    category: 'NLP',
    year: '2025',
    role: 'Conversational AI Project',
    duration: 'Document-grounded Chat',
    problemSolved:
      'Lets a single chat application offer distinct conversation styles while drawing on uploaded reference material.',
    description:
      'Users choose a predefined persona or configure one with its own tone and goals, then index documents as a knowledge base. The FastAPI application uses LangChain and FAISS to retrieve relevant passages for each conversation. Persona instructions shape how answers are delivered, while retrieval supplies context from the indexed material.',
    techStack: ['Python', 'FastAPI', 'LangChain', 'FAISS', 'RAG', 'Jinja2'],
    keyFiles: ['README.md', 'main.py', 'rag_indexer.py'],
    githubUrl: 'https://github.com/amr-ai/character-simulator-RAG',
    col1Image1: '/assets/projects/character-simulator-rag.png',
    bentoSpan: 'col-span-1 md:col-span-5',
    aspectClass: 'aspect-[4/5]',
  },
];

export const CODE_SAMPLES: CodeSampleItem[] = [];
export const EXPLORATION_ITEMS: ExplorationItem[] = [];

export const SKILL_GROUPS: SkillGroup[] = [
  { category: 'Programming', skills: ['Python', 'SQL'] },
  {
    category: 'Generative AI & Agentic Systems',
    skills: ['LangGraph', 'LangChain', 'RAG', 'Multi-Agent Systems', 'Prompt Engineering', 'LLM Fine-tuning', 'Hugging Face Transformers'],
  },
  {
    category: 'Machine Learning & Deep Learning',
    skills: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'NLP', 'Computer Vision', 'Pandas', 'NumPy'],
  },
  {
    category: 'Backend & Databases',
    skills: ['FastAPI', 'PostgreSQL', 'Supabase', 'FAISS', 'ChromaDB'],
  },
  {
    category: 'Cloud & Development Tools',
    skills: ['AWS SageMaker', 'Docker', 'Git', 'GitHub'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'sprints',
    period: 'Oct - Nov 2026',
    title: 'AI Engineering Trainee',
    organization: 'Sprints',
    type: 'AI Engineering',
    highlights: [
      'Completed project-based AI engineering training focused on generative and agentic AI.',
      'Developed an explainable task recommendation agent using learner assessments, requirements, and dependencies.',
      'Built a real-time AI meeting assistant with conversational voice processing and agent orchestration.',
    ],
  },
  {
    id: 'digilians',
    period: 'Dec 2025 - Aug 2026',
    title: 'AI & Data Science Trainee',
    organization: 'Digilians Initiative',
    type: 'AI & Data Science',
    highlights: [
      'Completed training in machine learning, deep learning, generative AI, and data science.',
      'Built predictive models, RAG applications, and multi-agent systems.',
      'Collaborated with cross-functional teams to implement and evaluate AI solutions.',
    ],
  },
  {
    id: 'menoufia',
    period: 'Jul 2025',
    title: 'Bachelor of Science in Artificial Intelligence',
    organization: 'Menoufia University, Faculty of Artificial Intelligence',
    type: 'Education',
    highlights: [
      'Graduated in July 2025.',
      'Developed ARGUS AI as the university graduation project.',
    ],
  },
  {
    id: 'nti',
    period: 'Sep 2022',
    title: 'Artificial Intelligence Trainee',
    organization: 'National Telecommunication Institute (NTI)',
    type: 'AI Training',
    highlights: [
      'Completed 90 hours of technical AI training, covering machine learning algorithms and neural networks.',
      'Completed 30 hours of professional skills training.',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'aws-machine-learning-engineer',
    title: 'AWS Certified Machine Learning Engineer - Associate',
    issuer: 'Amazon Web Services',
    issueDate: 'Sep 2026',
    category: 'Cloud & ML',
    description: 'Associate-level AWS credential in machine learning engineering. The linked document is the AWS exam results notice.',
    certificateUrl: 'https://drive.google.com/file/d/1AoyZLHs8EONHyU3j0oI4RCio7LayudhM/view?usp=sharing',
    image: '/assets/certificates/aws-machine-learning-engineer.jpg',
  },
  {
    id: 'huawei-hcia-ai',
    title: 'Huawei HCIA-AI',
    issuer: 'Huawei',
    issueDate: 'Sep 2026',
    category: 'AI Engineering',
    description: 'Huawei Certified ICT Associate credential in artificial intelligence, valid through October 16, 2029.',
    certificateUrl: 'https://drive.google.com/file/d/1aiYOUdX3x7kd0VTRSes-M9eVhtirTP9k/view?usp=sharing',
    image: '/assets/certificates/huawei-hcia-ai.jpg',
  },
  {
    id: 'aspire-leaders-program',
    title: '2024 Aspire Leaders Program',
    issuer: 'Aspire Institute',
    issueDate: 'Nov 2024',
    category: 'Leadership',
    description: 'Completed all stages of the Aspire Leaders Program, including 30 hours of coursework in leadership and professional development.',
    certificateUrl: 'https://drive.google.com/file/d/1WaZH1vaBREcWkWIlcGBkJepRVuoqe2qs/view?usp=sharing',
    image: '/assets/certificates/aspire-leaders-program.jpg',
  },
  {
    id: 'nti-artificial-intelligence',
    title: 'Artificial Intelligence (AI) Summer Training',
    issuer: 'National Telecommunication Institute (NTI)',
    issueDate: 'Sep 2022',
    category: 'AI Engineering',
    description: 'Completed 120 hours of AI and professional skills training over four weeks at NTI.',
    certificateUrl: 'https://drive.google.com/file/d/18ydehxiT51Z2pc7WU7lHrkd0ctsZFQZ0/view?usp=sharing',
    image: '/assets/certificates/nti-artificial-intelligence.jpg',
  },
  {
    id: 'sprints-ai-engineering',
    title: 'Digilians × Sprints: AI Engineering Track',
    issuer: 'Sprints',
    issueDate: 'Nov 2026',
    category: 'AI Engineering',
    description: 'Completed a 113-hour boot camp in agentic AI, covering LangChain, LangGraph, RAG, multi-agent patterns, human review, MCP, and A2A.',
    certificateUrl: 'https://drive.google.com/file/d/1b-DRA8sqGvlf7nvxdVvjVgvOozYL2D32/view?usp=sharing',
    image: '/assets/certificates/sprints-ai-engineering.jpg',
  },
  {
    id: 'ibm-machine-learning-python',
    title: 'Machine Learning with Python',
    issuer: 'IBM',
    issueDate: 'Jan 2026',
    category: 'Cloud & ML',
    description: 'IBM course on applied machine learning with Python, completed through Coursera.',
    certificateUrl: 'https://drive.google.com/file/d/1MFGqVbJ8B43brubDd3u3QgPOiLBcO5nK/view?usp=sharing',
    image: '/assets/certificates/ibm-machine-learning-python.jpg',
  },
  {
    id: 'ibm-deep-learning-keras',
    title: 'Deep Learning with Keras and TensorFlow',
    issuer: 'IBM',
    issueDate: 'Mar 2026',
    category: 'Cloud & ML',
    description: 'IBM course on building deep learning models with Keras and TensorFlow, completed through Coursera.',
    certificateUrl: 'https://drive.google.com/file/d/1qtYt9XEG6p9irqj_OZfCpbDaisxOo4kO/view?usp=sharing',
    image: '/assets/certificates/ibm-deep-learning-keras.jpg',
  },
  {
    id: 'ibm-generative-ai-llms',
    title: 'Generative AI and LLMs: Architecture and Data Preparation',
    issuer: 'IBM',
    issueDate: 'May 2026',
    category: 'AI Engineering',
    description: 'IBM course on language model architectures and preparing data for generative AI, completed through Coursera.',
    certificateUrl: 'https://drive.google.com/file/d/1YUI36YhnPQSU8IM1JreD5IHAqaEdcjTq/view?usp=sharing',
    image: '/assets/certificates/ibm-generative-ai-llms.jpg',
  },
  {
    id: 'ibm-generative-ai-fine-tuning',
    title: 'Generative AI Engineering and Fine-Tuning Transformers',
    issuer: 'IBM',
    issueDate: 'Jul 2026',
    category: 'AI Engineering',
    description: 'IBM course on adapting transformer models for generative AI tasks, completed through Coursera.',
    certificateUrl: 'https://drive.google.com/file/d/1Xxfz5lZPW77yeVssM1xcXZHUchJiXocI/view?usp=sharing',
    image: '/assets/certificates/ibm-generative-ai-fine-tuning.jpg',
  },
];

export const LANGUAGES = [
  { name: 'Arabic', proficiency: 'Native' },
  { name: 'English', proficiency: 'Professional Working Proficiency' },
];

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  relationship: string;
  quote: string;
  folderNote: string;
}

export const TESTIMONIALS: TestimonialItem[] = [];
