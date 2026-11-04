import { Link } from 'react-router-dom';
import { Mail, ArrowUp } from 'lucide-react';
import { Github, Linkedin, Twitter, Instagram } from '@/components/Icons';

const currentYear = 2026;

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  const socialLinks = [
    { name: 'Email', icon: Mail, url: 'mailto:purandarevijay123@gmail.com' },
    { name: 'GitHub', icon: Github, url: 'https://github.com/vijju9019' },
    { name: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/in/vijay-purandare-0283672b1?utm_source=share_via&utm_content=profile&utm_medium=member_android' },
    { name: 'Twitter', icon: Twitter, url: 'https://x.com/vijaypurandare' },
    { name: 'Instagram', icon: Instagram, url: 'https://instagram.com/jsttviji09' },
  ];

  return (
    <footer className="relative bg-background w-full overflow-hidden border-t border-border pt-20 pb-10">
      {/* Atmosphere Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-px bg-linear-to-r from-transparent via-foreground/20 to-transparent" />
      <div className="absolute bottom-0 right-0 w-[320px] h-[320px] bg-foreground/4 blur-[90px] rounded-full pointer-events-none" />

      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20 relative z-10">
        <div className="flex flex-col gap-14 mb-14">
          {/* Top Section: Navigation & Scroll To Top */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-foreground/45 font-medium mb-6 block font-mono">
                Navigation
              </span>
              <nav className="flex flex-col gap-3">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="text-lg md:text-xl uppercase font-bold text-foreground/60 hover:text-foreground transition-colors tracking-wide w-fit"
                  >
                    {item.name}
                  </a>
                ))}
                <Link
                  to="/resume"
                  className="text-lg md:text-xl uppercase font-bold text-foreground/60 hover:text-foreground transition-colors tracking-wide w-fit"
                >
                  Resume Dossier
                </Link>
              </nav>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="group flex flex-col items-center gap-2 text-foreground/45 hover:text-foreground transition-colors cursor-pointer"
            >
              <div className="p-3 rounded-full border border-border group-hover:border-foreground/40 group-hover:bg-muted transition-all duration-300">
                <ArrowUp className="w-5 h-5" />
              </div>
              <span className="text-[10px] uppercase tracking-widest font-mono">Back to Top</span>
            </button>
          </div>

          {/* Middle Section: Giant Name Branding */}
          <div className="border-y border-border py-10 sm:py-14 overflow-hidden">
            <h1 className="text-[clamp(2.5rem,9.5vw,11.5rem)] font-black uppercase text-foreground/5 dark:text-foreground/8 leading-none text-center select-none pointer-events-none tracking-tight whitespace-nowrap">
              Vijay Purandare
            </h1>
          </div>
        </div>

        {/* Bottom Section: Copyright, Legal & Socials */}
        <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-6 md:gap-0 pt-4">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6 text-center md:text-left font-mono">
            <p className="text-foreground/50 text-xs uppercase tracking-wider">
              &copy; {currentYear} Vijay Purandare
            </p>
            <span className="hidden md:block text-foreground/20">|</span>
            <p className="text-foreground/50 text-xs uppercase tracking-wider">
              AI/ML Engineer &amp; Data Scientist
            </p>
            <span className="hidden md:block text-foreground/20">|</span>
            <div className="flex items-center gap-4 text-xs">
              <Link to="/privacy" className="text-foreground/40 hover:text-foreground underline">
                Privacy
              </Link>
              <Link to="/terms" className="text-foreground/40 hover:text-foreground underline">
                Terms
              </Link>
            </div>
          </div>

          <div className="flex gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-2.5 rounded-full border border-border bg-muted/40 hover:bg-muted hover:border-foreground/30 transition-all duration-300"
                aria-label={link.name}
              >
                <link.icon className="w-4 h-4 text-foreground/60 group-hover:text-foreground transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
