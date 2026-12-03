export interface Experience {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  type: 'internship' | 'full-time' | 'contract';
  period: string;
  location: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  current: boolean;
}

export const experiences: Experience[] = [
  {
    id: 'yugayatra-software-engineer-intern',
    role: 'Software Engineer Intern',
    company: 'YugaYatra Retail (OPC) Private Ltd',
    type: 'internship',
    period: 'Nov 2026 - Present · 2 mos',
    location: 'Bengaluru, Karnataka, India · Remote',
    description:
      'Web Developer Intern working on server-side and web engineering at YugaYatra Retail (OPC) Pvt. Ltd.',
    responsibilities: [
      'Working as a Software Engineer Intern / Web Developer Intern.',
      'Contributing to server-side development and internet design workflows.',
    ],
    technologies: ['Server Side', 'Internet Design', 'Web Development'],
    current: true,
  },
  {
    id: 'samsung-innovation-campus-aiml',
    role: 'AIML',
    company: 'Samsung Innovation Campus',
    type: 'internship',
    period: 'Sep 2026 - Present · 4 mos',
    location: 'Bengaluru, Karnataka, India · On-site',
    description:
      'Gained practical knowledge of Artificial Intelligence and Machine Learning concepts, including supervised and unsupervised learning.',
    responsibilities: [
      'Applied AI/ML concepts in supervised and unsupervised learning workflows.',
      'Supported data preparation, model training, and evaluation.',
      'Collaborated on technical AI/ML activities and experimentation.',
    ],
    technologies: ['Python', 'Machine Learning', 'Supervised Learning', 'Unsupervised Learning'],
    current: true,
  },
  {
    id: 'gttc-cloud-computing-intern',
    role: 'Cloud Computing Intern',
    company: 'GTTC',
    type: 'internship',
    period: 'May 2024 - Aug 2024 · 4 mos',
    location: 'Hubli-Dharwad, Karnataka, India · On-site',
    description:
      'Gained practical knowledge of cloud computing concepts, including cloud service models (IaaS, PaaS, and SaaS) and cloud deployment approaches.',
    responsibilities: [
      'Studied and applied cloud service models including IaaS, PaaS, and SaaS.',
      'Worked with cloud deployment approaches and AWS fundamentals.',
    ],
    technologies: ['Amazon Web Services (AWS)', 'Cloud Computing', 'IaaS / PaaS / SaaS'],
    current: false,
  },
  {
    id: 'agile-i-security-intern',
    role: 'Cyber Security Intern',
    company: 'Agile I Tech',
    type: 'internship',
    period: 'Jul 2023 - Dec 2023 · 6 mos',
    location: 'Hubli-Dharwad, Karnataka, India · On-site',
    description:
      'Gained practical exposure to cybersecurity concepts and explored real-world security challenges related to vulnerability assessment and network traffic analysis.',
    responsibilities: [
      'Explored real-world security challenges in vulnerability assessment and network traffic analysis.',
      'Built Python automation scripts for security analysis and reporting.',
      'Worked with penetration testing tools, Linux, networking, and troubleshooting.',
    ],
    technologies: ['Penetration Testing', 'Metasploit', 'Python', 'Linux', 'Networking', 'Vulnerability Analysis'],
    current: false,
  },
];
