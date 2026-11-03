import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowLeft, ArrowRight } from 'lucide-react';
import { Github } from '@/components/Icons';
import { featuredProjects } from '@/data/projects';
import GitHubProjects from '@/components/GitHubProjects';

const CATEGORIES = [
  'All',
  'AI/ML',
  'Web',
  'Desktop',
  'Backend',
  'Frontend',
  'Python',
  'TypeScript',
];

export default function ProjectsPage() {
  const [selectedCat, setSelectedCat] = useState('All');
  const [search, setSearch] = useState('');

  const filteredFeatured = featuredProjects.filter((p) => {
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q));

    if (selectedCat === 'All') return matchesSearch;

    const tags = p.tags.map((t) => t.toLowerCase());

    if (selectedCat === 'Python') return tags.includes('python') && matchesSearch;
    if (selectedCat === 'TypeScript') return tags.includes('typescript') && matchesSearch;
    if (selectedCat === 'AI/ML') return (p.category.includes('AI') || p.category.includes('Learning') || tags.includes('ai') || tags.includes('machine learning')) && matchesSearch;
    if (selectedCat === 'Desktop') return (tags.includes('electron') || p.category.includes('Cloud Platform') || p.category.includes('Developer Tools')) && matchesSearch;
    if (selectedCat === 'Web') return (tags.includes('react') || tags.includes('typescript') || tags.includes('web')) && matchesSearch;
    if (selectedCat === 'Backend') return (tags.includes('node.js') || tags.includes('fastapi') || tags.includes('docker')) && matchesSearch;
    if (selectedCat === 'Frontend') return (tags.includes('react') || tags.includes('tailwind')) && matchesSearch;

    return matchesSearch;
  });

  return (
    <main className="min-h-screen pt-28 pb-20 relative z-10 bg-background text-foreground">
      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20">
        {/* Back Button */}
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-foreground/60 hover:text-foreground transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Overview</span>
          </Link>
        </div>

        {/* Header */}
        <div className="border-b border-border pb-8 mb-10">
          <div className="text-xs font-mono uppercase tracking-[0.3em] text-foreground/50 mb-2">
            Index &amp; Case Studies
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-foreground mb-4">
            Projects Directory
          </h1>
          <p className="text-sm sm:text-base text-foreground/65 max-w-2xl leading-relaxed">
            Verified production systems, on-device AI applications, research tools, and open-source software built by Vijay Purandare.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center pb-6 border-b border-border mb-10">
          {/* Categories */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-3 py-1.5 rounded-sm text-xs font-mono uppercase tracking-wider transition-all cursor-pointer border ${
                  selectedCat === cat
                    ? 'border-foreground bg-foreground text-background font-bold'
                    : 'border-border bg-muted/30 text-foreground/65 hover:bg-muted hover:text-foreground'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/45" />
            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 rounded-sm bg-muted/40 border border-border text-foreground placeholder:text-foreground/40 text-xs font-mono focus:outline-none focus:border-foreground"
            />
          </div>
        </div>

        {/* Featured Projects Grid */}
        <div className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFeatured.map((p) => (
              <div
                key={p.id}
                className="group border border-border bg-muted/20 hover:bg-muted/40 hover:border-foreground/30 p-6 rounded-sm flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-foreground/50 mb-3">
                    <span>{p.category}</span>
                    <span>0{p.order}</span>
                  </div>

                  <h3 className="text-xl font-bold uppercase tracking-tight text-foreground mb-3 group-hover:text-foreground/90">
                    {p.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-foreground/65 leading-relaxed mb-6">
                    {p.tagline}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-xs text-[10px] font-mono uppercase tracking-wider border border-border bg-muted/60 text-foreground/70"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <Link
                    to={`/projects/${p.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-foreground hover:underline font-bold"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight size={13} />
                  </Link>

                  {p.githubUrl && p.githubUrl !== '#' && (
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground/60 hover:text-foreground p-1 transition-colors"
                      title="GitHub Repository"
                    >
                      <Github size={15} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live GitHub Repositories Section */}
        <GitHubProjects />
      </div>
    </main>
  );
}
