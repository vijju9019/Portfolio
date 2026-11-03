import { useState, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const ROW_1_TEXT =
  'MONGODB • SUPABASE • GIT • LINUX • N8N • PYTHON • PYTORCH • SCIKIT-LEARN • FASTAPI • DOCKER • AWS • ';

const ROW_2_TEXT =
  'TENSORFLOW • NUMPY • PANDAS • MATPLOTLIB • SEABORN • REACT • TYPESCRIPT • NODE.JS • MONACO • SQL • ';

const SKILL_CATEGORIES = [
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    description: 'Statistical modeling, deep learning architectures, and predictive frameworks.',
    skills: [
      { name: 'Scikit-learn', level: 'Model training, pipelines & evaluation' },
      { name: 'PyTorch / Neural Nets', level: 'Deep learning & neural architectures' },
      { name: 'Natural Language Processing', level: 'Tokenization, embeddings & transformers' },
      { name: 'Regression & Classification', level: 'Supervised predictive algorithms' },
      { name: 'Clustering & Ensembles', level: 'Unsupervised & ensemble learning' },
      { name: 'Generative AI', level: 'LLM inference & prompt engineering' },
    ],
  },
  {
    id: 'data-science',
    title: 'Data Science & Analytics',
    description: 'Exploratory data analysis, statistical tests, and visual storytelling.',
    skills: [
      { name: 'Pandas', level: 'Data manipulation & transformation' },
      { name: 'NumPy', level: 'Numerical linear algebra & array computing' },
      { name: 'Matplotlib & Seaborn', level: 'Statistical visualization & dashboards' },
      { name: 'Exploratory Data Analysis', level: 'Hypothesis testing & anomaly detection' },
      { name: 'Feature Engineering', level: 'Scaling, encoding & dimensionality reduction' },
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Core syntaxes for algorithms, data structures, and production services.',
    skills: [
      { name: 'Python', level: 'Primary language for AI/ML & backend' },
      { name: 'Java', level: 'Object-oriented programming & DSA' },
      { name: 'C++', level: 'Competitive programming & memory models' },
      { name: 'JavaScript & TypeScript', level: 'Type-safe full-stack application development' },
      { name: 'SQL', level: 'Complex relational querying & schema design' },
    ],
  },
  {
    id: 'fullstack',
    title: 'Full Stack & Backend',
    description: 'Responsive user interfaces and scalable server architectures.',
    skills: [
      { name: 'React.js', level: 'Stateful UI components & hooks' },
      { name: 'Node.js & Express.js', level: 'RESTful microservices & middleware' },
      { name: 'FastAPI', level: 'High-throughput asynchronous Python APIs' },
      { name: 'Tailwind CSS', level: 'Utility-first responsive layouts' },
    ],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud, DevOps & Databases',
    description: 'Containerization, persistent storage, and infrastructure management.',
    skills: [
      { name: 'Docker', level: 'Containerization & isolated environments' },
      { name: 'AWS & Cloud Services', level: 'Cloud hosting & compute services' },
      { name: 'MongoDB & MySQL', level: 'NoSQL document & relational persistence' },
      { name: 'Supabase', level: 'PostgreSQL, auth & edge functions' },
      { name: 'Git & GitHub', level: 'Version control & collaborative workflows' },
      { name: 'Linux', level: 'Command line scripting & server management' },
    ],
  },
];

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState(SKILL_CATEGORIES[0].id);
  const active = SKILL_CATEGORIES.find((c) => c.id === activeCategory)!;
  const bannerRef = useRef<HTMLDivElement>(null);

  // Track scroll progress of the banner relative to the viewport (exact same as Marquee.tsx)
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start'],
  });

  // Responsive spring interpolation matching Marquee.tsx exactly (calm, slow, smooth)
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  // Row 1 (MONGODB • SUPABASE...) translates right-to-left at exact same speed as upside Data Science
  const xTop = useTransform(smoothProgress, [0, 1], ['12%', '-32%']);

  // Row 2 (TENSORFLOW • NUMPY...) translates left-to-right at exact same speed as upside Data Science
  const xBottom = useTransform(smoothProgress, [0, 1], ['-32%', '12%']);

  return (
    <section id="skills" className="relative bg-background overflow-hidden py-14 sm:py-18 md:py-20 border-b border-border">
      {/* 1. VELOCITY / MARQUEE BANNERS (Exact same slow, calm scroll speed as the Data Science marquee) */}
      <div
        ref={bannerRef}
        className="relative overflow-hidden py-4 sm:py-6 space-y-1 sm:space-y-2 border-b border-border mb-16 select-none"
      >
        <div className="absolute inset-y-0 left-0 w-16 sm:w-28 md:w-40 bg-linear-to-r from-background via-background/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 sm:w-28 md:w-40 bg-linear-to-l from-background via-background/80 to-transparent z-10 pointer-events-none" />

        {/* Row 1 - Leftward on scroll down */}
        <div className="overflow-hidden whitespace-nowrap flex leading-none py-1 sm:py-1.5">
          <motion.div style={{ x: xTop }} className="flex shrink-0 gap-4 sm:gap-6 will-change-transform">
            {[0, 1, 2, 3].map((idx) => (
              <span
                key={idx}
                className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.2rem] font-black text-foreground uppercase tracking-tighter italic whitespace-nowrap leading-[0.85] select-none"
              >
                {ROW_1_TEXT}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Row 2 - Rightward on scroll down */}
        <div className="overflow-hidden whitespace-nowrap flex leading-none py-1 sm:py-1.5">
          <motion.div style={{ x: xBottom }} className="flex shrink-0 gap-4 sm:gap-6 will-change-transform">
            {[0, 1, 2, 3].map((idx) => (
              <span
                key={idx}
                className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.2rem] font-black text-foreground uppercase tracking-tighter italic whitespace-nowrap leading-[0.85] select-none"
              >
                {ROW_2_TEXT}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* 2. INDEXED SPECIFICATION MATRIX */}
      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-6 mb-10">
          <div>
            <span className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.3em] text-foreground/50 block mb-2">
              Technical Competencies
            </span>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-foreground">
              Skills &amp; Architecture
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-mono text-foreground/60 max-w-md">
            Verified frameworks, mathematical libraries, and development environments used across AI systems.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3 py-1.5 rounded-sm text-xs font-mono uppercase tracking-wider transition-all cursor-pointer border ${
                activeCategory === cat.id
                  ? 'border-foreground bg-foreground text-background font-bold'
                  : 'border-border bg-muted/30 text-foreground/65 hover:bg-muted hover:text-foreground'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {active.skills.map((skill) => (
            <div
              key={skill.name}
              className="p-5 rounded-sm border border-border bg-muted/20 hover:bg-muted/50 hover:border-foreground/30 transition-all duration-200"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <h4 className="text-base sm:text-lg font-bold text-foreground tracking-tight">
                  {skill.name}
                </h4>
                <span className="text-[10px] font-mono uppercase tracking-widest text-foreground/40">
                  VERIFIED
                </span>
              </div>
              <p className="text-xs sm:text-sm text-foreground/60 leading-relaxed font-mono">
                {skill.level}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
