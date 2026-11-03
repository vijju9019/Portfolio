import { useState, useEffect, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { type FeaturedProject } from '@/data/projects';

const FEATURED_COUNT = 4;

interface FeaturedProjectsProps {
  projects: FeaturedProject[];
}

function categoryLabel(project: FeaturedProject): string {
  const primary = project.tags[0] ?? 'System';
  const secondary = project.tags[1] ?? 'AI';
  return `[${primary.toUpperCase()}] — [${secondary.toUpperCase()}]`;
}

function projectTagsLine(project: FeaturedProject): string {
  const tags = project.tags.slice(0, 3).map((t) => `[${t.toUpperCase()}]`);
  if (tags.length === 0) {
    return '[ENGINEERING]';
  }
  return tags.join(' — ');
}

export default function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  const featured = useMemo(() => projects.slice(0, FEATURED_COUNT), [projects]);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const lastWheelTime = useRef(0);
  const showcaseContainerRef = useRef<HTMLDivElement>(null);

  const currentProject = featured[activeIndex] ?? featured[0];
  const sourceTitle = currentProject?.title ?? '';
  const [typedTitle, setTypedTitle] = useState(sourceTitle);

  // Sync ref with state
  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  // Typewriter title animation on project change
  useEffect(() => {
    let i = 0;
    const intervalId = window.setInterval(() => {
      i += 1;
      setTypedTitle(sourceTitle.slice(0, i));
      if (i >= sourceTitle.length) {
        window.clearInterval(intervalId);
      }
    }, 24);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [sourceTitle]);

  // Wheel interaction: Only triggers when the user takes their mouse over the Featured Projects section
  useEffect(() => {
    const el = showcaseContainerRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      const now = Date.now();
      if (now - lastWheelTime.current < 280) return;

      if (e.deltaY > 30) {
        // Scrolling down: advance project if not at end
        if (activeIndexRef.current < featured.length - 1) {
          e.preventDefault();
          lastWheelTime.current = now;
          const next = activeIndexRef.current + 1;
          activeIndexRef.current = next;
          setActiveIndex(next);
        }
      } else if (e.deltaY < -30) {
        // Scrolling up: go to previous project if not at start
        if (activeIndexRef.current > 0) {
          e.preventDefault();
          lastWheelTime.current = now;
          const prev = activeIndexRef.current - 1;
          activeIndexRef.current = prev;
          setActiveIndex(prev);
        }
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [featured.length]);

  return (
    <section
      id="projects"
      className="relative bg-background text-foreground py-14 sm:py-18 md:py-24 border-b border-border overflow-hidden"
      aria-label="Featured Projects"
    >
      <div
        ref={showcaseContainerRef}
        className="mx-auto w-full max-w-[1920px] px-5 sm:px-8 md:px-12 lg:px-14 xl:px-18 2xl:max-w-none 2xl:pl-24 2xl:pr-16"
      >
        {/* DESKTOP SPLIT VIEW: THUMBNAILS ON LEFT, VISUAL SHOWCASE ON RIGHT */}
        <div className="hidden lg:flex flex-row items-stretch gap-8 lg:gap-10 xl:gap-14">
          {/* LEFT COLUMN: Headings, Hoverable Thumbnails, Dot Indicators & View All Button */}
          <div className="flex w-full shrink-0 flex-col lg:w-[min(100%,320px)] xl:w-[360px] justify-between py-2">
            <div>
              <span className="mb-3 block font-mono text-[10px] uppercase tracking-[0.35em] text-foreground/45">
                Selected Projects
              </span>
              <h2 className="text-3xl font-black uppercase leading-[0.95] tracking-tighter text-foreground sm:text-4xl lg:text-5xl">
                Featured
                <br />
                Work
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-foreground/55">
                Websites where scroll, motion, and interaction feel intentional. The details most teams skip are the details we care about most.
              </p>

              {/* Vertical Thumbnails Stack: HOVER or CLICK to shift project */}
              <div className="mt-8 flex flex-col gap-3 sm:mt-10">
                {featured.map((project, index) => {
                  const isActive = activeIndex === index;
                  return (
                    <button
                      key={project.slug}
                      type="button"
                      onMouseEnter={() => {
                        activeIndexRef.current = index;
                        setActiveIndex(index);
                      }}
                      onClick={() => {
                        activeIndexRef.current = index;
                        setActiveIndex(index);
                      }}
                      className="group flex items-center gap-3.5 rounded-sm text-left outline-none ring-foreground/30 focus-visible:ring-2 cursor-pointer transition-transform"
                      aria-label={`Select project ${index + 1}: ${project.title}`}
                    >
                      <motion.div
                        animate={{ scale: isActive ? 1 : 0.82 }}
                        transition={{
                          type: 'spring',
                          stiffness: 340,
                          damping: 28,
                          mass: 0.72,
                        }}
                        className="relative h-14 w-24 shrink-0 origin-left overflow-hidden rounded-sm border border-border bg-muted/20 sm:h-16 sm:w-28"
                        aria-hidden
                      >
                        <img
                          src={project.image}
                          alt=""
                          loading="eager"
                          className="pointer-events-none absolute inset-0 z-10 h-full w-full object-cover"
                        />
                        {isActive ? (
                          <motion.span
                            layoutId="projects-left-active-frame"
                            className="pointer-events-none absolute inset-0 z-30 rounded-sm border-2 border-foreground"
                            transition={{
                              type: 'spring',
                              stiffness: 420,
                              damping: 34,
                              mass: 0.7,
                            }}
                            aria-hidden
                          />
                        ) : (
                          <span
                            className="pointer-events-none absolute inset-0 z-20 bg-background/35 group-hover:bg-transparent transition-colors"
                            aria-hidden
                          />
                        )}
                      </motion.div>

                      {/* Dot indicator: larger black dot for active, subtle small dot for inactive */}
                      <span
                        className="relative h-3 w-3 shrink-0 flex items-center justify-center"
                        aria-hidden
                      >
                        {isActive ? (
                          <motion.span
                            layoutId="projects-left-active-dot"
                            className="w-2.5 h-2.5 rounded-[2px] bg-foreground shadow-xs"
                            transition={{
                              type: 'spring',
                              stiffness: 460,
                              damping: 32,
                              mass: 0.6,
                            }}
                          />
                        ) : (
                          <span className="w-1.5 h-1.5 rounded-[2px] bg-foreground/25 transition-colors group-hover:bg-foreground/50" />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* View All Button */}
              <div className="mt-8 sm:mt-10">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-3 bg-foreground px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-background transition-colors hover:bg-foreground/85"
                >
                  View all
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Pinned Large Visual Frame with Typewriter Overlay */}
          <div className="min-h-0 flex-1 lg:flex-[1.45] lg:pl-2">
            <div className="group/shell relative flex w-full flex-col overflow-hidden p-3 sm:p-4 border border-border bg-muted/20 rounded-sm h-[520px] sm:h-[580px] lg:h-[620px] xl:h-[650px]">
              {/* Corner Crosshairs */}
              <span
                className="pointer-events-none absolute left-4 top-4 z-30 h-3 w-3 border-l border-t border-foreground/35 opacity-70 transition-opacity duration-300 group-hover/shell:opacity-100 sm:left-5 sm:top-5"
                aria-hidden
              />
              <span
                className="pointer-events-none absolute right-4 top-4 z-30 h-3 w-3 border-r border-t border-foreground/35 opacity-70 transition-opacity duration-300 group-hover/shell:opacity-100 sm:right-5 sm:top-5"
                aria-hidden
              />
              <span
                className="pointer-events-none absolute bottom-4 left-4 z-30 h-3 w-3 border-l border-b border-foreground/35 opacity-70 transition-opacity duration-300 group-hover/shell:opacity-100 sm:bottom-5 sm:left-5"
                aria-hidden
              />
              <span
                className="pointer-events-none absolute bottom-4 right-4 z-30 h-3 w-3 border-r border-b border-foreground/35 opacity-70 transition-opacity duration-300 group-hover/shell:opacity-100 sm:bottom-5 sm:right-5"
                aria-hidden
              />

              {/* Inner Viewport */}
              <div className="relative min-h-0 w-full flex-1 overflow-hidden rounded-xs">
                {/* Sliding track: projects slide smoothly up/down as activeIndex changes */}
                <motion.div
                  className="absolute inset-0 flex flex-col gap-5 sm:gap-6 lg:gap-8 will-change-transform"
                  animate={{ y: `-${activeIndex * 100}%` }}
                  transition={{
                    type: 'spring',
                    stiffness: 240,
                    damping: 26,
                    mass: 0.8,
                  }}
                >
                  {featured.map((p, index) => (
                    <div
                      key={p.slug}
                      className="group/card h-full min-h-0 shrink-0 overflow-hidden rounded-xs border border-border/80 bg-background shadow-sm transition-shadow duration-300 group-hover/shell:shadow-[0_28px_60px_-34px_rgb(0_0_0/.25)]"
                    >
                      <Link
                        to={`/projects/${p.slug}`}
                        className="flex h-full min-h-0 w-full cursor-pointer flex-col text-left outline-none ring-foreground/40 focus-visible:ring-2 focus-visible:ring-inset"
                      >
                        <div className="relative min-h-0 h-full flex-1 overflow-hidden bg-muted">
                          <div className="relative h-full w-full origin-center transition-transform duration-550 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-[1.03]">
                            <img
                              src={p.image}
                              alt={p.title}
                              className="h-full w-full object-cover object-center"
                              loading={index === 0 ? 'eager' : 'lazy'}
                            />
                          </div>
                          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/25 via-transparent to-black/10" />
                        </div>
                      </Link>
                    </div>
                  ))}
                </motion.div>

                {/* Dynamic Top & Bottom Overlay Details */}
                <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between">
                  {/* Top Overlay: 01 / 04, Typewriter Title, Bracketed tags, Tech pills */}
                  <div className="bg-linear-to-b from-black/85 via-black/45 to-transparent px-4 pb-16 pt-4 sm:px-6 sm:pb-20 sm:pt-6">
                    <p className="font-mono text-[9px] uppercase tracking-[0.35em] text-white/60 sm:text-[10px]">
                      {String(activeIndex + 1).padStart(2, '0')} /{' '}
                      {String(featured.length).padStart(2, '0')}
                    </p>

                    <h3 className="mt-3 min-h-[2.6em] max-w-[95%] font-black uppercase leading-[0.95] tracking-tight text-white text-[clamp(1.15rem,2.1vw,1.85rem)] wrap-break-word sm:min-h-[2.4em] lg:max-w-[90%]">
                      {typedTitle}
                    </h3>

                    <div className="mt-2 min-h-5 max-w-full">
                      <p className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.18em] text-white/70 sm:text-[10px] sm:tracking-[0.2em]">
                        {categoryLabel(currentProject)}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5 sm:gap-2">
                      {currentProject.tags.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/25 bg-white/10 px-2.5 py-0.5 text-[8px] font-mono uppercase tracking-wider text-white/90 backdrop-blur-xs sm:text-[9px]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Progress Bar & Interaction Hint */}
                  <div className="px-4 pb-3 sm:px-6 sm:pb-4">
                    <div className="flex gap-1.5 sm:gap-2">
                      {featured.map((p, i) => (
                        <div
                          key={p.slug}
                          className="h-0.5 min-w-0 flex-1 overflow-hidden rounded-full bg-white/20"
                          title={p.title}
                        >
                          <div
                            className="h-full origin-left rounded-full bg-white transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                            style={{
                              transform: `scaleX(${
                                i === activeIndex ? 1 : i < activeIndex ? 1 : 0.2
                              })`,
                              opacity:
                                i === activeIndex ? 1 : i < activeIndex ? 0.55 : 0.35,
                            }}
                          />
                        </div>
                      ))}
                    </div>
                    <p className="sr-only">
                      Project {activeIndex + 1} of {featured.length}. {currentProject.title}.
                    </p>
                    <p className="mt-2 text-center font-mono text-[8px] uppercase tracking-[0.28em] text-white/50 sm:text-[9px]">
                      Hover thumbnails or scroll to scrub · Click to open
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE VIEW: CLEAN STACKED EDITORIAL PRESENTATION */}
        <div className="lg:hidden w-full">
          <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.35em] text-foreground/45">
            Selected Projects
          </span>
          <h2 className="text-3xl font-black uppercase leading-[0.95] tracking-tighter text-foreground sm:text-4xl md:text-5xl">
            Featured Work
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-foreground/55 sm:text-base">
            Websites where scroll, motion, and interaction feel intentional. The details most teams skip are the details we care about most.
          </p>

          <div className="mt-12 flex flex-col gap-14 sm:mt-14 sm:gap-16">
            {featured.map((project, index) => (
              <article key={project.slug} className="w-full">
                <Link
                  to={`/projects/${project.slug}`}
                  className="group block w-full text-left outline-none ring-foreground/30 focus-visible:ring-2 focus-visible:ring-offset-2"
                >
                  <div className="relative aspect-16/10 w-full overflow-hidden rounded-sm border border-border bg-muted">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                      loading={index === 0 ? 'eager' : 'lazy'}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent" />
                  </div>
                  <div className="mt-4 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.25em] text-foreground/45">
                    <span>0{index + 1} / 0{featured.length}</span>
                    <span>{project.category}</span>
                  </div>
                  <h3 className="mt-2 font-black uppercase leading-tight tracking-tight text-foreground sm:text-xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 font-mono text-[10px] uppercase leading-relaxed tracking-[0.2em] text-foreground/55 sm:text-[11px]">
                    {projectTagsLine(project)}
                  </p>
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-12 border-t border-border pt-10 sm:mt-14">
            <Link
              to="/projects"
              className="inline-flex items-center gap-3 bg-foreground px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-background transition-colors hover:bg-foreground/85"
            >
              View all
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
