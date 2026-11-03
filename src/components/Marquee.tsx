import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export default function Marquee() {
  const sectionRef = useRef<HTMLElement>(null);

  // Track scroll progress of the marquee section relative to the viewport
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Responsive spring interpolation matching GSAP scrub: 0.16s
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  // Row 1 (AI / ML & DATA SCIENCE) translates right-to-left on scroll down, reverses on scroll up
  const xTop = useTransform(smoothProgress, [0, 1], ['12%', '-32%']);

  // Row 2 (INTELLIGENT & SYSTEMS) translates left-to-right on scroll down, reverses on scroll up
  const xBottom = useTransform(smoothProgress, [0, 1], ['-32%', '12%']);

  // Mobile translation offsets
  const xMobile1 = useTransform(smoothProgress, [0, 1], ['12%', '-24%']);
  const xMobile2 = useTransform(smoothProgress, [0, 1], ['-24%', '12%']);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-background py-8 sm:py-12 md:py-16 border-y border-border select-none"
      aria-label="Brand Philosophy Marquee"
    >
      {/* Side gradient feathering */}
      <div className="absolute inset-y-0 left-0 w-20 sm:w-32 md:w-44 bg-linear-to-r from-background via-background/80 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-20 sm:w-32 md:w-44 bg-linear-to-l from-background via-background/80 to-transparent z-10 pointer-events-none" />

      {/* DESKTOP VIEW */}
      <div className="hidden md:flex flex-col justify-center gap-2 sm:gap-4 md:gap-6 overflow-hidden">
        {/* ROW 1: AI / ML & DATA SCIENCE (Right to Left on scroll down) */}
        <motion.div
          style={{ x: xTop }}
          className="flex items-center whitespace-nowrap will-change-transform"
        >
          {[0, 1, 2, 3].map((idx) => (
            <div key={idx} className="flex items-center shrink-0">
              <span className="text-[clamp(5.5rem,12.5vw,15rem)] font-black text-foreground leading-[0.88] tracking-tighter uppercase select-none">
                AI / ML
              </span>
              <span className="text-[clamp(3rem,6vw,7.5rem)] font-['Newsreader',Georgia,serif] italic font-normal text-foreground mx-8 sm:mx-14 md:mx-18 select-none leading-none">
                &amp;
              </span>
              <span className="text-[clamp(5.5rem,12.5vw,15rem)] font-black text-foreground leading-[0.88] tracking-tighter uppercase select-none">
                DATA SCIENCE
              </span>
              <span className="text-[clamp(3rem,6vw,7.5rem)] font-['Newsreader',Georgia,serif] italic font-normal text-foreground mx-8 sm:mx-14 md:mx-18 select-none leading-none">
                &amp;
              </span>
            </div>
          ))}
        </motion.div>

        {/* ROW 2: INTELLIGENT & SYSTEMS (Left to Right on scroll down) */}
        <motion.div
          style={{ x: xBottom }}
          className="flex items-center whitespace-nowrap will-change-transform"
        >
          {[0, 1, 2, 3].map((idx) => (
            <div key={idx} className="flex items-center shrink-0">
              <span className="text-[clamp(5.5rem,12.5vw,15rem)] font-black text-foreground leading-[0.88] tracking-tighter uppercase select-none">
                INTELLIGENT
              </span>
              <span className="text-[clamp(3rem,6vw,7.5rem)] font-['Newsreader',Georgia,serif] italic font-normal text-foreground mx-8 sm:mx-14 md:mx-18 select-none leading-none">
                &amp;
              </span>
              <span className="text-[clamp(5.5rem,12.5vw,15rem)] font-black text-foreground leading-[0.88] tracking-tighter uppercase select-none">
                SYSTEMS
              </span>
              <span className="text-[clamp(3rem,6vw,7.5rem)] font-['Newsreader',Georgia,serif] italic font-normal text-foreground mx-8 sm:mx-14 md:mx-18 select-none leading-none">
                &amp;
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* MOBILE VIEW */}
      <div className="md:hidden px-4 flex flex-col gap-4 overflow-hidden">
        <motion.div style={{ x: xMobile1 }} className="flex items-center whitespace-nowrap will-change-transform">
          <span className="text-6xl sm:text-7xl font-black text-foreground uppercase leading-none tracking-tighter">
            AI / ML
          </span>
          <span className="text-3xl sm:text-4xl font-['Newsreader',Georgia,serif] italic text-foreground mx-5">
            &amp;
          </span>
          <span className="text-6xl sm:text-7xl font-black text-foreground uppercase leading-none tracking-tighter">
            DATA SCIENCE
          </span>
        </motion.div>

        <motion.div style={{ x: xMobile2 }} className="flex items-center whitespace-nowrap will-change-transform">
          <span className="text-6xl sm:text-7xl font-black text-foreground uppercase leading-none tracking-tighter">
            INTELLIGENT
          </span>
          <span className="text-3xl sm:text-4xl font-['Newsreader',Georgia,serif] italic text-foreground mx-5">
            &amp;
          </span>
          <span className="text-6xl sm:text-7xl font-black text-foreground uppercase leading-none tracking-tighter">
            SYSTEMS
          </span>
        </motion.div>
      </div>
    </section>
  );
}
