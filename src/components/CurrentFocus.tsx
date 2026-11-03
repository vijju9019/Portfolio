import { Hammer } from 'lucide-react';

const FOCUS_ITEMS = [
  {
    title: 'Containerized Developer Environments',
    status: 'ACTIVE BUILD',
    description:
      'Refining CloudBase IDE container orchestration and Monaco integration for frictionless on-device code editing with hermetic container-level security.',
    tags: ['Docker', 'Monaco', 'Electron', 'TypeScript'],
  },
  {
    title: 'Machine Learning Pipelines & Inference',
    status: 'ACTIVE STUDY',
    description:
      'Advancing from classical scikit-learn models toward end-to-end MLOps deployment with MLflow, drift detection, and quantized neural inference.',
    tags: ['MLOps', 'FastAPI', 'scikit-learn', 'Docker'],
  },
  {
    title: 'Autonomous Multi-Agent Simulation',
    status: 'RESEARCH SPRINT',
    description:
      'Experimenting with multi-agent coordination, CyberWar Red vs Blue adversarial simulation, and structured reasoning loops.',
    tags: ['AI Agents', 'Adversarial RL', 'Python', 'WebSockets'],
  },
];

export default function CurrentFocus() {
  return (
    <section
      id="focus"
      className="relative py-24 lg:py-32 border-b border-[#D8D8D1] dark:border-[#333735]"
      aria-label="Active Engineering Sprints"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-[#D8D8D1] dark:border-[#333735] pb-4 mb-14">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#315DCE]">
              09 / ACTIVE SPRINT
            </span>
            <span className="text-xs font-mono text-[#686B67] dark:text-[#9A9D98]">
              [ LAB RESEARCH & ROADMAP ]
            </span>
          </div>
          <span className="text-xs font-mono text-[#686B67] dark:text-[#9A9D98] mt-1 sm:mt-0">
            SPRINT Q1 - Q2 2026
          </span>
        </div>

        {/* Section Title */}
        <div className="max-w-2xl mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#202321] dark:text-[#F5F4EF] leading-[1.12] mb-3">
            Currently Building
          </h2>
          <p className="text-sm sm:text-base text-[#686B67] dark:text-[#9A9D98] leading-relaxed">
            Active technical investigations, code repository sprints, and experimental prototypes under development.
          </p>
        </div>

        {/* 3 Status Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          {FOCUS_ITEMS.map((item, i) => (
            <div
              key={item.title}
              className="p-6 border border-[#D8D8D1] dark:border-[#333735] bg-[#ECEAE3] dark:bg-[#191B1A] rounded-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#D8D8D1] dark:border-[#333735] pb-3 mb-4">
                  <span className="text-[10px] font-mono font-bold text-[#315DCE]">
                    SPRINT 0{i + 1}
                  </span>
                  <span className="px-2 py-0.5 rounded-sm text-[9px] font-mono font-bold uppercase tracking-wider bg-[#F5F4EF] dark:bg-[#202321] border border-[#D8D8D1] dark:border-[#333735] text-[#202321] dark:text-[#F5F4EF]">
                    {item.status}
                  </span>
                </div>

                <div className="flex items-start gap-2.5 mb-2.5">
                  <Hammer size={16} className="text-[#315DCE] shrink-0 mt-0.5" />
                  <h3 className="text-base font-bold text-[#202321] dark:text-[#F5F4EF] tracking-tight">
                    {item.title}
                  </h3>
                </div>

                <p className="text-xs text-[#686B67] dark:text-[#9A9D98] leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#D8D8D1] dark:border-[#333735]">
                {item.tags.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded-sm text-[10px] font-mono bg-[#F5F4EF] dark:bg-[#202321] text-[#202321] dark:text-[#F5F4EF] border border-[#D8D8D1] dark:border-[#333735]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
