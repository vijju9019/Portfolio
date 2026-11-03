const TECH_GROUPS = [
  {
    label: 'Languages',
    items: ['Python', 'Java', 'C++', 'JavaScript', 'SQL'],
  },
  {
    label: 'Data Science',
    items: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Data Analysis', 'Data Visualization', 'EDA'],
  },
  {
    label: 'Machine Learning',
    items: [
      'Scikit-learn',
      'Regression',
      'Classification',
      'Clustering',
      'Feature Engineering',
      'Ensemble Learning',
    ],
  },
  {
    label: 'AI & Deep Learning',
    items: ['Deep Learning', 'Neural Networks', 'Natural Language Processing', 'Generative AI'],
  },
  {
    label: 'Frontend',
    items: ['React.js', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  {
    label: 'Backend & Cloud',
    items: ['Node.js', 'Express.js', 'FastAPI', 'Docker', 'AWS', 'Linux', 'Git', 'n8n'],
  },
  {
    label: 'Databases',
    items: ['MySQL', 'MongoDB', 'Supabase'],
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative min-w-0 overflow-x-clip bg-background py-16 sm:py-20 md:py-24 lg:py-28 text-foreground"
    >
      <div className="w-full min-w-0 max-w-[min(100%,1920px)] mx-auto px-4 min-[375px]:px-5 sm:px-8 md:px-12 lg:px-16 xl:px-24">
        <div className="flex min-w-0 flex-col lg:flex-row lg:justify-between lg:items-start gap-10 sm:gap-12 md:gap-14 lg:gap-16 xl:gap-20">
          {/* Left Column — About Narrative */}
          <div className="w-full min-w-0 max-w-full lg:w-[42%] xl:w-5/12 space-y-5 sm:space-y-6">
            <div className="flex min-w-0 items-center gap-3">
              <span className="shrink-0 font-mono text-[10px] sm:text-xs uppercase tracking-[0.35em] text-foreground/50">
                About
              </span>
              <div className="h-px min-w-0 flex-1 bg-border" />
            </div>

            <h2 className="text-[clamp(2rem,calc(1.2rem+4vw),4.8rem)] font-black uppercase leading-[0.95] tracking-tight text-foreground">
              About
            </h2>

            <p className="text-[0.95rem] sm:text-base md:text-lg leading-relaxed text-foreground/75 font-normal">
              I am a Computer Science and Engineering student at Cambridge Institute of Technology – North Campus, Bengaluru, passionate about Artificial Intelligence, Machine Learning, and Data Science.
            </p>

            <p className="text-[0.875rem] sm:text-sm md:text-base leading-relaxed text-foreground/60">
              My interests include developing machine learning models, exploring data-driven solutions, building intelligent applications, and creating software that solves real-world problems.
            </p>

            <p className="text-[0.875rem] sm:text-sm md:text-base leading-relaxed text-foreground/60">
              I enjoy experimenting with new technologies, learning modern AI techniques, and developing projects that combine software engineering with intelligent systems.
            </p>

            <p className="text-[0.875rem] sm:text-sm md:text-base leading-relaxed text-foreground/60 font-medium">
              My goal is to grow as an AI/ML Engineer and Data Scientist while building practical, impactful technology.
            </p>

            {/* Quick Dossier Tags */}
            <div className="pt-4 border-t border-border grid grid-cols-2 gap-4 text-xs font-mono">
              <div>
                <span className="text-foreground/45 uppercase tracking-wider block text-[10px]">Location</span>
                <span className="text-foreground/80 font-semibold">Bengaluru, KA, India</span>
              </div>
              <div>
                <span className="text-foreground/45 uppercase tracking-wider block text-[10px]">Education</span>
                <span className="text-foreground/80 font-semibold">B.E. Computer Science</span>
              </div>
            </div>
          </div>

          {/* Right Column — Tech Stacks */}
          <div className="w-full min-w-0 max-w-full lg:w-[58%] xl:w-7/12 lg:self-center">
            <div className="grid gap-6 sm:gap-8 md:gap-10">
              {TECH_GROUPS.map((group) => (
                <div
                  key={group.label}
                  className="grid min-w-0 grid-cols-1 min-[480px]:grid-cols-12 items-start sm:items-center gap-3 min-[480px]:gap-4 sm:gap-6 pb-6 border-b border-border/60 last:border-0"
                >
                  <div className="min-w-0 min-[480px]:col-span-12 sm:col-span-4">
                    <div className="text-lg sm:text-xl md:text-2xl font-black uppercase leading-[1.1] tracking-tight text-foreground/45">
                      {group.label}
                    </div>
                  </div>

                  <div className="min-w-0 min-[480px]:col-span-12 sm:col-span-8">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center px-2.5 py-1 rounded-sm border border-border bg-muted/30 hover:bg-muted text-[11px] sm:text-xs font-mono uppercase tracking-wide text-foreground/75 transition-colors"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
