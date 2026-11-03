import { Briefcase, MapPin } from 'lucide-react';
import { experiences } from '@/data/experience';

export default function Experience() {
  return (
    <section id="experience" className="relative bg-background py-16 sm:py-20 lg:py-28 overflow-hidden border-b border-border">
      <div className="w-full px-4 sm:px-6 md:px-12 lg:px-20 xl:px-32 max-w-[1920px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:justify-between gap-10 md:gap-14 lg:gap-16 items-start">
          {/* Left Column — Title */}
          <div className="lg:w-5/12 space-y-5">
            <div className="flex items-center gap-3">
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.35em] text-foreground/50 font-mono">
                Experience
              </span>
              <div className="h-px flex-1 bg-border" />
            </div>

            <h2 className="text-[clamp(2rem,5vw,5rem)] font-black uppercase leading-[0.95] text-foreground tracking-tight">
              Work History
            </h2>

            <p className="text-base sm:text-lg text-foreground/65 leading-relaxed max-w-lg">
              Internship roles, corporate research programs, and systems engineering experience.
            </p>

            <div className="pt-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/40 px-3 py-1.5 text-xs font-mono text-foreground/70">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/40" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600/90" />
                </span>
                <span>Active Learner &amp; Contributor</span>
              </div>
            </div>
          </div>

          {/* Right Column — Cards */}
          <div className="lg:w-7/12 w-full lg:self-center">
            <div className="grid gap-8 md:gap-10">
              {experiences.map((exp) => (
                <article
                  key={exp.id}
                  className="border border-border bg-muted/20 p-6 md:p-8 lg:p-10 rounded-sm hover:border-foreground/30 hover:bg-muted/40 transition-colors duration-300"
                >
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-foreground/60 text-xs md:text-sm font-medium mb-4">
                    <span className="flex items-center gap-2 text-foreground/90 font-semibold">
                      <Briefcase className="w-4 h-4 opacity-60 text-foreground" />
                      {exp.company}
                    </span>
                    <span className="flex items-center gap-2 text-foreground/55">
                      <MapPin className="w-4 h-4 opacity-50" />
                      {exp.location}
                    </span>
                    <span className="text-foreground/50 font-mono uppercase tracking-widest text-[10px] md:text-xs">
                      {exp.period}
                    </span>
                  </div>

                  <h3 className="text-xl md:text-3xl lg:text-4xl font-black text-foreground tracking-tight leading-tight mb-4 uppercase">
                    {exp.role}
                  </h3>

                  <p className="text-foreground/75 text-sm md:text-base leading-relaxed mb-6 font-normal">
                    {exp.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    {exp.responsibilities.map((resp, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs md:text-sm text-foreground/65">
                        <span className="text-foreground/40 font-mono mt-0.5">-&gt;</span>
                        <span>{resp}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 md:gap-2.5 pt-4 border-t border-border">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] md:text-xs px-3 py-1 bg-muted/60 text-foreground/75 border border-border font-mono uppercase tracking-wider rounded-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
