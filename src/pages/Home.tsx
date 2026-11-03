import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import About from '@/components/About';
import FeaturedProjects from '@/components/FeaturedProjects';
import TechStack from '@/components/TechStack';
import Experience from '@/components/Experience';
import Achievements from '@/components/Achievements';
import Contact from '@/components/Contact';
import FloatingSocials from '@/components/FloatingSocials';
import { getFeaturedProjects } from '@/data/projects';
import { Link } from 'react-router-dom';
import { ArrowRight, FolderGit2 } from 'lucide-react';

// Section: Directory Preview Banner
function AllProjectsPreview() {
  return (
    <section className="relative py-14 sm:py-20 border-b border-border bg-background">
      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20">
        <div className="p-8 sm:p-12 rounded-sm border border-border bg-muted/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-foreground/50 mb-3">
              <FolderGit2 size={14} />
              <span>PROJECT DIRECTORY</span>
            </div>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-tight text-foreground mb-3">
              Explore All Flagship &amp; Open-Source Projects
            </h3>
            <p className="text-xs sm:text-sm text-foreground/65 leading-relaxed font-light">
              Browse the complete repository index, filter by domain (AI/ML, Data Science, Web, Cloud), and inspect deep architectural case studies.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-foreground text-background text-xs font-mono uppercase tracking-wider font-bold hover:bg-foreground/90 transition-all cursor-pointer"
            >
              <span>Browse All Projects</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const featured = getFeaturedProjects();

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-background text-foreground">
      {/* Floating right dock */}
      <FloatingSocials />

      {/* 1. HERO */}
      <Hero />

      {/* 2. MARQUEE */}
      <Marquee />

      {/* 3. ABOUT & TECH STACKS */}
      <About />

      {/* 4. SELECTED PROJECTS */}
      <FeaturedProjects projects={featured} />

      {/* 5. TECH STACK SPECIFICATION & VELOCITY MARQUEE */}
      <TechStack />

      {/* 6. EXPERIENCE */}
      <Experience />

      {/* 7. ACHIEVEMENTS & RECOGNITIONS */}
      <Achievements />

      {/* 8. REPOSITORY DIRECTORY BANNER */}
      <AllProjectsPreview />

      {/* 9. CONTACT */}
      <Contact />
    </main>
  );
}
