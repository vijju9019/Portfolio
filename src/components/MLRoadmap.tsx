import { useState } from 'react';
import { mlRoadmap } from '@/data/skills';

export default function MLRoadmap() {
  const [filter, setFilter] = useState<'all' | 'done' | 'learning' | 'upcoming'>('all');

  const completedCount = mlRoadmap.filter((m) => m.status === 'done').length;
  const inProgressCount = mlRoadmap.filter((m) => m.status === 'learning').length;
  const upcomingCount = mlRoadmap.filter((m) => m.status === 'upcoming').length;
  const totalCount = mlRoadmap.length;

  const filtered = mlRoadmap.filter((item) => {
    if (filter === 'all') return true;
    return item.status === filter;
  });

  return (
    <section
      id="ml-roadmap"
      className="relative py-24 lg:py-32 border-b border-border"
      aria-label="Machine Learning Curriculum & Progression"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-border pb-4 mb-14">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-foreground">
              04 / PROGRESSION
            </span>
            <span className="text-xs font-mono text-foreground/60">
              [ CURRICULUM ROADMAP ]
            </span>
          </div>
          <span className="text-xs font-mono text-foreground/60 mt-1 sm:mt-0">
            SYSTEMATIC LEARNING RECORD
          </span>
        </div>

        {/* Title and Intro */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground leading-[1.12] mb-3">
              Machine Learning Progression
            </h2>
            <p className="text-sm sm:text-base text-foreground/60 leading-relaxed">
              Structured engineering curriculum tracing mathematical foundations, data modeling, classical algorithms, and on-device neural acceleration.
            </p>
          </div>

          {/* Curriculum Stats Summary (Editorial Table) */}
          <div className="grid grid-cols-3 gap-3 border border-border bg-card/60 p-4 rounded-sm text-center font-mono">
            <div>
              <div className="text-lg font-bold text-foreground">
                {completedCount}
              </div>
              <div className="text-[10px] uppercase text-foreground/60">
                Completed
              </div>
            </div>
            <div className="border-x border-border px-3">
              <div className="text-lg font-bold text-foreground">
                {inProgressCount}
              </div>
              <div className="text-[10px] uppercase text-foreground/60">
                Active
              </div>
            </div>
            <div>
              <div className="text-lg font-bold text-foreground/60">
                {upcomingCount}
              </div>
              <div className="text-[10px] uppercase text-foreground/60">
                Horizon
              </div>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-border pb-4 mb-8">
          {[
            { id: 'all', label: `All Milestones (${totalCount})` },
            { id: 'done', label: `Completed (${completedCount})` },
            { id: 'learning', label: `Active (${inProgressCount})` },
            { id: 'upcoming', label: `Next (${upcomingCount})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as typeof filter)}
              className={`px-3 py-1.5 rounded-sm text-xs font-mono uppercase tracking-wider font-semibold transition-colors cursor-pointer border ${
                filter === tab.id
                  ? 'bg-foreground text-background text-white border-[#315DCE]'
                  : 'bg-card/60 text-foreground/60 border-border hover:text-[#202321] dark:hover:text-[#F5F4EF]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Roadmap Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="p-5 border border-border bg-card/60 rounded-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between border-b border-border pb-2 mb-3">
                  <span className="text-[10px] font-mono text-foreground font-bold">
                    STAGE {String(item.id).padStart(2, '0')}
                  </span>
                  <span
                    className={`text-[9px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded-sm ${
                      item.status === 'done'
                        ? 'bg-[#202321] text-[#F5F4EF] dark:bg-[#F5F4EF] dark:text-[#202321] font-bold'
                        : item.status === 'learning'
                        ? 'bg-foreground text-background text-white font-bold'
                        : 'border border-border text-foreground/60'
                    }`}
                  >
                    {item.status === 'done'
                      ? 'Completed'
                      : item.status === 'learning'
                      ? 'In Progress'
                      : 'Upcoming'}
                  </span>
                </div>
                <h3 className="text-base font-bold text-foreground mb-1.5">
                  {item.label}
                </h3>
                <p className="text-xs text-foreground/60 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
