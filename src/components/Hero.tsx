import { ArrowDownRight } from 'lucide-react';

const STACK_CHIPS = [
  { label: 'AI / ML', href: '#skills' },
  { label: 'Data Science', href: '#skills' },
  { label: 'Deep Learning', href: '#skills' },
  { label: 'Software Dev', href: '#projects' },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate w-full overflow-hidden bg-background pt-24 pb-12 sm:pt-28 sm:pb-16 md:pt-32 md:pb-20 lg:pt-36 lg:pb-24 min-h-[calc(100vh-80px)] flex flex-col justify-center"
    >
      {/* Hero Backdrop (Grid + Subtle Atmospheric Orbs) */}
      <div
        className="hero-backdrop-root pointer-events-none absolute inset-0 z-0 overflow-hidden hero-backdrop-reveal"
        aria-hidden
      >
        <div className="hero-backdrop-grid absolute inset-0 opacity-[0.05] dark:opacity-[0.14]" />
        <div
          className="hero-backdrop-orb-a absolute -left-[18%] top-[12%] h-[min(42vw,420px)] w-[min(42vw,420px)] rounded-full bg-foreground/4 blur-3xl pointer-events-none"
          aria-hidden
        />
        <div
          className="hero-backdrop-orb-b absolute -right-[12%] bottom-[18%] h-[min(36vw,360px)] w-[min(36vw,360px)] rounded-full bg-foreground/4 blur-3xl pointer-events-none"
          aria-hidden
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1920px] px-4 sm:px-6 md:px-10 lg:px-14 xl:px-20">
        {/* MOBILE LAYOUT (< md) */}
        <div className="md:hidden flex flex-col justify-center gap-5 py-4">
          {/* Top row */}
          <div className="grid grid-cols-[1fr_auto] items-start gap-4">
            <div className="font-mono uppercase tracking-[0.28em] text-[10px] text-foreground/70">
              <div>01/</div>
              <div className="mt-2 text-foreground/55 tracking-[0.26em]">
                From Bengaluru with
                <br />
                Love
              </div>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-2.5 py-1">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/35" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600/90" />
              </span>
              <span className="text-[9px] font-mono uppercase leading-tight tracking-[0.18em] text-foreground/60">
                Open for work
              </span>
            </div>
          </div>

          {/* Headline */}
          <div>
            <h1 className="text-foreground font-black uppercase leading-[0.9] tracking-[-0.05em] text-[clamp(2.6rem,11vw,4.6rem)]">
              AI/ML
              <br />
              Engineer
            </h1>
          </div>

          {/* Tech Chips */}
          <div className="flex flex-wrap gap-2">
            {STACK_CHIPS.map((chip) => (
              <a
                key={chip.label}
                href={chip.href}
                className="inline-flex items-center rounded-full border border-border bg-muted/50 px-3 py-1.5 text-[9px] font-mono uppercase tracking-[0.22em] text-foreground/65 hover:border-foreground/35 hover:bg-muted hover:text-foreground/85 transition-all"
              >
                {chip.label}
              </a>
            ))}
          </div>

          {/* Interactive Portrait Box */}
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.28em] text-foreground/70 mb-2">
              Portfolio &amp; Profile
            </div>
            <div className="group relative">
              <div className="relative overflow-hidden border border-border bg-muted/60 w-full max-w-[480px] aspect-4/3 sm:aspect-16/10">
                <img
                  src="/images/hero-portrait.jpg"
                  alt="Vijay Purandare - Portrait"
                  className="h-full w-full object-cover object-[center_15%] grayscale hover:grayscale-0 transition-all duration-500"
                />
                <span className="pointer-events-none absolute left-2 top-2 z-10 h-3 w-3 border-l border-t border-foreground/35" />
                <span className="pointer-events-none absolute right-2 top-2 z-10 h-3 w-3 border-r border-t border-foreground/35" />
                <span className="pointer-events-none absolute bottom-2 left-2 z-10 h-3 w-3 border-l border-b border-foreground/35" />
                <span className="pointer-events-none absolute bottom-2 right-2 z-10 h-3 w-3 border-r border-b border-foreground/35" />
              </div>
            </div>
          </div>

          {/* Bio block */}
          <div className="text-right">
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-foreground/75 leading-relaxed">
              Building intelligent systems, developing machine learning models, and creating innovative software solutions.
            </p>
            <div className="mt-2 text-[10px] font-mono uppercase tracking-[0.24em] text-foreground/55">
              Open for full-time / internship
              <br />
              Based in Bengaluru, Karnataka, India
            </div>
          </div>

          {/* Giant Name */}
          <div className="text-right text-foreground font-black uppercase leading-[0.88] tracking-[-0.06em] text-[clamp(2.8rem,12vw,5rem)]">
            Vijay
            <br />
            Purandare
          </div>

          <div className="text-right text-[10px] font-mono uppercase tracking-[0.26em] text-foreground/55">
            2026 Portfolio
          </div>

          {/* Location note */}
          <div className="grid grid-cols-12 items-start gap-4">
            <div className="col-span-2 text-foreground/70 text-lg leading-none select-none">
              <span aria-hidden="true">-&gt;</span>
            </div>
            <div className="col-span-10">
              <div className="text-[10px] font-mono uppercase tracking-[0.28em] text-foreground/70 leading-relaxed">
                I based in Bengaluru, India.
                <br />
                Passionate in AI, ML &amp; data solutions.
              </div>
            </div>
          </div>

          {/* Explore button */}
          <div className="flex justify-end">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-transparent px-4 py-2 text-[10px] font-mono uppercase tracking-[0.24em] text-foreground/70 hover:border-foreground/40 hover:bg-muted hover:text-foreground transition-all"
            >
              <span>Selected work</span>
              <ArrowDownRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </div>

          <div className="text-right text-[10px] font-mono uppercase tracking-[0.28em] text-foreground/55">
            Engineered by Vijay Purandare
          </div>
        </div>

        {/* DESKTOP / TABLET LAYOUT (>= md) */}
        <div className="hidden md:flex flex-col gap-8 py-6 lg:gap-10 lg:py-10">
          {/* Top Row */}
          <div className="grid grid-cols-12 items-start gap-x-6 gap-y-10">
            {/* Top Right (Col 5) */}
            <div className="col-span-12 md:col-span-5 md:order-2">
              <div className="flex flex-col items-end gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-3 py-1.5">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/35" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600/90" />
                  </span>
                  <span className="text-[9px] font-mono uppercase leading-tight tracking-[0.18em] text-foreground/60">
                    Open for work
                  </span>
                </div>

                <div className="font-mono uppercase tracking-[0.28em] text-[10px] text-foreground/70 md:text-right">
                  <div>01/</div>
                  <div className="mt-2 text-foreground/55 tracking-[0.26em]">
                    From Bengaluru with
                    <br />
                    Love
                  </div>
                </div>
              </div>
            </div>

            {/* Top Left (Col 7) */}
            <div className="col-span-12 md:col-span-7 md:order-1 md:text-left">
              <h1 className="text-foreground font-black uppercase leading-[0.88] tracking-[-0.04em] text-[clamp(2.8rem,6.6vw,6.6rem)]">
                AI/ML
                <br />
                Engineer
              </h1>

              <div className="mt-4 flex flex-wrap gap-2">
                {STACK_CHIPS.map((chip) => (
                  <a
                    key={chip.label}
                    href={chip.href}
                    className="inline-flex items-center rounded-full border border-border bg-muted/50 px-3 py-1.5 text-[9px] font-mono uppercase tracking-[0.22em] text-foreground/65 hover:border-foreground/35 hover:bg-muted hover:text-foreground/85 transition-all"
                  >
                    {chip.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-12 items-start gap-x-6 gap-y-8">
            {/* Bottom Right (Col 5) */}
            <div className="col-span-12 md:col-span-5 md:order-2">
              <div className="mb-8 max-w-104 md:ml-auto md:text-right">
                <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-foreground/75 leading-relaxed">
                  Building intelligent systems, developing machine learning models, and creating innovative software solutions.
                </p>
                <div className="mt-3 text-[10px] font-mono uppercase tracking-[0.24em] text-foreground/55">
                  Open for full-time / internship
                  <br />
                  Based in Bengaluru, Karnataka, India
                </div>
              </div>

              <div className="text-foreground font-black uppercase leading-[0.88] tracking-[-0.05em] text-[clamp(3.4rem,6.7vw,6.4rem)] md:text-right">
                Vijay
                <br />
                Purandare
              </div>

              <div className="mt-8 text-[10px] font-mono uppercase tracking-[0.26em] text-foreground/55 md:text-right">
                2026 Portfolio
              </div>

              <div className="mt-6 flex justify-end">
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-full border border-border bg-transparent px-4 py-2 text-[10px] font-mono uppercase tracking-[0.24em] text-foreground/70 hover:border-foreground/40 hover:bg-muted hover:text-foreground transition-all"
                >
                  <span>Selected work</span>
                  <span className="hero-explore-arrow-nudge inline-flex" aria-hidden>
                    <ArrowDownRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  </span>
                </a>
              </div>
            </div>

            {/* Bottom Left (Col 7) */}
            <div className="col-span-12 md:col-span-7 md:order-1">
              <div className="md:flex md:justify-start">
                <div className="w-full max-w-[580px]">
                  {/* Portrait Box with corner crosshairs */}
                  <div className="group relative">
                    <div className="relative overflow-hidden border border-border bg-muted/60 w-full aspect-16/10 shadow-none hover:shadow-xl transition-shadow duration-300">
                      <img
                        src="/images/hero-portrait.jpg"
                        alt="Vijay Purandare - AI/ML Engineer"
                        className="h-full w-full object-cover object-[center_15%] grayscale hover:grayscale-0 transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                      <span className="pointer-events-none absolute left-2 top-2 z-10 h-3 w-3 border-l border-t border-foreground/35" />
                      <span className="pointer-events-none absolute right-2 top-2 z-10 h-3 w-3 border-r border-t border-foreground/35" />
                      <span className="pointer-events-none absolute bottom-2 left-2 z-10 h-3 w-3 border-l border-b border-foreground/35" />
                      <span className="pointer-events-none absolute bottom-2 right-2 z-10 h-3 w-3 border-r border-b border-foreground/35" />
                    </div>
                  </div>

                  {/* Location Arrow Row */}
                  <div className="mt-6 grid grid-cols-12 items-start gap-4">
                    <div className="col-span-2 text-foreground/70 text-lg leading-none select-none">
                      <span aria-hidden="true">-&gt;</span>
                    </div>
                    <div className="col-span-10">
                      <div className="text-[10px] font-mono uppercase tracking-[0.28em] text-foreground/70 leading-relaxed">
                        I based in Bengaluru, Karnataka, India.
                        <br />
                        Passionate in Artificial Intelligence, Machine Learning &amp; Software Systems.
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 text-left text-[10px] font-mono uppercase tracking-[0.28em] text-foreground/55">
                    Engineered by Vijay Purandare
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
