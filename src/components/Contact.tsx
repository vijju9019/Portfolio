import { useState } from 'react';
import { Mail, ArrowUpRight, Copy, Check, Send } from 'lucide-react';
import { Github, Linkedin, Twitter, Instagram } from '@/components/Icons';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const emailAddress = 'purandarevijay123@gmail.com';

  const copyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    }, 600);
  };

  const socialLinks = [
    { name: 'GitHub', icon: Github, url: 'https://github.com/vijju9019' },
    { name: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/in/vijay-purandare-0283672b1?utm_source=share_via&utm_content=profile&utm_medium=member_android' },
    { name: 'Twitter', icon: Twitter, url: 'https://x.com/vijaypurandare' },
    { name: 'Instagram', icon: Instagram, url: 'https://instagram.com/jsttviji09' },
  ];

  return (
    <section id="contact" className="contact-section relative w-full py-24 sm:py-32 bg-background overflow-hidden border-b border-border">
      {/* Background Atmosphere matching romancaseres.cloud */}
      <div className="absolute top-0 right-0 w-[520px] h-[520px] bg-foreground/3 blur-[110px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[420px] h-[420px] bg-foreground/2 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          {/* Left Column: Heading & Context */}
          <div className="space-y-10">
            <div className="space-y-2 overflow-hidden">
              <span className="block text-xs uppercase tracking-[0.3em] text-foreground/45 font-medium mb-3">
                Contact
              </span>
              <h2 className="block text-[clamp(3rem,8vw,7.5rem)] font-black uppercase leading-[0.9] text-foreground tracking-tight">
                Let's Work
              </h2>
              <h2 className="block text-[clamp(3rem,8vw,7.5rem)] font-black uppercase leading-[0.9] text-foreground/30 tracking-tight">
                Together
              </h2>
            </div>

            <div className="space-y-8 max-w-md">
              <p className="text-base sm:text-lg text-foreground/70 leading-relaxed font-light">
                Have an AI/ML project in mind? Looking for a passionate engineer to develop intelligent models, build full-stack solutions, or solve complex data challenges? I am always open to exploring new engineering opportunities.
              </p>

              {/* Social Icon Buttons (Exact circular icons from reference) */}
              <div className="flex gap-4">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-center w-12 h-12 rounded-full border border-border bg-muted/30 hover:bg-foreground hover:border-transparent transition-all duration-300"
                    aria-label={link.name}
                  >
                    <link.icon className="w-5 h-5 text-foreground/70 group-hover:text-background transition-colors duration-300" />
                  </a>
                ))}
              </div>

              {/* Toggle message form */}
              <button
                type="button"
                onClick={() => setShowForm((prev) => !prev)}
                className="text-xs font-mono uppercase tracking-wider text-foreground/60 hover:text-foreground underline underline-offset-4 cursor-pointer"
              >
                {showForm ? 'Hide message form' : 'Or send a direct message'}
              </button>

              {showForm && (
                <form onSubmit={handleSubmit} className="space-y-4 pt-4 border-t border-border">
                  {submitted ? (
                    <div className="p-4 border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-mono">
                      Thank you! Your message has been received. I will reply shortly.
                    </div>
                  ) : (
                    <>
                      <div>
                        <input
                          type="text"
                          required
                          placeholder="Your Name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-3 py-2 bg-muted/40 border border-border rounded-sm text-xs font-mono text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-foreground"
                        />
                      </div>
                      <div>
                        <input
                          type="email"
                          required
                          placeholder="Your Email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-3 py-2 bg-muted/40 border border-border rounded-sm text-xs font-mono text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-foreground"
                        />
                      </div>
                      <div>
                        <textarea
                          required
                          rows={3}
                          placeholder="Project Brief or Message"
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full px-3 py-2 bg-muted/40 border border-border rounded-sm text-xs font-mono text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-foreground"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={loading}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-foreground text-background text-xs font-mono uppercase tracking-wider font-bold hover:bg-foreground/90 transition-all cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{loading ? 'Sending...' : 'Send Message'}</span>
                      </button>
                    </>
                  )}
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Interactive Email Card (Exact structure from romancaseres.cloud) */}
          <div className="w-full h-full flex flex-col justify-center lg:pt-8">
            <a
              href={`mailto:${emailAddress}`}
              className="email-card group relative block w-full h-[320px] lg:h-[420px] overflow-hidden bg-transparent border-t border-border hover:border-foreground/50 transition-colors duration-500 pt-8 sm:pt-12"
            >
              <div className="relative h-full flex flex-col justify-between z-10">
                <div className="flex justify-between items-start">
                  <div className="p-0">
                    <Mail className="w-8 h-8 text-foreground/50 group-hover:text-foreground transition-colors duration-500" />
                  </div>
                  <div>
                    <ArrowUpRight className="w-8 h-8 text-foreground/35 group-hover:text-foreground group-hover:rotate-45 transition-all duration-300" />
                  </div>
                </div>

                <div>
                  <span className="text-xs uppercase tracking-[0.2em] text-foreground/45 mb-4 block font-mono">
                    Drop me a line
                  </span>
                  <h3 className="flex flex-col text-2xl sm:text-4xl md:text-5xl lg:text-3xl xl:text-4xl 2xl:text-5xl font-black uppercase text-foreground mb-8 leading-[0.9] tracking-tight">
                    <span>purandarevijay123</span>
                    <span className="text-foreground/45">@gmail.com</span>
                  </h3>

                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-mono text-foreground/60 hover:text-foreground transition-all cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-500" />
                        <span className="text-emerald-500 font-bold">Email Copied to Clipboard</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span className="underline decoration-foreground/30 underline-offset-4">Copy Address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
