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
    id: 'samsung-capstone-project',
    role: 'AI/ML Intern',
    company: 'Samsung Capston Project',
    type: 'internship',
    period: '6 Months',
    location: 'Bangalore, India',
    description:
      'Applied AI/ML concepts in model development, data preparation, feature engineering, and model evaluation workflows for intelligent systems experimentation.',
    responsibilities: [
      'Applied AI/ML concepts in model development and experimentation.',
      'Supported data preparation, model training, and evaluation workflows.',
      'Explored AI-driven solutions and collaborated on technical activities.',
    ],
    technologies: ['TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy', 'Machine Learning Models', 'Deep Learning'],
    current: true,
  },
  {
    id: 'agile-i-security-intern',
    role: 'Cyber Security Intern',
    company: 'Agile I Tech Company',
    type: 'internship',
    period: '6 Months',
    location: 'Bangalore, India',
    description:
      'Engineered Python security automation scripts, conducted vulnerability assessments, and collaborated in Agile sprint cycles.',
    responsibilities: [
      'Built Python automation scripts for security analysis and reporting.',
      'Collaborated with cross-functional teams using Agile methodologies.',
      'Worked with Linux, networking, debugging, troubleshooting, and monitoring.',
      'Performed testing, vulnerability analysis, and root-cause investigations.',
    ],
    technologies: ['Python', 'Linux', 'Networking', 'Security Automation', 'Agile', 'Vulnerability Analysis'],
    current: false,
  },
];
