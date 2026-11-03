import { useState, useEffect } from 'react';
import { ExternalLink, Star, GitFork, Search } from 'lucide-react';
import { Github } from '@/components/Icons';
import { fetchRepositories, fetchUserProfile } from '@/services/github';
import type { GitHubRepo, GitHubUser } from '@/services/github';

const GITHUB_USERNAME = 'vijju9019';

function LanguageDot({ language }: { language: string | null }) {
  if (!language) return null;
  return (
    <span className="flex items-center gap-1.5 text-xs font-mono text-foreground/60">
      <span className="w-2 h-2 rounded-xs bg-foreground text-background shrink-0" />
      {language}
    </span>
  );
}

function RepoCard({ repo }: { repo: GitHubRepo }) {
  return (
    <div className="p-5 border border-border bg-card/60 rounded-sm flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3 border-b border-border pb-3 mb-3">
          <h3 className="text-base font-bold text-foreground leading-snug break-all font-mono">
            {repo.name}
          </h3>
          <div className="flex items-center gap-1.5 shrink-0">
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 text-[#686B67] hover:text-[#202321] dark:text-[#9A9D98] dark:hover:text-[#F5F4EF] transition-colors"
              aria-label={`Open ${repo.name} on GitHub`}
            >
              <Github size={15} />
            </a>
            {repo.homepage && (
              <a
                href={repo.homepage}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1 text-[#686B67] hover:text-[#202321] dark:text-[#9A9D98] dark:hover:text-[#F5F4EF] transition-colors"
                aria-label={`Live demo for ${repo.name}`}
              >
                <ExternalLink size={15} />
              </a>
            )}
          </div>
        </div>

        <p className="text-xs text-foreground/60 leading-relaxed mb-4 line-clamp-3">
          {repo.description ?? 'No public description provided on GitHub.'}
        </p>

        {/* Topics */}
        {repo.topics && repo.topics.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {repo.topics.slice(0, 4).map((t) => (
              <span
                key={t}
                className="px-1.5 py-0.5 rounded-sm text-[10px] font-mono bg-background text-foreground border border-border"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Meta row */}
      <div className="flex items-center justify-between pt-3 border-t border-border text-xs font-mono">
        <LanguageDot language={repo.language} />
        <div className="flex items-center gap-3 text-foreground/60">
          {repo.stargazers_count > 0 && (
            <span className="flex items-center gap-1">
              <Star size={12} className="text-foreground" />
              {repo.stargazers_count}
            </span>
          )}
          {repo.forks_count > 0 && (
            <span className="flex items-center gap-1">
              <GitFork size={12} />
              {repo.forks_count}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

type CategoryFilter = 'all' | 'ai-ml' | 'web' | 'desktop' | 'tools';
type SortKey = 'updated' | 'stars' | 'forks' | 'name';

export default function GitHubProjects() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [profile, setProfile] = useState<GitHubUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [sort, setSort] = useState<SortKey>('updated');
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const [reposData, profileData] = await Promise.all([
          fetchRepositories(GITHUB_USERNAME),
          fetchUserProfile(GITHUB_USERNAME),
        ]);
        setRepos(reposData);
        setProfile(profileData);
      } catch (err) {
        console.error('Failed to load GitHub data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const matchesCategory = (repo: GitHubRepo, cat: CategoryFilter): boolean => {
    if (cat === 'all') return true;
    const name = repo.name.toLowerCase();
    const desc = (repo.description ?? '').toLowerCase();
    const topics = repo.topics ?? [];

    if (cat === 'ai-ml') {
      return (
        topics.some((t) => ['ai', 'ml', 'machine-learning', 'onnx', 'nlp', 'data-science'].includes(t)) ||
        desc.includes('ai') ||
        desc.includes('machine learning') ||
        name.includes('ai') ||
        name.includes('ml')
      );
    }
    if (cat === 'web') {
      return (
        repo.language === 'TypeScript' ||
        repo.language === 'JavaScript' ||
        topics.includes('react') ||
        topics.includes('web')
      );
    }
    if (cat === 'desktop') {
      return (
        topics.includes('electron') ||
        desc.includes('desktop') ||
        desc.includes('ide') ||
        name.includes('desk') ||
        name.includes('ide')
      );
    }
    if (cat === 'tools') {
      return (
        topics.includes('docker') ||
        desc.includes('tool') ||
        desc.includes('extension') ||
        name.includes('scraper') ||
        name.includes('monitor')
      );
    }
    return true;
  };

  const filtered = repos
    .filter((r) => {
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        r.name.toLowerCase().includes(q) ||
        (r.description ?? '').toLowerCase().includes(q) ||
        (r.topics ?? []).some((t) => t.includes(q));

      const matchesCat = matchesCategory(r, filter);
      return matchesSearch && matchesCat;
    })
    .sort((a, b) => {
      switch (sort) {
        case 'stars':
          return b.stargazers_count - a.stargazers_count;
        case 'forks':
          return b.forks_count - a.forks_count;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'updated':
        default:
          return new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime();
      }
    });

  const displayed = showAll ? filtered : filtered.slice(0, 8);

  return (
    <section
      id="github"
      className="relative py-24 lg:py-32 border-b border-border"
      aria-label="GitHub Open Source Repositories"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-border pb-4 mb-14">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-foreground">
              07 / OPEN SOURCE
            </span>
            <span className="text-xs font-mono text-foreground/60">
              [ GITHUB REPOSITORIES ]
            </span>
          </div>
          <span className="text-xs font-mono text-foreground/60 mt-1 sm:mt-0">
            LIVE REPOSITORY SYNCHRONIZATION
          </span>
        </div>

        {/* Section Title and Profile strip */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground leading-[1.12] mb-3">
              Developer Repositories
            </h2>
            <p className="text-sm sm:text-base text-foreground/60 leading-relaxed">
              Public repositories synchronized live from GitHub. Real commits, transparent source code, zero fabricated statistics.
            </p>
          </div>

          {profile && (
            <div className="flex items-center gap-4 border border-border bg-card/60 p-3 rounded-sm font-mono text-xs">
              <div>
                <span className="font-bold text-foreground">
                  {profile.public_repos}
                </span>{' '}
                <span className="text-foreground/60">Repos</span>
              </div>
              <span>·</span>
              <a
                href="https://github.com/vijju9019"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-foreground hover:text-[#264BB0] font-bold"
              >
                <Github size={13} />
                <span>@vijju9019</span>
              </a>
            </div>
          )}
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-col md:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/60" />
            <input
              type="text"
              placeholder="Search repositories by keyword or technology..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-sm border border-border bg-card/60 text-xs font-mono text-foreground placeholder-[#686B67] dark:placeholder-[#9A9D98] focus:outline-none focus:border-[#315DCE]"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="px-3 py-2 rounded-sm border border-border bg-card/60 text-xs font-mono text-foreground focus:outline-none focus:border-[#315DCE] cursor-pointer"
            >
              <option value="updated">Sort: Recently Updated</option>
              <option value="stars">Sort: Most Stars</option>
              <option value="forks">Sort: Most Forked</option>
              <option value="name">Sort: Alphabetical</option>
            </select>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-border pb-4 mb-8">
          {[
            { id: 'all', label: 'All Repositories' },
            { id: 'ai-ml', label: 'AI & Machine Learning' },
            { id: 'web', label: 'Web Applications' },
            { id: 'desktop', label: 'Desktop & IDE' },
            { id: 'tools', label: 'Dev Tools & Automation' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id as CategoryFilter)}
              className={`px-3 py-1.5 rounded-sm text-xs font-mono uppercase tracking-wider font-semibold transition-colors cursor-pointer border ${
                filter === cat.id
                  ? 'bg-foreground text-background text-white border-[#315DCE]'
                  : 'bg-card/60 text-foreground/60 border-border hover:text-[#202321] dark:hover:text-[#F5F4EF]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Repos Grid */}
        {loading ? (
          <div className="p-12 text-center border border-border bg-card/60 rounded-sm text-xs font-mono text-foreground/60">
            Loading repositories from GitHub...
          </div>
        ) : displayed.length === 0 ? (
          <div className="p-12 text-center border border-border bg-card/60 rounded-sm text-xs font-mono text-foreground/60">
            No repositories found matching current criteria.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {displayed.map((repo) => (
              <RepoCard key={repo.id} repo={repo} />
            ))}
          </div>
        )}

        {/* Show More Button */}
        {filtered.length > 8 && (
          <div className="text-center pt-4">
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-5 py-2.5 rounded-sm bg-card/60 hover:bg-[#D8D8D1]/60 dark:hover:bg-[#333735] text-foreground border border-border text-xs font-mono uppercase tracking-wider font-semibold transition-colors cursor-pointer"
            >
              {showAll ? 'Show Fewer Repositories' : `View All ${filtered.length} Repositories`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
