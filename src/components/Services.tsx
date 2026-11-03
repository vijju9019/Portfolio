import {
  Brain,
  Layers,
  Wrench,
  Workflow,
  Cloud,
  Bot,
} from 'lucide-react';

const SERVICES = [
  {
    icon: Brain,
    index: '01',
    title: 'AI & Neural Applications',
    description:
      'Designing on-device and cloud-assisted intelligent software, local OCR, quantized LLM inference, and custom neural model integrations that solve real-world problems.',
    tag: 'INTELLIGENCE',
  },
  {
    icon: Layers,
    index: '02',
    title: 'Full-Stack Software Products',
    description:
      'Architecting resilient web applications from reactive TypeScript frontends to high-performance REST APIs, caching layers, and relational/document databases.',
    tag: 'SYSTEMS',
  },
  {
    icon: Wrench,
    index: '03',
    title: 'Developer Environments & Tooling',
    description:
      'Building productivity tooling, container-isolated browser IDEs, Docker orchestration daemons, and terminal instruments that eliminate developer friction.',
    tag: 'TOOLING',
  },
  {
    icon: Workflow,
    index: '04',
    title: 'Automation & Integration Pipelines',
    description:
      'Connecting fragmented APIs, event streams, and automated workflows with n8n, webhooks, and custom Python microservices to automate manual overhead.',
    tag: 'PIPELINES',
  },
  {
    icon: Cloud,
    index: '05',
    title: 'Cloud & Container Architecture',
    description:
      'Deploying distributed virtual environments, WebSocket streaming architectures, Supabase/Firebase backends, and hermetic Docker containers.',
    tag: 'CLOUD',
  },
  {
    icon: Bot,
    index: '06',
    title: 'Autonomous Simulation Systems',
    description:
      'Constructing goal-oriented autonomous agent loops, adversarial Red vs Blue simulation policies, and stateful memory architectures.',
    tag: 'AUTONOMOUS',
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-24 lg:py-32 border-b border-[#D8D8D1] dark:border-[#333735]"
      aria-label="Capabilities & Architecture"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-[#D8D8D1] dark:border-[#333735] pb-4 mb-14">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#315DCE]">
              08 / CAPABILITIES
            </span>
            <span className="text-xs font-mono text-[#686B67] dark:text-[#9A9D98]">
              [ ENGINEERING DOMAINS ]
            </span>
          </div>
          <span className="text-xs font-mono text-[#686B67] dark:text-[#9A9D98] mt-1 sm:mt-0">
            SYSTEM DOMAIN TAXONOMY
          </span>
        </div>

        {/* Section Title */}
        <div className="max-w-2xl mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#202321] dark:text-[#F5F4EF] leading-[1.12] mb-3">
            What I Build
          </h2>
          <p className="text-sm sm:text-base text-[#686B67] dark:text-[#9A9D98] leading-relaxed">
            From algorithmic machine learning pipelines to interactive desktop environments and developer infrastructure.
          </p>
        </div>

        {/* 6 Capabilities Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="p-6 border border-[#D8D8D1] dark:border-[#333735] bg-[#ECEAE3] dark:bg-[#191B1A] rounded-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#D8D8D1] dark:border-[#333735] pb-3 mb-4">
                    <span className="text-[10px] font-mono text-[#315DCE] font-bold">
                      DOMAIN {service.index}
                    </span>
                    <span className="text-[9px] font-mono uppercase tracking-wider text-[#686B67] dark:text-[#9A9D98]">
                      {service.tag}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 mb-2.5">
                    <Icon size={18} className="text-[#315DCE]" />
                    <h3 className="text-base font-bold text-[#202321] dark:text-[#F5F4EF] tracking-tight">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-xs text-[#686B67] dark:text-[#9A9D98] leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
