import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Moon, Sun, Menu, X, FileText, Command } from 'lucide-react';
import { Github } from '@/components/Icons';
import { useTheme } from '@/context/ThemeContext';

interface NavbarProps {
  onCommandPaletteOpen?: () => void;
}

export default function Navbar({ onCommandPaletteOpen }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  const navLinks = [
    { name: 'About', href: '/#about' },
    { name: 'Projects', href: '/#projects' },
    { name: 'Skills', href: '/#skills' },
    { name: 'Experience', href: '/#experience' },
    { name: 'Contact', href: '/#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? 'bg-background/85 backdrop-blur-md border-b border-border shadow-xs'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1920px] mx-auto flex items-center justify-between gap-3 px-4 py-2.5 sm:px-8 md:px-12 lg:px-20 sm:py-3.5">
        {/* Brand / Logo */}
        <Link
          to="/"
          aria-label="Vijay Purandare - Home"
          className="inline-flex min-w-0 shrink items-center group"
        >
          <span className="text-foreground/80 group-hover:text-foreground font-bold tracking-tight text-[clamp(0.85rem,3.2vw,1.05rem)] sm:text-[clamp(0.95rem,1.35vw,1.15rem)] transition-colors">
            Vijay Purandare
          </span>
        </Link>

        {/* Center / Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-mono uppercase tracking-[0.2em] text-foreground/60 hover:text-foreground transition-colors"
            >
              {link.name}
            </a>
          ))}
          <Link
            to="/resume"
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.2em] text-foreground/60 hover:text-foreground transition-colors"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </Link>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Status Badge */}
          <div className="hidden sm:inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-foreground/70">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600/90" />
            </span>
            <span>Available for Roles</span>
          </div>

          {/* GitHub Link */}
          <a
            href="https://github.com/vijju9019"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-muted/40 hover:bg-muted hover:border-foreground/30 px-2.5 py-1 text-xs font-mono text-foreground/75 hover:text-foreground transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span className="hidden md:inline">GitHub</span>
          </a>

          {/* Command Palette Trigger */}
          {onCommandPaletteOpen && (
            <button
              type="button"
              onClick={onCommandPaletteOpen}
              title="Search command palette (Ctrl+K)"
              className="hidden md:inline-flex items-center gap-1 rounded-lg border border-border bg-muted/40 hover:bg-muted hover:border-foreground/30 px-2 py-1 text-xs font-mono text-foreground/60 hover:text-foreground transition-colors"
            >
              <Command className="w-3.5 h-3.5" />
              <span className="text-[10px]">K</span>
            </button>
          )}

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="inline-flex items-center justify-center p-1.5 rounded-lg border border-border bg-muted/40 hover:bg-muted text-foreground/70 hover:text-foreground transition-colors"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-foreground/80" />
            )}
          </button>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden inline-flex items-center justify-center p-1.5 rounded-lg border border-border bg-muted/40 text-foreground/75 hover:text-foreground"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-border bg-background/95 backdrop-blur-lg px-6 py-6 space-y-4">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-mono uppercase tracking-[0.2em] text-foreground/75 hover:text-foreground py-1"
              >
                {link.name}
              </a>
            ))}
            <Link
              to="/resume"
              className="inline-flex items-center gap-2 text-sm font-mono uppercase tracking-[0.2em] text-foreground/75 hover:text-foreground py-1"
            >
              <FileText className="w-4 h-4" />
              <span>Resume</span>
            </Link>
            <Link
              to="/projects"
              className="text-sm font-mono uppercase tracking-[0.2em] text-foreground/75 hover:text-foreground py-1"
            >
              All Projects Directory
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
