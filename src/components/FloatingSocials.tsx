import { useState, useEffect } from "react";
import { Mail } from "lucide-react";
import { Github, Linkedin, Twitter, Instagram } from "@/components/Icons";

export default function FloatingSocials() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf = 0;
    let lastShown: boolean | null = null;

    const apply = (): void => {
      raf = 0;
      const next = window.scrollY > 300;
      if (next !== lastShown) {
        lastShown = next;
        setVisible(next);
      }
    };

    const onScroll = (): void => {
      if (raf !== 0) return;
      raf = window.requestAnimationFrame(apply);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    apply();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf !== 0) window.cancelAnimationFrame(raf);
    };
  }, []);

  const socials = [
    {
      name: "GitHub",
      href: "https://github.com/vijju9019",
      icon: <Github className="w-4 h-4" />,
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/vijay-purandare-0283672b1?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      icon: <Linkedin className="w-4 h-4" />,
    },
    {
      name: "X / Twitter",
      href: "https://x.com/vijaypurandare",
      icon: <Twitter className="w-4 h-4" />,
    },
    {
      name: "Instagram",
      href: "https://instagram.com/jsttviji09",
      icon: <Instagram className="w-4 h-4" />,
    },
    {
      name: "Email",
      href: "mailto:purandarevijay123@gmail.com",
      icon: <Mail className="w-4 h-4" />,
    },
  ];

  return (
    <div
      className={`fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden xl:flex flex-col gap-3 transition-all duration-500 ${
        visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8 pointer-events-none"
      }`}
    >
      {socials.map((social) => (
        <a
          key={social.name}
          href={social.href}
          target={social.href.startsWith("mailto") ? undefined : "_blank"}
          rel={social.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
          aria-label={social.name}
          className="group flex items-center justify-center w-10 h-10 rounded-full border border-border bg-background/80 backdrop-blur-sm text-foreground/55 hover:text-foreground hover:border-foreground/40 hover:bg-muted transition-all duration-300 shadow-sm"
        >
          {social.icon}
        </a>
      ))}
    </div>
  );
}
