import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ExternalLink,
  Cpu,
  CheckCircle2,
  Wrench,
  AlertTriangle,
  Lightbulb,
} from 'lucide-react';
import { Github } from '@/components/Icons';
import { getProjectBySlug, featuredProjects } from '@/data/projects';

const IMAGE_MAP: Record<string, string> = {
  'cloudbase-ide': '/images/cloudbase-ide.jpg',
  'gworkspace-enterprise': '/images/minddesk-ai.jpg',
  'grade-ai': '/images/data-science.jpg',
  'minddesk-ai': '/images/minddesk-ai.jpg',
  'colony-care-platform': '/images/minddesk-ai.jpg',
};

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug || '');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <main className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center text-center px-6 bg-background text-foreground">
        <h1 className="text-3xl font-bold text-foreground mb-4">
          Case Study Not Found
        </h1>
        <p className="text-foreground/60 text-sm mb-6">
          The requested engineering case study could not be located in the repository index.
        </p>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-foreground text-background text-xs font-mono uppercase tracking-wider font-bold"
        >
          <ArrowLeft size={14} />
          <span>Return to Projects Directory</span>
        </Link>
      </main>
    );
  }

  const currentIndex = featuredProjects.findIndex((p) => p.slug === project.slug);
  const nextProject = featuredProjects[(currentIndex + 1) % featuredProjects.length];
  const prevProject =
    featuredProjects[(currentIndex - 1 + featuredProjects.length) % featuredProjects.length];
  const imageSrc = IMAGE_MAP[project.slug] || project.image || '/images/cloudbase-ide.jpg';

  return (
    <article className="min-h-screen pt-28 pb-28 relative z-10 bg-background text-foreground">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-foreground/60 hover:text-foreground transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Projects Directory</span>
          </Link>
        </div>

        {/* Header Block */}
        <header className="border-b border-border pb-10 mb-12">
          <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-foreground/50 mb-3">
            <span>0{project.order} / ARCHITECTURAL CASE STUDY</span>
            <span>&bull;</span>
            <span>{project.category}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-foreground leading-[1.05] mb-6">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg text-foreground/75 leading-relaxed font-light mb-8 max-w-3xl">
            {project.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {project.githubUrl && project.githubUrl !== '#' && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-foreground bg-foreground text-background text-xs font-mono uppercase tracking-wider font-bold hover:bg-foreground/90 transition-all"
              >
                <Github size={14} />
                <span>Inspect Repository</span>
              </a>
            )}

            {project.liveUrl && project.liveUrl !== '#' && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-border bg-muted/40 hover:bg-muted text-foreground text-xs font-mono uppercase tracking-wider transition-colors"
              >
                <ExternalLink size={14} />
                <span>Live Demonstration</span>
              </a>
            )}
          </div>
        </header>

        {/* Hero Visual Frame */}
        {imageSrc && (
          <div className="relative overflow-hidden border border-border bg-muted/40 p-3 sm:p-5 mb-14 rounded-sm">
            <span className="pointer-events-none absolute left-3 top-3 z-20 h-3 w-3 border-l border-t border-foreground/35" />
            <span className="pointer-events-none absolute right-3 top-3 z-20 h-3 w-3 border-r border-t border-foreground/35" />
            <span className="pointer-events-none absolute bottom-3 left-3 z-20 h-3 w-3 border-l border-b border-foreground/35" />
            <span className="pointer-events-none absolute bottom-3 right-3 z-20 h-3 w-3 border-r border-b border-foreground/35" />
            <img
              src={imageSrc}
              alt={project.title}
              className="w-full h-auto max-h-[460px] object-cover rounded-xs border border-border grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
        )}

        {/* Narrative Grid */}
        <div className="space-y-12">
          {/* Executive Overview */}
          <section className="border-b border-border pb-10">
            <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-foreground mb-4">
              Executive Overview
            </h2>
            <p className="text-sm sm:text-base text-foreground/75 leading-relaxed">
              {project.description}
            </p>
          </section>

          {/* Problem vs Solution */}
          <section className="grid md:grid-cols-2 gap-8 border-b border-border pb-10">
            <div className="border border-border bg-muted/20 p-6 rounded-sm">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-foreground/50 mb-3">
                <AlertTriangle size={14} />
                <span>The Problem</span>
              </div>
              <p className="text-xs sm:text-sm text-foreground/75 leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div className="border border-border bg-muted/20 p-6 rounded-sm">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-foreground/50 mb-3">
                <Lightbulb size={14} />
                <span>The Solution</span>
              </div>
              <p className="text-xs sm:text-sm text-foreground/75 leading-relaxed">
                {project.solution}
              </p>
            </div>
          </section>

          {/* Architecture */}
          <section className="border-b border-border pb-10">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-foreground/50 mb-3">
              <Cpu size={14} />
              <span>System Architecture</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-foreground mb-4">
              Implementation Blueprint
            </h2>
            <p className="text-xs sm:text-sm text-foreground/75 leading-relaxed font-mono bg-muted/30 p-5 rounded-sm border border-border">
              {project.architecture}
            </p>
          </section>

          {/* Core Features */}
          <section className="border-b border-border pb-10">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-foreground/50 mb-3">
              <CheckCircle2 size={14} />
              <span>Capabilities</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-foreground mb-6">
              Verified Technical Features
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {project.features.map((feat, i) => (
                <div key={i} className="flex items-start gap-3 p-4 border border-border bg-muted/15 rounded-sm">
                  <span className="text-foreground/40 font-mono text-xs mt-0.5">-&gt;</span>
                  <span className="text-xs sm:text-sm text-foreground/80">{feat}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Stack Rationales */}
          <section className="border-b border-border pb-10">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-foreground/50 mb-3">
              <Wrench size={14} />
              <span>Technology Stack</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-foreground mb-6">
              Engineering Stack Selection
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {project.technologies.map((t) => (
                <div key={t.name} className="p-4 border border-border bg-muted/20 rounded-sm">
                  <div className="text-sm font-bold font-mono text-foreground mb-1">{t.name}</div>
                  <div className="text-xs text-foreground/60 leading-relaxed">{t.reason}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Prev / Next Case Studies */}
          <nav className="flex justify-between items-center pt-8 font-mono text-xs uppercase tracking-wider">
            <Link
              to={`/projects/${prevProject.slug}`}
              className="text-foreground/60 hover:text-foreground flex items-center gap-2"
            >
              <ArrowLeft size={13} />
              <span>Prev: {prevProject.title}</span>
            </Link>

            <Link
              to={`/projects/${nextProject.slug}`}
              className="text-foreground/60 hover:text-foreground flex items-center gap-2"
            >
              <span>Next: {nextProject.title}</span>
              <ArrowLeft size={13} className="rotate-180" />
            </Link>
          </nav>
        </div>
      </div>
    </article>
  );
}
