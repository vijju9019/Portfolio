import { Trophy, Code, Zap, Award } from 'lucide-react';
import { achievements } from '@/data/achievements';

const iconMap = {
  trophy: Trophy,
  medal: Award,
  star: Zap,
  award: Code,
};

export default function Achievements() {
  return (
    <section id="achievements" className="relative bg-background overflow-hidden py-16 sm:py-20 lg:py-28 border-b border-border">
      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20 xl:px-32">
        {/* Header matching romancaseres.cloud */}
        <div className="mb-10 md:mb-14 lg:mb-16">
          <span className="text-[10px] uppercase tracking-[0.3em] font-mono text-foreground/50 mb-3 block">
            Achievements
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-7xl font-black text-foreground uppercase leading-[0.9] tracking-tighter italic mb-4">
            Recognition &amp; Milestones
          </h2>
          <p className="text-foreground/60 text-sm md:text-lg italic leading-relaxed max-w-2xl font-light">
            A focused set of highlights that represent impact, competitive hackathon wins, and algorithmic problem-solving.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 md:gap-6 lg:gap-8">
          {achievements.slice(0, 4).map((achievement, index) => {
            const Icon = iconMap[achievement.icon] || Trophy;
            return (
              <article
                key={index}
                className="group relative p-5 md:p-6 lg:p-7 rounded-sm border border-border bg-muted/20 hover:bg-muted/50 hover:border-foreground/30 transition-colors duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Year & Category */}
                  <div className="flex items-center justify-between gap-4 text-foreground/50 font-mono text-[10px] uppercase tracking-widest mb-5">
                    <span>{achievement.year}</span>
                    <div className="flex-1 h-px bg-border" />
                    <span className="text-foreground/60">{achievement.type}</span>
                  </div>

                  {/* Icon */}
                  <div className="mb-5">
                    <div className="w-12 h-12 rounded-sm bg-muted flex items-center justify-center border border-border group-hover:border-foreground/30 transition-colors">
                      <Icon className="w-6 h-6 text-foreground" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg md:text-xl lg:text-2xl font-black text-foreground uppercase tracking-tight leading-tight mb-2 group-hover:text-foreground/90 transition-colors">
                    {achievement.title}
                  </h3>
                  <div className="text-xs font-mono text-foreground/50 uppercase tracking-wider mb-3">
                    {achievement.subtitle}
                  </div>

                  {/* Description */}
                  <p className="text-foreground/70 text-xs sm:text-sm leading-relaxed italic font-light">
                    {achievement.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
