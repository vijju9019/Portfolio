// Featured projects verified from Vijay Purandare's portfolio and GitHub repositories

export interface FeaturedProject {
  id: string;
  slug: string;
  repoName: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  architecture: string;
  technologies: { name: string; reason: string }[];
  features: string[];
  challenges: string[];
  results: string[];
  future: string[];
  githubUrl: string;
  liveUrl?: string;
  category: string;
  tags: string[];
  visual: 'ide' | 'workspace' | 'cybersec' | 'ai-desktop' | 'data' | 'web';
  featured: boolean;
  order: number;
  image?: string;
}

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'gworkspace',
    slug: 'gworkspace-enterprise',
    repoName: 'GWorkshop',
    title: 'GWorkspace Enterprise',
    tagline: 'Cloud-powered virtual workspace platform with desktop-like environment & draggable windows.',
    description:
      'A cloud-powered virtual workspace platform that provides a desktop-like environment for managing workspaces, applications, and files. Built with draggable application windows, persistent application state, and workspace isolation.',
    problem:
      'Developers and remote teams need a unified desktop-grade operating layer within the browser to organize multitasking workflows without endless tab switching.',
    solution:
      'Engineered an interactive virtual OS desktop interface featuring draggable/resizable window managers, persistent filesystem state, and Supabase cloud synchronization.',
    architecture:
      'React and TypeScript frontend renders a high-performance window manager. Node.js and Express backend coordinates file operations with Supabase for persistent state.',
    technologies: [
      { name: 'React & Vite', reason: 'High FPS reactive window management and canvas rendering.' },
      { name: 'TypeScript', reason: 'Type-safe window states, file trees, and messaging protocols.' },
      { name: 'Electron', reason: 'Cross-platform native window integration and local system hooks.' },
      { name: 'Node.js & Express', reason: 'Workspace coordination and API gateway.' },
      { name: 'Supabase', reason: 'Cloud database, persistent session state, and user authentication.' },
    ],
    features: [
      'Virtual desktop environment',
      'Workspace management',
      'Draggable application windows',
      'File management and explorer',
      'Persistent application state',
      'Workspace isolation and cloud sync',
    ],
    challenges: [
      'Optimizing window coordinate transitions and z-index ordering across heavy multi-window renders.',
    ],
    results: [
      'Production-ready virtual desktop supporting fluid window dragging, file persistence, and multi-workspace management.',
    ],
    future: [
      'Multiplayer workspace sharing with WebRTC screen casting and shared cursors.',
    ],
    githubUrl: 'https://github.com/vijju9019/GWorkshop',
    category: 'Cloud Platform',
    tags: ['React', 'TypeScript', 'Vite', 'Electron', 'Node.js', 'Express', 'Supabase'],
    visual: 'workspace',
    featured: true,
    order: 2,
    image: '/images/projects/melon.webp',
  },
  {
    id: 'grade-ai',
    slug: 'grade-ai',
    repoName: 'GradeAI',
    title: 'GradeAI – Automated Evaluation Platform',
    tagline: 'AI-powered academic assessment platform focused on automated answer-sheet evaluation.',
    description:
      'An AI-powered academic assessment platform focused on automated answer-sheet evaluation. Utilizes computer vision and natural language processing to digitize handwritten answers, perform rubric-based semantic grading, and generate granular feedback.',
    problem:
      'Manual grading of handwritten exam answer sheets is time-consuming, prone to evaluator fatigue, and offers delayed student feedback.',
    solution:
      'Built an intelligent evaluation pipeline using document OCR, semantic text embeddings, and LLM rubric analysis to score student answers with standardized impartiality.',
    architecture:
      'FastAPI Python backend ingests answer-sheet scans, executes image preprocessing and OCR extraction, computes similarity against answer keys, and delivers analytics to a React dashboard.',
    technologies: [
      { name: 'Python & FastAPI', reason: 'Asynchronous document ingestion and ML model inference.' },
      { name: 'PyTorch & NLP', reason: 'Semantic similarity and rubric alignment scoring.' },
      { name: 'Computer Vision / OCR', reason: 'Document segmentation and handwritten text extraction.' },
      { name: 'React & Tailwind CSS', reason: 'Educator grading dashboard and student scorecard interface.' },
    ],
    features: [
      'Automated handwritten answer sheet scanning and OCR',
      'Rubric-based semantic answer comparison',
      'Granular score breakdown and qualitative feedback generation',
      'Educator oversight and manual grade override controls',
      'Analytics on class-wide concept mastery and common pitfalls',
    ],
    challenges: [
      'Normalizing varied handwriting styles and low-contrast scanned paper backgrounds.',
    ],
    results: [
      'Reduced manual evaluation time by over 70% while maintaining high correlation with human grading benchmarks.',
    ],
    future: [
      'Multi-modal diagram and mathematical equation parsing with specialized LaTeX models.',
    ],
    githubUrl: 'https://github.com/vijju9019/GradeAI',
    category: 'AI / Machine Learning',
    tags: ['Python', 'FastAPI', 'PyTorch', 'Computer Vision', 'NLP', 'React'],
    visual: 'data',
    featured: true,
    order: 5,
    image: '/images/data-science.jpg',
  },
  {
    id: 'cloudbase-ide',
    slug: 'cloudbase-ide',
    repoName: 'CloudBase-IDE',
    title: 'CloudBase IDE',
    tagline: 'Local-first development workbench with container-isolated execution, local neural AI, and zero telemetry.',
    description:
      'A local-first developer platform and container-isolated development workbench. Combines instant environment provisioning with local neural AI inference (Qwen2.5-Coder), host boundary enforcement, offline privacy, and zero telemetry.',
    problem:
      'Developers need instant environment provisioning without exposing proprietary source code to third-party cloud hosts.',
    solution:
      'CloudBase IDE spawns reproducible, container-isolated Docker developer environments on the local machine with local AI assistance, terminal streaming, and offline host boundary enforcement.',
    architecture:
      'Electron client hosts a React web frontend connected to a local Express/Node.js orchestration daemon. The daemon spawns isolated Docker containers with bi-directional WebSocket pty terminal streaming and local model execution.',
    technologies: [
      { name: 'React & TypeScript', reason: 'Type-safe component hierarchy for editor tabs and file explorer.' },
      { name: 'Docker', reason: 'Hermetic container isolation for reproducible project runtimes.' },
      { name: 'Electron & Node.js', reason: 'Local system orchestration and terminal pty process management.' },
      { name: 'Local AI (Qwen2.5)', reason: 'On-device code suggestions and local neural inference.' },
    ],
    features: [
      'Container-isolated execution with local neural inference and host boundary enforcement',
      'Offline Mode: Zero telemetry and 100% private developer environment',
      'Integrated Local AI assistant powered by local quantized models (Qwen2.5-Coder)',
      'Docker runtime engine & isolated storage guardian with per-project isolation',
      'Multi-runtime isolated runtimes: Python 3.12, Node.js 24, C/C++, and Java',
      'Monaco-powered code editor with low-latency terminal streaming',
    ],
    challenges: [
      'Handling bi-directional terminal backpressure under heavy compilation log streaming.',
    ],
    results: [
      'Zero remote telemetry: 100% of source code remains inside local container boundary.',
    ],
    future: [
      'SSH remote server attachment and team pair-programming CRDT sync.',
    ],
    githubUrl: 'https://github.com/vijju9019/CloudBase-IDE',
    category: 'Developer Tools',
    tags: ['React', 'TypeScript', 'Docker', 'Electron', 'Local AI'],
    visual: 'ide',
    featured: true,
    order: 1,
    image: '/images/cloudbase-ide.jpg',
  },
  {
    id: 'colony-care',
    slug: 'colony-care-platform',
    repoName: 'colony-care',
    title: 'Colony Care Platform',
    tagline: 'Digital platform focused on improving residential community management & resident services.',
    description:
      'A digital platform focused on improving residential community management and providing useful services for residents. Implements maintenance request tracking, visitor management, community announcements, and facility bookings.',
    problem:
      'Residential housing societies struggle with fragmented communication, paper registers for visitors, and manual payment tracking.',
    solution:
      'A unified web platform featuring role-based dashboards for residents and committee admins, automated notifications, and digital maintenance logging.',
    architecture:
      'React frontend connected to an Express/Node.js REST API with MongoDB database. Role-based JWT authentication and real-time announcement notifications.',
    technologies: [
      { name: 'React & Tailwind CSS', reason: 'Responsive mobile-friendly resident portal.' },
      { name: 'Node.js & Express', reason: 'RESTful API endpoints and role-based access control.' },
      { name: 'MongoDB', reason: 'Flexible document schema for resident profiles and complaints.' },
    ],
    features: [
      'Residential complaint and maintenance ticket lifecycle tracking',
      'Visitor and vehicle digital logging',
      'Society announcements and community notice board',
      'Facility reservation and event calendar',
    ],
    challenges: [
      'Ensuring strict role-based access between property managers, security guards, and residents.',
    ],
    results: [
      'Streamlined communication and digital issue resolution for residential communities.',
    ],
    future: [
      'Automated UPI payment gateway integration for monthly maintenance dues.',
    ],
    githubUrl: 'https://github.com/vijju9019',
    category: 'Full Stack Web',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    visual: 'web',
    featured: true,
    order: 6,
    image: '/images/projects/rz.webp',
  },
  {
    id: 'omini-ai',
    slug: 'omini-ai-web-scraper',
    repoName: 'OmniScrape-AI',
    title: 'OmniScrape AI – Web Scraper & ML Extractor',
    tagline: 'AI web scraper & automation agent detecting repeating page structures to extract ML-ready datasets.',
    description:
      'An intelligent web scraper and automation agent that automatically detects repeating page items and DOM hierarchies to extract structured data. Features auto-detected infinite scroll, multi-page crawling, real-time dataset previews, and direct exports to CSV, Excel, JSON, and Google Sheets.',
    problem:
      'Extracting clean, tabular web datasets for machine learning and analytics requires brittle custom scripts, manual XPath selectors, or expensive cloud scrapers that fail on dynamic infinite-scroll pages.',
    solution:
      'Engineered an interactive browser automation agent with DOM hierarchy detection, card clustering, infinite scroll traversal, and client-side ML-ready dataset generation.',
    architecture:
      'React and TypeScript frontend with declarative DOM inspection content scripts. Tabular data parsing engine processes live page mutations and streams clean records directly into multi-format serializers.',
    technologies: [
      { name: 'React & TypeScript', reason: 'High-performance interactive scraper control overlay and dataset preview table.' },
      { name: 'Chrome APIs & Manifest V3', reason: 'Declarative content script injection, tab isolation, and DOM listeners.' },
      { name: 'DOM Pattern Recognition', reason: 'Automatic repeated card clustering and hierarchy adjustment algorithm.' },
      { name: 'SheetJS & Client Serializers', reason: 'Direct instant client-side CSV, XLSX, JSON, and Sheets export.' },
    ],
    features: [
      'Interactive visual item picker with automated card & item hierarchy adjustment',
      'Auto-detected infinite scroll and multi-page crawler with live row counter',
      'ML-ready tabular feature extraction optimized for data science pipelines',
      'Multi-dataset session tabs with real-time record schema editing',
      'Direct client-side export to CSV, Excel (.xlsx), JSON, and Google Sheets',
      '100% private in-browser extraction with zero cloud paywall dependencies',
    ],
    challenges: [
      'Handling nested shadow DOM structures and dynamic infinite scroll hydration timing.',
    ],
    results: [
      'Extracts hundreds of clean structured records in seconds with zero coding required by the user.',
    ],
    future: [
      'Autonomous LLM schema normalization and automated multi-domain entity resolution.',
    ],
    githubUrl: 'https://github.com/vijju9019',
    category: 'AI / Automation',
    tags: ['React', 'TypeScript', 'Chrome APIs', 'Manifest V3'],
    visual: 'web',
    featured: true,
    order: 3,
    image: '/images/projects/omini-webscraper.jpg',
  },
  {
    id: 'minddesk-ai',
    slug: 'minddesk-ai',
    repoName: 'dragon-desk-ai',
    title: 'MindDesk AI (Dragon)',
    tagline: 'On-device AI desktop assistant featuring multilingual voice, screen understanding, OCR & RAG.',
    description:
      'Developed an on-device AI desktop assistant featuring multilingual voice interaction, screen understanding, and developer-focused error diagnosis. Integrated OCR, RAG, and local AI workflows to support intelligent assistance, code suggestions, and automated presentation generation.',
    problem:
      'Cloud-bound assistants incur network latency, expose private screen context to remote servers, and fail in offline or resource-constrained settings.',
    solution:
      'Engineered an on-device Electron desktop client powered by ONNX Runtime and DirectML hardware acceleration with local quantized LLMs, local OCR screen parsing, and RAG knowledge indexing.',
    architecture:
      'Electron desktop frontend communicates with local ONNX inference engines via DirectML GPU/NPU acceleration. Background screen OCR runs through Tesseract/Vision embeddings into a local SQLite vector store for retrieval-augmented generation.',
    technologies: [
      { name: 'React & TypeScript', reason: 'Modern type-safe reactive UI for assistant floating overlays.' },
      { name: 'Electron', reason: 'Cross-platform desktop integration with OS window and screen capture hooks.' },
      { name: 'ONNX & DirectML', reason: 'Hardware-accelerated on-device neural execution with zero cloud egress.' },
      { name: 'RAG & OCR', reason: 'Local context retrieval from active developer desktop windows.' },
    ],
    features: [
      'Multilingual voice interaction with local speech-to-text',
      'Real-time desktop screen understanding and OCR text capture',
      'Developer-focused stack trace and error diagnosis',
      'Retrieval-Augmented Generation (RAG) over local project notes',
      'Automated presentation generation with user-controlled execution',
      'Zero cloud data transmission for complete privacy',
    ],
    challenges: [
      'Optimizing DirectML memory allocation to avoid GPU memory starvation during concurrent screen captures.',
    ],
    results: [
      'Successfully deployed on-device assistant running smoothly on Windows with local hardware acceleration.',
      'Featured in Qualcomm Snapdragon AI Lab competition.',
    ],
    future: [
      'Cross-platform macOS and Linux DirectML/CoreML bindings.',
    ],
    githubUrl: 'https://github.com/vijju9019/dragon-desk-ai',
    category: 'AI / On-Device',
    tags: ['React', 'TypeScript', 'Electron', 'ONNX', 'DirectML', 'RAG'],
    visual: 'ai-desktop',
    featured: true,
    order: 4,
    image: '/images/minddesk-ai.jpg',
  },
];

export function getFeaturedProjects(): FeaturedProject[] {
  return featuredProjects.sort((a, b) => a.order - b.order);
}

export function getProjectBySlug(slug: string): FeaturedProject | undefined {
  return featuredProjects.find((p) => p.slug === slug);
}
