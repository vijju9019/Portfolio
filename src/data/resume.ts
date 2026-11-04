// Official verified resume data for Vijay Purandare matching resume document exactly

export interface ResumeData {
  name: string;
  location: string;
  pincode: string;
  phone: string;
  email: string;
  linkedin: string;
  github: string;
  summary: string;
  education: {
    degree: string;
    institution: string;
    period: string;
    grade?: string;
    coursework?: string[];
  }[];
  technicalSkills: {
    category: string;
    skills: string[];
  }[];
  softSkills: string[];
  workExperience: {
    role: string;
    company: string;
    duration: string;
    bullets: string[];
  }[];
  projects: {
    title: string;
    technologies: string[];
    description?: string;
    bullets: string[];
  }[];
  achievements: string[];
  certifications: {
    name: string;
    issuer: string;
  }[];
}

export const resumeData: ResumeData = {
  name: 'Vijay Purandare',
  location: 'Bangalore, Karnataka, India',
  pincode: '560068',
  phone: '+91 9019778187',
  email: 'purandarevijay123@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vijay-purandare-0283672b1?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  github: 'https://github.com/vijju9019',
  summary:
    'Aspiring AI Engineer and Computer Science undergraduate with foundations in Software Engineering, Data Structures and Algorithms, Object-Oriented Programming, DBMS, Operating Systems, and Computer Networks. Experienced in building and testing web applications using React.js, Node.js, Express.js, MongoDB, MySQL, Python, JavaScript, HTML, and CSS. Skilled in REST APIs, cloud computing, Docker, Git, Agile, SDLC, problem solving, communication, and teamwork.',
  education: [
    {
      degree: 'Bachelor of Engineering in Computer Science',
      institution: 'Cambridge Institute of Technology',
      period: 'September 2025 – May 2028',
      grade: 'CGPA: 7.1/10.0',
      coursework: [
        'Data Structures & Algorithms',
        'OOP',
        'DBMS',
        'Operating Systems',
        'Computer Networks',
        'Web Development',
        'Machine Learning',
        'Software Engineering',
      ],
    },
    {
      degree: 'Diploma in Engineering',
      institution: 'S.G.E.S Polytechnic, Tarihal',
      period: 'May 2022',
      grade: '84%',
    },
    {
      degree: '10th Standard',
      institution: 'New English High School, Hubli',
      period: 'May 2021',
      grade: '92%',
    },
  ],
  technicalSkills: [
    {
      category: 'Programming Languages',
      skills: ['Java', 'Python', 'C++', 'JavaScript', 'SQL'],
    },
    {
      category: 'Frontend',
      skills: ['React.js', 'AngularJS', 'HTML', 'CSS', 'Responsive Web Design', 'Front End Web Development'],
    },
    {
      category: 'Backend',
      skills: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'Authentication', 'Authorization'],
    },
    {
      category: 'Databases',
      skills: ['MongoDB', 'MySQL', 'Database Design', 'Query Optimization'],
    },
    {
      category: 'Cloud & DevOps',
      skills: ['AWS', 'Docker', 'Git', 'GitHub', 'Linux', 'CI/CD', 'n8n'],
    },
    {
      category: 'AI/ML',
      skills: ['TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy', 'Machine Learning Models', 'NLP', 'Deep Learning', 'Model Evaluation'],
    },
    {
      category: 'Software Engineering',
      skills: [
        'Data Structures',
        'Algorithms',
        'OOP',
        'Design Patterns',
        'SDLC',
        'Agile',
        'Web Architecture',
        'Debugging',
        'Testing',
        'System Design',
        'Performance Optimization',
      ],
    },
  ],
  softSkills: [
    'Problem Solving Skills',
    'Attention to Detail',
    'Excellent Verbal Communication',
    'Organizational Skills',
    'Team Collaboration',
    'Leadership',
    'Time Management',
    'Accountability',
    'Growth Mindset',
    'Reliability',
  ],
  workExperience: [
    {
      role: 'AI/ML Intern',
      company: 'Samsung Capston Project',
      duration: '6 Months',
      bullets: [
        'Applied AI/ML concepts in model development and experimentation.',
        'Supported data preparation, model training, and evaluation workflows.',
        'Explored AI-driven solutions and collaborated on technical activities.',
      ],
    },
    {
      role: 'Cyber Security Intern',
      company: 'Agile I Tech Company',
      duration: '6 Months',
      bullets: [
        'Built Python automation scripts for security analysis and reporting.',
        'Collaborated with cross-functional teams using Agile methodologies.',
        'Worked with Linux, networking, debugging, troubleshooting, and monitoring.',
        'Performed testing, vulnerability analysis, and root-cause investigations.',
      ],
    },
  ],
  projects: [
    {
      title: 'CloudBase IDE – Container-Isolated Browser IDE',
      technologies: ['React', 'TypeScript', 'Monaco', 'xterm.js', 'Node.js', 'Docker', 'SQLite', 'Ollama'],
      bullets: [
        'VS Code-style browser IDE with resource-capped Docker containers for Python, Node.js, Java, C++, Go, and React.',
        'Built Storage Guardian to block path traversal, symlink escapes, and Zip-Slip attacks within workspaces.',
        'Added xterm.js terminal over WebSockets and offline Qwen2.5-Coder via Ollama with Monaco diff review.',
        'Persisted projects and audit logs with native SQLite (WAL mode); built REST and Socket.IO APIs plus live web-app preview.',
      ],
    },
    {
      title: 'GWorkspace & Cloud OS',
      technologies: ['React 19', 'TypeScript', 'Vite', 'Electron', 'Node.js', 'Supabase'],
      bullets: [
        'Multi-tenant cloud workspace with desktop-like UI, draggable windows, file management, and persistent state.',
        'Isolated workspaces with Electron webview partitions, context isolation, and sandboxing.',
        'Built state serialization and real-time sync for resume-anywhere workspace restoration.',
        'Automated provisioning of RAM and storage quotas with an Ubuntu desktop template (terminal, IDE, browser sessions).',
      ],
    },
    {
      title: 'MindDesk AI (Dragon)',
      technologies: ['React', 'TypeScript', 'Electron', 'ONNX', 'DirectML'],
      bullets: [
        'On-device AI desktop assistant with multilingual voice interaction, screen understanding, and developer error diagnosis.',
        'Integrated OCR, RAG, and local AI workflows for code suggestions and automated presentation generation.',
        'Runs fully on-device with ONNX and DirectML for private inference, with user-controlled execution of actions.',
      ],
    },
    {
      title: 'OminiAI – AI-Powered Web Scraper',
      technologies: ['React', 'TypeScript', 'Chrome APIs', 'Manifest V3'],
      bullets: [
        'Browser extension detecting repeating page structures to extract titles, prices, dates, and images.',
        'Handles pagination and infinite scroll with data preview and CSV, XLSX, and JSON export.',
        'Built on Chrome APIs and Manifest V3 to turn unstructured pages into clean, structured datasets in the browser.',
      ],
    },
  ],
  achievements: [
    'Top Team – Amazon Hackathon 6.0 2025',
    'Winner – GDG ZyNex Hackathon 2025',
    'Top 10 Finalist – ProtoVision Ignite 2024',
    'Participant – Snapdragon AI Lab',
    'Solved 100+ DSA problems on LeetCode, GeeksforGeeks, HackerRank, and CodeChef',
  ],
  certifications: [
    {
      name: 'AWS Cloud Practitioner Certification',
      issuer: 'Amazon Web Services',
    },
    {
      name: 'Machine Learning Certification',
      issuer: 'Infosys Springboard',
    },
    {
      name: 'Software Engineering Coursework',
      issuer: 'Cambridge Institute of Technology',
    },
  ],
};
